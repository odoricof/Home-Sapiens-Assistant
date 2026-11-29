// Card "Mosaico": replica della tile card nativa con la funzione "modalità del termostato"
// (pulsanti con sola icona), più il pulsante Jolly dopo Automatico e le icone rosse
// di finestra aperta / persona assente. Toccando la card si apre la vista estesa.
// Come nella tile card nativa: disposizione del contenuto orizzontale o verticale, caratteristiche
// (funzionalità) sotto o in linea, e senza caratteristiche la card si restringe a una sola riga.
// Caratteristiche disponibili: la nostra riga di pulsanti (Jolly si può escludere con
// show_jolly), il ventilatore e la temperatura target native.

import { LitElement, css, html, nothing } from "lit";

import {
  DEFAULT_STEP_MINUTES,
  MINIMAL_EDITOR_TYPE,
  MINIMAL_TYPE,
  STEP_MINUTES,
} from "./const.js";
import {
  ACTION_BADGE_ICONS,
  actionColor,
  applyThemeOnElement,
  computeName,
  ensureHaElements,
  entityNotFoundText,
} from "./ha-helpers.js";
import { computeFeatureLayout, computeFeatureRows } from "./features/feature-layout.js";
import {
  MOSAIC_BUTTONS_FEATURE_TYPE,
  mosaicModes,
} from "./features/mosaic-buttons-feature.js";
import { currentMode } from "./hvac.js";
import { modeColor } from "./mode-colors.js";
import { statusFlags } from "./status-icons.js";
import "./status-icons.js";
import "./dialog/more-info-dialog.js";
import "./minimal-card-editor.js";

const BUTTONS_FEATURE = `custom:${MOSAIC_BUTTONS_FEATURE_TYPE}`;

// Il badge si mostra solo se il termostato è raggiungibile.
const unavailableOrNone = (st) => st.state === "unavailable" || st.state === "unknown";

export class DomoMinimalCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _dialogOpen: { state: true },
  };

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      overflow: hidden;
    }
    .background {
      position: absolute;
      inset: 0;
      margin: calc(-1 * var(--ha-card-border-width, 1px));
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
      overflow: hidden;
      cursor: pointer;
      transition: background-color 180ms ease-in-out;
    }
    .background:active {
      background: rgba(var(--rgb-primary-text-color, 127, 127, 127), 0.06);
    }
    .container {
      position: relative;
      margin: calc(-1 * var(--ha-card-border-width, 1px));
      display: flex;
      flex-direction: column;
      flex: 1;
      pointer-events: none;
    }
    .content {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 10px;
      min-height: var(--row-height, 56px);
      min-width: 0;
      box-sizing: border-box;
    }
    .content.vertical {
      flex-direction: column;
      text-align: center;
      justify-content: center;
      padding: 10px var(--ha-space-2, 8px);
    }
    .content.vertical .info {
      flex: none;
      width: 100%;
      align-items: center;
    }
    .content.vertical .info > * {
      max-width: 100%;
    }
    .content.vertical domo-status-icons {
      position: absolute;
      top: 8px;
      right: 8px;
    }
    .icon {
      position: relative;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    }
    .icon ha-state-icon {
      position: relative;
      --mdc-icon-size: 24px;
      color: var(--tile-color);
      --icon-primary-color: var(--tile-color);
      transition: color 180ms ease-in-out;
    }
    .badge {
      position: absolute;
      top: -3px;
      right: -3px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: var(--badge-color);
      color: var(--white-color, #fff);
      transition: background-color 180ms ease-in-out;
    }
    .badge ha-icon {
      --mdc-icon-size: 12px;
      display: flex;
    }
    .info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .primary,
    .secondary {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .primary {
      font-size: var(--ha-font-size-m, 14px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: var(--ha-line-height-normal, 1.5);
      letter-spacing: 0.1px;
      color: var(--primary-text-color);
    }
    .secondary {
      font-size: var(--ha-font-size-s, 12px);
      font-weight: var(--ha-font-weight-normal, 400);
      line-height: var(--ha-line-height-condensed, 1.2);
      letter-spacing: 0.4px;
      color: var(--primary-text-color);
    }
    domo-status-icons {
      flex: none;
    }
    .row {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .container.inline .row {
      flex-direction: row;
    }
    hui-card-features {
      --feature-color: var(--tile-color);
      pointer-events: auto;
    }
    .features {
      padding: 0 12px 12px 12px;
    }
    .container.inline .content {
      flex: 1;
    }
    .features-inline {
      flex: none;
      align-self: center;
      width: calc(50% - 12px);
      --feature-columns: 2;
      --feature-height: 36px;
      padding: 0 12px 0 0;
    }
    .container.inline.has-features-below .features {
      --ha-card-feature-column-gap: 24px;
    }
  `;

  constructor() {
    super();
    this._dialogOpen = false;
  }

  static getConfigElement() {
    return document.createElement(MINIMAL_EDITOR_TYPE);
  }

  static getStubConfig(hass, entities, entitiesFallback) {
    const pool = [...(entities || []), ...(entitiesFallback || [])];
    const found =
      pool.find((id) => id.startsWith("climate.")) ||
      Object.keys(hass?.states || {}).find((id) => id.startsWith("climate."));
    return {
      type: `custom:${MINIMAL_TYPE}`,
      entity: found || "",
      features: [{ type: BUTTONS_FEATURE }],
    };
  }

  setConfig(config) {
    if (!config || !config.entity || !config.entity.startsWith("climate.")) {
      throw new Error("Specify an entity from within the climate domain");
    }
    const step = Number(config.step_minutes);
    // Senza "features" resta la riga di pulsanti (come prima delle caratteristiche).
    // Alla riga di pulsanti si passa l'impostazione show_jolly.
    const flags = { show_jolly: config.show_jolly !== false };
    const raw = Array.isArray(config.features) ? config.features : [{ type: BUTTONS_FEATURE }];
    this._features = raw.map((f) => (f.type === BUTTONS_FEATURE ? { ...f, ...flags } : f));
    this._layoutSig = undefined;
    this._featureContext = { entity_id: config.entity };
    this._config = {
      ...config,
      show_jolly: config.show_jolly !== false,
      vertical: Boolean(config.vertical),
      step_minutes: STEP_MINUTES.includes(step) ? step : DEFAULT_STEP_MINUTES,
    };
  }

  _featurePosition() {
    if (this._config.vertical) return "bottom";
    return this._config.features_position || "bottom";
  }

  // Caratteristiche da mostrare: la riga di pulsanti sparisce se non ha pulsanti.
  _visibleFeatures(st) {
    return (this._features || []).filter(
      (f) => f.type !== BUTTONS_FEATURE || !st || mosaicModes(st, f).length > 0
    );
  }

  // Disposizione (in linea / sotto), ricalcolata solo se cambia qualcosa.
  _layout(st) {
    const visible = this._visibleFeatures(st);
    const position = this._featurePosition();
    const sig = `${visible.map((f) => this._features.indexOf(f)).join(",")}|${position}`;
    if (this._layoutSig !== sig || !this._layoutCache) {
      this._layoutSig = sig;
      this._layoutCache = computeFeatureLayout(visible, position);
    }
    return this._layoutCache;
  }

  _featureRows() {
    const st = this.hass?.states?.[this._config?.entity];
    return computeFeatureRows(this._visibleFeatures(st), this._featurePosition());
  }

  getCardSize() {
    return 1 + (this._config?.vertical ? 1 : 0) + this._featureRows();
  }

  getGridOptions() {
    const st = this.hass?.states?.[this._config?.entity];
    let rows = 1;
    let minColumns = 6;
    if (this._config && this._visibleFeatures(st).length) {
      if (this._featurePosition() === "inline") minColumns = 12;
      rows += this._featureRows();
    }
    if (this._config?.vertical) {
      rows++;
      minColumns = 3;
    }
    return { columns: 6, rows, min_columns: minColumns, min_rows: rows };
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._config) ensureHaElements(this._config.entity);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._dialogOpen = false;
  }

  updated(changed) {
    if (!this._config || !this.hass) return;
    if (changed.has("hass") || changed.has("_config")) {
      const old = changed.get("hass");
      const oldCfg = changed.get("_config");
      if (!old || !oldCfg || old.themes !== this.hass.themes || oldCfg.theme !== this._config.theme) {
        applyThemeOnElement(this, this.hass.themes, this._config.theme);
      }
    }
  }

  _secondary(st) {
    const h = this.hass;
    const action = st.attributes.hvac_action
      ? h.formatEntityAttributeValue?.(st, "hvac_action")
      : null;
    const state = action || h.formatEntityState?.(st) || st.state;
    const temp =
      st.attributes.current_temperature != null
        ? h.formatEntityAttributeValue?.(st, "current_temperature")
        : null;
    return [state, temp].filter(Boolean).join(" · ");
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const st = this.hass.states[this._config.entity];
    if (!st) {
      return html`<hui-warning>${entityNotFoundText(this.hass, this._config.entity)}</hui-warning>`;
    }
    const flags = statusFlags(st);
    const action = st.attributes.hvac_action;
    const badgeIcon = unavailableOrNone(st) ? null : ACTION_BADGE_ICONS[action];
    const current = currentMode(st);
    const unavailable = st.state === "unavailable";
    const layout = this._layout(st);
    // L'icona ha il colore della modalità impostata (Jolly giallo).
    const color = unavailable
      ? "var(--state-unavailable-color)"
      : modeColor(current);

    return html`
      <ha-card style="--tile-color: ${color}">
        <div
          class="background"
          role="button"
          tabindex="0"
          @click=${() => (this._dialogOpen = true)}
          @keydown=${(ev) => {
            if (ev.key === "Enter" || ev.key === " ") this._dialogOpen = true;
          }}
        ></div>
        <div
          class="container ${layout.inline.length ? "inline" : ""} ${layout.inline.length &&
          layout.below.length
            ? "has-features-below"
            : ""}"
        >
          <div class="row">
          <div class="content ${this._config.vertical ? "vertical" : ""}">
            <div class="icon">
              <ha-state-icon .hass=${this.hass} .stateObj=${st}></ha-state-icon>
              ${badgeIcon
                ? html`<div class="badge" style="--badge-color: ${actionColor(action)}">
                    <ha-icon .icon=${badgeIcon}></ha-icon>
                  </div>`
                : nothing}
            </div>
            <div class="info">
              <span class="primary">${computeName(this.hass, st, this._config.name)}</span>
              <span class="secondary">${this._secondary(st)}</span>
            </div>
            <domo-status-icons
              ?window-open=${flags.windowOpen}
              ?absent=${flags.absent}
            ></domo-status-icons>
          </div>
          ${layout.inline.length
            ? html`<hui-card-features
                class="features-inline"
                .hass=${this.hass}
                .context=${this._featureContext}
                .color=${this._config.color}
                .features=${layout.inline}
              ></hui-card-features>`
            : nothing}
          </div>
          ${layout.below.length
            ? html`<hui-card-features
                class="features"
                .columns=${layout.columns}
                .hass=${this.hass}
                .context=${this._featureContext}
                .color=${this._config.color}
                .features=${layout.below}
              ></hui-card-features>`
            : nothing}
        </div>
        ${this._dialogOpen
          ? html`<domo-thermostat-dialog
              .hass=${this.hass}
              entity-id=${this._config.entity}
              step-minutes=${this._config.step_minutes}
              @closed=${() => (this._dialogOpen = false)}
            ></domo-thermostat-dialog>`
          : nothing}
      </ha-card>
    `;
  }
}
