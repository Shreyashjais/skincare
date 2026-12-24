
export type ProductBadge = "BESTSELLER" | "NEW ARRIVAL" | "LIMITED EDITION";

export type ProductCategory =
  | "Serum"
  | "Moisturizer"
  | "Cleanser"
  | "Sun Care"
  | "Toner"
  | "Eye Care"
  | "Face Mask";

export interface IProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  size: string;
  price: number;
  currency: "USD";
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  badge?: ProductBadge;
  isFeatured: boolean;
  isActive: boolean;
}
