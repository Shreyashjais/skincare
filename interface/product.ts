
export type ProductBadge =
  | "BESTSELLER"
  | "NEW ARRIVAL"
  | "LIMITED EDITION";

export type ProductCategory =
  | "Serum"
  | "Moisturizer"
  | "Cleanser"
  | "Sun Care"
  | "Toner"
  | "Eye Care"
  | "Face Mask"
  | "Gift Set";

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

export interface IProductVariant {
  id: string;
  size: string;
  label: string;

  // Variant pricing
  price: number;
  priceAfterDiscount: number;
  percentOff: number;

  // Variant availability
  inStock: boolean;
  stockQuantity?: number;
}

export interface IProduct {
  // Product identity
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  currency: "INR";

  // Product information
  rating: number;
  reviewCount: number;
  description: string;
  image: string;

  // Product classification
  badge?: ProductBadge;
  isFeatured: boolean;
  isActive: boolean;
  concerns: SkinConcern[];
  ingredients: KeyIngredient[];

  // Product variants
  variants: IProductVariant[];

  // Freebie configuration
  isFreebie?: boolean;
  minimumCartValue?: number;
}
