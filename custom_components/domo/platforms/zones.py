"""
platforms/zones.py

Zones and rooms of ETI Domo, shared by every platform whose devices have them:
- platforms/lights.py           : lights
- platforms/thermoregulation.py : thermostats
- platforms/openings.py         : motorized openings

In Home Assistant a zone (e.g. "Zona Notte") is a floor and a room is an area.
The Home Assistant "zones" are places on the map and are not used here.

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
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    floor_registry as fr,
)
from homeassistant.helpers.normalized_name_base_registry import normalize_name

_LOGGER = logging.getLogger(__name__)

# {floor_ind: zone name}
_ZONES: dict[int, str] = {}

# {(floor_ind, room_ind): room name}. The numbers are the same for every platform.
_ROOMS: dict[tuple[int, int], str] = {}


# ============================================================
# ===== NAMES READ FROM THE BUS =====
# ============================================================

def _clean(name: str | None) -> str:
    """Return a name without surrounding spaces, empty if missing."""
    return (name or "").strip()


def remember_zones_and_rooms(resp: dict[str, Any]) -> None:
    """Store the names carried by a "nested_..._list_req" response.

    Lights and openings are listed as zone > room > device. Thermostats are
    listed as zone > thermostat, so they only give the names of the zones.
    """
    for zone in resp.get("array") or []:
        floor_ind = zone.get("floor_ind")
        if floor_ind is None:
            continue
        if name := _clean(zone.get("name")):
            _ZONES[floor_ind] = name
        for room in zone.get("array") or []:
            if not room.get("leaf"):
                _remember_room(floor_ind, room)


def _remember_room(floor_ind: int | None, room: dict[str, Any]) -> None:
    """Store the name of a room."""
    room_ind = room.get("room_ind")
    name = _clean(room.get("name"))
    if name and floor_ind is not None and room_ind is not None:
        _ROOMS[(floor_ind, room_ind)] = name


async def async_fetch_missing_rooms(gateway, wanted: set[tuple[int, int]]) -> None:
    """Ask the gateway for its room list if a wanted room has no name yet.

    Never raises: a room without a name must not block the discovery.
    """
    if wanted <= _ROOMS.keys():
        return

    try:
        resp = await gateway.tx_command({
            "cmd_name": "room_list_req",
            "topologic_scope": "plant"
        }, resp_command="room_list_resp")
        for room in (resp or {}).get("room_list") or []:
            _remember_room(room.get("floor_ind"), room)
    except Exception as err:
        _LOGGER.debug("ZONES room list not available: %s", err)


def get_room_name(room_key: tuple[int, int] | None) -> str | None:
    """Return the name of the room (floor_ind, room_ind), None if unknown."""
    return _ROOMS.get(room_key)


def _area_name(room: str, zone: str) -> str:
    """Return the name of the area for a room.

    Home Assistant does not allow two areas with the same name. If a room with
    the same name exists in another zone, the one created first on ETI Domo
    keeps its name and the others become "room (zone)".
    """
    same_name = [
        (room_ind, floor_ind)
        for (floor_ind, room_ind), name in _ROOMS.items()
        if normalize_name(name) == normalize_name(room)
    ]
    if not zone or not same_name:
        return room
    first_zone = _ZONES.get(min(same_name)[1], "")
    if not first_zone or normalize_name(first_zone) == normalize_name(zone):
        return room
    return f"{room} ({zone})"


# ============================================================
# ===== AREA AND FLOOR OF A NEW DEVICE =====
# ============================================================

@callback
def async_suggest_area(
    hass: HomeAssistant,
    entry_id: str,
    info: dr.ChildDeviceInfo,
    room: str | None,
    zone: str | None,
) -> None:
    """Suggest the room as area of a new device and put a new area on its floor.

    Call it only for devices never seen before. Home Assistant has no suggested
    floor, so the floor is set here, once, and only on an area that did not
    exist and that this device has just created. Areas already present are never
    changed, even without a floor: they belong to the user.
    """
    room, zone = _clean(room), _clean(zone)
    if not room:
        return
    area_name = _area_name(room, zone)
    info.suggested_area = area_name

    areas = ar.async_get(hass)
    if not zone or areas.async_get_area_by_name(area_name):
        return

    # Home Assistant creates the area together with the device. A device that was
    # deleted and comes back keeps its old area: in that case no area is created.
    dr.async_get(hass).async_get_or_create_child_from_info(
        config_entry_id=entry_id, device_info=info
    )
    area = areas.async_get_area_by_name(area_name)
    if area is None:
        return

    floors = fr.async_get(hass)
    floor = floors.async_get_floor_by_name(zone) or floors.async_create(zone)
    areas.async_update(area.id, floor_id=floor.floor_id)
    _LOGGER.debug("ZONES new area '%s' assigned to floor '%s'", area.name, floor.name)
