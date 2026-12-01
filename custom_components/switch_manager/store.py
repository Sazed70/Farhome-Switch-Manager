# Farhome modifications 2026-11-06: persist validated snapshots before replacing runtime data.
from __future__ import annotations

import json
from copy import deepcopy

import attr
from homeassistant.core import CoreState
from homeassistant.helpers.storage import Store

STORAGE_VERSION = 1
STORAGE_ID = "switch_manager"


class ConfirmedStore(Store):
    """Confirm writes that Home Assistant's Store may only log or defer."""

    async def async_save(self, data):
        if self.hass.state is CoreState.stopping:
            raise OSError("Cannot persist Switch Manager data while Home Assistant is stopping")
        await super().async_save(data)
        if await self.async_load() != data:
            raise OSError("Switch Manager storage did not persist the requested data")


@attr.s
class SwitchManagerStoreData:
    version = attr.ib(type=str, default="0")
    managed_switches = attr.ib(type=dict, factory=dict)

    @classmethod
    def from_dict(cls, data):
        return cls(**data)

    def asdict(self):
        return attr.asdict(self)

class SwitchManagerStore:
    
    def __init__(self, hass):
        self.store = ConfirmedStore(hass, STORAGE_VERSION, STORAGE_ID, atomic_writes=True)
        
        self.data = None

    async def load(self):
        stored = await self.store.async_load()
        if stored:
            self.data = SwitchManagerStoreData.from_dict(stored)
            
        if self.data is None:
            candidate = SwitchManagerStoreData()
            await self.store.async_save(candidate.asdict())
            self.data = candidate

    async def get_managed_switches(self):
        return self.data.managed_switches

    def compare_version(self, version):
        return self.data.version == str(version)

    async def update_version(self, version):
        candidate = self.plain_data()
        candidate['version'] = str(version)
        await self.store.async_save(candidate)
        self.data = SwitchManagerStoreData.from_dict(candidate)

    def asdict(self):
        return self.data.asdict()

    def get_available_id( self ) -> str:
        ids = [int(key) for key in self.data.managed_switches if str(key).isdigit()]
        return str(max(ids, default=-1) + 1)

    def plain_data(self):
        """Take a persistence snapshot without retaining runtime script references."""
        return json.loads(json.dumps(self.asdict(), default=lambda value: value.as_dict()))

    def plain_config(self, config_id: str) -> dict:
        """Return a plain dict snapshot for one managed switch without serializing all configs."""
        raw = self.data.managed_switches.get(str(config_id))
        if raw is None:
            return {}
        data = raw.asdict() if hasattr(raw, 'asdict') else raw
        return json.loads(json.dumps(data, default=lambda value: value.as_dict()))

    async def async_write_config(self, config_id, config):
        """Persist before replacing the in-memory store; callers serialize writes."""
        candidate = self.plain_data()
        fields = ('name', 'enabled', 'blueprint', 'identifier', 'variables', 'rotate', 'buttons')
        saved = {key: deepcopy(config[key]) for key in fields}
        if 'gesture_signatures' in config:
            saved['gesture_signatures'] = deepcopy(config['gesture_signatures'])
        candidate['managed_switches'][str(config_id)] = saved
        await self.store.async_save(candidate)
        self.data = SwitchManagerStoreData.from_dict(candidate)

    async def async_delete_config(self, config_id):
        candidate = self.plain_data()
        candidate['managed_switches'].pop(str(config_id), None)
        await self.store.async_save(candidate)
        self.data = SwitchManagerStoreData.from_dict(candidate)
