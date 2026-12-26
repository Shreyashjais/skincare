import { IProduct } from "./product";

export interface IProductVariant {
  id: string;
  size: string; 
  label: string; 
  price: number; 
  inStock: boolean;
}

export interface IProductReview {
  id: string;
  author: string;
  rating: number; 
  comment: string;
  skinType: string;
  isVerified: boolean;
}

export interface IProductDetail extends IProduct {
  collection: string; 
  longDescription: string;
  images: string[];
  variants: IProductVariant[];
  benefits: string;
  keyIngredients: { name: string; description: string }[];
  howToUse: string;
  formulation: string;
  reviewSummary: string;
  reviews: IProductReview[];
  pairsWith: string[]; 
}