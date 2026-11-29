// Editor della card Mosaico, come quello della tile card nativa: campi base, l'interruttore del
// pulsante Jolly, la sezione "Contenuto" con la sola "Disposizione del contenuto"
// e il menu "Caratteristiche" con la nostra riga di pulsanti, il ventilatore e la temperatura.
import { html, nothing } from "lit";
import { MOSAIC_BUTTONS_FEATURE_TYPE } from "./features/mosaic-buttons-feature.js";
import { fireEvent } from "./ha-helpers.js";
import { t } from "./i18n.js";
import { DomoThermostatCardEditor } from "./thermostat-card-editor.js";

const BUTTONS_FEATURE = `custom:${MOSAIC_BUTTONS_FEATURE_TYPE}`;

export class DomoMinimalCardEditor extends DomoThermostatCardEditor {
  get featuresKind() {
    return "mosaic";
  }

  get keepEmptyFeatures() {
    return true;
  }

  // Senza "features" nella configurazione la card mostra la riga di pulsanti (come all'inizio).
  _hasButtons() {
    const features = this._config?.features;
    return !Array.isArray(features) || features.some((f) => f.type === BUTTONS_FEATURE);
  }

  get schema() {
    // L'interruttore di Jolly serve solo se la riga di pulsanti è tra le caratteristiche.
    const buttons = this._hasButtons();
    const key = `${this.hass?.language}|${buttons}`;
    if (this._schemaKey === key) return this._schemaCache;
    const localize = this.hass.localize.bind(this.hass);
    this._schemaKey = key;
    this._schemaCache = [
      { name: "entity", required: true, selector: { entity: { domain: ["climate"] } } },
      { name: "name", selector: { text: {} } },
      { name: "theme", selector: { theme: {} } },
      ...(buttons ? [{ name: "show_jolly", selector: { boolean: {} } }] : []),
      {
        name: "content",
        type: "expandable",
        flatten: true,
        icon: "mdi:text-short",
        schema: [
          {
            name: "content_layout",
            required: true,
            selector: {
              select: {
                mode: "box",
                options: ["horizontal", "vertical"].map((value) => ({
                  label: localize(
                    `ui.panel.lovelace.editor.card.tile.content_layout_options.${value}`
                  ),
                  value,
                  image: {
                    src: `/static/images/form/tile_content_layout_${value}.svg`,
                    src_dark: `/static/images/form/tile_content_layout_${value}_dark.svg`,
                    flip_rtl: true,
                  },
                })),
              },
            },
          },
        ],
      },
    ];
    return this._schemaCache;
  }

  // Jolly è attivo se non indicato: l'editor lo mostra acceso di default.
  // La disposizione è salvata come "vertical" (vero/falso) come nella tile card nativa.
  get formData() {
    const data = {
      show_jolly: true,
      ...this._config,
      content_layout: this._config.vertical ? "vertical" : "horizontal",
    };
    return data;
  }

  _valueChanged(ev) {
    const config = { ...ev.detail.value };
    if (config.content_layout) {
      config.vertical = config.content_layout === "vertical";
      delete config.content_layout;
    }
    super._valueChanged({ detail: { value: config } });
  }

  // Posizione delle caratteristiche (sotto o in linea), come nella tile card nativa.
  // Compare solo se ci sono caratteristiche; con la disposizione verticale resta "sotto".
  _featuresExtra() {
    if (!(this._config.features?.length > 0)) return nothing;
    const localize = this.hass.localize.bind(this.hass);
    const vertical = Boolean(this._config.vertical);
    const schema = [
      {
        name: "features_position",
        required: true,
        selector: {
          select: {
            mode: "box",
            options: ["bottom", "inline"].map((value) => ({
              label: localize(
                `ui.panel.lovelace.editor.card.tile.features_position_options.${value}`
              ),
              description: localize(
                `ui.panel.lovelace.editor.card.tile.features_position_options.${value}_description`
              ),
              value,
              image: {
                src: `/static/images/form/tile_features_position_${value}.svg`,
                src_dark: `/static/images/form/tile_features_position_${value}_dark.svg`,
                flip_rtl: true,
              },
              disabled: vertical && value === "inline",
            })),
          },
        },
      },
    ];
    const data = {
      features_position: vertical ? "bottom" : this._config.features_position || "bottom",
    };
    return html`<ha-form
      style="display:block;margin-top:24px;margin-bottom:0"
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${this._computeLabel}
      .computeHelper=${(s) =>
        vertical && s.name === "features_position"
          ? localize("ui.panel.lovelace.editor.card.tile.features_position_helper_vertical")
          : undefined}
      @value-changed=${this._positionChanged}
    ></ha-form>`;
  }

  _positionChanged(ev) {
    ev.stopPropagation();
    fireEvent(this, "config-changed", {
      config: { ...this._config, features_position: ev.detail.value.features_position },
    });
  }

  _computeLabel = (schema) => {
    const h = this.hass;
    if (schema.name === "show_jolly") return t(h, "showJolly");
    if (schema.name === "content_layout" || schema.name === "features_position") {
      return h.localize(`ui.panel.lovelace.editor.card.tile.${schema.name}`);
    }
    return h.localize(`ui.panel.lovelace.editor.card.generic.${schema.name}`) || schema.name;
  };
}
