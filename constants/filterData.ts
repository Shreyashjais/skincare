export const FILTER_GROUPS = [
  {
    title: "Skin Concern",
    key: "concern",
    options: [
      { label: "Barrier Repair", value: "barrier-repair" },
      { label: "Dryness & Dehydration", value: "dryness" },
      { label: "Redness & Sensitivity", value: "redness" },
      { label: "UV Protection", value: "uv-protection" },
    ],
  },
  {
    title: "Key Ingredient",
    key: "ingredient",
    options: [
      { label: "Ceramides", value: "ceramides" },
      { label: "Squalane", value: "squalane" },
      { label: "Niacinamide", value: "niacinamide" },
      { label: "Non-Nano Zinc", value: "zinc" },
    ],
  },
  {
    title: "Availability",
    key: "stock",
    options: [{ label: "In Stock Only", value: "in" }],
  },
];

export const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];