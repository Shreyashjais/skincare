import { products } from "@/constants/productData";
import SectionHeader from "@/components/general/sectionHeader";
import HorizontalProductCard from "@/components/products/horizontalProductCard";

export default function NewArrivals() {
  const newArrivals = products.slice(6, 8);

  return (
    <section className="bg-background  py-12  lg:py-16">
      <div className="mb-6">
        <SectionHeader eyebrow="Just Introduced" title="Discover What's New" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 gap-8">
        {newArrivals.map((product) => (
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
