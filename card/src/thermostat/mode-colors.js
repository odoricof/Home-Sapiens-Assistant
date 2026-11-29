// Colori fissi per modalità (icona e pulsante selezionato): automatico verde, Jolly giallo,
// riscaldamento arancio, raffrescamento blu, spento grigio.
import { JOLLY_COLOR } from "./const.js";

const MODE_COLORS = {
  auto: "var(--state-climate-auto-color, #4caf50)",
  heat_cool: "var(--state-climate-heat_cool-color, #4caf50)",
  heat: "var(--state-climate-heat-color, #ff8100)",
  cool: "var(--state-climate-cool-color, #2b9af9)",
  dry: "var(--state-climate-dry-color, #efbd07)",
  fan_only: "var(--state-climate-fan_only-color, #8ac24a)",
  off: "var(--state-climate-off-color, var(--state-inactive-color, #9e9e9e))",
};

export const modeColor = (mode) =>
  mode === "jolly"
    ? JOLLY_COLOR
    : MODE_COLORS[mode] || "var(--state-climate-active-color, var(--state-active-color))";
