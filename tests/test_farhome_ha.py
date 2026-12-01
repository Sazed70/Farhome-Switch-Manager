import json
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from homeassistant.core import Context, CoreState, HomeAssistant
from homeassistant.exceptions import Unauthorized
from homeassistant.util.file import WriteError

from custom_components.switch_manager import (
    async_setup,
    async_setup_entry,
    async_unload_entry,
)
from custom_components.switch_manager.const import (
    CONF_BLUEPRINTS,
    CONF_MANAGED_SWITCHES,
    CONF_STORE,
    DOMAIN,
)
from custom_components.switch_manager.farhome.store import FarhomeStore
from custom_components.switch_manager.farhome.types import config_snapshot, revision
from custom_components.switch_manager.farhome.websocket import (
    websocket_metadata,
    websocket_snapshot,
)
from custom_components.switch_manager.models import Blueprint


class HomeAssistantBoundaryTests(unittest.IsolatedAsyncioTestCase):
    async def test_metadata_write_error_keeps_durable_revision(self):
        with tempfile.TemporaryDirectory() as path:
            hass = HomeAssistant(path)
            try:
                store = FarhomeStore(hass)
                previous = await store.async_update(store.revision, {"controllers": {"desk": {"manual": True}}})
                with (
                    patch.object(store.storage, '_async_write_data', AsyncMock(side_effect=WriteError('disk full'))),
                    self.assertRaises(OSError),
                ):
                    await store.async_update(previous, {"controllers": {"desk": None}})
                self.assertEqual(store.revision, previous)
                reloaded = FarhomeStore(hass)
                await reloaded.async_load()
                self.assertEqual(reloaded.revision, previous)
            finally:
                await hass.async_stop(force=True)

    async def test_metadata_write_cannot_succeed_when_core_defers_to_shutdown(self):
        with tempfile.TemporaryDirectory() as path:
            hass = HomeAssistant(path)
            try:
                store = FarhomeStore(hass)
                previous = store.revision
                hass.state = CoreState.stopping
                with self.assertRaises(OSError):
                    await store.async_update(previous, {"controllers": {"desk": {"manual": True}}})
                self.assertEqual(store.revision, previous)
                reloaded = FarhomeStore(hass)
                await reloaded.async_load()
                self.assertEqual(reloaded.revision, previous)
            finally:
                hass.state = CoreState.not_running
                await hass.async_stop(force=True)

    async def async_setup_catalog(self, root):
        hass = HomeAssistant(root)
        self.addAsyncCleanup(hass.async_stop, force=True)
        folder = Path(hass.config.path('blueprints', DOMAIN))
        folder.mkdir(parents=True)
        (folder / 'valid.yaml').write_text(
            'name: Valid\nservice: Test\nevent_type: test_press\nidentifier_key: key\n'
            'buttons:\n  - actions:\n      - title: single\n',
            encoding='utf-8',
        )
        with patch('custom_components.switch_manager.async_migrate', AsyncMock()):
            await async_setup(hass, {})
        self.enterContext(patch('custom_components.switch_manager.async_bind_blueprint_images', AsyncMock()))
        return hass, folder

    async def async_start_catalog_controller(self, hass):
        data = {'name': 'Desk', 'enabled': True, 'blueprint': 'valid',
                'identifier': 'desk', 'variables': {}, 'rotate': 0,
                'buttons': [{'actions': [{'mode': 'single', 'sequence': []}]}]}
        await hass.data[DOMAIN][CONF_STORE].async_write_config('0', data)
        await hass.services.async_call(DOMAIN, 'reload', blocking=True)

    async def test_reload_skips_invalid_blueprints_and_keeps_valid_controller(self):
        with tempfile.TemporaryDirectory() as path:
            hass, folder = await self.async_setup_catalog(path)
            await self.async_start_catalog_controller(hass)
            (folder / 'bad-yaml.yaml').write_text('buttons: [', encoding='utf-8')
            (folder / 'bad-root.yaml').write_text('- wrong type\n', encoding='utf-8')
            with self.assertLogs('custom_components.switch_manager', level='ERROR') as logs:
                await hass.services.async_call(DOMAIN, 'reload', blocking=True)
            self.assertTrue(any('bad-yaml' in message for message in logs.output))
            self.assertTrue(any('bad-root' in message for message in logs.output))
            self.assertEqual(set(hass.data[DOMAIN][CONF_BLUEPRINTS]), {'valid'})
            self.assertTrue(hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['0'].enabled)
            self.assertEqual(hass.bus.async_listeners()['test_press'], 1)

    async def test_catalog_read_failure_keeps_previous_listener(self):
        with tempfile.TemporaryDirectory() as path:
            hass, folder = await self.async_setup_catalog(path)
            await self.async_start_catalog_controller(hass)
            previous = hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['0']
            folder.rename(folder.with_name('catalog-offline'))
            with self.assertRaises(FileNotFoundError):
                await hass.services.async_call(DOMAIN, 'reload', blocking=True)
            self.assertIs(hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['0'], previous)
            self.assertEqual(hass.bus.async_listeners()['test_press'], 1)

    async def test_reload_after_unload_does_not_restart_controller(self):
        with tempfile.TemporaryDirectory() as path:
            hass, _ = await self.async_setup_catalog(path)
            await self.async_start_catalog_controller(hass)
            with patch('custom_components.switch_manager.async_remove_view'):
                await async_unload_entry(hass, SimpleNamespace())
            await hass.services.async_call(DOMAIN, 'reload', blocking=True)
            self.assertEqual(hass.data[DOMAIN][CONF_MANAGED_SWITCHES], {})
            self.assertNotIn('test_press', hass.bus.async_listeners())

    async def test_administrative_services_check_user_context(self):
        with tempfile.TemporaryDirectory() as path:
            hass, _ = await self.async_setup_catalog(path)
            hass.auth = SimpleNamespace(async_get_user=AsyncMock(
                side_effect=lambda user_id: SimpleNamespace(is_admin=user_id == 'admin')
            ))
            runtime = SimpleNamespace(variables={}, mergeVariables=lambda values: runtime.variables.update(values))
            hass.data[DOMAIN][CONF_MANAGED_SWITCHES]['0'] = runtime
            data = {'switch_id': '0', 'variables': {'desired': 1}}
            for service, service_data in [('set_variables', data), ('reload', {})]:
                with self.subTest(service=service), self.assertRaises(Unauthorized):
                    await hass.services.async_call(
                        DOMAIN, service, service_data, blocking=True, context=Context(user_id='user')
                    )
            self.assertEqual(runtime.variables, {})
            await hass.services.async_call(DOMAIN, 'set_variables', data, blocking=True, context=Context(user_id='admin'))
            await hass.services.async_call(DOMAIN, 'set_variables', {**data, 'variables': {'internal': True}}, blocking=True)
            self.assertEqual(runtime.variables, {'desired': 1, 'internal': True})

    async def test_real_homeassistant_storage_survives_reload(self):
        with tempfile.TemporaryDirectory() as path:
            hass = HomeAssistant(path)
            try:
                store = FarhomeStore(hass)
                await store.async_load()
                await store.async_update(store.revision, {"controllers": {"synthetic": {"manual": True}}})
                reloaded = FarhomeStore(hass)
                await reloaded.async_load()
                self.assertTrue(reloaded.snapshot()["controllers"]["synthetic"]["manual"])
            finally:
                await hass.async_stop(force=True)

    async def test_real_blueprint_snapshot_is_plain_json(self):
        with tempfile.TemporaryDirectory() as path:
            hass = HomeAssistant(path)
            blueprint = Blueprint(hass, "synthetic", {"name": "Synthetic", "service": "Zigbee2MQTT", "event_type": "mqtt", "mqtt_topic_format": "zigbee2mqtt/+/action", "conditions": [], "buttons": [{"actions": [{"title": "single", "conditions": []}]}]}, False)
            config = SimpleNamespace(id="0", name="Synthetic", enabled=False, identifier="z2m/desk/action", rotate=0, variables=None, blueprint=blueprint, valid_blueprint=True, is_mismatch=False, _error=None, buttons=[])
            try:
                data = config_snapshot(config)
                self.assertEqual(json.loads(json.dumps(data))["blueprint"]["buttons"][0]["actions"][0]["title"], "single")
                self.assertEqual(len(revision(data)), 64)
            finally:
                await hass.async_stop(force=True)

    async def test_non_admin_denied_before_registry_or_storage_access(self):
        for handler in (websocket_snapshot, websocket_metadata):
            errors = []
            connection = SimpleNamespace(user=SimpleNamespace(is_admin=False), send_error=lambda *args, _errors=errors: _errors.append(args))
            with self.assertRaises(Unauthorized):
                handler(SimpleNamespace(), connection, {"id": 7, "type": "synthetic"})
            self.assertEqual(errors, [])

    async def test_unload_and_setup_entry_restores_switches(self):
        with tempfile.TemporaryDirectory() as path:
            hass = HomeAssistant(path)
            try:
                fake_switch = SimpleNamespace(unload=lambda: None)
                hass.data[DOMAIN] = {
                    CONF_STORE: SimpleNamespace(get_managed_switches=AsyncMock(return_value={})),
                    CONF_MANAGED_SWITCHES: {"0": fake_switch},
                    "farhome": FarhomeStore(hass),
                }
                with patch("custom_components.switch_manager.async_remove_view"), patch(
                    "custom_components.switch_manager.async_setup_view", AsyncMock()
                ), patch("custom_components.switch_manager.async_setup_connections", AsyncMock()), patch(
                    "custom_components.switch_manager.async_setup_farhome_websocket", AsyncMock()
                ), patch("custom_components.switch_manager._init_switch_configs", AsyncMock()) as init_mock:
                    self.assertTrue(await async_unload_entry(hass, SimpleNamespace()))
                    self.assertEqual(hass.data[DOMAIN][CONF_MANAGED_SWITCHES], {})
                    self.assertTrue(await async_setup_entry(hass, SimpleNamespace()))
                    init_mock.assert_awaited_once_with(hass)
            finally:
                await hass.async_stop(force=True)

    async def test_z2m_discovery_debounces_early_and_event_entity_skips_other_devices(self):
        import time
        from unittest.mock import patch

        from custom_components.switch_manager.models import (
            async_discover_zigbee2mqtt_instances,
            format_event_entity_state,
        )

        async def fake_subscribe(hass, topic, callback):
            if topic.startswith("+/bridge"):
                callback(SimpleNamespace(topic="z2m/bridge/state"))
            return lambda: None

        start = time.monotonic()
        with patch("custom_components.switch_manager.models.mqtt_subscribe", fake_subscribe):
            found = await async_discover_zigbee2mqtt_instances(SimpleNamespace(), timeout=1.5, quiet=0.05)
        self.assertEqual(found, ["z2m"])
        self.assertLess(time.monotonic() - start, 0.5)

        fake_er = SimpleNamespace(
            async_get=lambda entity_id: SimpleNamespace(device_id="other_device"),
            async_entries_for_device=lambda *args, **kwargs: (_ for _ in ()).throw(AssertionError("must not enumerate siblings")),
        )
        event = SimpleNamespace(data={
            "new_state": SimpleNamespace(entity_id="event.button", state="2026-11-23T00:00:00+00:00", attributes={"event_type": "press"}),
            "old_state": SimpleNamespace(entity_id="event.button", state="2026-11-22T00:00:00+00:00", attributes={}),
        })
        with patch("custom_components.switch_manager.models.er.async_get", return_value=fake_er):
            self.assertIsNone(format_event_entity_state(SimpleNamespace(), event, expected_device_id="my_device"))
