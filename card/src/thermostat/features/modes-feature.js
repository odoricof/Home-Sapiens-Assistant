// Funzionalità "Modalità" per le card con caratteristiche: lo stesso pulsante della vista estesa
// (Auto, Jolly, Man, Off), con la scelta a popup.
import { LitElement, html, nothing } from "lit";
import { fireEvent } from "../ha-helpers.js";
import { currentMode, modeOptions, modeService } from "../hvac.js";

export const MODES_FEATURE_TYPE = "domo-thermostat-modes-feature";

export class DomoModesFeature extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    color: { attribute: false },
    position: { attribute: false },
    _config: { state: true },
  };

  static getStubConfig() {
    return { type: `custom:${MODES_FEATURE_TYPE}` };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  _select(ev) {
    const entityId = this.context.entity_id;
    this.hass.callService(...modeService(entityId, ev.detail.value)).catch((err) => {
      fireEvent(this, "hass-notification", { message: (err && err.message) || String(err) });
    });
  }

  render() {
    const st = this.context?.entity_id ? this.hass?.states[this.context.entity_id] : undefined;
    if (!st || !st.entity_id.startsWith("climate.")) return nothing;
    return html`<domo-feature-select
      compact
      .label=${this.hass.localize("ui.card.climate.operation")}
      .options=${modeOptions(this.hass, st, undefined, true)}
      .value=${currentMode(st)}
      ?disabled=${st.state === "unavailable"}
      @selected=${this._select}
    ></domo-feature-select>`;
  }
}
