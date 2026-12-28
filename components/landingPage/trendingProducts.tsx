"use client";

import { products } from "@/constants/productData";
import ProductGridSection from "../products/productGridSection";

export default function TrendingProducts() {
  const trendingProducts = products
    .filter((product) => product.isActive)
    .slice(2, 6);

  return (
    <ProductGridSection
      eyebrow="Currently Trending"
      title="Trending Essentials"
      products={trendingProducts}
      viewAllHref="/shop"
    />
  );
}