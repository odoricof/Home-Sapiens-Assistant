// Disposizione delle funzionalità nella card Mosaico, come nella card nativa:
// "bottom" tutte sotto; "inline" la prima accanto al contenuto e le altre sotto su 2 colonne.
const INLINE_COLUMNS = 2;

export const computeFeatureLayout = (features, position) => {
  if (position !== "inline") {
    return { inline: [], below: features || [], columns: 1 };
  }
  const inline = (features || []).slice(0, 1);
  const below = (features || []).slice(1);
  return { inline, below, columns: Math.min(below.length, INLINE_COLUMNS) };
};

export const computeFeatureRows = (features, position) => {
  const { below, columns } = computeFeatureLayout(features, position);
  return Math.ceil(below.length / Math.max(columns, 1));
};
