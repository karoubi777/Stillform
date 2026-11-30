import type { ProductSizing } from "../types/product";
export const clothingSizing: ProductSizing = {
  type: "alpha",
  label: "Size",
  guide: {
    title: "Clothing size guide",
    unit: "cm",
    columns: ["Chest", "Waist", "Hip", "Length"],
    rows: [
      { size: "XS", measurements: [82, 64, 90, 60] },
      { size: "S", measurements: [86, 68, 94, 61] },
      { size: "M", measurements: [90, 72, 98, 62] },
      { size: "L", measurements: [96, 78, 104, 63] },
      { size: "XL", measurements: [102, 84, 110, 64] },
    ],
    note: "Illustrative measurements for mock data only.",
  },
};

export const bagSizing: ProductSizing = {
  type: "one-size",
  label: "Size",
};

export const shoeSizing: ProductSizing = {
  type: "shoe",
  label: "EU Size",
  system: "EU",
  guide: {
    title: "Shoe size guide",
    unit: "cm",
    columns: ["Foot length"],
    rows: [
      { size: "38", measurements: [24] },
      { size: "39", measurements: [24.5] },
      { size: "40", measurements: [25] },
      { size: "41", measurements: [25.5] },
    ],
  },
};
