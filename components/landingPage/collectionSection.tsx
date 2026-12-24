
import Link from "next/link";

import { collections } from "@/constants/collectionData";
import SectionHeader from "../general/sectionHeader";
import CollectionCard from "./collectionCard";


export default function SkincareCollections() {
  const activeCollections = collections.filter(
    (collection) => collection.isActive
  );

  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">

      {/* Section Header */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Curated by Concern"
          title="Skincare Collections"
        />

        <Link
          href="/shop/collections"
          className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[10px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent sm:text-xs"
        >
          VIEW ALL
        </Link>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {activeCollections.map((collection) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
          />
        ))}
      </div>

    </section>
  );
}
