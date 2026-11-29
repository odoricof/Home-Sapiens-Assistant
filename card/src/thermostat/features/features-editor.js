// Elenco delle caratteristiche nell'editor della card: stesso aspetto di quello nativo
// (trascinamento, rimozione, "Aggiungi funzionalità") ma con solo i nostri tre pulsanti:
// Modalità (Auto, Jolly, Man, Off), Crono e Fan.
import { LitElement, css, html, nothing } from "lit";
import { fireEvent } from "../ha-helpers.js";
import { t } from "../i18n.js";
import { CRONO_FEATURE_TYPE, supportsCrono } from "./crono-feature.js";
import { FAN_FEATURE_TYPE } from "./fan-feature.js";
import { MODES_FEATURE_TYPE } from "./modes-feature.js";
import { MOSAIC_BUTTONS_FEATURE_TYPE } from "./mosaic-buttons-feature.js";

const isClimate = (hass, context) =>
  !!context?.entity_id &&
  context.entity_id.startsWith("climate.") &&
  !!hass?.states?.[context.entity_id];

const attrs = (hass, context) => hass.states[context.entity_id].attributes;
const hasFanModes = (hass, context) =>
  isClimate(hass, context) && (attrs(hass, context).fan_modes || []).length > 0;
// Bit 1 e 2 di supported_features: temperatura target singola o a intervallo.
const hasTargetTemp = (hass, context) =>
  isClimate(hass, context) &&
  ((attrs(hass, context).supported_features || 0) & 3) !== 0;

const custom = (type) => `custom:${type}`;

// [tipo, testo, disponibile per questa entità]
// "thermostat": i nostri tre pulsanti della card Domo Thermostat.
// "mosaic": la nostra riga di pulsanti più due funzionalità native (ventilatore e temperatura).
const CATALOGS = {
  thermostat: [
    [custom(MODES_FEATURE_TYPE), "featureModes", isClimate],
    [custom(CRONO_FEATURE_TYPE), "featureProgram", supportsCrono],
    [custom(FAN_FEATURE_TYPE), "featureFan", hasFanModes],
  ],
  mosaic: [
    [custom(MOSAIC_BUTTONS_FEATURE_TYPE), "featureButtons", isClimate],
    ["climate-fan-modes", "featureFanModes", hasFanModes],
    ["target-temperature", "featureTargetTemp", hasTargetTemp],
  ],
};

export class DomoFeaturesEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    features: { attribute: false },
    kind: { attribute: false },
  };

  static styles = css`
    .feature {
      display: flex;
      align-items: center;
    }
    .handle {
      cursor: move;
      padding-inline-end: 8px;
      color: var(--secondary-text-color);
      display: flex;
    }
    .feature-content {
      flex: 1;
      min-width: 0;
    }
    .secondary {
      display: block;
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s, 12px);
    }
    ha-icon-button {
      color: var(--secondary-text-color);
    }
    ha-dropdown {
      display: block;
      margin-top: 8px;
    }
  `;

  get _catalog() {
    return CATALOGS[this.kind] || CATALOGS.thermostat;
  }

  _label(typeValue) {
    const found = this._catalog.find(([type]) => type === typeValue);
    return found ? t(this.hass, found[1]) : typeValue;
  }

  _supported(typeValue) {
    const found = this._catalog.find(([type]) => type === typeValue);
    return !!found && found[2](this.hass, this.context);
  }

  _emit(features) {
    fireEvent(this, "features-changed", { features });
  }

  _add(ev) {
    const value = ev.detail?.item?.value;
    if (!value) return;
    this._emit([...(this.features || []), { type: value }]);
  }

  _remove(index) {
    const features = (this.features || []).concat();
    features.splice(index, 1);
    this._emit(features);
  }

  _moved(ev) {
    ev.stopPropagation();
    const { oldIndex, newIndex } = ev.detail;
    const features = (this.features || []).concat();
    features.splice(newIndex, 0, features.splice(oldIndex, 1)[0]);
    this._emit(features);
  }

  render() {
    if (!this.hass) return nothing;
    const features = this.features || [];
    const used = features.map((f) => f.type);
    // Nel menu solo i pulsanti disponibili per questo termostato e non ancora aggiunti.
    const addable = this._catalog.filter(
      ([type, , supports]) => !used.includes(type) && supports(this.hass, this.context)
    );
    return html`
      <ha-sortable handle-selector=".handle" @item-moved=${this._moved}>
        <div class="features">
          ${features.map(
            (feature, index) => html`
              <div class="feature">
                <div class="handle">
                  <ha-icon icon="mdi:drag-horizontal-variant"></ha-icon>
                </div>
                <div class="feature-content">
                  <span>${this._label(feature.type)}</span>
                  ${this.context?.entity_id && !this._supported(feature.type)
                    ? html`<span class="secondary">
                        ${this.hass.localize("ui.panel.lovelace.editor.features.not_compatible")}
                      </span>`
                    : nothing}
                </div>
                <ha-icon-button
                  .label=${this.hass.localize("ui.panel.lovelace.editor.features.remove")}
                  @click=${() => this._remove(index)}
                >
                  <ha-icon icon="mdi:delete"></ha-icon>
                </ha-icon-button>
              </div>
            `
          )}
        </div>
      </ha-sortable>
      ${addable.length
        ? html`<ha-dropdown @wa-select=${this._add}>
            <ha-button slot="trigger" appearance="filled" size="s">
              <ha-icon slot="start" icon="mdi:plus"></ha-icon>
              ${this.hass.localize("ui.panel.lovelace.editor.features.add")}
            </ha-button>
            ${addable.map(
              ([type, key]) => html`<ha-dropdown-item .value=${type}>
                ${t(this.hass, key)}
              </ha-dropdown-item>`
            )}
          </ha-dropdown>`
        : nothing}
    `;
  }
}
