// Funzionalità "Fan" per le card con caratteristiche: lo stesso pulsante della vista estesa
// (solo "Fan" con l'icona della velocità), visibile solo con Auto, Jolly o Man.
import { LitElement, html, nothing } from "lit";
import { FAN_ICONS } from "../const.js";
import { fireEvent } from "../ha-helpers.js";
import { currentMode } from "../hvac.js";
import { fanLabel, t } from "../i18n.js";

export const FAN_FEATURE_TYPE = "domo-thermostat-fan-feature";

// Come nella vista estesa: da spento la ventola non si mostra.
const FAN_MODES = ["auto", "jolly", "heat", "cool"];

// Il pulsante Fan si mostra solo se ci sono velocità e il termostato non è spento.
export const fanVisible = (st) =>
  !!st &&
  (st.attributes.fan_modes || []).length > 0 &&
  FAN_MODES.includes(currentMode(st));

const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1).replace(/_/g, " ");

export class DomoFanFeature extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    color: { attribute: false },
    position: { attribute: false },
    _config: { state: true },
  };

  static getStubConfig() {
    return { type: `custom:${FAN_FEATURE_TYPE}` };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  _select(ev) {
    this.hass
      .callService("climate", "set_fan_mode", {
        entity_id: this.context.entity_id,
        fan_mode: ev.detail.value,
      })
      .catch((err) => {
        fireEvent(this, "hass-notification", { message: (err && err.message) || String(err) });
      });
  }

  render() {
    const st = this.context?.entity_id ? this.hass?.states[this.context.entity_id] : undefined;
    if (!st || !st.entity_id.startsWith("climate.") || !fanVisible(st)) return nothing;
    const values = st.attributes.fan_modes || [];
    const options = values.map((value) => ({
      value,
      label:
        fanLabel(this.hass, value) ||
        this.hass.formatEntityAttributeValue?.(st, "fan_mode", value) ||
        cap(value),
      icon: FAN_ICONS[value] || "mdi:fan",
    }));
    return html`<domo-feature-select
      compact
      .caption=${t(this.hass, "fan")}
      .label=${this.hass.localize("ui.card.climate.fan_mode")}
      .options=${options}
      .value=${st.attributes.fan_mode}
      ?disabled=${st.state === "unavailable"}
      @selected=${this._select}
    ></domo-feature-select>`;
  }
}
