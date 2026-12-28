import HorizontalProductCard from "@/components/products/horizontalProductCard";
import { products } from "@/constants/productData";


export default function FeaturedBundle() {
  const product = products[0];

  if (!product) return null;

  return (
    <HorizontalProductCard
      eyebrow={product.category}
      name={product.name}
      description={product.description}
      price={product.price}
      image={product.image}
      imageAlt={product.name}
      slug={product.slug}
      
    />
  );
}