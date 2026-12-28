import { products } from "@/constants/productData";
import SectionHeader from "@/components/general/sectionHeader";
import ProductCard from "@/components/products/productCard";

export default function GiftSets() {
  const giftProducts = products.slice(0, 4);

  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16 ">
      <div className="mb-6">
        <SectionHeader
          eyebrow="Thoughtful Gifting"
          title="Gift Sets & Rituals"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {giftProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}