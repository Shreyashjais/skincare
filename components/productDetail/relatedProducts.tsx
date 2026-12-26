"use client";

import { IProduct } from "@/interface/product";
import ProductCard from "../products/productCard";

export default function RelatedProducts({ products }: { products: IProduct[] }) {
  if (!products.length) return null;

  return (
    <section className="mt-10 border-t border-outline-variant pt-10">
      <p className="text-[11px] font-bold uppercase text-secondary">Complete the Ritual</p>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl">Pairs Well With</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToBag={(item) => console.log("Add to bag:", item.id)} />
        ))}
      </div>
    </section>
  );
}