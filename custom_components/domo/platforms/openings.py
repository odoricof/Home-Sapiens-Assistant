"""
platforms/openings.py

Entities fed by this file:
- domo/cover.py : one child device of "Openings" per opening; consumes DomoOpening class and helper functions
  (discover_openings, refresh_all_openings, get_all_openings, get_opening,
  handle_opening_status_update) to implement HA cover entities for motorized
  shutters and blinds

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

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send

from ..const import DOMAIN, SIGNAL_UPDATE_ENTITY
from .zones import async_suggest_area, remember_zones_and_rooms

_LOGGER = logging.getLogger(__name__)


# ============================================================
# ===== STATE CONSTANTS =====
# ============================================================

OPENING_STATE_STOP = 0
OPENING_STATE_OPENING = 1
OPENING_STATE_CLOSING = 2

_OPENINGS: dict[int, DomoOpening] = {}


# ============================================================
# ===== OPENING CLASS =====
# ============================================================

class DomoOpening:
    """Motorized opening (shutter/blind) managed via ETI Domo gateway."""

    def __init__(
        self,
        gateway,
        opening_data: dict[str, Any],
        floor: str | None = None,
        room: str | None = None,
    ):
        """Initialize a motorized opening."""
        self._gateway = gateway
        self._open_act_id = opening_data["open_act_id"]
        self._close_act_id = opening_data["close_act_id"]
        self._name = opening_data.get("name", f"Opening {self._open_act_id}")
        self._state = opening_data.get("status", OPENING_STATE_STOP)
        self._type = opening_data.get("type", 0)
        self._floor = floor
        self._room = room

        _OPENINGS[self._open_act_id] = self

        _LOGGER.debug(
            "OPENING created: %s (open_act_id: %d, close_act_id: %d) - state: %s",
            self._name, self._open_act_id, self._close_act_id, self._state
        )

    @property
    def open_act_id(self) -> int:
        return self._open_act_id

    @property
    def close_act_id(self) -> int:
        return self._close_act_id

    @property
    def name(self) -> str:
        return self._name

    @property
    def unique_id(self) -> str:
        return f"cover.domo_{self._open_act_id}"

    @property
    def floor(self) -> str | None:
        """Return the zone on the bus."""
        return self._floor

    @property
    def room(self) -> str | None:
        """Return the room on the bus."""
        return self._room

    @property
    def opening_type(self) -> int:
        """Return the opening type: 0=shutter, 1=blind."""
        return self._type

    @property
    def is_opening(self) -> bool:
        """Return True if the opening is currently moving in the opening direction."""
        return self._state == OPENING_STATE_OPENING

    @property
    def is_closing(self) -> bool:
        """Return True if the opening is currently moving in the closing direction."""
        return self._state == OPENING_STATE_CLOSING

    @property
    def is_closed(self) -> bool | None:
        """Return True/False when the motor is moving, None when stopped.

        The gateway only reports motor movement (opening/closing/stop), never
        an actual open/closed position. When the motor is moving it cannot be
        closed; when it is stopped the real position is unknown.
        """
        if self._state == OPENING_STATE_STOP:
            return None
        return False

    def update_state(self, data: dict[str, Any]) -> bool:
        """Update the opening state from gateway data."""
        if data.get("open_act_id") != self._open_act_id:
            return False
        changed = False
        if "status" in data:
            old_state = self._state
            self._state = data["status"]
            if old_state != self._state:
                changed = True
                _LOGGER.debug(
                    "OPENING %s (open_act_id: %d) - changed: %s -> %s",
                    self._name, self._open_act_id, old_state, self._state
                )
        return changed

    async def async_open(self):
        """Start opening."""
        _LOGGER.debug("Opening %s (act_id: %d, wanted_status: 1)", self._name, self._open_act_id)
        await self._gateway.tx_command({
            "cmd_name": "opening_move_req",
            "act_id": self._open_act_id,
            "wanted_status": OPENING_STATE_OPENING,
            "client": ""
        })

    async def async_close(self):
        """Start closing."""
        _LOGGER.debug("Closing %s (act_id: %d, wanted_status: 2)", self._name, self._open_act_id)
        await self._gateway.tx_command({
            "cmd_name": "opening_move_req",
            "act_id": self._open_act_id,
            "wanted_status": OPENING_STATE_CLOSING,
            "client": ""
        })

    async def async_stop(self):
        """Stop the movement."""
        _LOGGER.debug("Stopping %s (act_id: %d, wanted_status: 0)", self._name, self._open_act_id)
        await self._gateway.tx_command({
            "cmd_name": "opening_move_req",
            "act_id": self._open_act_id,
            "wanted_status": OPENING_STATE_STOP,
            "client": ""
        })


# ============================================================
# ===== DISCOVERY =====
# ============================================================

async def discover_openings(gateway):
    """Discover all available motorized openings."""
    _LOGGER.debug("Discovering motorized openings")

    try:
        resp = await gateway.tx_command({
            "cmd_name": "nested_openings_list_req",
            "username": "admin",
            "topologic_scope": "plant"
        }, resp_command="openings_list_resp")

        if not resp:
            _LOGGER.error("No response from gateway")
            return []

        remember_zones_and_rooms(resp)

        openings = []
        for floor in resp.get("array", []):
            for room in floor.get("array", []):
                for item in room.get("array", []):
                    if item.get("leaf", True):
                        opening = DomoOpening(
                            gateway, item, floor.get("name"), room.get("name")
                        )
                        openings.append(opening)

        _LOGGER.debug("Discovered %d motorized openings", len(openings))
        return openings

    except Exception as err:
        _LOGGER.error("Openings discovery failed: %s", err)
        return []


# ============================================================
# ===== REFRESH =====
# ============================================================

async def refresh_all_openings(gateway):
    """Resynchronize state of all motorized openings after a gateway reconnect."""
    _LOGGER.debug("Refreshing motorized openings state after reconnect")

    try:
        resp = await gateway.tx_command({
            "cmd_name": "nested_openings_list_req",
            "username": "admin",
            "topologic_scope": "plant"
        }, resp_command="openings_list_resp")

        if not resp:
            _LOGGER.error("No response from gateway during openings refresh")
            return

        count = 0
        for floor in resp.get("array", []):
            for room in floor.get("array", []):
                for item in room.get("array", []):
                    if not item.get("leaf", True):
                        continue
                    open_act_id = item.get("open_act_id")
                    opening = _OPENINGS.get(open_act_id)
                    if opening is None:
                        _LOGGER.warning(
                            "Refresh: opening open_act_id=%s not in cache, skipping",
                            open_act_id
                        )
                        continue
                    if opening.update_state(item) and gateway and gateway.hass:
                        async_dispatcher_send(
                            gateway.hass,
                            SIGNAL_UPDATE_ENTITY,
                            opening.unique_id
                        )
                    count += 1

        _LOGGER.info("Openings refresh completed: %d entities checked", count)

    except Exception as err:
        _LOGGER.error("Openings refresh failed: %s", err)


# ============================================================
# ===== ACCESSORS =====
# ============================================================

def get_all_openings() -> list[DomoOpening]:
    """Return all motorized openings."""
    return list(_OPENINGS.values())


def get_opening(open_act_id: int) -> DomoOpening | None:
    """Return an opening by open_act_id."""
    return _OPENINGS.get(open_act_id)


# ============================================================
# ===== DEVICE HELPERS =====
# ============================================================

@callback
def async_ensure_openings_parent_device(hass: HomeAssistant, entry) -> str:
    """Make sure the parent "Openings" device exists and return its registry id."""
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, f"{entry.entry_id}_openings")},
        name="Openings",
        manufacturer="Home Sapiens Assistant",
        model="Eti/Domo",
    )
    return device.id


@callback
def opening_device_info(hass: HomeAssistant, entry, opening: DomoOpening) -> dr.ChildDeviceInfo:
    """ChildDeviceInfo of an opening: a child device of "Openings".

    The room read from the bus is suggested only for openings never seen before:
    on existing installations the areas chosen by the user must not change.
    The zone becomes the floor of the area, see platforms/zones.py.
    """
    info = dr.ChildDeviceInfo(
        identifiers={(DOMAIN, f"{entry.entry_id}_opening_{opening.open_act_id}")},
        name=opening.name,
        parent_device_id=async_ensure_openings_parent_device(hass, entry),
    )
    if _async_opening_entity_id(hass, opening) is None:
        async_suggest_area(hass, entry.entry_id, info, opening.room, opening.floor)
    return info


@callback
def async_migrate_opening_custom_name(hass: HomeAssistant, entry, opening: DomoOpening) -> None:
    """Move the name chosen by the user from the entity to the new child device.

    Runs only once per opening, while its entity is still attached to "Openings".
    Same steps used for the lights in platforms/lights.py.
    """
    entity_id = _async_opening_entity_id(hass, opening)
    if entity_id is None:
        return

    entity_registry = er.async_get(hass)
    entity = entity_registry.async_get(entity_id)
    parent_id = async_ensure_openings_parent_device(hass, entry)
    if entity is None or entity.name is None or entity.device_id != parent_id:
        return

    device_registry = dr.async_get(hass)
    child = device_registry.async_get_or_create_child_from_info(
        config_entry_id=entry.entry_id,
        device_info=opening_device_info(hass, entry, opening),
    )
    device_registry.async_update_child_device(child.id, name_by_user=entity.name)
    # All in one update: the entity has no name of its own anymore, so HA also
    # moves the area chosen by the user from the entity to the child device
    entity_registry.async_update_entity(
        entity_id,
        device_id=child.id,
        has_entity_name=True,
        name=None,
        original_name=None,
    )

    _LOGGER.debug("OPENING %s: custom name '%s' moved to its device", opening.name, entity.name)


@callback
def _async_opening_entity_id(hass: HomeAssistant, opening: DomoOpening) -> str | None:
    """Return the entity_id of an opening already known to HA, None if it is new."""
    return er.async_get(hass).async_get_entity_id("cover", DOMAIN, opening.unique_id)


# ============================================================
# ===== UPDATE HANDLER =====
# ============================================================

def handle_opening_status_update(gateway, device_info):
    """Handle status updates for motorized openings."""
    open_act_id = device_info.get("open_act_id")
    if not open_act_id:
        return

    opening = _OPENINGS.get(open_act_id)
    if opening:
        opening.update_state(device_info)

        _LOGGER.debug(
            "OPENING - open_act_id: %s, state: %s",
            open_act_id, device_info.get("status")
        )

        if gateway and gateway.hass:
            async_dispatcher_send(
                gateway.hass,
                SIGNAL_UPDATE_ENTITY,
                opening.unique_id
            )
