// Fixed brand identity — printed on every creative regardless of input.
export const BRAND = {
  agentName: "Anshul Joshi",
  agencyName: "Anshul Joshi Properties",
  monogram: "AJ",
  contactLine: "+91 98765 43210 · anshul.joshi.properties@gmail.com",
};

export const EMPTY_FORM = {
  propertyType: "",
  location: "",
  price: "",
  highlights: "",
};

// Splits a free-text highlights field into short display chips.
// Accepts commas, newlines, bullet characters, or " / " as separators.
export function parseHighlights(raw) {
  if (!raw) return [];
  return raw
    .split(/[\n,•|]| \/ /g)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);
}
