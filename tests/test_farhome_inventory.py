import unittest
from copy import deepcopy
from types import SimpleNamespace

from custom_components.switch_manager.farhome.inventory import build_inventory
from tests.fixtures import registry_fixture, switch_config


class InventoryTests(unittest.TestCase):
    def snapshot(self, *, configs=None, metadata=None, devices=None, definitions=None):
        areas, registered, z2m = registry_fixture()
        return build_inventory(areas, devices if devices is not None else registered, [], configs or {}, metadata or {"controllers": {}, "bindings": {}}, definitions if definitions is not None else z2m)

    def test_inventory_keeps_empty_areas_and_unassociated_configs(self):
        result = self.snapshot(configs={"9": switch_config("9", "missing/topic/action")})
        self.assertEqual([a["id"] for a in result["areas"]], ["room", "empty"])
        self.assertEqual([d["device_id"] for d in result["controllers"]], ["knob"])
        self.assertEqual(result["unassociated_configs"][0]["config_id"], "9")
        self.assertEqual(result["unassociated_configs"][0]["reason"], "unresolved")

    def test_manual_device_without_blueprint_is_not_executable(self):
        result = self.snapshot(metadata={"controllers": {"thermometer": {"manual": True}}, "bindings": {}})
        device = next(d for d in result["controllers"] if d["device_id"] == "thermometer")
        self.assertEqual(device["compatibility"], "unverified")
        self.assertEqual(device["config_ids"], [])
        self.assertEqual(device["management"], "unknown")

    def test_controller_deduplicates_multiple_configs(self):
        result = self.snapshot(configs={"0": switch_config("0"), "1": switch_config("1")})
        self.assertEqual(len(result["controllers"]), 1)
        self.assertEqual(result["controllers"][0]["config_ids"], ["0", "1"])
        self.assertEqual(result["controllers"][0]["model"], "ZG-101ZD")

    def test_ambiguous_mqtt_identifier_is_not_bound(self):
        _, devices, _ = registry_fixture()
        duplicate = deepcopy(devices[0])
        duplicate["id"] = "second-knob"
        result = self.snapshot(devices=devices + [duplicate], configs={"0": switch_config()})
        self.assertTrue(all(not d["config_ids"] for d in result["controllers"]))
        self.assertEqual(result["unassociated_configs"][0]["reason"], "ambiguous")

    def test_readded_device_leaves_stale_binding_visible(self):
        result = self.snapshot(configs={"0": switch_config()}, metadata={"controllers": {}, "bindings": {"0": {"device_id": "removed-device", "verified": True}}})
        self.assertEqual(result["unassociated_configs"][0]["reason"], "missing_device")
        self.assertEqual(result["controllers"][0]["config_ids"], [])

    def test_other_mqtt_base_is_not_inferred_from_friendly_name(self):
        result = self.snapshot(configs={"0": switch_config(identifier="other/desk/action")})
        self.assertEqual(result["unassociated_configs"][0]["reason"], "unresolved")

    def test_external_management_is_separate_from_compatibility(self):
        result = self.snapshot(metadata={"controllers": {"knob": {"management": "external", "external_automations": ["automation.synthetic"]}}, "bindings": {}})
        self.assertEqual(result["controllers"][0]["management"], "external")
        self.assertEqual(result["controllers"][0]["compatibility"], "unverified")

    def test_no_battery_based_controller_detection(self):
        self.assertEqual(self.snapshot(definitions=[])["controllers"], [])

    def test_ieee_address_case_does_not_hide_controller(self):
        _, devices, definitions = registry_fixture()
        devices[0]["identifiers"] = [["mqtt", "zigbee2mqtt_0xAABBCC"]]
        definitions[0]["ieee_address"] = "0xaabbcc"
        result = self.snapshot(devices=devices, definitions=definitions)
        self.assertEqual(result["controllers"][0]["device_id"], "knob")

    def test_recommendation_uses_mode_and_only_installed_blueprints(self):
        areas, devices, definitions = registry_fixture()
        metadata = {"controllers": {}, "bindings": {}}
        event_id = "zigbee2mqtt-moes-zg-101zd-event"
        state_id = "zigbee2mqtt-moes-zg-101zd"
        catalog = {
            event_id: SimpleNamespace(name="Event", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+/action"),
            state_id: SimpleNamespace(name="State", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+"),
        }

        def suggestion(mode, available=catalog):
            item = {**definitions[0], "friendly_name": "Studio/Desk knob", "operation_mode": mode}
            result = build_inventory(areas, devices, [], {}, metadata, [item], blueprints=available)
            self.assertEqual(result["controllers"][0]["compatibility"], "unverified")
            return result["controllers"][0]["blueprint_suggestion"]

        self.assertEqual(suggestion("event")["id"], event_id)
        self.assertEqual(suggestion("event")["identifier"], "z2m/Studio/Desk knob/action")
        self.assertEqual(suggestion("command")["id"], state_id)
        for mode in (None, "unknown", "unavailable"):
            hint = suggestion(mode)
            self.assertEqual((hint["id"], hint["mode"], hint["reason"]), (event_id, "event", "mode_unknown"))
            self.assertEqual(hint["alternative"], {"id": state_id, "name": "State", "mode": "command", "identifier": "z2m/Studio/Desk knob"})
        self.assertIsNone(suggestion("event", {state_id: catalog[state_id]}))

    def test_loginovo_clicks_are_conditional_when_mode_is_unavailable(self):
        areas, devices, definitions = registry_fixture()
        definitions[0]["definition"]["model"] = "ZG-101ZL"
        key = "zigbee2mqtt-tuya-1-gang-remote"
        catalog = {key: SimpleNamespace(name="Single button", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+/action")}
        metadata = {"controllers": {}, "bindings": {}}

        def suggestion(mode):
            definitions[0]["operation_mode"] = mode
            return build_inventory(areas, devices, [], {}, metadata, definitions, blueprints=catalog)["controllers"][0]["blueprint_suggestion"]

        self.assertEqual(suggestion("unknown")["mode"], "event")
        self.assertEqual(suggestion("event")["reason"], "gestures")
        self.assertIsNone(suggestion("command"))

    def test_candidate_requires_advertised_gestures_and_unambiguous_mqtt_device(self):
        areas, devices, definitions = registry_fixture()
        metadata = {"controllers": {}, "bindings": {}}
        item = deepcopy(definitions[0])
        item["definition"]["model"] = "SH-SC07"
        candidate_id = "zigbee2mqtt-tuya-round-button-switch"
        catalog = {candidate_id: SimpleNamespace(name="Round", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+/action")}

        def suggestion(items):
            result = build_inventory(areas, devices, [], {}, metadata, items, blueprints=catalog)
            return result["controllers"][0]["blueprint_suggestion"]

        self.assertEqual(suggestion([item])["reason"], "gestures")
        shared_topic = {**item, "ieee_address": "0x998877"}
        self.assertNotIn("identifier", suggestion([item, shared_topic]))
        self.assertNotIn("identifier", suggestion([{**item, "friendly_name": "room/+"}]))
        self.assertIsNone(suggestion([item, {**item, "base_topic": "other"}]))
        item["definition"]["exposes"][0]["values"] = ["single"]
        self.assertIsNone(suggestion([item]))

    def test_command_mode_zigbee2mqtt_config_auto_associates(self):
        command_config = switch_config("2", identifier="z2m/desk")
        command_config["blueprint"]["mqtt_topic_format"] = "zigbee2mqtt/+"
        result = self.snapshot(configs={"2": command_config})
        self.assertEqual(result["unassociated_configs"], [])
        self.assertEqual(result["controllers"][0]["config_ids"], ["2"])

    def test_matter_bilresa_auto_detects_and_suggests_installed_blueprint(self):
        areas, _, _ = registry_fixture()
        scroll_id = "bilresa-scroll"
        dual_id = "bilresa-dual"
        devices = [
            {"id": scroll_id, "name": "BILRESA Ilario", "manufacturer": "IKEA of Sweden", "model": "BILRESA scroll wheel", "area_id": "room", "identifiers": [["matter", "deviceid_abc"]]},
            {"id": dual_id, "name": "BILRESA Dual", "manufacturer": " IKEA OF SWEDEN ", "model": "BILRESA Dual Button", "area_id": "room", "identifiers": [("matter", "deviceid_def")]},
            {"id": "matter-bulb", "name": "Letto", "manufacturer": "IKEA of Sweden", "model": "KAJPLATS", "area_id": "room", "identifiers": [["matter", "deviceid_bulb"]]},
            {"id": "backup", "name": "Backup", "manufacturer": "Home Assistant", "model": "Backup", "area_id": None, "identifiers": [["backup", "backup"]]},
        ]
        entities = [
            {"entity_id": "event.bilresa_1", "device_id": scroll_id},
            {"entity_id": "event.bilresa_dual_1", "device_id": dual_id},
            {"entity_id": "light.letto", "device_id": "matter-bulb"},
            {"entity_id": "event.backup_auto", "device_id": "backup"},
        ]
        catalog = {
            "matter-ikea-bilresa-scroll-wheel": SimpleNamespace(name="IKEA BILRESA Scroll Wheel", is_event_entity=True, identifier_key="device_id"),
            "matter-ikea-bilresa-dual-button": SimpleNamespace(name="IKEA BILRESA Dual Button (E2489)", is_event_entity=True, identifier_key="device_id"),
        }
        result = build_inventory(areas, devices, entities, {}, {"controllers": {}, "bindings": {}}, [], blueprints=catalog)
        by_id = {c["device_id"]: c for c in result["controllers"]}
        self.assertEqual(set(by_id), {scroll_id, dual_id})
        self.assertEqual(by_id[scroll_id]["blueprint_suggestion"], {
            "id": "matter-ikea-bilresa-scroll-wheel",
            "name": "IKEA BILRESA Scroll Wheel",
            "identifier": scroll_id,
            "reason": "model",
        })
        self.assertEqual(by_id[dual_id]["blueprint_suggestion"], {
            "id": "matter-ikea-bilresa-dual-button",
            "name": "IKEA BILRESA Dual Button (E2489)",
            "identifier": dual_id,
            "reason": "model",
        })

    def test_matter_suggestion_guards_missing_events_non_matter_and_incompatible_blueprints(self):
        areas, _, _ = registry_fixture()
        scroll_bp = SimpleNamespace(name="IKEA BILRESA Scroll Wheel", is_event_entity=True, identifier_key="device_id")
        catalog = {"matter-ikea-bilresa-scroll-wheel": scroll_bp}
        base_device = {"id": "d1", "name": "BILRESA", "manufacturer": "IKEA of Sweden", "model": "BILRESA scroll wheel", "area_id": "room", "identifiers": [["matter", "deviceid_1"]]}
        manual = {"controllers": {"d1": {"manual": True}}, "bindings": {}}

        # Matter device with no event.* entity is neither auto-detected nor suggested.
        no_events = build_inventory(areas, [base_device], [{"entity_id": "sensor.bilresa_battery", "device_id": "d1"}], {}, {"controllers": {}, "bindings": {}}, [], blueprints=catalog)
        self.assertEqual(no_events["controllers"], [])
        no_events_manual = build_inventory(areas, [base_device], [], {}, manual, [], blueprints=catalog)
        self.assertIsNone(no_events_manual["controllers"][0]["blueprint_suggestion"])

        # Non-Matter device with identical manufacturer/model is rejected.
        non_matter = {**base_device, "identifiers": [["zha", "00:11:22"]]}
        entities = [{"entity_id": "event.bilresa_1", "device_id": "d1"}]
        self.assertEqual(build_inventory(areas, [non_matter], entities, {}, {"controllers": {}, "bindings": {}}, [], blueprints=catalog)["controllers"], [])
        self.assertIsNone(build_inventory(areas, [non_matter], entities, {}, manual, [], blueprints=catalog)["controllers"][0]["blueprint_suggestion"])

        # Null/malformed device fields do not crash and return None.
        for bad_device in (
            {**base_device, "manufacturer": None},
            {**base_device, "model": None},
            {**base_device, "identifiers": None},
            {**base_device, "identifiers": [("matter",)]},
        ):
            res = build_inventory(areas, [bad_device], entities, {}, manual, [], blueprints=catalog)
            self.assertIsNone(res["controllers"][0]["blueprint_suggestion"])

        # Incompatible blueprint metadata (wrong identifier_key or not event_entity) is rejected.
        for bad_bp in (
            SimpleNamespace(name="Wrong key", is_event_entity=True, identifier_key="entity_id"),
            SimpleNamespace(name="Not event", is_event_entity=False, identifier_key="device_id"),
        ):
            res = build_inventory(areas, [base_device], entities, {}, manual, [], blueprints={"matter-ikea-bilresa-scroll-wheel": bad_bp})
            self.assertIsNone(res["controllers"][0]["blueprint_suggestion"])

    def test_event_entity_config_auto_associates_by_device_id_or_entity_id(self):
        areas, _, _ = registry_fixture()
        devices = [{"id": "dev1", "name": "BILRESA", "manufacturer": "IKEA of Sweden", "model": "BILRESA scroll wheel", "area_id": "room", "identifiers": [["matter", "deviceid_1"]]}]
        entities = [{"entity_id": "event.bilresa_1", "device_id": "dev1"}]
        configs = {
            "10": {"id": "10", "name": "Matter scroll", "enabled": False, "identifier": "dev1", "blueprint": {"id": "matter-ikea-bilresa-scroll-wheel", "is_event_entity": True, "identifier_key": "device_id"}, "buttons": []},
            "11": {"id": "11", "name": "Entity event", "enabled": False, "identifier": "event.bilresa_1", "blueprint": {"id": "generic-event", "is_event_entity": True, "identifier_key": "entity_id"}, "buttons": []},
            "12": {"id": "12", "name": "Missing device", "enabled": False, "identifier": "missing-dev", "blueprint": {"id": "matter-ikea-bilresa-scroll-wheel", "is_event_entity": True, "identifier_key": "device_id"}, "buttons": []},
            "13": {"id": "13", "name": "Malformed id", "enabled": False, "identifier": ["bad"], "blueprint": {"id": "matter-ikea-bilresa-scroll-wheel", "is_event_entity": True, "identifier_key": "device_id"}, "buttons": []},
        }
        result = build_inventory(areas, devices, entities, configs, {"controllers": {}, "bindings": {}}, [])
        self.assertEqual(result["controllers"][0]["config_ids"], ["10", "11"])
        self.assertEqual({item["config_id"]: item["reason"] for item in result["unassociated_configs"]}, {"12": "unresolved", "13": "unresolved"})

    def test_zigbee2mqtt_bilresa_e2490_and_e2489_suggestions(self):
        areas, devices, definitions = registry_fixture()
        metadata = {"controllers": {}, "bindings": {}}
        catalog = {
            "zigbee2mqtt-ikea-e2490": SimpleNamespace(name="IKEA BILRESA Scroll Wheel (Zigbee2MQTT)", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+"),
            "zigbee2mqtt-ikea-e2489": SimpleNamespace(name="IKEA BILRESA", is_zigbee2mqtt=True, mqtt_topic_format="zigbee2mqtt/+/action"),
        }

        e2490 = deepcopy(definitions[0])
        e2490["friendly_name"] = "bilresa"
        e2490["definition"] = {"vendor": "IKEA", "model": "E2490", "exposes": [{"type": "enum", "property": "action", "values": ["on", "off", "brightness_move_to_level"]}]}
        res = build_inventory(areas, devices, [], {}, metadata, [e2490], blueprints=catalog)
        self.assertEqual(res["controllers"][0]["blueprint_suggestion"], {
            "id": "zigbee2mqtt-ikea-e2490",
            "name": "IKEA BILRESA Scroll Wheel (Zigbee2MQTT)",
            "identifier": "z2m/bilresa",
            "reason": "model",
        })

        e2490["definition"]["exposes"][0]["values"] = ["on", "off"]
        self.assertIsNone(build_inventory(areas, devices, [], {}, metadata, [e2490], blueprints=catalog)["controllers"][0]["blueprint_suggestion"])

        e2489 = deepcopy(definitions[0])
        e2489["friendly_name"] = "bilresa_dual"
        e2489["definition"] = {"vendor": "IKEA", "model": "E2489", "exposes": [{"type": "enum", "property": "action", "values": ["on", "off", "brightness_move_up", "brightness_move_down", "brightness_stop"]}]}
        res = build_inventory(areas, devices, [], {}, metadata, [e2489], blueprints=catalog)
        self.assertEqual(res["controllers"][0]["blueprint_suggestion"], {
            "id": "zigbee2mqtt-ikea-e2489",
            "name": "IKEA BILRESA",
            "identifier": "z2m/bilresa_dual/action",
            "reason": "model",
        })

    def test_bundled_bilresa_yaml_blueprints_match_inventory_rules(self):
        from pathlib import Path

        import yaml

        from custom_components.switch_manager.farhome.inventory import (
            EVENT_BLUEPRINTS,
            MATTER_BLUEPRINTS,
        )

        blueprints_dir = Path(__file__).resolve().parent.parent / "custom_components" / "switch_manager" / "blueprints"
        for key in MATTER_BLUEPRINTS.values():
            raw = yaml.safe_load((blueprints_dir / f"{key}.yaml").read_text(encoding="utf-8"))
            self.assertEqual(raw.get("event_type"), "event_entity")
            self.assertEqual(raw.get("identifier_key"), "device_id")
        for model in ("E2489", "E2490"):
            key, _, _, topic_format = EVENT_BLUEPRINTS[model]
            raw = yaml.safe_load((blueprints_dir / f"{key}.yaml").read_text(encoding="utf-8"))
            self.assertEqual(raw.get("event_type"), "mqtt")
            self.assertEqual(raw.get("mqtt_topic_format"), topic_format)
