"""
domo/binary_sensor.py

Entities fed by:
- platforms/digital_in.py
- platforms/sicu.py

Custom integration: Home-Sapiens-Assistant
Author: Flavio Odorico (github.com/odoricof)
License: MIT

This file is part of the Home-Sapiens-Assistant integration for Home Assistant.
Report any bugs or feature requests via GitHub Issues:
https://github.com/odoricof/Home-Sapiens-Assistant/issues

status: passed
"""

from __future__ import annotations
import logging

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.const import EntityCategory
from homeassistant.core import callback
from homeassistant.helpers.device_registry import ChildDeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import DeviceInfo

from .const import DOMAIN, SIGNAL_UPDATE_ENTITY
from .platforms.digital_in import DomoDigitalIn, get_all_digital_ins
from .platforms.sicu import alarm_device_info, get_security_device, security_outputs_device_info
from .services.i18n import async_get_translated_strings

_LOGGER = logging.getLogger(__name__)

_CENTRAL_DIAGNOSTICS = {
    "mains_power": "Control panel mains power status",
    "central_battery": "Control panel battery status",
    "central_tamper": "Control panel tamper status",
    "bus_tamper": "BUS modules tamper status",
    "pstn": "PSTN module status",
    "gsm": "GSM/3G module status",
}


# ============================================================
# ===== SETUP ENTRY =====
# ============================================================

async def async_setup_entry(hass, entry, async_add_entities):
    """Set up the binary sensor platform."""
    entities = []

    # --- Digital Inputs ---
    digital_ins = get_all_digital_ins()
    if digital_ins:
        digital_inputs_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"{entry.entry_id}_digital_inputs")},
            name="Digital Inputs",
            manufacturer="Home Sapiens Assistant",
            model="Eti/Domo",
        )

        entities.extend([DomoBinarySensor(digital_in, digital_inputs_device_info)
                        for digital_in in digital_ins])
        _LOGGER.info("Added %d binary sensors for digital inputs", len(digital_ins))

    # --- Security Outputs ---
    security = get_security_device()
    if security and hasattr(security, "_outputs") and security._outputs:
        outputs_device_info = security_outputs_device_info(hass, entry)

        for output in security._outputs:
            output_id = output.get("output_id")
            output_name = output.get("name", f"Uscita {output_id}")
            entities.append(SecurityOutputBinarySensor(security, output_id, output_name, outputs_device_info))
            _LOGGER.info("Added binary sensor for security output: %s (ID: %s)", output_name, output_id)
    else:
        _LOGGER.debug("No security outputs available yet")

    # --- Central Diagnostics ---
    if security:
        sicu_strings = await async_get_translated_strings(hass, "sicu_entities")
        entities.extend([
            CentralDiagnosticBinarySensor(
                security,
                key,
                sicu_strings.get(f"diagnostic_names.{key}", default_name),
            )
            for key, default_name in _CENTRAL_DIAGNOSTICS.items()
        ])
        _LOGGER.info("Added %d binary sensors for central diagnostics", len(_CENTRAL_DIAGNOSTICS))

    if entities:
        async_add_entities(entities)
        _LOGGER.info("Added %d total binary sensor entities", len(entities))
    else:
        _LOGGER.debug("No binary sensor entities to add")


# ============================================================
# ===== DIGITAL INPUTS =====
# ============================================================

class DomoBinarySensor(BinarySensorEntity):
    """Binary sensor entity for digital inputs."""

    _attr_should_poll = False

    def __init__(self, digital_in: DomoDigitalIn, device_info: DeviceInfo):
        self._digital_in = digital_in
        self._attr_unique_id = digital_in.unique_id
        self._attr_name = digital_in.name
        self._attr_device_info = device_info

    @property
    def is_on(self):
        return self._digital_in.is_on

    async def async_added_to_hass(self):
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATE_ENTITY, self._handle_update)
        )

    @callback
    def _handle_update(self, entity_id: str = None):
        if entity_id is None or entity_id == self._attr_unique_id:
            self.async_write_ha_state()


# ============================================================
# ===== SECURITY OUTPUTS =====
# ============================================================

class SecurityOutputBinarySensor(BinarySensorEntity):
    """Binary sensor entity for security panel outputs."""

    _attr_should_poll = False
    _attr_device_class = None

    def __init__(self, security, output_id: int, name: str, device_info: ChildDeviceInfo):
        self._security = security
        self._output_id = output_id
        self._attr_unique_id = f"{security.unique_id}_output_{output_id}"
        self._attr_name = f"Security {name}"
        self._attr_device_info = device_info
        self._state = False
        for out in security._outputs:
            if out.get("output_id") == output_id:
                self._state = out.get("status", 0) == 1
                break

    @property
    def icon(self) -> str:
        """Icon for security outputs."""
        return "mdi:toggle-switch" if self._state else "mdi:toggle-switch-off"

    @property
    def is_on(self) -> bool:
        """Return True if the output is active."""
        return self._state

    async def async_added_to_hass(self):
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATE_ENTITY, self._handle_update)
        )

    @callback
    def _handle_update(self, entity_id: str = None):
        if entity_id is None or entity_id == self._attr_unique_id:
            snapshot = getattr(self._security, "_last_snapshot", None)
            if snapshot:
                for out in snapshot.get("outputs", []):
                    if out.get("output_id") == self._output_id:
                        new_state = out.get("status", 0) == 1
                        if new_state != self._state:
                            self._state = new_state
                        break
            self.async_write_ha_state()


# ============================================================
# ===== CENTRAL DIAGNOSTICS =====
# ============================================================

class CentralDiagnosticBinarySensor(BinarySensorEntity):
    """Binary sensor entity for a diagnostic state of the security central."""

    _attr_should_poll = False
    _attr_device_class = BinarySensorDeviceClass.PROBLEM
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_translation_key = "central_diagnostic"

    def __init__(self, security, key: str, name: str):
        self._security = security
        self._key = key
        self._attr_unique_id = f"{security.unique_id}_diagnostic_{key}"
        self._attr_name = name
        self._attr_device_info = alarm_device_info()

    @property
    def is_on(self) -> bool | None:
        """Return True if the fault is active, None if not yet known."""
        return self._security.is_diagnostic_active(self._key)

    async def async_added_to_hass(self):
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATE_ENTITY, self._handle_update)
        )

    @callback
    def _handle_update(self, entity_id: str = None):
        if entity_id is None or entity_id == self._attr_unique_id:
            self.async_write_ha_state()
