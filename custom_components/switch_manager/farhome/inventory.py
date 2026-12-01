"""Join HA registries with explicit associations; ambiguous matches stay visible."""
from __future__ import annotations

from collections import Counter
from copy import deepcopy

from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from ..const import CONF_BLUEPRINTS, CONF_MANAGED_SWITCHES, DOMAIN
from .types import config_snapshot, revision
from .zigbee2mqtt import action_values, async_definitions, has_actions, resolve_image

CLICK_GESTURES = {"single", "double", "hold"}
# Known matches only. Identical action names on an unknown model are not enough.
EVENT_BLUEPRINTS = {
    "TS0041": ("zigbee2mqtt-tuya-1-gang-remote", "gestures", CLICK_GESTURES, "zigbee2mqtt/+/action"),
    "TS0042": ("zigbee2mqtt-tuya-2-buttons-remote", "model", {
        f"{button}_{gesture}" for button in (1, 2) for gesture in CLICK_GESTURES
    }, "zigbee2mqtt/+/action"),
    "ZG-101ZL": ("zigbee2mqtt-tuya-1-gang-remote", "gestures", CLICK_GESTURES, "zigbee2mqtt/+/action"),
    "SH-SC07": ("zigbee2mqtt-tuya-round-button-switch", "gestures", CLICK_GESTURES, "zigbee2mqtt/+/action"),
    "ZBMINIR2": ("zigbee2mqtt-sonoff-mini", "model", {"toggle"}, "zigbee2mqtt/+/action"),
    "E2489": ("zigbee2mqtt-ikea-e2489", "model", {
        "on", "off", "brightness_move_up", "brightness_move_down", "brightness_stop",
    }, "zigbee2mqtt/+/action"),
    "E2490": ("zigbee2mqtt-ikea-e2490", "model", {
        "on", "off", "brightness_move_to_level",
    }, "zigbee2mqtt/+"),
}

MATTER_BLUEPRINTS = {
    ("ikea of sweden", "bilresa scroll wheel"): "matter-ikea-bilresa-scroll-wheel",
    ("ikea of sweden", "bilresa dual button"): "matter-ikea-bilresa-dual-button",
}


def _device_topic(item):
    return f"{item['base_topic']}/{item['friendly_name']}"


def _is_matter_device(device):
    return any(
        isinstance(pair, (list, tuple)) and len(pair) >= 2 and pair[0] == "matter"
        for pair in (device.get("identifiers") or [])
    )


def _catalog_profile(blueprints, key, topic_format, device_topic, mode=None):
    blueprint = blueprints.get(key)
    if not blueprint or not blueprint.is_zigbee2mqtt or blueprint.mqtt_topic_format != topic_format:
        return None
    profile = {"id": key, "name": blueprint.name}
    if mode:
        profile["mode"] = mode
    if device_topic:
        identifier = device_topic + topic_format.partition("/+")[2]
        if len(identifier) <= 1024:
            profile["identifier"] = identifier
    return profile


def _matter_profile(blueprints, key, device_id):
    blueprint = blueprints.get(key)
    if (
        not blueprint
        or not getattr(blueprint, "is_event_entity", False)
        or getattr(blueprint, "identifier_key", None) != "device_id"
    ):
        return None
    profile = {"id": key, "name": blueprint.name, "reason": "model"}
    if isinstance(device_id, str) and device_id.strip() and len(device_id) <= 1024:
        profile["identifier"] = device_id
    return profile


def _matter_blueprint_suggestion(device, has_event_entity, blueprints):
    if not has_event_entity or not _is_matter_device(device):
        return None
    manufacturer = device.get("manufacturer")
    model = device.get("model")
    if not isinstance(manufacturer, str) or not isinstance(model, str):
        return None
    key = MATTER_BLUEPRINTS.get((manufacturer.strip().casefold(), model.strip().casefold()))
    if not key:
        return None
    return _matter_profile(blueprints, key, device.get("id"))


def _blueprint_suggestion(device, items, has_event_entity, blueprints, shared_topics):
    if not items:
        return _matter_blueprint_suggestion(device, has_event_entity, blueprints)
    if len(items) != 1:
        return None
    item = items[0]
    topic = _device_topic(item)
    if (topic in shared_topics or not item["base_topic"].strip() or not item["friendly_name"].strip()
            or any(char in topic for char in "+#\0\r\n")):
        topic = None
    definition = item["definition"]
    model = definition.get("model")
    if not isinstance(model, str):
        return None
    model = model.upper()
    mode = item.get("operation_mode")
    mode_unknown = mode in (None, "unknown", "unavailable")
    actions = action_values(definition)
    event_topic = "zigbee2mqtt/+/action"
    if model == "ZG-101ZD":
        event = None
        command = None
        if CLICK_GESTURES | {"rotate_left", "rotate_right"} <= actions:
            event = _catalog_profile(blueprints, "zigbee2mqtt-moes-zg-101zd-event", event_topic, topic, "event")
        if actions:
            command = _catalog_profile(blueprints, "zigbee2mqtt-moes-zg-101zd", "zigbee2mqtt/+", topic, "command")
        if mode_unknown:
            if not (event or command):
                return None
            hint = {**(event or command), "reason": "mode_unknown"}
            if event and command:
                hint["alternative"] = command
            return hint
        if mode == "event":
            profile = event
        elif mode in ("command", "command_mode", "color_temperature"):
            profile = command
        else:
            return None
        return {**profile, "reason": "mode", "mode": mode} if profile else None

    match = EVENT_BLUEPRINTS.get(model)
    if not match:
        return None
    key, reason, required, topic_format = match
    if not required <= actions:
        return None
    if model == "ZG-101ZL" and mode != "event":
        if not mode_unknown:
            return None
        profile = _catalog_profile(blueprints, key, topic_format, topic, "event")
        return {**profile, "reason": "mode_unknown"} if profile else None
    profile = _catalog_profile(blueprints, key, topic_format, topic)
    return {**profile, "reason": reason} if profile else None


def _definitions_for(device, definitions):
    identifiers = {
        (pair[0], pair[1].lower())
        for pair in (device.get("identifiers") or [])
        if isinstance(pair, (list, tuple)) and len(pair) >= 2 and isinstance(pair[1], str)
    }
    return [item for item in definitions if ("mqtt", f"zigbee2mqtt_{item['ieee_address']}") in identifiers]


def build_inventory(areas, devices, entities, configs, metadata, definitions, *, blueprints=None):
    devices_by_id = {device["id"]: device for device in devices}
    entity_devices = {entity["entity_id"]: entity.get("device_id") for entity in entities}
    event_devices = {
        entity.get("device_id")
        for entity in entities
        if isinstance(entity.get("entity_id"), str)
        and entity["entity_id"].startswith("event.")
        and entity.get("device_id")
    }
    matches = {device["id"]: _definitions_for(device, definitions) for device in devices}
    definition_topics = Counter(_device_topic(item) for item in definitions)
    matched_topics = Counter(_device_topic(item) for items in matches.values() for item in items)
    shared_topics = {topic for topic, count in (definition_topics | matched_topics).items() if count > 1}
    bound = {device["id"]: [] for device in devices}
    unassociated = []
    bindings = metadata.get("bindings", {})
    for config_id, config in configs.items():
        binding = bindings.get(config_id)
        reason = "unresolved"
        candidates = []
        if binding:
            candidate = binding.get("device_id")
            if candidate in devices_by_id:
                candidates = [candidate]
            else:
                reason = "missing_device"
        else:
            blueprint = config.get("blueprint") if isinstance(config.get("blueprint"), dict) else {}
            identifier = config.get("identifier")
            if blueprint.get("is_event_entity"):
                if blueprint.get("identifier_key") == "device_id":
                    candidates = [identifier] if isinstance(identifier, str) and identifier in devices_by_id else []
                else:
                    candidate = entity_devices.get(identifier) if isinstance(identifier, str) else None
                    candidates = [candidate] if candidate in devices_by_id else []
            elif blueprint.get("is_zigbee2mqtt"):
                topic_format = blueprint.get("mqtt_topic_format") or ""
                suffix = topic_format.partition("/+")[2] if "/+" in topic_format else "/action"
                candidates = [device_id for device_id, items in matches.items() if any(identifier == f"{_device_topic(item)}{suffix}" for item in items)]
        if len(candidates) == 1:
            bound[candidates[0]].append(config_id)
        else:
            unassociated.append({"config_id": config_id, "name": config.get("name", config_id), "reason": "ambiguous" if candidates else reason})
    controllers = []
    for device in devices:
        device_id = device["id"]
        meta = metadata.get("controllers", {}).get(device_id, {})
        items = matches[device_id]
        has_event_entity = device_id in event_devices
        has_matter_events = has_event_entity and _is_matter_device(device)
        if not bound[device_id] and not meta and not has_matter_events and not any(has_actions(item.get("definition")) for item in items):
            continue
        definition = items[0].get("definition") if len(items) == 1 else None
        blueprint = None
        blueprint_ids = {configs[key].get("blueprint", {}).get("id") for key in bound[device_id] if isinstance(configs[key].get("blueprint"), dict)}
        if len(blueprint_ids) == 1 and bound[device_id]:
            blueprint = configs[bound[device_id][0]].get("blueprint")
        verified = any(bindings.get(key, {}).get("verified") and isinstance(configs[key].get("blueprint"), dict) and configs[key].get("valid_blueprint", True) and not configs[key].get("is_mismatch") for key in bound[device_id])
        controllers.append({
            "device_id": device_id, "name": device.get("name_by_user") or device.get("name") or device_id,
            "area_id": device.get("area_id"), "manufacturer": (definition or {}).get("vendor") or device.get("manufacturer") or "",
            "model": (definition or {}).get("model") or device.get("model") or "",
            "config_ids": sorted(bound[device_id]),
            "management": "external" if meta.get("management") == "external" else ("farhome" if bound[device_id] else "unknown"),
            "compatibility": "verified" if verified else "unverified",
            "blueprint_suggestion": _blueprint_suggestion(device, items, has_event_entity, blueprints or {}, shared_topics),
            "external_automations": deepcopy(meta.get("external_automations", [])),
            "image": resolve_image(definition, blueprint, items[0].get("icon") if len(items) == 1 else None),
        })
    result = {"areas": deepcopy(areas), "controllers": controllers, "unassociated_configs": unassociated, "warnings": []}
    result["revision"] = revision({"metadata": metadata, "configs": configs, "controllers": controllers, "areas": areas})
    return result


async def async_snapshot(hass):
    areas = [{"id": area.id, "name": area.name} for area in ar.async_get(hass).async_list_areas()]
    devices = [{"id": device.id, "name": device.name, "name_by_user": device.name_by_user, "manufacturer": device.manufacturer, "model": device.model, "area_id": device.area_id, "identifiers": sorted(device.identifiers)} for device in dr.async_get(hass).devices.values()]
    entity_registry = er.async_get(hass)
    entities = [{"entity_id": entity.entity_id, "device_id": entity.device_id} for entity in entity_registry.entities.values()]
    store = hass.data[DOMAIN]["farhome"]
    configs = {str(key): config_snapshot(value) for key, value in hass.data[DOMAIN][CONF_MANAGED_SWITCHES].items()}
    definitions, warnings = await async_definitions(hass)
    for item in definitions:
        if str(item["definition"].get("model") or "").upper() in ("ZG-101ZD", "ZG-101ZL"):
            entity_id = entity_registry.async_get_entity_id(
                "select", "mqtt", f"{item['ieee_address']}_operation_mode_zigbee2mqtt"
            )
            state = hass.states.get(entity_id) if entity_id else None
            item["operation_mode"] = state.state if state else None
    result = build_inventory(
        areas, devices, entities, configs, store.snapshot(), definitions,
        blueprints=hass.data[DOMAIN].get(CONF_BLUEPRINTS, {}),
    )
    result["metadata_revision"] = store.revision
    result["metadata"] = store.snapshot()
    result["warnings"].extend(warnings)
    result["available_devices"] = [{key: value for key, value in device.items() if key != "identifiers"} for device in devices]
    return result
