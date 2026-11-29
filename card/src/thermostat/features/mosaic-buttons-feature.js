// Funzionalità "Pulsanti modalità" della card Mosaico: la riga di pulsanti con la sola icona
// (Auto, Jolly, Man, Off...). Solo il pulsante Jolly si può escludere dalle impostazioni della
// card (show_jolly: false), che la card passa qui dentro.
import { LitElement, css, html, nothing } from "lit";
import { HVAC_ICONS, MINIMAL_MODE_ORDER } from "../const.js";
import { fireEvent } from "../ha-helpers.js";
import { currentMode, modeService, supportsJolly } from "../hvac.js";
import { modeColor } from "../mode-colors.js";

export const MOSAIC_BUTTONS_FEATURE_TYPE = "domo-thermostat-mosaic-buttons-feature";

// Modalità da mostrare, nell'ordine dei pulsanti (solo Jolly si può escludere, con show_jolly).
export const mosaicModes = (st, config) => {
  const rank = (m) => {
    const i = MINIMAL_MODE_ORDER.indexOf(m);
    return i === -1 ? -1 : i;
  };
  const modes = [...(st.attributes.hvac_modes || [])].sort((a, b) => rank(a) - rank(b));
  if (config.show_jolly !== false && supportsJolly(st)) modes.push("jolly");
  return modes;
};

export class DomoMosaicButtonsFeature extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    color: { attribute: false },
    position: { attribute: false },
    _config: { state: true },
  };

  static styles = css`
    :host {
      display: block;
    }
    .modes {
      position: relative;
      display: flex;
      height: var(--feature-height, 42px);
      border-radius: var(--feature-border-radius, 12px);
      overflow: hidden;
    }
    .modes::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--disabled-color);
      opacity: 0.2;
    }
    button {
      position: relative;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 0;
      background: none;
      color: var(--primary-text-color);
      cursor: pointer;
      border-radius: var(--feature-border-radius, 12px);
      -webkit-tap-highlight-color: transparent;
    }
    button[disabled] {
      cursor: default;
      opacity: 0.5;
    }
    button:not([disabled]):hover::before {
      opacity: 0.2;
    }
    button::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: var(--btn-color);
      opacity: 0;
      transition: opacity 80ms ease-in-out;
    }
    button.sel {
      color: var(--white-color, #fff);
    }
    button.sel::before {
      opacity: 1;
    }
    /* Icona da 20 px come nel selettore nativo (ha-control-select). */
    ha-icon {
      --mdc-icon-size: 20px;
      position: relative;
      display: flex;
    }
  `;

  static getStubConfig() {
    return { type: `custom:${MOSAIC_BUTTONS_FEATURE_TYPE}` };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  _pick(mode) {
    this.hass.callService(...modeService(this.context.entity_id, mode)).catch((err) => {
      fireEvent(this, "hass-notification", { message: (err && err.message) || String(err) });
    });
  }

  render() {
    const st = this.context?.entity_id ? this.hass?.states[this.context.entity_id] : undefined;
    if (!this._config || !st || !st.entity_id.startsWith("climate.")) return nothing;
    const modes = mosaicModes(st, this._config);
    if (!modes.length) return nothing;
    const current = currentMode(st);
    const unavailable = st.state === "unavailable";
    return html`<div class="modes">
      ${modes.map(
        (mode) => html`<button
          class=${mode === current ? "sel" : ""}
          style="--btn-color: ${modeColor(mode)}"
          ?disabled=${unavailable}
          aria-label=${mode}
          @click=${() => this._pick(mode)}
        >
          <ha-icon .icon=${HVAC_ICONS[mode] || "mdi:thermostat"}></ha-icon>
        </button>`
      )}
    </div>`;
  }
}
