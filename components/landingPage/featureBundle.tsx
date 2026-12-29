import HorizontalProductCard from "@/components/products/horizontalProductCard";
import { products } from "@/constants/productData";

export default function FeaturedBundle() {
  const product = products[0];

  if (!product) return null;

  return (
    <HorizontalProductCard
      key={product.id}
      product={product}
      eyebrow={product.category}
    />
  );
}
