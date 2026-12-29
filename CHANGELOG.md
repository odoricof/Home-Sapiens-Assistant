### 🌐 Language / Lingua
- [English](CHANGELOG.md) | [Italiano](CHANGELOG.it.md)
---
### ⭐ Enjoying Home Sapiens Assistant?

#### If this integration is useful to you, please give the project a star: it takes a second and helps more people discover it, if you like, buy me a beer! Thank you!

[![Give a star](https://img.shields.io/github/stars/odoricof/Home-Sapiens-Assistant?style=for-the-badge&logo=github&label=Give%20a%20star&color=FFC107&labelColor=555555)](https://github.com/odoricof/Home-Sapiens-Assistant) [![Buy me a beer](https://img.shields.io/badge/PayPal-Buy%20me%20a%20beer🍺-0070BA?style=for-the-badge&logo=paypal&labelColor=555555)](https://paypal.me/odoricof)

---
# CHANGELOG:

## [2.4.0] - 2026-12-29

> ⚠️ Requires Home Assistant 2026.12.0 or later.

### 🚀 Features

- **Floors and areas** In a new installation, ETI/Domo zones become floors and rooms become Home Assistant areas. Lights, thermostats and shutters are already in the right place, without doing anything by hand.
- Devices added later on ETI/Domo also receive a name and area. The floor is set only if the area is new. **In existing installations** no floor is created and your areas are not modified. The names you have chosen, the automations and the dashboards stay as they are.

- **Every light, thermostat and shutter is now a device in its own right**, with its own name and its own area, grouped under "Lights", "Climate" and "Openings".

- **Alarm event log** The new "Proxinet Log" entity brings the control panel's event list into Home Assistant.

- **Control panel diagnostics** exposed as binary sensors.

### ✨ Improvements

- Alarm device organization: inputs, outputs and areas are now grouped under "Alarm".
- Load control device organization: load managers are now grouped under "Controlled loads".
- Aesthetic improvements to the thermostat scheduler card.

## [2.3.2] - 2026-12-19

### ✨ Improvements

- Added a daily automatic backup (03:00) of thermal profiles: the last 3 per season are kept, while manual backups are never deleted.

### 🐛 Bug Fixes

- Fixed the Home Assistant deprecation warning about the parent device link (via_device_id) for the load control meter in number.py, switch.py and text.py.

- Fixed thermal profile restore: T1, T2 and T3 are now written in a single operation and in a valid order (T1 ≤ T2 ≤ T3), avoiding rejections from the gateway.

## [2.3.1] - 2026-11-29

### ✨ Improvements

**Completion of the Domo Thermostat Mosaico card (ex minimal)**
- Added the "Features" menu with "Add feature". The available features are:
  - Mode buttons: our row of buttons (Auto, Jolly, Man, Off);
  - Climate fan modes;
  - Target temperature.
- Compatibility: cards already in a dashboard that were created before features existed keep showing the row of buttons until you edit the list. New cards start with the row of buttons already added.

## [2.3.0] - 2026-11-26

### 🚀 Features

- **Two new thermostat cards, already included in the integration.** After installing, you can find them directly in the "Add card" menu.
  - **Domo Thermostat**: the same thermostat card as Home Assistant, plus the extra features of Home Sapiens Assistant.
  - **Domo Thermostat Minimal**: the compact version, with the mode buttons. Tap it to open the full view.
  
![cards](images/thermo_card1.png)

- **Jolly mode** among the thermostat modes. When it is active, the dial ring turns yellow. In the compact card the Jolly button can be hidden from the card settings.

![cards](images/thermo_card3.png)

- **Full view** of the thermostat, with compact buttons for mode (Auto, Jolly, Man, Off), schedule (Crono) and fan. The fan button shows the speed in its icon and appears only when the thermostat is on.

![cards](images/thermo_card4.png)

- **Thermostat schedule** editable directly from the card:
  - 24-hour dial with the three temperature levels (T1, T2 and T3), one ring each, with the current hour highlighted;
  - tap the day in the centre to choose another one;
  - magnifier to edit one hour at a time, in 15-minute steps, with the same look as the dial;
  - copy of a day's schedule to other days;
  - editing of the T1, T2 and T3 temperatures from the card.
  
![cards](images/thermo_card.png)

- **Warning icons** in both cards: window open and person absent, in red and shown only when needed.
- Cards available in six languages: Italian, English, German, Spanish, French and Russian.

### 🐛 Bug Fixes

#### Thermostats - Attributes

- Presence and open window information now appears only when the thermostat actually reports it.
Rooms without this data no longer show a false "room not occupied" or "window closed" status.

#### Fix deprecated current_temperature in DomoClimateEntity

- Updated temperature property names in thermostat entities (native_current_temperature, native_target_temperature, _attr_native_temperature_unit) for compatibility with Home Assistant 2026.11 and later.

## [2.2.1] - 2026-11-08

### ✨ Improvements

#### Logbook - State changes reported by ETI/Domo

- State changes that come from the ETI/Domo without a Home Assistant request (physical buttons, official app, scenarios) now have a cause in the logbook and in the entity activity: the "What happened" section shows the Home Sapiens Assistant logo with the `domo.external_action` action, instead of "No cause was recorded".

![logbook](images/logbook.png)

### 🐛 Bug Fixes

#### Alarm panel - Spurious "disarmed" state at the end of the exit time

- Fixed a brief false "disarmed" state shown by the alarm panel right after the exit time, just before it switched to the armed state. The control panel reports that arming is complete a fraction of a second before the areas update their own status, and in that moment the panel looked disarmed. The panel now stays in "arming" until the areas are actually armed.

## [2.2.0] - 2026-10-04

### 🚀 Features

#### Lights - RGB brightness slider behavior

- Each RGB light is now its own device, a child of the "Lights" device, and contains the light and a new **Color profile** select. Light `entity_id`s and history are unchanged.
- The select lets you choose how the light's slider behaves:
  - **Intensity** (default): the slider only adjusts the brightness of the chosen color, as in previous versions.
  - **Intensity + saturation**: replicates the behavior of the official app. In the first half of the travel the slider goes from black to the full color, in the second half from the full color to white.
 
### ✨ Improvements

- SICU code fields now hide the digits you type, while still showing readable messages.
- Silence sirens / Reset event memory: if there is nothing to do, the field says "No alarm to silence" or "No events in memory", whatever the code typed.
- Silence sirens / Reset event memory: when there is an alarm to silence or events to clear, a wrong code is now reported right away with "Wrong code".
 
### 🐛 Bug Fixes

#### Reload - Entities and commands broken after reloading the integration (#6)

- After reloading the config entry, the scenario `scene.*` entities, the alarm panel and the alarm control unit text entities (siren silence, event memory reset, input bypass code) are now re-created correctly and stay available, so they work again without restarting Home Assistant.
- Irrigation, load control and timer commands no longer fail with errors after reloading the integration.

## [2.1.0] - 2026-10-03

### 🚀 Features

#### Security - Input bypass

- Added input bypass functionality: it is now possible to bypass individual inputs, or bypass all open inputs, before arming the control panel.

![loads](images/bypass.png)

### ✨ Improvements

#### Climate - Faster thermal profile input

- The daily thermal profile field now accepts short time entries: hours can be written without minutes or leading zeros. For example, `6-8=t2` is read as `06:00-08:00=t2`. The classic `HH:MM-HH:MM=tN` format still works.
- The `=` sign between the time range and the set-point is now optional, and the set-point is case-insensitive. For example, `07:00-09:00t2`, `7-9 t2` and `7-9=T2` are all valid.
- The profile is always displayed in the standard `HH:MM-HH:MM=tN` format after saving.

## [2.0.1] - 2026-09-27

### 🐛 Bug Fixes

- Fixed missing translations on English installations caused by an incorrectly named language file. (#5)
- Hardened translation lookups across select, number and switch entities: a missing or incomplete translation file now always falls back to an English default instead of showing "Unknown", `None`, or raising an error.

## [2.0.0] - 2026-09-25

> # 🌍 **HOME SAPIENS ASSISTANT IS NOW MULTILINGUAL!**
>
> The integration now speaks **Italian, English, German, Spanish, French, and Russian**.
> Notifications, states, and entity names automatically follow the language configured in Home Assistant.

### 🚀 Features

- Home Sapiens Assistant now supports a **multilingual interface**: notifications, entity states, and names are displayed in the language configured in Home Assistant, with automatic fallback to English when a translation is unavailable. Currently supported languages: **Italian, English, German, Spanish, French, Russian**.

### 🐛 Bug Fixes

- Resolved an issue where, after a power loss on the ETI/Domo (with Home Assistant staying up on UPS), some entities could show a stale state until a manual action was performed. On gateway reconnect, states are now automatically resynced.

- Fixed device registry deprecations ahead of Home Assistant 2027.8.0: replaced via_device with via_device_id in number.py, sensor.py, switch.py, text.py, binary_sensor.py, and climate.py; replaced async_get_device with async_get_device_by_identifier in sensor.py, number.py, switch.py, text.py.

### ⚠️ Breaking changes

- Entity names, select options, and presets now follow the HA language, with a fallback to English. Automations using the old Italian strings must be updated if HA is not set to Italian. 
- Upgrade from older versions: users coming from a version older than 1.8.0 must first install version 1.8.0.

## [1.8.0] - 2026-08-20

### 🚀 Features

#### Climate - Thermal profile copy/paste - Jolly profile, Plant off mode

- Added "Copy thermal profile to" select for each thermostat: allows copying the currently selected day's profile to another specific day or to the entire week.
- Jolly profile management now exposed as a preset mode on the climate card
- When the system is off, the climate card no longer shows unusable buttons.

#### New Load Control platform

- Complete read/write management of controlled loads, exposing entities: load enable, weekly energy profile, full scale, hysteresis, power sensor.

![loads](images/loads1.png)
![loads](images/loads2.png)

## [1.7.0] - 2026-08-02

### 🎉 Distribution News

- The integration has been added to the official HACS catalog.<br>
From now on it can be installed with a simple search, without any additional configuration needed.

### 🚀 Features

![alarm](images/alarm.png)

- Alarm Silencing: New command to silence the alarm siren directly from Home Assistant, by entering your code into a dedicated text entity.

- Alarm vent Memory Reset: New command to clear the alarm event memory recorded by the control panel, directly from Home Assistant, by entering your code into a dedicated text entity.

### 🐛 Bug Fixes

- SecurityEventsLogger now uses a portable log path via hass.config.path() instead of a hardcoded /config path, and file I/O (directory creation, log writes) now runs in an executor to avoid blocking the event loop.

## [1.6.0] - 2026-07-26

### 🚀 Features

#### Irrigation Platform

![Irrigation](images/irrigation.png)

Full irrigation platform support, exposing all native irrigation management features as Home Assistant entities.

##### Irrigation Sectors

- Enable/disable irrigation sector
- Irrigation duration percentage relative to the programmed nominal duration
- Weekly schedule configuration with individual enable/disable for each day
- Configurable irrigation start time
- Irrigation status indicating whether the current irrigation cycle was started manually or automatically by schedule
- Manual start/stop of irrigation

##### Sprinklers

- Enable/disable individual sprinkler
- Configurable maximum irrigation time
- Configurable duty cycle percentage
- Real-time operating status shown directly on the switch entity through a dynamic icon

#### Climate Platform

##### Weekly Thermal Schedule

![Thermal Schedule](images/thermal_scheduler.png)

Added complete weekly thermal schedule management directly from Home Assistant, matching the functionality available in the native interface.

- Day selector entity automatically synchronized with the active thermal profile
- Editable daily profile using a human-readable time-range format
- Direct upload of modified schedules to the thermostat

The following parameters are now exposed for both reading and writing:

- Antifreeze
- Thermal differential
- Thermal profile day
- Algorithm mode
- Daily thermal profile
- T1 / T2 / T3

#### Thermal Profile Backup & Restore

![Thermo bk](images/thermo_bk.png)

##### Backup

- New **Backup Thermal Profiles** button
- Saves T1/T2/T3 set-points and weekly schedules for every thermostat
- Backup files stored in `config/thermo_profile_bk/`
- Automatic seasonal filename generation (winter/summer)

##### Restore

- Automatic backup file selector
- Seasonal filtering prevents restoring incompatible profiles
- New **Restore Thermal Profiles** button
- Automatic verification of every restored thermostat
- Temporary progress/completion status shown directly by the selector
- Thermostats missing from the installation are skipped with a warning without interrupting the restore process

### 🐛 Bug Fixes

- Added anti-glitch filtering during ETI/DOMO bus programming to discard invalid `temp_dec` values (outside 3–35°C) and `hygro` values (outside 0–100%), preventing invalid temperature and humidity readings from propagating to Climate entities.
- Alarm panel now exposes only the scenarios actually configured in the installation. **Away** is always available, while **Night** and **Home** are created only when the corresponding scenarios exist and contain configured areas.
- Fixed an issue where, on some systems, the app could display the wrong button instead of "Stay at Home" (e.g. "Night"). The system now recognizes each scenario by its actual name configured in the control panel, rather than by assuming a fixed order.
- Added automatic detection of any custom scenario configured in the control panel, which was previously not handled.

## [1.5.0] - 2026-07-17

### 🚀 Features

#### Alarm Panel

Handling of arming when one or more areas of the requested scenario are not ready (open inputs), to prevent the alarm from triggering immediately.

##### Implemented Behavior

When the user requests arming (arm_home / arm_night / arm_away) and one or more areas involved in the scenario are not ready:

1. The command is **not** sent immediately to the control panel.
2. A **30-second** wait period begins, during which the entity shows ARMING status.
3. A push notification is sent to all mobile devices along with a persistent notification in Home Assistant: *"⚠️ Arming pending"*.
4. If areas become ready before the 30s elapse → arming proceeds immediately and the notification is dismissed.
5. If 30s expire and areas are still not ready → arming **is still executed**, as requested by the user who was warned.
6. If the user sends disarm during the wait → the arming request is canceled, no command is ever sent to the control panel. The persistent notification is dismissed; the push notification remains on the phone until manually cleared by the user (explicit choice, no automatic recall).

##### Push Notifications for Alarm Panel State Changes

1. Added push notification system that informs the user of every state change of the control panel.

#### Timer management (Scheduler platform)

![Scheduler](images/scheduler.png)

1. Expose CAME activation (relay) timers/schedules as entity attributes
 #2

### 🐛 Bug Fixes

- [Bug] alarm_control_panel state stuck at "unknown" after restart — central status never queried during discovery
 #3

## [1.4.0] - 2026-07-11

### 🚀 Features

#### Automatic Thermal Profile added fature

- **Thermal profile exposure** for climate entities
- **Readable profile decoding**: new `thermal_profile_schedule` attribute that condenses the 96 quarter-hour slots into compressed time ranges (e.g. `00:00-09:00: t3 | 30.0°C`), one line per range, ready for quick consultation and automations.
- **Currently active set-point**: new `scheduled_setpoint` attribute, calculated in real time from the thermal profile according to the current time — useful to know "what temperature it should be right now" without having to consult the scheduler.
- **More readable state attributes**: `mode` and `status` now return textual labels instead of raw numeric codes.
- **Automatic profile refresh on restart**: thermostats already in AUTO mode now actively request the complete thermal profile and expose it immediately.

#### Interaction with the Climate Card added feature

- **AUTO mode now displays the scheduled set-point** on the native card (number + slider), instead of only showing the text "Automatic" — consistent with the standard behavior of other Home Assistant climate integrations.
- **OFF mode (winter only) displays the antifreeze value** (`antifreeze`) on the card, instead of blocking all interaction. In summer it remains "Off" without a slider, since the concept of antifreeze does not apply to cooling.
- **Assisted interaction**: if the user moves the slider while the thermostat is in AUTO or OFF mode (OFF only in winter), the thermostat automatically switches to **manual** mode and immediately applies the requested temperature, with a single call to the gateway (mode + set_point in a single command).
- New `antifreeze` (°C) attribute exposed on the entity.

### 🐛 Bug Fixes 

- **Merge pull request #4 from brokkolo/patch-1**: Fix false 0°C history dips: climate entities defaulted temp_dec/set_point to 0/200 instead of None

## [1.3.1] - 2026-06-21

### 🐛 Bug Fixes

- Correct thermostat summer mode

## [1.3.0] - 2026-04-12

### 🚀 Features

- Offline/Online status notifications for the ETI/DOMO server

## [1.2.0] - 2026-04-12

### 🚀 Features

- Security Areas
- Security Inputs
- security Outputs

## [1.1.1] - 2026-04-09

### 🐛 Bug Fixes

- Minor fix

## [1.1.0] - 2026-04-04

### 🚀 Features

#### Supported platforms
- TVCC
- Openings
- Digital inputs

## [1.0.0] - 2026-03-12

### 🚀 Features

- Initial public release of the **ETI/DOMO integration for Home Assistant**
- Gateway of communication with ETI/Domo systems through the **Home Sapiens web interface**

#### Supported platforms
- Activations
- Analogic inputs
- Climate control
- Energy meters
- Fan coils
- Intrusion alarm panel
- Lights
- Scenes



