import { products } from "@/constants/productData";
import SectionHeader from "@/components/general/sectionHeader";
import HorizontalProductCard from "@/components/products/horizontalProductCard";

export default function NewArrivals() {
  const newArrivals = products.slice(6, 8);

  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-6">
        <SectionHeader
          eyebrow="Just Introduced"
          title="Discover What's New"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {newArrivals.map((product) => (
          <HorizontalProductCard
            key={product.id}
            slug={product.slug}
            eyebrow={product.category}
            name={product.name}
            description={product.description}
            price={product.price}
            image={product.image}
            imageAlt={product.name}
          />
        ))}
      </div>
    </section>
  );
}