import Link from "next/link";

import { products } from "@/constants/productData";
import SectionHeader from "../general/sectionHeader";
import CollectionCard from "./collectionCard";

export default function SkincareCollections() {
  const featuredProducts = products
    .slice(-3)
    .filter((product) => product.isActive);

  return (
    <section className="bg-surface px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <SectionHeader
            eyebrow="Curated by Concern"
            title="Skincare Collections"
          />

          <Link
            href="/shop"
            className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-text transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            View All
          </Link>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredProducts.map((product) => (
            <CollectionCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}