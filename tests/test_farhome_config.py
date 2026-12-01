import asyncio
import tempfile
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from homeassistant.components.automation.const import DATA_COMPONENT
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, Unauthorized
from homeassistant.util.file import WriteError

from custom_components.switch_manager.connections import async_setup_connections
from custom_components.switch_manager.const import (
    CONF_BLUEPRINTS,
    CONF_MANAGED_SWITCHES,
    CONF_STORE,
    DOMAIN,
)
from custom_components.switch_manager.farhome.config_service import (
    async_duplicate_config,
    async_read_all_configs,
    async_read_config,
    async_save_config,
    async_set_enabled,
)
from custom_components.switch_manager.farhome.store import FarhomeStore
from custom_components.switch_manager.models import Blueprint, ManagedSwitchConfig
from custom_components.switch_manager.store import SwitchManagerStore
from tests.fixtures import MemoryStorage


class ConfigurationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.hass = HomeAssistant(self.directory.name)
        self.hass.loop.slow_callback_duration = 1.0
        self.metadata_disk = MemoryStorage()
        self.metadata = FarhomeStore(self.hass, storage=self.metadata_disk)
        await self.metadata.async_load()
        self.store = SwitchManagerStore(self.hass)
        await self.store.load()
        blueprint = Blueprint(self.hass, "synthetic", {"name": "Synthetic", "service": "Zigbee2MQTT", "event_type": "mqtt", "mqtt_topic_format": "zigbee2mqtt/+/action", "conditions": [], "buttons": [{"actions": [{"title": "single", "conditions": []}]}]}, False)
        self.hass.data[DOMAIN] = {CONF_STORE: self.store, CONF_BLUEPRINTS: {"synthetic": blueprint}, CONF_MANAGED_SWITCHES: {}, "farhome": self.metadata}
        registry = SimpleNamespace(async_get=lambda device_id: SimpleNamespace(id=device_id) if device_id == "device" else None)
        self.registry_patch = patch('custom_components.switch_manager.farhome.config_service.dr.async_get', return_value=registry)
        self.registry_patch.start()
        self.mqtt_subscribe = self.enterContext(
            patch('custom_components.switch_manager.models.mqtt_subscribe', AsyncMock(return_value=lambda: None))
        )

    async def asyncTearDown(self):
        self.registry_patch.stop()
        for config in self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES].values():
            config.unload()
        await self.hass.async_stop(force=True)
        self.directory.cleanup()

    def draft(self):
        return {"id": None, "name": "Desk", "enabled": True, "identifier": "z2m/desk/action", "blueprint": "synthetic", "variables": {}, "rotate": 0, "buttons": [{"actions": [{"mode": "restart", "sequence": [], "loop": False, "loop_interval": 250}]}]}

    async def create(self, metadata=None):
        return await async_save_config(self.hass, self.draft(), metadata, None)

    async def legacy_handlers(self):
        handlers = {}
        def register(hass, command):
            handlers[command.__name__] = command
        with patch('custom_components.switch_manager.connections.websocket_api.async_register_command', register):
            await async_setup_connections(self.hass)
        return handlers

    async def call_legacy(self, handler, msg):
        results, errors = [], []
        connection = SimpleNamespace(user=SimpleNamespace(is_admin=True), context=lambda msg: None, send_result=lambda key, value=None: results.append(value), send_error=lambda *args: errors.append(args))
        handler(self.hass, connection, {"id": 4, **msg})
        # HA deliberately schedules WebSocket handlers as background tasks.
        await self.hass.async_block_till_done(wait_background_tasks=True)
        self.assertEqual(errors, [])
        self.assertEqual(len(results), 1)
        return results[0]

    async def test_two_new_configs_get_distinct_ids_and_start_disabled(self):
        a, b = await asyncio.gather(self.create(), self.create())
        self.assertNotEqual(a["config_id"], b["config_id"])
        self.assertFalse(a["config"]["enabled"])
        self.assertFalse(b["config"]["enabled"])
        self.assertEqual(len(self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES]), 2)

    async def test_draft_can_save_helper_and_gesture_before_activation(self):
        self.hass.states.async_set('input_select.synthetic', 'light.a', {'options': ['light.a']})
        self.hass.states.async_set('light.a', 'off')
        binding = {'device_id': 'device', 'verified': False, 'selector_helper': 'input_select.synthetic'}
        gesture = {'button': 0, 'action': 0, 'kind': 'next', 'step': 10, 'transition': .1, 'mode': 'restart'}
        with patch('custom_components.switch_manager.farhome.selector.er.async_get', return_value=SimpleNamespace(async_get=lambda _: None)):
            linked = await async_save_config(self.hass, self.draft(), binding, None, selector_actions=[gesture])
        self.assertFalse(linked['config']['enabled'])
        self.assertEqual(linked['metadata']['selector_helper'], 'input_select.synthetic')
        sequence = linked['config']['buttons'][0]['actions'][0]['sequence']
        self.assertEqual(sequence[0]['target']['entity_id'], 'input_select.synthetic')
        active = await async_set_enabled(self.hass, linked['config_id'], True, linked['revision'], manual_confirmation=True)
        self.assertTrue(active['config']['enabled'])

    async def test_stale_revision_rejected_after_legacy_save(self):
        initial = await self.create()
        handlers = await self.legacy_handlers()
        updated = self.draft()
        updated["id"] = initial["config_id"]
        updated["name"] = "Changed in original editor"
        await self.call_legacy(handlers['websocket_save_config'], {"config": updated, "fix_mismatch": False, "expected_revision": initial["revision"]})
        with self.assertRaisesRegex(ValueError, "conflict"):
            await async_save_config(self.hass, updated, None, initial["revision"])
        current = await async_read_config(self.hass, initial["config_id"])
        self.assertEqual(current["config"]["name"], "Changed in original editor")

    async def test_save_error_does_not_replace_runtime(self):
        initial = await self.create()
        old_runtime = self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][initial["config_id"]]
        updated = self.draft()
        updated["id"] = initial["config_id"]
        updated["name"] = "Must not replace"
        with (
            patch.object(self.store.store, '_async_write_data', AsyncMock(side_effect=WriteError('disk full'))),
            self.assertRaisesRegex(ValueError, "persistence_failed"),
        ):
            await async_save_config(self.hass, updated, None, initial["revision"])
        self.assertIs(self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][initial["config_id"]], old_runtime)
        self.assertEqual(old_runtime.name, 'Desk')

    async def test_mqtt_partial_subscription_failure_leaves_switch_disabled(self):
        initial = await self.create({'device_id': 'device', 'verified': True})
        subscriptions = set()

        async def subscribe(hass, topic, callback):
            if not topic.endswith('/action'):
                raise HomeAssistantError('MQTT unavailable')
            subscriptions.add(topic)
            return lambda: subscriptions.remove(topic)

        self.mqtt_subscribe.side_effect = subscribe
        with (
            self.assertLogs('custom_components.switch_manager', level='ERROR'),
            self.assertRaisesRegex(ValueError, 'activation_failed'),
        ):
            await async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], True)
        self.assertEqual(subscriptions, set())
        self.assertEqual(await async_read_config(self.hass, initial['config_id']), initial)
        reloaded = SwitchManagerStore(self.hass)
        await reloaded.load()
        self.assertFalse(reloaded.plain_config(initial['config_id'])['enabled'])

    async def test_prepared_listener_ignores_events_until_save_commits(self):
        ran = []
        subscribers = {}

        async def record(call):
            ran.append(call.service)

        async def subscribe(hass, topic, callback):
            subscribers[topic] = callback
            return lambda: subscribers.pop(topic)

        self.hass.services.async_register('synthetic', 'record', record)
        self.mqtt_subscribe.side_effect = subscribe
        draft = self.draft()
        draft['buttons'][0]['actions'][0]['sequence'] = [{'action': 'synthetic.record'}]
        initial = await async_save_config(self.hass, draft, {'device_id': 'device', 'verified': True}, None)
        writing, proceed = asyncio.Event(), asyncio.Event()
        real_save = self.store.store.async_save

        async def wait_then_save(data):
            writing.set()
            await proceed.wait()
            await real_save(data)

        topic = draft['identifier']
        press = SimpleNamespace(topic=topic, payload='single', retain=False)
        with patch.object(self.store.store, 'async_save', wait_then_save):
            activation = asyncio.create_task(
                async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], True)
            )
            try:
                await asyncio.wait_for(writing.wait(), timeout=2)
                subscribers[topic](press)
                await self.hass.async_block_till_done()
                self.assertEqual(ran, [])
            finally:
                proceed.set()
                await activation

        subscribers[topic](press)
        await self.hass.async_block_till_done()
        self.assertEqual(ran, ['record'])

    async def test_saved_gesture_moves_only_to_a_unique_matching_signature(self):
        blueprint = self.hass.data[DOMAIN][CONF_BLUEPRINTS]['synthetic']
        draft = self.draft()
        draft['buttons'][0]['actions'][0]['sequence'] = [{'delay': 1}]
        saved = await async_save_config(self.hass, draft, None, None)
        config_id = saved['config_id']
        reloaded = SwitchManagerStore(self.hass)
        await reloaded.load()
        self.hass.data[DOMAIN][CONF_STORE] = reloaded
        for titles, mismatch, sequences in [
            (['double', 'single'], False, [[], [{'delay': 1}]]),
            (['double'], True, [[{'delay': 1}]]),
            (['single', 'single'], True, [[{'delay': 1}]]),
        ]:
            with self.subTest(titles=titles):
                catalog = {**blueprint.as_dict(), 'buttons': [{'actions': [
                    {'title': title, 'conditions': []} for title in titles
                ]}]}
                changed = Blueprint(self.hass, blueprint.id, catalog, False)
                self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][config_id].unload()
                with patch('custom_components.switch_manager.models.LOGGER.error'):
                    self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][config_id] = ManagedSwitchConfig(
                        self.hass, changed, config_id, reloaded.plain_config(config_id)
                    )
                current = (await async_read_config(self.hass, config_id))['config']
                self.assertEqual(current['is_mismatch'], mismatch)
                self.assertEqual([action['sequence'] for action in current['buttons'][0]['actions']], sequences)

    async def test_legacy_mismatch_preserves_sequence_and_blocks_activation(self):
        data = self.draft()
        data['buttons'][0]['actions'].append({'mode': 'single', 'sequence': [{'delay': 1}]})
        data['enabled'] = True
        blueprint = self.hass.data[DOMAIN][CONF_BLUEPRINTS]['synthetic']
        await self.store.async_write_config('9', data)
        with self.assertLogs('custom_components.switch_manager', level='ERROR'):
            runtime = ManagedSwitchConfig(self.hass, blueprint, '9', data)
        self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['9'] = runtime
        current = await async_read_config(self.hass, '9')
        self.assertTrue(current['config']['is_mismatch'])
        self.assertFalse(current['config']['enabled'])
        self.assertEqual(current['config']['buttons'][0]['actions'][1]['sequence'], [{'delay': 1}])
        with self.assertRaisesRegex(ValueError, 'validation_error'):
            await async_save_config(self.hass, current['config'], None, current['revision'], fix_mismatch=True)
        with self.assertRaisesRegex(ValueError, 'activation_blocked'):
            await async_set_enabled(self.hass, '9', True, current['revision'], manual_confirmation=True)
        self.assertEqual(await async_read_config(self.hass, '9'), current)

    async def test_partial_metadata_failure_never_enables_new_config(self):
        self.metadata_disk.fail = True
        with self.assertRaisesRegex(ValueError, "persistence_failed|partial_write"):
            await self.create({"device_id": "device", "verified": True})
        self.assertFalse(any(config.enabled for config in self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES].values()))

    async def test_legacy_delete_cleans_binding(self):
        initial = await self.create({"device_id": "device", "verified": True})
        await self.metadata.async_update(self.metadata.revision, {"controllers": {"device": {"manual": True}}})
        current = await async_read_config(self.hass, initial['config_id'])
        handlers = await self.legacy_handlers()
        with patch('custom_components.switch_manager.connections.ir.async_delete_issue'):
            await self.call_legacy(handlers['websocket_delete_config'], {"config_id": initial['config_id'], "expected_revision": current['revision']})
        self.assertNotIn(initial['config_id'], self.metadata.snapshot()['bindings'])
        self.assertTrue(self.metadata.snapshot()['controllers']['device']['manual'])
        self.assertNotIn(initial['config_id'], self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES])

    async def test_duplicate_does_not_copy_physical_binding(self):
        initial = await self.create({"device_id": "device", "verified": True})
        copied = await async_duplicate_config(self.hass, initial['config_id'], initial['revision'])
        self.assertNotIn(copied['config_id'], self.metadata.snapshot()['bindings'])
        self.assertFalse(copied['config']['enabled'])
        self.assertEqual(copied['config']['identifier'], '')
        self.assertEqual(copied['config']['buttons'], initial['config']['buttons'])

    async def test_external_active_reference_blocks_activation(self):
        initial = await self.create({"device_id": "device", "verified": True})
        await self.metadata.async_update(self.metadata.revision, {"controllers": {"device": {"management": "external", "external_automations": ['automation.synthetic']}}})
        self.hass.states.async_set('automation.synthetic', 'on')
        current = await async_read_config(self.hass, initial['config_id'])
        with self.assertRaisesRegex(ValueError, "activation_blocked"):
            await async_set_enabled(self.hass, initial['config_id'], True, current['revision'], True)
        self.assertEqual(self.hass.states.get('automation.synthetic').state, 'on')
        self.assertFalse(self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][initial['config_id']].enabled)

    async def test_matching_inventory_allows_direct_activation_of_unverified_draft(self):
        initial = await self.create({'device_id': 'device', 'verified': False})
        snapshot = {'warnings': [], 'controllers': [{'device_id': 'device', 'blueprint_suggestion': {
            'id': 'synthetic', 'identifier': 'z2m/desk/action', 'reason': 'gestures',
        }}]}
        with patch('custom_components.switch_manager.farhome.inventory.async_snapshot', AsyncMock(return_value=snapshot)):
            active = await async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], manual_confirmation=False)
        self.assertTrue(active['config']['enabled'])
        self.assertTrue(active['metadata']['verified'])
        self.assertTrue(active['metadata']['conflicts_checked'])
        changed = await async_save_config(self.hass, {**active['config'], 'identifier': 'z2m/other/action'}, None, active['revision'])
        self.assertFalse(changed['config']['enabled'])
        self.assertFalse(changed['metadata']['verified'])
        self.assertFalse(changed['metadata']['conflicts_checked'])

    async def test_uncertain_match_requires_confirmation_without_writing(self):
        initial = await self.create({'device_id': 'device', 'verified': False})
        snapshot = {'warnings': [], 'controllers': [{'device_id': 'device', 'blueprint_suggestion': {
            'id': 'synthetic', 'identifier': 'z2m/desk/action', 'reason': 'mode_unknown',
        }}]}
        with (
            patch('custom_components.switch_manager.farhome.inventory.async_snapshot', AsyncMock(return_value=snapshot)),
            self.assertRaisesRegex(ValueError, 'activation_confirmation_required'),
        ):
            await async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], manual_confirmation=False)
        self.assertEqual(await async_read_config(self.hass, initial['config_id']), initial)
        active = await async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], manual_confirmation=True)
        self.assertTrue(active['config']['enabled'])

    async def test_mqtt_automation_conflict_cannot_be_overridden(self):
        initial = await self.create({'device_id': 'device', 'verified': False})
        automation = SimpleNamespace(entity_id='automation.synthetic', raw_config={
            'triggers': [{'trigger': 'mqtt', 'topic': 'z2m/desk'}],
        })
        self.hass.data[DATA_COMPONENT] = SimpleNamespace(entities=[automation])
        self.hass.states.async_set(automation.entity_id, 'on')
        with self.assertRaisesRegex(ValueError, 'activation_conflict'):
            await async_set_enabled(self.hass, initial['config_id'], True, initial['revision'], manual_confirmation=True)
        self.assertEqual(await async_read_config(self.hass, initial['config_id']), initial)

    async def test_another_active_farhome_configuration_blocks_same_topic(self):
        first = await self.create({'device_id': 'device', 'verified': True})
        await async_set_enabled(self.hass, first['config_id'], True, first['revision'], True)
        second = await self.create({'device_id': 'device', 'verified': False})
        with self.assertRaisesRegex(ValueError, 'activation_conflict'):
            await async_set_enabled(self.hass, second['config_id'], True, second['revision'], manual_confirmation=True)
        self.assertEqual(await async_read_config(self.hass, second['config_id']), second)

    async def test_missing_revision_cannot_overwrite_existing_config(self):
        initial = await self.create()
        updated = self.draft()
        updated['id'] = initial['config_id']
        with self.assertRaisesRegex(ValueError, 'conflict'):
            await async_save_config(self.hass, updated, None, None)

    async def test_disable_invalid_blueprint_still_stops_runtime(self):
        data = self.draft()
        data.update(id='9', blueprint='removed-blueprint', enabled=True)
        await self.store.async_write_config('9', data)
        with self.assertLogs('custom_components.switch_manager', level='ERROR'):
            broken = ManagedSwitchConfig(self.hass, 'removed-blueprint', '9', data)
        self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['9'] = broken
        current = await async_read_config(self.hass, '9')
        result = await async_set_enabled(self.hass, '9', False, current['revision'], False)
        self.assertFalse(result['config']['enabled'])
        self.assertFalse(broken.enabled)
        self.assertFalse(self.store.plain_data()['managed_switches']['9']['enabled'])

    async def test_metadata_rollback_failure_is_partial_without_activation(self):
        async def fail_config_save(data):
            self.metadata_disk.fail = True
            raise OSError('config disk failed after metadata write')
        with (
            patch.object(self.store.store, 'async_save', fail_config_save),
            self.assertRaisesRegex(ValueError, 'partial_write'),
        ):
            await self.create({'device_id': 'device', 'verified': True})
        self.assertEqual(self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES], {})

    async def test_config_failure_restores_only_own_metadata_binding(self):
        before = self.metadata.snapshot()
        with (
            patch.object(self.store.store, 'async_save', AsyncMock(side_effect=OSError('config disk failed'))),
            self.assertRaisesRegex(ValueError, 'persistence_failed'),
        ):
            await self.create({'device_id': 'device', 'verified': True})
        self.assertEqual(self.metadata.snapshot(), before)

    async def test_non_admin_denied(self):
        handlers = await self.legacy_handlers()
        for name in ('websocket_save_config', 'websocket_toggle_config_enabled', 'websocket_delete_config', 'websocket_duplicate_config'):
            with self.assertRaises(Unauthorized):
                handlers[name](self.hass, SimpleNamespace(user=SimpleNamespace(is_admin=False)), {'id': 1})

    async def test_quick_payload_is_checked_and_built_on_server(self):
        async def no_actuation(call):
            raise AssertionError('Editing must not execute services')
        self.hass.services.async_register('fan','increase_speed',no_actuation)
        self.hass.states.async_set('fan.air','off',{'supported_features':48})
        patch_value={'domain':'fan','kind':'increase','entity_id':'fan.air','step':10,'mode':'restart'}
        patches=[{'button':0,'action':0,'value':patch_value}]
        config=self.draft()
        with self.assertRaisesRegex(ValueError,'validation_error'):
            await async_save_config(self.hass,config,None,None,quick_actions=patches)
        self.assertEqual(self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES],{})
        self.hass.states.async_set('fan.air','off',{'supported_features':49})
        result=await async_save_config(self.hass,config,None,None,quick_actions=patches)
        self.assertEqual(result['config']['buttons'][0]['actions'][0]['sequence'],[{'action':'fan.increase_speed','target':{'entity_id':'fan.air'},'data':{'percentage_step':10}}])
        self.assertEqual(config['buttons'][0]['actions'][0]['sequence'],[])
        self.assertFalse(result['config']['enabled'])

    async def test_websocket_discovery_copy_from_and_run_action_safety(self):
        handlers = await self.legacy_handlers()
        # Missing/unknown blueprint returns error instead of crashing or hanging.
        for msg in ({"blueprint_id": "missing"}, {"blueprint_id": "synthetic"}):
            errors = []
            connection = SimpleNamespace(user=SimpleNamespace(is_admin=True), subscriptions={}, send_result=lambda *args: None, send_error=lambda *args, _errors=errors: _errors.append(args))
            if msg["blueprint_id"] == "synthetic":
                with patch.object(self.hass.data[DOMAIN][CONF_BLUEPRINTS]["synthetic"], "start_discovery", AsyncMock(return_value=None)):
                    handlers["websocket_blueprint_auto_discovery"](self.hass, connection, {"id": 1, **msg})
                    await self.hass.async_block_till_done(wait_background_tasks=True)
            else:
                handlers["websocket_blueprint_auto_discovery"](self.hass, connection, {"id": 1, **msg})
                await self.hass.async_block_till_done(wait_background_tasks=True)
            self.assertEqual(len(errors), 1)

        # copy_from_list skips configs with invalid blueprints.
        valid = await self.create()
        broken_data = self.draft()
        broken_data.update(id="9", blueprint="missing-bp", enabled=False)
        with self.assertLogs("custom_components.switch_manager", level="ERROR"):
            self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES]["9"] = ManagedSwitchConfig(self.hass, "missing-bp", "9", broken_data)
        copied = await self.call_legacy(handlers["websocket_copy_from_list"], {"blueprint_id": "synthetic"})
        self.assertEqual([item.id for item in copied["switches"]], [valid["config_id"]])

        # websocket_configs reads all configs under lock.
        all_configs = await async_read_all_configs(self.hass)
        self.assertIn(valid["config_id"], all_configs["configs"])
        self.assertIn(valid["config_id"], all_configs["revisions"])

        # websocket_run_action unloads its temporary Script and handles schema errors.
        unload_mock = AsyncMock()
        with patch("custom_components.switch_manager.connections.Script") as script_cls:
            script_cls.return_value = SimpleNamespace(async_run=AsyncMock(), async_unload=unload_mock)
            await self.call_legacy(handlers["websocket_run_action"], {"action": {"delay": {"milliseconds": 1}}})
            unload_mock.assert_awaited_once()
        bad_errors = []
        bad_conn = SimpleNamespace(user=SimpleNamespace(is_admin=True), context=lambda msg: None, send_result=lambda *args: None, send_error=lambda *args: bad_errors.append(args))
        handlers["websocket_run_action"](self.hass, bad_conn, {"id": 5, "action": {"not_a_valid_key": 1}})
        await self.hass.async_block_till_done(wait_background_tasks=True)
        self.assertEqual(bad_errors[0][1], "action_failed")

    async def test_runtime_waits_for_scripts_and_retains_previous_config_on_failed_start(self):
        # Slow script creation must complete before start() returns.
        gate = asyncio.Event()
        from custom_components.switch_manager.models import (
            ManagedSwitchConfigButtonAction,
        )
        real_make = ManagedSwitchConfigButtonAction._make_script

        async def slow_make(self_action, sequence):
            await gate.wait()
            return await real_make(self_action, sequence)

        draft = self.draft()
        draft["buttons"][0]["actions"][0]["sequence"] = [{"delay": {"milliseconds": 1}}]
        with patch.object(ManagedSwitchConfigButtonAction, "_make_script", slow_make), patch(
            "custom_components.switch_manager.models.create_event_listeners", AsyncMock(return_value=[])
        ) as listen_mock:
            cfg = ManagedSwitchConfig(self.hass, self.hass.data[DOMAIN][CONF_BLUEPRINTS]["synthetic"], "10", draft)
            start_task = asyncio.create_task(cfg.start())
            await asyncio.sleep(0)
            self.assertFalse(start_task.done())
            listen_mock.assert_not_awaited()
            gate.set()
            await start_task
            self.assertIsNotNone(cfg.buttons[0].actions[0].script)
            listen_mock.assert_awaited_once()
            cfg.unload()

        # A failed startup must leave the previous configuration in place.
        initial = await self.create()
        old_runtime = self.hass.data[DOMAIN][CONF_MANAGED_SWITCHES][initial["config_id"]]
        updated = self.draft()
        updated["id"] = initial["config_id"]
        updated["name"] = "Start fails"
        with patch.object(old_runtime, "unload", wraps=old_runtime.unload) as old_unload, patch.object(
            ManagedSwitchConfig, "start", AsyncMock(side_effect=RuntimeError("boom"))
        ):
            with self.assertRaisesRegex(ValueError, "activation_failed"):
                await async_save_config(self.hass, updated, None, initial["revision"])
            old_unload.assert_not_called()
        self.assertEqual(await async_read_config(self.hass, initial["config_id"]), initial)
