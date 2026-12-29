"""
domo/event.py

Entities fed by:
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
from typing import Any

from homeassistant.components.event import EventEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import SIGNAL_SECURITY_EVENT
from .platforms.sicu import SecurityCentral, alarm_device_info, get_security_device

_LOGGER = logging.getLogger(__name__)


# ============================================================
# ===== CONSTANTS =====
# ============================================================

DEFAULT_ICON = "mdi:shield-outline"

# Icon by event code (evCode), so it does not depend on the central language.
EVENT_ICONS: dict[int, str] = {
    20: "mdi:lock",
    21: "mdi:lock-alert",
    22: "mdi:lock-off-outline",
    46: "mdi:lock-off-outline",
    49: "mdi:remote",
    50: "mdi:account-key",
}


# ============================================================
# ===== SETUP ENTRY =====
# ============================================================

async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    """Set up the event platform."""
    security = get_security_device()
    if security is None:
        _LOGGER.debug("SECURITY central not available, skipping event entity")
        return

    async_add_entities([DomoSecurityEventEntity(security)])
    _LOGGER.info("Added event entity for SICU central events")


# ============================================================
# ===== SECURITY EVENTS =====
# ============================================================

class DomoSecurityEventEntity(EventEntity):
    """Events of the security central, shown with the original text of the central.

    The text is used as the event type because it is what Home Assistant writes
    in the activity log: one line per event, identical to the official app.
    """

    _attr_should_poll = False
    _attr_icon = DEFAULT_ICON

    def __init__(self, device: SecurityCentral) -> None:
        self._attr_unique_id = f"{device.unique_id}_events"
        self._attr_name = f"{device.name} Log"
        self._attr_event_types = []
        self._attr_device_info = alarm_device_info()

    async def async_added_to_hass(self) -> None:
        """Start listening for central events."""
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_SECURITY_EVENT, self._handle_security_event
            )
        )

    @callback
    def _handle_security_event(self, text: str, attributes: dict[str, Any]) -> None:
        """Publish a central event."""
        # Home Assistant only accepts declared types: add each text when first seen.
        if text not in self._attr_event_types:
            self._attr_event_types = [*self._attr_event_types, text]
        self._attr_icon = EVENT_ICONS.get(attributes["event_code"], DEFAULT_ICON)
        self._trigger_event(text, attributes)
        self.async_write_ha_state()
