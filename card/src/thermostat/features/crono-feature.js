// Funzionalità "Crono" per le card con caratteristiche (menu "Aggiungi funzionalità").
// Mostra un pulsante che apre il quadrante del programma del cronotermostato.
// Se la card che la contiene sa gestire la richiesta (la nostra card termostato) la apre lei,
// altrimenti la funzionalità apre da sola la vista estesa.
import { LitElement, html, nothing } from "lit";
import { t } from "../i18n.js";

export const CRONO_FEATURE_TYPE = "domo-thermostat-crono-feature";
export const OPEN_PROGRAM_EVENT = "domo-open-program";

// Disponibile solo per i termostati che hanno il programma orario.
export const supportsCrono = (hass, context) => {
  const st = context?.entity_id ? hass?.states?.[context.entity_id] : undefined;
  return (
    !!st &&
    st.entity_id.startsWith("climate.") &&
    st.attributes.profile_by_day !== undefined
  );
};

export class DomoCronoFeature extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    color: { attribute: false },
    position: { attribute: false },
    _config: { state: true },
    _open: { state: true },
  };

  constructor() {
    super();
    this._open = false;
  }

  static getStubConfig() {
    return { type: `custom:${CRONO_FEATURE_TYPE}` };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  _press() {
    const ev = new CustomEvent(OPEN_PROGRAM_EVENT, {
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    // Se nessuno la gestisce (evento non annullato) apre la vista estesa da sola.
    if (this.dispatchEvent(ev)) this._open = true;
  }

  render() {
    const entityId = this.context?.entity_id;
    if (!this.hass || !supportsCrono(this.hass, this.context)) {
      return nothing;
    }
    const st = this.hass.states[entityId];
    return html`
      <domo-feature-button
        center
        icon="mdi:clock-outline"
        .lines=${[t(this.hass, "program")]}
        ?disabled=${st.state === "unavailable"}
        @click=${this._press}
      ></domo-feature-button>
      ${this._open
        ? html`<domo-thermostat-dialog
            .hass=${this.hass}
            entity-id=${entityId}
            open-program
            @closed=${() => {
              this._open = false;
            }}
          ></domo-thermostat-dialog>`
        : nothing}
    `;
  }
}
