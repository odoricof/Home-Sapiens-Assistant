// Editor grafico (UI) delle card, basato su ha-form come l'editor nativo.
// Come nell'editor nativo del termostato c'è anche il menu "Caratteristiche" (funzionalità
// sotto il quadrante), ma con solo i nostri tre pulsanti: Modalità, Crono e Fan.
// La card minimal ne usa una variante senza caratteristiche (src/minimal-card-editor.js).

import { LitElement, css, html, nothing } from "lit";
import { SUPPORTED_DOMAINS } from "./const.js";
import "./features/features-editor.js";
import { computeDomain, ensureFeaturesEditor, fireEvent } from "./ha-helpers.js";
import { t } from "./i18n.js";

export class DomoThermostatCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _featuresReady: { state: true },
  };

  static styles = css`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
    ha-expansion-panel {
      display: block;
      --expansion-panel-content-padding: 0;
      border-radius: 6px;
      --ha-card-border-radius: 6px;
    }
    ha-expansion-panel ha-icon {
      color: var(--secondary-text-color);
    }
    h3 {
      margin: 0;
      font-size: inherit;
      font-weight: inherit;
    }
    .content {
      padding: 12px;
    }
  `;

  constructor() {
    super();
    this._featuresReady = false;
  }

  // Campi mostrati nell'editor (le varianti li sovrascrivono).
  get schema() {
    return [
      { name: "entity", required: true, selector: { entity: { domain: SUPPORTED_DOMAINS } } },
      { name: "name", selector: { text: {} } },
      { name: "theme", selector: { theme: {} } },
      { name: "show_current_as_primary", selector: { boolean: {} } },
    ];
  }

  // Dati mostrati dal form (le varianti possono aggiungere campi calcolati).
  get formData() {
    return this._config;
  }

  // Le varianti senza caratteristiche lo sovrascrivono con false.
  get showFeatures() {
    return true;
  }

  // Elenco di funzionalità proposto nel menu ("thermostat" o "mosaic").
  get featuresKind() {
    return "thermostat";
  }

  // La card Mosaico distingue "nessuna caratteristica" (elenco vuoto) da "non impostato".
  get keepEmptyFeatures() {
    return false;
  }

  // Campi extra sotto l'elenco delle caratteristiche (la variante Mosaico aggiunge la posizione).
  _featuresExtra() {
    return nothing;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.showFeatures) {
      ensureFeaturesEditor().then(() => {
        this._featuresReady = true;
      });
    }
  }

  setConfig(config) {
    this._config = config;
  }

  _computeLabel = (schema) => {
    if (schema.name === "show_current_as_primary") {
      return this.hass.localize(
        "ui.panel.lovelace.editor.card.thermostat.show_current_as_primary"
      );
    }
    if (schema.name === "show_jolly") return t(this.hass, "showJolly");
    return (
      this.hass.localize(`ui.panel.lovelace.editor.card.generic.${schema.name}`) ||
      schema.name
    );
  };

  _valueChanged(ev) {
    fireEvent(this, "config-changed", { config: ev.detail.value });
  }

  // Aggiunta, rimozione e spostamento delle funzionalità.
  _featuresChanged(ev) {
    ev.stopPropagation();
    if (!this._config || !this.hass) return;
    const features = ev.detail.features;
    const config = { ...this._config, features };
    if (features.length === 0 && !this.keepEmptyFeatures) delete config.features;
    fireEvent(this, "config-changed", { config });
  }

  _featuresPanel() {
    // Le caratteristiche valgono solo per i termostati (non per lo scaldabagno).
    if (!this.showFeatures || computeDomain(this._config.entity || "") === "water_heater") {
      return nothing;
    }
    return html`
      <ha-expansion-panel outlined>
        <ha-icon slot="leading-icon" icon="mdi:list-box"></ha-icon>
        <h3 slot="header">
          ${this.hass.localize("ui.panel.lovelace.editor.card.generic.features")}
        </h3>
        <div class="content">
          ${this._featuresReady
            ? html`<domo-features-editor
                .hass=${this.hass}
                .context=${{ entity_id: this._config.entity }}
                .features=${this._config.features ?? []}
                .kind=${this.featuresKind}
                @features-changed=${this._featuresChanged}
              ></domo-features-editor>`
            : nothing}
          ${this._featuresExtra()}
        </div>
      </ha-expansion-panel>
    `;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this.formData}
        .schema=${this.schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
      ${this._featuresPanel()}
    `;
  }
}
