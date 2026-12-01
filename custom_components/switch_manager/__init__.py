# Farhome modifications 2026-11-06: load separate metadata and administrative APIs.
from __future__ import annotations

import asyncio

import voluptuous as vol
from homeassistant.config import format_schema_error
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.service import async_register_admin_service
from homeassistant.helpers.typing import ConfigType

from . import models
from .connections import async_setup_connections
from .const import (
    CONF_BLUEPRINTS,
    CONF_MANAGED_SWITCHES,
    CONF_STORE,
    CONF_SWITCH_CONFIGS,
    DOMAIN,
    LOGGER,
)
from .farhome import async_setup_farhome
from .farhome.websocket import async_setup_websocket as async_setup_farhome_websocket
from .helpers import (
    VERSION,
    _get_switch_config,
    check_blueprints_folder_exists,
    deploy_blueprints,
    load_blueprints,
)
from .schema import (
    BLUEPRINT_EVENT_SCHEMA,
    BLUEPRINT_MQTT_SCHEMA,
    SERVICE_SET_VARIABLES_SCHEMA,
)
from .store import SwitchManagerStore
from .view import async_bind_blueprint_images, async_remove_view, async_setup_view


async def async_setup( hass: HomeAssistant, config: ConfigType ):
    """Set up is called when Home Assistant is loading our component."""
    
    hass.data.setdefault(DOMAIN, {})

    hass.data[DOMAIN] = {
        CONF_BLUEPRINTS: {},
        CONF_SWITCH_CONFIGS: {},
        CONF_MANAGED_SWITCHES: {},
        CONF_STORE: SwitchManagerStore(hass)
    }
    # Init hass storage
    await hass.data[DOMAIN][CONF_STORE].load()

    is_dev = config.get(DOMAIN, {}).get('dev', False)
    if is_dev:
        LOGGER.warning('In Developer Mode')

    await async_migrate( hass, is_dev )
    
    async def reload_all( call ):
        domain_data = hass.data[DOMAIN]
        async with domain_data['farhome'].config_lock:
            if domain_data.get('entry_unloaded'):
                return
            blueprints = await _load_blueprint_catalog(hass)
            await domain_data[CONF_STORE].load()
            previous_switches = domain_data[CONF_MANAGED_SWITCHES]
            await asyncio.gather(*(switch.async_deactivate(unload=True) for switch in previous_switches.values()))
            domain_data[CONF_BLUEPRINTS] = blueprints
            domain_data[CONF_MANAGED_SWITCHES] = {}
            domain_data.pop('farhome_z2m_cache', None)
            await _init_switch_configs(hass, previous_switches)
            await async_bind_blueprint_images(hass)

    @callback
    def switch_merge_variables( call ):
        switch = _get_switch_config(hass, str(call.data.get('switch_id')))
        if not switch:
            raise ValueError(f"Switch id {call.data.get('switch_id')} does not exist")
        switch.mergeVariables( call.data.get('variables') )

    hass.data[DOMAIN][CONF_BLUEPRINTS] = await _load_blueprint_catalog(hass)
    await _init_switch_configs(hass)

    await async_setup_farhome(hass)

    async_register_admin_service(hass, DOMAIN, 'reload', reload_all)
    async_register_admin_service(hass, DOMAIN, 'set_variables', switch_merge_variables, SERVICE_SET_VARIABLES_SCHEMA)

    # Return boolean to indicate that initialization was successful.
    return True

async def async_setup_entry( hass, config_entry ):
    await async_setup_view(hass)
    await async_setup_connections( hass )
    await async_setup_farhome_websocket(hass)
    domain_data = hass.data[DOMAIN]
    if domain_data.get('entry_unloaded'):
        async with domain_data['farhome'].config_lock:
            await _init_switch_configs(hass)
            domain_data.pop('entry_unloaded', None)

    return True

async def async_unload_entry( hass: HomeAssistant, config_entry ):
    """Unload a config entry."""
    # Leaving the panel behind makes the next setup fail with "Overwriting panel"
    async_remove_view( hass )
    domain_data = hass.data.get(DOMAIN, {})
    farhome = domain_data.get('farhome')
    async def _unload_switches():
        switches = domain_data.get(CONF_MANAGED_SWITCHES, {})
        await asyncio.gather(*(switch.async_deactivate(unload=True) for switch in switches.values()))
        domain_data[CONF_MANAGED_SWITCHES] = {}
        domain_data['entry_unloaded'] = True

    if farhome is not None:
        async with farhome.config_lock:
            await _unload_switches()
    else:
        await _unload_switches()
    return True

async def async_migrate( hass, in_dev ):
    store = hass.data[DOMAIN][CONF_STORE]

    version_update = not store.compare_version( VERSION )
    if in_dev or version_update or not await check_blueprints_folder_exists( hass ):
        LOGGER.debug('Migrating blueprints')
        await deploy_blueprints( hass )
        if version_update:
            await store.update_version( VERSION )

async def _load_blueprint_catalog(hass: HomeAssistant):
    blueprints = {}
    for config in await load_blueprints(hass):
        try:
            c_validated = BLUEPRINT_MQTT_SCHEMA(config.get('data')) if config.get('data').get('event_type') == 'mqtt' else BLUEPRINT_EVENT_SCHEMA(config.get('data'))
        except vol.Invalid as ex:
            LOGGER.error(format_schema_error(hass, ex, f"{DOMAIN} {CONF_BLUEPRINTS}({config.get('id')})", config))
            continue
        if len(c_validated.get('buttons')) == 1:
            button = c_validated.get('buttons')[0]
            if button.get('x') or button.get('y') or button.get('width') or button.get('height') or button.get('d'):
                LOGGER.error(f"{DOMAIN} {CONF_BLUEPRINTS}({config.get('id')}) Single button blueprints should not have x, y, width, height or d")
                continue
        blueprints[config.get('id')] = models.Blueprint(hass, config.get('id'), c_validated, config.get('has_image'))
    return blueprints


async def _init_switch_configs(hass: HomeAssistant, previous_switches=None):
    domain_data = hass.data[DOMAIN]
    switches = await domain_data[CONF_STORE].get_managed_switches()
    for switch_id, config in switches.items():
        try:
            blueprint_id = config['blueprint']
            blueprint = domain_data[CONF_BLUEPRINTS].get(blueprint_id, blueprint_id)
            previous = previous_switches.get(switch_id) if previous_switches else None
            if 'gesture_signatures' not in config and previous and getattr(previous.blueprint, 'id', None) == blueprint_id:
                config = {**config, 'gesture_signatures': previous.source_gesture_signatures}
            switch = models.ManagedSwitchConfig(hass, blueprint, switch_id, config)
        except (AttributeError, IndexError, KeyError, TypeError, ValueError):
            LOGGER.exception("Cannot load switch %s", switch_id)
            continue
        domain_data[CONF_MANAGED_SWITCHES][switch.id] = switch
        try:
            await switch.start()
        except Exception:  # noqa: BLE001 - one listener failure must not stop other controllers.
            LOGGER.exception("Cannot start switch %s", switch_id)
            switch.setEnabled(False)
            switch.unload()
            switch._setError("Unable to start the switch listener")

        if switch.is_mismatch:
            ir.async_create_issue(
                    hass,
                    domain=DOMAIN,
                    issue_id=f"switch_{switch_id}_mismatch",
                    is_persistent=False,
                    is_fixable=False,
                    learn_more_url=f"/switch_manager/edit/{switch_id}",
                    severity=ir.IssueSeverity.ERROR,
                    translation_key="mismatch",
                    translation_placeholders={
                        'name': switch.name
                    }
                )
