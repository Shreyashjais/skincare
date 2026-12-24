
"use client";

import { products } from "@/constants/productData";
import { IProduct } from "@/interface/product";
import ProductGridSection from "../products/productGridSection";


export default function Bestsellers() {
  const bestsellers = products.filter(
    (product) => product.isFeatured && product.isActive
  );

  const handleAddToBag = (product: IProduct) => {
    console.log("Adding product:", product.slug);
  };

  return (
    <ProductGridSection
      eyebrow="Most Loved"
      title="Bestselling Formulations"
      products={bestsellers}
      viewAllHref="/shop/bestsellers"
      onAddToBag={handleAddToBag}
    />
  );
}
