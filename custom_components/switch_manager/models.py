import asyncio
import copy
import json
import re
import time
from collections import deque

import homeassistant.helpers.config_validation as cv
from homeassistant.components.mqtt.client import async_subscribe as mqtt_subscribe
from homeassistant.components.mqtt.models import ReceiveMessage
from homeassistant.const import EVENT_STATE_CHANGED, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Context, Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.condition import async_template as template_condition
from homeassistant.helpers.script import (
    DEFAULT_MAX,
    DEFAULT_SCRIPT_MODE,
    Script,
    async_validate_actions_config,
)
from homeassistant.helpers.template import Template

from .const import (
    DOMAIN,
    LOGGER,
    LOOP_INTERVAL_DEFAULT,
    LOOP_MAX_SECONDS,
    ZIGBEE2MQTT_DEFAULT_BASE_TOPIC,
)
from .farhome.types import revision
from .helpers import format_mqtt_message, get_val_from_str


def check_conditions( hass: HomeAssistant, conditions, data ) -> bool:
    if not conditions:
        return True

    if isinstance(conditions, Template):
        return template_condition(hass, conditions, { "data": data }, False)
    for condition in conditions:
        value = get_val_from_str(condition.get('key'), data)
        if value is None or str(value) != str(condition.get('value')):
            return False
    return True

def convert_conditions( hass: HomeAssistant, conditions ):
    if isinstance(conditions, str):
        return Template(conditions, hass)
    return conditions

EVENT_ENTITY_DOMAIN = 'event'
EVENT_TYPE_EVENT_ENTITY = 'event_entity'

@callback
def _is_event_entity_state_change( data ) -> bool:
    return str(data.get('entity_id', '')).startswith(f"{EVENT_ENTITY_DOMAIN}.")

def format_event_entity_state( hass: HomeAssistant, event: Event, *, expected_device_id: str | None = None ) -> dict | None:
    """Turn a state_changed event of an `event.*` entity into switch data.

    Matter (and other integrations such as Hue or Zigbee2MQTT) do not fire bus
    events for remotes; each button is an event entity whose state (a timestamp)
    changes on every press while `attributes.event_type` says what happened.
    Returns None for anything that is not a real button press (startup restore,
    unavailable, ...).
    """
    new_state = event.data.get('new_state')
    old_state = event.data.get('old_state')
    if new_state is None or old_state is None:
        return None
    if new_state.state == old_state.state:
        return None
    if new_state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN) or old_state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
        return None
    if new_state.attributes.get('event_type') is None:
        return None

    entity_registry = er.async_get(hass)
    entry = entity_registry.async_get(new_state.entity_id)
    device_id = entry.device_id if entry else None
    if expected_device_id is not None and device_id != expected_device_id:
        return None

    # Matter remotes expose one event entity per button. Their unique ids carry the
    # endpoint number, so ordering the devices event entities by endpoint (falling
    # back to the unique id, with numbers compared numerically so a Homematic
    # channel 10 sorts after channel 2) gives a stable button index that survives
    # the user renaming the entities.
    entity_index = 0
    siblings = []
    if device_id:
        siblings = sorted(
            (e for e in er.async_entries_for_device(entity_registry, device_id, include_disabled_entities=True)
             if e.domain == EVENT_ENTITY_DOMAIN),
            key=lambda e: (matter_endpoint_from_unique_id(e.unique_id) is None,
                           matter_endpoint_from_unique_id(e.unique_id) or 0,
                           natural_sort_key(e.unique_id))
        )
        entity_index = next((i for i, e in enumerate(siblings) if e.entity_id == new_state.entity_id), 0)

    data = { k: v for k, v in new_state.attributes.items() if k != 'event_types' }
    data.update({
        'entity_id': new_state.entity_id,
        'state': new_state.state,
        'device_id': device_id,
        'unique_id': entry.unique_id if entry else None,
        'original_name': entry.original_name if entry else None,
        'platform': entry.platform if entry else None,
        'endpoint': matter_endpoint_from_unique_id(entry.unique_id) if entry else None,
        'entity_index': entity_index,
        'entity_count': len(siblings),
        'presses': presses_from_event(new_state.attributes),
        'attributes': dict(new_state.attributes),
    })
    return data

MATTER_ENDPOINT_RE = re.compile(r'-MatterNodeDevice-(\d+)-')

def natural_sort_key( value ) -> list:
    """Sort key that compares embedded numbers numerically, so channel 2 sorts before 10."""
    return [ int(part) if part.isdigit() else part.lower() for part in re.split(r'(\d+)', str(value or '')) ]

def matter_endpoint_from_unique_id( unique_id ) -> int | None:
    """Matter endpoint of a Home Assistant Matter entity, None for anything else.

    HA builds Matter unique ids as `{fabric}-{node}-MatterNodeDevice-{endpoint}-...`.
    """
    match = MATTER_ENDPOINT_RE.search(str(unique_id or ''))
    return int(match.group(1)) if match else None

def presses_from_event( attributes ) -> int:
    """Number of presses (or scroll notches) an event stands for, default 1.

    Matter batches fast scrolling / multi presses into one `multi_press_N` event and
    reports the count in `totalNumberOfPressesCounted`.
    """
    count = attributes.get('totalNumberOfPressesCounted')
    if isinstance(count, int) and not isinstance(count, bool) and count > 0:
        return count
    event_type = attributes.get('event_type')
    if isinstance(event_type, str) and event_type.startswith('multi_press_'):
        tail = event_type.rsplit('_', 1)[-1]
        if tail.isdigit():
            return max(1, int(tail))
    return 1

MAX_SCALE = 50
FEEDBACK_DRAIN_SECONDS = 2

def _scale_number( value, factor ):
    """Multiply a numeric (or numeric string) value by factor, keeping its type.
    Templates and non numeric values are returned unchanged."""
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return type(value)(value * factor)
    if isinstance(value, str):
        text = value.strip()
        if '{{' in text or '{%' in text:
            return value
        try:
            return str(int(text) * factor) if '.' not in text else str(float(text) * factor)
        except ValueError:
            return value
    return value

def scale_sequence_fields( sequence, fields, factor ):
    """Deep copy a script sequence and multiply the given service data field(s) by
    factor wherever they appear under a steps `data` / `service_data` / `event_data`.

    Lets a blueprint scale e.g. `brightness_step_pct` by the scroll notch count so
    the users action stays a single template free step."""
    scaled = copy.deepcopy(sequence)

    def walk( node ):
        if isinstance(node, dict):
            for key, value in node.items():
                if key in ('data', 'service_data', 'event_data') and isinstance(value, dict):
                    for field in fields:
                        if field in value:
                            value[field] = _scale_number(value[field], factor)
                else:
                    walk(value)
        elif isinstance(node, list):
            for item in node:
                walk(item)

    walk(scaled)
    return scaled

def sequence_has_fields( sequence, fields ) -> bool:
    """Does any step of the sequence carry one of the given service data fields?"""
    def walk( node ):
        if isinstance(node, dict):
            for key, value in node.items():
                if key in ('data', 'service_data', 'event_data') and isinstance(value, dict):
                    if any(field in value for field in fields):
                        return True
                elif walk(value):
                    return True
        elif isinstance(node, list):
            return any(walk(item) for item in node)
        return False
    return walk(sequence)

def get_device_name( hass: HomeAssistant, device_id ) -> str | None:
    if not device_id:
        return None
    device = dr.async_get(hass).async_get(device_id)
    if not device:
        return None
    return device.name_by_user or device.name

async def async_discover_zigbee2mqtt_instances( hass: HomeAssistant, timeout: float = 1.5, quiet: float = 0.2 ) -> list[str]:
    """Return the base topics of all Zigbee2MQTT instances on the broker.

    Every Zigbee2MQTT instance publishes a retained '<base_topic>/bridge/state'
    message, so subscribing to it yields all instances right away without the
    user having to press anything. Base topics with one or two levels are
    supported (e.g. 'zigbee2mqtt1_wz' or 'home/zigbee2mqtt').
    """
    suffix = '/bridge/state'
    found: set[str] = set()
    activity = asyncio.Event()

    @callback
    def _handle( message: ReceiveMessage ):
        topic = message.topic
        if topic.endswith(suffix):
            base = topic[:-len(suffix)]
            if base not in found:
                found.add(base)
                activity.set()

    listeners = []
    try:
        listeners.append( await mqtt_subscribe(hass, f"+{suffix}", _handle) )
        listeners.append( await mqtt_subscribe(hass, f"+/+{suffix}", _handle) )
        deadline = time.monotonic() + timeout
        while True:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            activity.clear()
            wait_for = min(remaining, quiet) if found else remaining
            try:
                await asyncio.wait_for(activity.wait(), wait_for)
            except TimeoutError:
                break
    except HomeAssistantError:
        LOGGER.error("Unable to look up Zigbee2MQTT instances as MQTT is not loaded")
        return []
    finally:
        for listener in listeners:
            listener()
    return sorted(found)

def replace_mqtt_base_topic( topic_format: str, base_topic: str ) -> str:
    """Swap the first level of a blueprint topic format for another base topic."""
    _, _, rest = topic_format.partition('/')
    return f"{base_topic.strip('/')}/{rest}" if rest else base_topic.strip('/')

# Zigbee2MQTT only republishes a button press to '<device>/action' when its Home
# Assistant integration is enabled (and 'advanced.output' is json). The press is
# always part of the JSON on the state topic '<device>' though, so blueprints
# written for the '/action' topic also listen there and treat the 'action' key
# as if it had arrived on '/action'. When Zigbee2MQTT publishes both, the second
# copy of the same press is dropped (#77).
ZIGBEE2MQTT_ACTION_SUFFIX = '/action'
ZIGBEE2MQTT_DUPLICATE_WINDOW = 1.0  # seconds between the state and the /action copy

def uses_zigbee2mqtt_action_topic( blueprint ) -> bool:
    return bool(
        blueprint.is_zigbee2mqtt
        and blueprint.mqtt_topic_format.endswith( ZIGBEE2MQTT_ACTION_SUFFIX )
    )

def action_from_zigbee2mqtt_state( message: ReceiveMessage ):
    """Return the 'action' of a Zigbee2MQTT state message, or None."""
    if message.retain:
        # A retained state would replay the last press whenever we (re)subscribe.
        return None
    try:
        data = json.loads( message.payload )
    except (ValueError, TypeError):
        return None
    if not isinstance( data, dict ):
        return None
    action = data.get( 'action' )
    if not isinstance( action, str ) or not action:
        return None
    return action

async def create_event_listeners( hass: HomeAssistant, blueprint, mqtt_topic, _callback, *, identifier: str | None = None ):
    action_topics = blueprint.is_mqtt and uses_zigbee2mqtt_action_topic( blueprint )
    # (topic, payload) -> (source, monotonic time) of the last press, to drop the
    # copy that arrives on the other topic within the duplicate window.
    recent_presses = {}

    def _dispatch( data, source ):
        if action_topics:
            now = time.monotonic()
            for key in [ k for k, v in recent_presses.items() if now - v[1] >= ZIGBEE2MQTT_DUPLICATE_WINDOW ]:
                del recent_presses[key]
            key = ( data.get('topic'), data.get('payload') )
            previous = recent_presses.get( key )
            if previous and previous[0] != source:
                del recent_presses[key]
                return
            recent_presses[key] = ( source, now )
        _callback( data, Context() )

    @callback
    def _handleMQTT( message: ReceiveMessage ):
        if action_topics and not message.topic.endswith( ZIGBEE2MQTT_ACTION_SUFFIX ):
            action = action_from_zigbee2mqtt_state( message )
            if action is None:
                return
            _dispatch( {
                'payload': action,
                'topic': f"{message.topic}{ZIGBEE2MQTT_ACTION_SUFFIX}",
                'topic_basename': 'action'
            }, 'state' )
            return
        _dispatch( format_mqtt_message(message).copy(), 'action' )
    
    @callback
    def _handleEvent( event ):
        _callback( event.data.copy(), event.context )

    expected_device_id = identifier if (identifier and blueprint.identifier_key == 'device_id') else None

    @callback
    def _handleEntityEvent( event: Event ):
        data = format_event_entity_state( hass, event, expected_device_id=expected_device_id )
        if data is not None:
            _callback( data, event.context )

    listeners = []
    if blueprint.is_event_entity:
        if identifier and blueprint.identifier_key == 'entity_id':
            @callback
            def _entity_event_filter( data ) -> bool:
                return _is_event_entity_state_change( data ) and data.get('entity_id') == identifier
            event_filter = _entity_event_filter
        else:
            event_filter = _is_event_entity_state_change
        listeners.append( hass.bus.async_listen(
            EVENT_STATE_CHANGED, _handleEntityEvent, event_filter=event_filter
        ) )
    elif blueprint.is_mqtt:
        try:
            listeners.append( await mqtt_subscribe(hass, mqtt_topic, _handleMQTT) )
            if action_topics and mqtt_topic.endswith( ZIGBEE2MQTT_ACTION_SUFFIX ):
                # A switch listens on its '<device>/action' identifier; discovery
                # subscribes to '<base>/#' and already receives the state topic.
                listeners.append( await mqtt_subscribe(
                    hass, mqtt_topic[:-len(ZIGBEE2MQTT_ACTION_SUFFIX)], _handleMQTT
                ) )
            if blueprint.mqtt_sub_topics:
                listeners.append( await mqtt_subscribe(hass, f"{mqtt_topic}/#", _handleMQTT) )
        except BaseException:
            for unsubscribe in listeners:
                unsubscribe()
            raise
    else:
        listeners.append( hass.bus.async_listen(blueprint.event_type, _handleEvent) )
    return listeners

class Blueprint:
    
    def __init__(self, hass, _id: str, config: dict, has_image: bool):
        """Initialize Blueprint."""
        self._hass = hass
        self.id = str(_id)
        self.name = config.get('name')
        self.has_image = has_image
        self.service = config.get('service')
        self.event_type = config.get('event_type')
        self.is_mqtt = self.event_type == 'mqtt'
        self.is_event_entity = self.event_type == EVENT_TYPE_EVENT_ENTITY
        self.mqtt_topic_format = config.get('mqtt_topic_format', None)
        self.mqtt_sub_topics = config.get('mqtt_sub_topics', False)
        # Blueprints for Zigbee2MQTT use the default base topic in their topic
        # format; discovery may swap it for the base topics actually in use.
        self.is_zigbee2mqtt = bool(
            self.is_mqtt and self.mqtt_topic_format
            and self.mqtt_topic_format.split('/', 1)[0] == ZIGBEE2MQTT_DEFAULT_BASE_TOPIC
        )
        self.identifier_key = config.get('identifier_key')
        self.info = config.get('info')
        self.conditions = convert_conditions( hass, config.get('conditions', []) )

        self.buttons = [] # config.get('buttons')
        for i in range(len(config.get('buttons'))):
            self.buttons.append( BlueprintButton( hass, config.get('buttons')[i], i ) )

    def check_conditions( self, data ):
        if self.identifier_key and self.identifier_key not in data:
            return False
        return check_conditions( self._hass, self.conditions, data )

    async def start_discovery( self, _callback, base_topics: list[str] | None = None ):
        listeners = []
        @callback
        def remove_listener():
            for listener in listeners:
                listener()

        if self.is_mqtt and not self.mqtt_topic_format:
            return None

        # A Zigbee2MQTT blueprint is written for the default base topic. When the
        # caller hands over the base topics actually in use (one per instance),
        # discovery listens on every one of them instead.
        topic_formats = [self.mqtt_topic_format]
        if self.is_zigbee2mqtt and base_topics:
            topic_formats = [
                replace_mqtt_base_topic(self.mqtt_topic_format, base)
                for base in base_topics if base and base.strip('/')
            ] or topic_formats

        # MQTT '+' is a single-level wildcard, so a device whose name contains
        # '/' (e.g. "Location on/off" -> zigbee2mqtt/Location on/off/action) adds
        # an extra topic level that 'zigbee2mqtt/+/action' can never match. For
        # discovery we therefore subscribe to a multi-level wildcard and match the
        # original pattern in Python, where '+' is allowed to span '/' too.
        subscriptions = []
        for topic_format in topic_formats:
            subscribe_topic = topic_format
            topic_matcher = None
            if self.is_mqtt and '+' in topic_format:
                subscribe_topic = topic_format.split('+', 1)[0] + '#'
                pattern = re.escape(topic_format).replace(r'\+', r'.+')
                topic_matcher = re.compile('^' + pattern + '$')
            subscriptions.append( (subscribe_topic, topic_matcher) )

        def _make_processor( topic_matcher ):
            @callback
            def _processIncoming( data, context ):
                if topic_matcher and not topic_matcher.match( data.get('topic', '') ):
                    return
                if not self.check_conditions(data):
                    return

                for button in self.buttons:
                    if not button.check_conditions( data ):
                        continue
                    for action in button.actions:
                        if not action.check_conditions( data ):
                            continue
                        identifier = data.get('topic') if self.is_mqtt else data.get(self.identifier_key)
                        discovered = { "identifier": identifier }
                        if self.is_event_entity:
                            # A device id says nothing to a human, so hand the panel the
                            # device name as well for the discovery list.
                            discovered['name'] = get_device_name( self._hass, data.get('device_id') )
                        _callback( discovered )
                        return
            return _processIncoming

        try:
            for subscribe_topic, topic_matcher in subscriptions:
                listeners.extend( await create_event_listeners(
                    self._hass, self, subscribe_topic, _make_processor(topic_matcher)
                ) )
        except BaseException:
            remove_listener()
            raise
        return remove_listener

    def from_dict(cls, data):
        return cls(**data)

    def as_dict(self):
        res = self.__dict__.copy()
        res.pop('_hass')
        if isinstance(self.conditions, Template):
            res['conditions'] = self.conditions.template
        return res

    def asdict(self):
        return self.as_dict()

class BlueprintButton:

    def __init__(self, hass, config: dict, index):
        """Initialize BlueprintButton."""
        self._hass = hass
        self.x = config.get('x')
        self.y = config.get('y')
        self.d = config.get('d')
        self.width = config.get('width')
        self.height = config.get('height')
        self.conditions = convert_conditions( hass, config.get('conditions', []) )
        self.index = index

        self.actions = []
        for i in range(len(config.get('actions'))):
            self.actions.append( BlueprintButtonAction( hass, config.get('actions')[i], i ) )
        for action in self.actions:
            action.release_index = self._find_release_index( action )

    def _find_release_index( self, action ):
        """Index of the action on this button whose event ends a loop of `action`.

        Explicit `released_by` wins; otherwise the blueprint convention applies:
        `hold` is released by `hold (released)`, or by a lone `released` / `release`.
        """
        titles = { a.title.strip().lower(): a.index for a in self.actions if a.title }
        if action.released_by:
            return titles.get( action.released_by.strip().lower() )
        if not action.title:
            return None
        title = action.title.strip().lower()
        if '(released)' in title or title in ('released', 'release'):
            return None
        index = titles.get( f"{title} (released)" )
        if index is None and 'hold' in title:
            candidates = [ titles[t] for t in ('released', 'release') if t in titles ]
            index = candidates[0] if len(candidates) == 1 else None
        return index

    def check_conditions( self, data ):
        return check_conditions( self._hass, self.conditions, data )

    def from_dict(cls, data):
        return cls(**data)

    def as_dict(self):
        res = self.__dict__.copy()
        res.pop('_hass')
        res.pop('index')
        if isinstance(self.conditions, Template):
            res['conditions'] = self.conditions.template
        return res

    def asdict(self):
        return self.as_dict()

class BlueprintButtonAction:

    def __init__(self, hass, config: dict, index):
        self._hass = hass
        self.title = config.get('title')
        self.conditions = convert_conditions( hass, config.get('conditions', []) )
        self.index = index
        # Optional: multiply these service data field(s) by `data.presses` and run the
        # sequence once (relative values such as brightness steps) ...
        scale_field = config.get('scale_field')
        self.scale_field = [scale_field] if isinstance(scale_field, str) else scale_field
        # ... or run the whole sequence as often as the named data field says
        # (discrete actions such as "next track").
        self.repeat = config.get('repeat')
        # Loop-until-release: which sibling action ends a looping run of this one.
        self.released_by = config.get('released_by')
        self.release_index = None

    def check_conditions( self, data ):
        return check_conditions( self._hass, self.conditions, data )

    def from_dict(cls, data):
        return cls(**data)

    def as_dict(self):
        res = self.__dict__.copy()
        res.pop('_hass')
        res.pop('index')
        if isinstance(self.conditions, Template):
            res['conditions'] = self.conditions.template
        return res

    def asdict(self):
        return self.as_dict()

class ManagedSwitchConfigButtonAction:

    def __init__( self, hass: HomeAssistant, switch_id, button_index, index, blueprint_action, config ):
        """Initialize ManagedSwitchConfigButtonAction."""
        self._hass: HomeAssistant = hass
        
        self.switch_id = switch_id
        self.button_index = button_index
        self.index = index
        self.sequence = config.get('sequence')
        self.mode = config.get('mode')
        self.loop = bool(config.get('loop', False))
        self.loop_interval = int(config.get('loop_interval', LOOP_INTERVAL_DEFAULT))
        self.blueprint: BlueprintButtonAction = blueprint_action

        from .farhome.selector import is_selector_feedback

        self._feedback_queue: deque[tuple[dict, Context]] | None = None
        self._feedback_task: asyncio.Task | None = None
        self._feedback_running = False
        if not self.loop and is_selector_feedback(self.sequence):
            self.mode = 'queued'
            self._feedback_queue = deque()

        self.script: Script = None
        self.active = bool(self.sequence)
        self._loop_stop = asyncio.Event()
        self._loop_task: asyncio.Task = None
        self._loop_deadline = 0.0
        self._init_task: asyncio.Task | None = hass.async_create_task( self.init_script() ) if self.active else None

    @property
    def loops( self ) -> bool:
        """Loop until release is configured and the blueprint knows a release action."""
        return self.loop and self.blueprint.release_index is not None

    def stop_loop( self ):
        """End a running loop (release event, restart or teardown)."""
        self._loop_stop.set()

    async def _run_loop( self, data, context ):
        self._loop_deadline = time.monotonic() + LOOP_MAX_SECONDS
        if self._loop_task and not self._loop_task.done():
            # Devices that keep sending "hold" while pressed just extend the safety
            # deadline instead of starting a second loop.
            return
        self._loop_stop.clear()
        self._loop_task = asyncio.current_task()
        interval = max( self.loop_interval, 1 ) / 1000
        LOGGER.debug(f"Loop started for switch:{self.switch_id} button:{self.button_index} action:{self.index} interval:{interval}s")
        try:
            while not self._loop_stop.is_set():
                if time.monotonic() > self._loop_deadline:
                    LOGGER.warning(f"switch:{self.switch_id} button:{self.button_index} action:{self.index} loop stopped after {LOOP_MAX_SECONDS}s without a release event")
                    break
                await self.script.async_run( run_variables=data, context=context )
                try:
                    await asyncio.wait_for( self._loop_stop.wait(), interval )
                except TimeoutError:
                    pass
        finally:
            self._loop_task = None
            LOGGER.debug(f"Loop ended for switch:{self.switch_id} button:{self.button_index} action:{self.index}")

    def _check_conditions( self, data ) -> bool:
        return self.blueprint.check_conditions( data )

    async def _make_script( self, sequence ) -> Script:
        validated = await async_validate_actions_config(
            self._hass, cv.SCRIPT_SCHEMA(sequence)
        )
        return Script(
                hass=self._hass, 
                sequence=validated,
                name=f"{DOMAIN}_{self.switch_id}_{self.button_index}_{self.index}",
                domain=DOMAIN,
                logger=LOGGER,
                script_mode=self.mode
            )

    async def init_script( self ):
        if not self.active or self.script is not None:
            return
        try:
            script = await self._make_script( self.sequence )
        except Exception as err:  # noqa: BLE001
            LOGGER.error(
                "Unable to initialize script for switch:%s button:%s action:%s: %s",
                self.switch_id, self.button_index, self.index, err,
            )
            return
        if not self.active:
            if hasattr( script, 'async_unload' ):
                await script.async_unload()
            return
        self.script = script

    def scale_factor( self, data ) -> int:
        """How often this action should apply for the incoming event (1 = normal)."""
        if self.blueprint.scale_field:
            key = 'presses'
        elif self.blueprint.repeat:
            key = self.blueprint.repeat
        else:
            return 1
        try:
            factor = int(data.get(key, 1))
        except (TypeError, ValueError):
            factor = 1
        return min(max(1, factor), MAX_SCALE)

    def schedule(self, data, context, factor):
        queue = self._feedback_queue
        if queue is None:
            self._hass.async_create_task(self.run(data, context, factor))
            return
        # Keep each feedback pair in its own run so teardown can discard the
        # pending gestures without asking Home Assistant to stop the active run.
        available = DEFAULT_MAX - len(queue) - int(self._feedback_running)
        if factor > available:
            LOGGER.warning("Feedback queue full for switch %s", self.switch_id)
        queue.extend((data, context) for _ in range(min(factor, available)))
        if queue and (self._feedback_task is None or self._feedback_task.done()):
            self._feedback_task = self._hass.async_create_task(self._run_feedback_queue(queue))

    async def _run_feedback_queue(self, queue):
        self._feedback_running = True
        try:
            while queue:
                data, context = queue.popleft()
                try:
                    await self.run(data, context)
                except Exception:  # noqa: BLE001 - a failed run must not consume later gestures.
                    LOGGER.exception("Feedback failed for switch %s", self.switch_id)
        finally:
            self._feedback_running = False
            self._feedback_task = None

    def discard_pending_feedback(self):
        if self._feedback_queue is not None:
            self._feedback_queue.clear()
        return self._feedback_task

    async def run( self, data, context, factor: int = 1 ):
        if not self.script:
            LOGGER.debug(f'No sequence assigned for switch:{self.switch_id} button:{self.button_index} action:{self.index}')
            return

        if self.loops:
            await self._run_loop( data, context )
            return

        if factor > 1 and self.blueprint.scale_field and sequence_has_fields( self.sequence, self.blueprint.scale_field ):
            # Run once with the fields multiplied: a fast scroll of N notches dims by
            # step * N in one call instead of N relative steps racing each other.
            # A sequence without any of those fields (media_player.volume_up, a scene,
            # ...) has nothing to scale and falls through to running once per notch.
            try:
                script = await self._make_script(
                    scale_sequence_fields( self.sequence, self.blueprint.scale_field, factor )
                )
            except Exception as err:  # noqa: BLE001
                LOGGER.error(f"switch:{self.switch_id} button:{self.button_index} action:{self.index} could not build scaled sequence, running unscaled: {err}")
                script = self.script
            LOGGER.debug(f"Running sequence (x{factor} scaled) for switch:{self.switch_id} button:{self.button_index} action:{self.index}")
            try:
                await script.async_run( run_variables=data, context=context )
            finally:
                if script is not self.script and hasattr( script, 'async_unload' ):
                    await script.async_unload()
            return

        # Repeats run sequentially so per notch steps apply in order instead of racing.
        for _ in range(factor):
            LOGGER.debug(f"Running sequence for switch:{self.switch_id} button:{self.button_index} action:{self.index} ")
            await self.script.async_run( run_variables=data, context=context )

    # home assistant json
    def as_dict(self):
        return {k: v for k, v in self.__dict__.items() if k in ['sequence', 'mode', 'loop', 'loop_interval']}

    # attr dict
    def asdict(self):
        return self.as_dict()

class ManagedSwitchConfigButton:

    def __init__( self, hass: HomeAssistant, switch_id, index, blueprint_button, config ):
        """Initialize ManagedSwitchConfigButton."""
        self._hass: HomeAssistant = hass

        self.switch_id = switch_id
        self.index = index
        self.actions: list[ManagedSwitchConfigButtonAction] = []
        self.blueprint: BlueprintButton = blueprint_button

        self.active = False
        for i in range(len(config.get('actions'))):
            # Way to handle blueprint mismatch
            try:
                blueprint_action = self.blueprint.actions[i]
            except IndexError:
                blueprint_action = BlueprintButtonAction(hass, { 'mode': 'single', 'sequence': [] }, i)

            action = ManagedSwitchConfigButtonAction( 
                        hass,
                        switch_id,
                        index,
                        i,
                        blueprint_action, 
                        config.get('actions')[i] 
                    )
            self.actions.append(action)
            if action.active:
                self.active = True

    def release( self, action_index: int ):
        """An event for `action_index` fired: end loops that this action releases."""
        for action in self.actions:
            if action.blueprint.release_index == action_index:
                action.stop_loop()

    def _check_conditions( self, data ):
        return self.blueprint.check_conditions( data )

    # home assistant json
    def as_dict(self):
        return {k: v for k, v in self.__dict__.items() if k in ['actions']}

    # attr dict
    def asdict(self):
        return self.as_dict()

def gesture_signatures(blueprint):
    """Identify gestures by their event source, conditions and release semantics."""
    source = [
        blueprint.event_type, blueprint.identifier_key, blueprint.mqtt_topic_format,
        blueprint.mqtt_sub_topics, blueprint.as_dict()['conditions'],
    ]
    signatures = []
    for button in blueprint.buttons:
        rules = [action.as_dict() for action in button.actions]
        for rule in rules:
            rule.pop('release_index')
        conditions = button.as_dict()['conditions']
        signatures.append([
            revision([source, conditions, rule, rules[action.release_index] if action.release_index is not None else None])
            for action, rule in zip(button.actions, rules, strict=True)
        ])
    return signatures


def _gesture_positions(signatures):
    positions = {}
    for button, actions in enumerate(signatures):
        for action, signature in enumerate(actions):
            positions.setdefault(signature, []).append((button, action))
    return positions


def remap_gestures(blueprint, buttons_config, before, after):
    """Return a new layout only when every configured gesture survives uniquely."""
    if not isinstance(before, list) or len(before) != len(buttons_config) or any(
        not isinstance(signatures, list)
        or len(signatures) != len(button['actions'])
        or any(not isinstance(signature, str) for signature in signatures)
        for signatures, button in zip(before, buttons_config, strict=True)
    ):
        return None
    previous, current = _gesture_positions(before), _gesture_positions(after)
    remapped = reconcile_buttons_with_blueprint(blueprint, [])
    for signature, positions in previous.items():
        destinations = current.get(signature, [])
        if len(positions) == len(destinations) == 1:
            old_button, old_action = positions[0]
            new_button, new_action = destinations[0]
            remapped[new_button]['actions'][new_action] = buttons_config[old_button]['actions'][old_action]
        elif any(buttons_config[button]['actions'][action].get('sequence') for button, action in positions):
            return None
    return remapped

def reconcile_buttons_with_blueprint( blueprint, buttons_config ) -> list:
    """Reshape a switch config so its buttons line up with the blueprint again.

    Sequences are matched by index, buttons and actions the blueprint gained are added
    empty and the ones it no longer defines are dropped. This is what the editors "Fix"
    button ends up calling after an update changed the shape of a blueprint.
    """
    buttons = []
    for index, blueprint_button in enumerate(blueprint.buttons):
        button = dict(buttons_config[index]) if index < len(buttons_config) else {}
        actions = list(button.get('actions') or [])[:len(blueprint_button.actions)]
        while len(actions) < len(blueprint_button.actions):
            actions.append({ 'mode': DEFAULT_SCRIPT_MODE, 'sequence': [] })
        button['actions'] = actions
        buttons.append(button)
    return buttons

class ManagedSwitchConfig:

    # Allow the switch to be created so it can be deleted or fixed via GUI
    def __init__( self, hass: HomeAssistant, blueprint: Blueprint, _id, config ):
        """Initialize ManagedSwitch."""
        self._hass = hass
        self._event_listeners = []
        self._error = None
        self.id = str( _id ) # Ensute id is a string for future proofing
        self.name = config.get('name')        
        self.identifier = config.get('identifier')
        self.blueprint: Blueprint
        self.valid_blueprint: bool
        self.is_mismatch: bool
        self.variables: dict = config.get('variables')
        self.rotate: int = config.get('rotate', 0)
        self.buttons: list[ManagedSwitchConfigButton] = []
        self.enabled: bool = config.get('enabled', True)
        self.button_last_state: list = []
        self.source_gesture_signatures = config.get('gesture_signatures')
        self.buildButtons( self.setBlueprint( blueprint, config.get('buttons') or [] ) )

        self.listeners = []

    def update( self, config ):
        self.name = config.get('name')
        self.identifier = config.get('identifier')
        self.variables: dict = config.get('variables')
        self.rotate: int = config.get('rotate', 0)
        self.button_last_state = []
        self.buildButtons( config.get('buttons') )
        
    def setBlueprint( self, blueprint: Blueprint, buttons_config = None ):
        self.blueprint = blueprint
        self.valid_blueprint = type(blueprint) is Blueprint
        self.is_mismatch = False
        self._error = None

        if not self.valid_blueprint:
            self._setError(f"Blueprint {self.blueprint} for {self.name} not loaded, check logs")
            return buttons_config

        after = gesture_signatures(blueprint)
        before = self.source_gesture_signatures
        shape_matches = [len(button['actions']) for button in buttons_config] == [len(actions) for actions in after]
        if shape_matches and (before is None or before == after):
            # A matching legacy layout can be used as evidence for subsequent reloads
            # in this process. It is persisted only on an explicit configuration save.
            self.source_gesture_signatures = after
            return buttons_config

        if not any(action.get('sequence') for button in buttons_config for action in button['actions']):
            return reconcile_buttons_with_blueprint(blueprint, [])
        if (remapped := remap_gestures(blueprint, buttons_config, before, after)) is not None:
            return remapped

        self._setError(f"Blueprint {blueprint.id} gesture mismatch for {self.name}")
        self.is_mismatch = True
        self.enabled = False
        return buttons_config

    def mergeVariables( self, data ):
        if not self.variables:
            self.variables = data
        else:
            self.variables.update(data)

    def buildButtons( self, buttons_config ):
        # Existing scripts are about to be replaced by freshly built ones, so fully
        # unload (not just stop) the old ones to release their resources.
        self.unload_scripts()
        self.buttons = []
        self.button_config = buttons_config
        if not self.valid_blueprint or self.is_mismatch:
            return

        for i, button in enumerate(buttons_config):
            self.buttons.append(
                    ManagedSwitchConfigButton( self._hass, self.id, i, self.blueprint.buttons[i], button )
                )
            self.button_last_state.append(None)
    
    def add_listener(self, callback):
        self.listeners.append(callback)

        def remove_listener():
            self.listeners.remove(callback)

        return remove_listener
        
    def notify(self, event: str, data):
        for listener in self.listeners:
            listener( {**data, "event": event} )

    def monitored( self ) -> bool:
        return bool(self.listeners)

    async def start(self, *, prepare=False):
        """Bind listeners, optionally keeping events gated until persistence succeeds."""
        # Reset state for new instances as this should also be called as a restart
        self.stop()
        if self._event_listeners or self._error or not (self.enabled or prepare):
            return

        def _processIncoming( data, context ):
            if not self.enabled:
                return

            data.update({'variables': self.variables, 'switch_id': self.id, 'button_last_state': self.button_last_state.copy(), 'timestamp': time.time() })
            if not self._check_conditions( data ):
                return

            button_index = -1
            for button in self.buttons:
                button_index += 1
                if not button._check_conditions( data ):
                    continue
                action_index = -1
                for action in button.actions:
                    action_index += 1
                    if not action._check_conditions( data ):
                        continue
                    # A release event must end a running loop before its own sequence runs.
                    button.release( action_index )
                    action.schedule({"data": data}, context, action.scale_factor(data))
                    self.button_last_state[button_index] = {
                        "action": action_index,
                        "title": action.blueprint.title,
                        "timestamp": data['timestamp']
                    }
                    self.notify('action_triggered', { 'button': button_index, 'action': action_index, 'data': data })

        pending = [
            action._init_task
            for button in self.buttons
            for action in button.actions
            if action._init_task is not None and not action._init_task.done()
        ]
        if pending:
            await asyncio.gather(*pending, return_exceptions=True)

        self._event_listeners = await create_event_listeners( self._hass, self.blueprint, self.identifier, _processIncoming, identifier=self.identifier )

    async def async_deactivate(self, *, unload=False):
        """Stop receiving events and give only the current feedback time to finish."""
        self.enabled = False
        self._remove_event_listeners()
        feedback = [
            task for button in self.buttons for action in button.actions
            if (task := action.discard_pending_feedback()) is not None
        ]
        try:
            if feedback:
                self.stop_running_scripts(keep_feedback=True)
                _, pending = await asyncio.wait(feedback, timeout=FEEDBACK_DRAIN_SECONDS)
                if pending:
                    LOGGER.warning("Feedback did not finish before stopping switch %s", self.id)
        finally:
            if unload:
                self.unload()
            else:
                self.stop()

    def stop(self):
        # Restart-safe teardown: cancel in-flight runs but keep Script objects reusable
        # (start() calls stop() to restart, e.g. after setEnabled()).
        self._remove_event_listeners()
        self.stop_running_scripts()

    def unload(self):
        # Discard teardown: remove listeners and fully unload Scripts to release their
        # resources (cached conditions/sub-scripts). Use when the config is removed or
        # reloaded, never as a restart. As of HA 2026.5, Script.async_unload() must be
        # called when a script is no longer needed.
        self._remove_event_listeners()
        self.unload_scripts()

    def _remove_event_listeners( self ):
        if self._event_listeners:
            for listener in self._event_listeners:
                listener()
            self._event_listeners = []

    def stop_running_scripts(self, *, keep_feedback=False):
        for button in self.buttons:
            for action in button.actions:
                feedback = action.discard_pending_feedback()
                action.stop_loop()
                if action.script and not (keep_feedback and feedback is not None):
                    self._hass.async_create_task( action.script.async_stop() )

    def unload_scripts( self ):
        for button in self.buttons:
            for action in button.actions:
                action.active = False
                action.discard_pending_feedback()
                action.stop_loop()
                if action._init_task is not None and not action._init_task.done():
                    action._init_task.cancel()
                if action.script:
                    # Script.async_unload() only exists from HA 2026.5 onwards; on older
                    # cores dropping the reference is all the teardown there is.
                    if hasattr( action.script, 'async_unload' ):
                        self._hass.async_create_task( action.script.async_unload() )
                    action.script = None
                    
    def setEnabled( self, value: bool ):
        self.enabled = value

    def _check_conditions( self, data ) -> bool:
        if (
            not self.blueprint.is_mqtt
            and str(data.get(self.blueprint.identifier_key)) != str(self.identifier)
        ):
            return False
        
        self.notify('incoming', { 'data': data })
        return self.blueprint.check_conditions( data )

    def _setError( self, error_message ):
        self._error = error_message
        if self._error:
            LOGGER.error(self._error)

    # home assistant json
    def as_dict(self):
        res = self.__dict__.copy()
        res.pop('_hass')
        res.pop('_event_listeners')
        res.pop('listeners')
        res.pop('button_config')
        res.pop('source_gesture_signatures')
        return res

    # attr dict
    def asdict(self):
        return self.as_dict()
