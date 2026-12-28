
"use client";

import { products } from "@/constants/productData";
import ProductGridSection from "../products/productGridSection";


export default function Bestsellers() {
  const bestsellers = products.filter(
    (product) => product.isFeatured && product.isActive
  );



  return (
    <ProductGridSection
      eyebrow="Most Loved"
      title="Bestselling Formulations"
      products={bestsellers}
      viewAllHref="/shop"
    />
  );
}
