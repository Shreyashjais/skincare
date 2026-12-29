import { products } from "@/constants/productData";
import SectionHeader from "@/components/general/sectionHeader";
import HorizontalProductCard from "@/components/products/horizontalProductCard";

export default function BestSellers() {
  const bestSellers = products.slice(0, 2);

  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-6">
        <SectionHeader
          eyebrow="Most Loved"
          title="Our Bestsellers"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {bestSellers.map((product) => (
          <HorizontalProductCard
  key={product.id}
  product={product}
  eyebrow={product.category}
/>
        ))}
      </div>
    </section>
  );
}