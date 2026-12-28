"use client";


import { IProduct } from "@/interface/product";
import ProductCard from "../products/productCard";

export default function ProductGrid({ products }: { products: IProduct[] }) {


  if (!products.length) {
    return <p className="py-16 text-center text-sm text-secondary">No products match these filters.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product}  />
      ))}
    </div>
  );
}