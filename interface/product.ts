export type ProductBadge = "BESTSELLER" | "NEW ARRIVAL" | "LIMITED EDITION";

export type ProductCategory =
  | "Serum"
  | "Moisturizer"
  | "Cleanser"
  | "Sun Care"
  | "Toner"
  | "Eye Care"
  | "Face Mask";

export type SkinConcern =
  | "barrier-repair"
  | "dryness"
  | "redness"
  | "uv-protection";

export type KeyIngredient =
  | "ceramides"
  | "squalane"
  | "niacinamide"
  | "zinc";

export interface IProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  size: string;
  price: number;
  currency: "INR";
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  badge?: ProductBadge;
  isFeatured: boolean;
  isActive: boolean;
  concerns: SkinConcern[];
  ingredients: KeyIngredient[];
  inStock: boolean;
}