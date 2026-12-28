import { products } from "@/constants/productData";
import SectionHeader from "@/components/general/sectionHeader";
import ProductCard from "@/components/products/productCard";

export default function TrendingProducts() {
  const trendingProducts = products.slice(2, 6);

  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mb-6">
        <SectionHeader
          eyebrow="Currently Trending"
          title="Trending Essentials"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {trendingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}