import { notFound } from "next/navigation";

import ProductGallery from "@/components/productDetail/productGallery";
import ProductInfo from "@/components/productDetail/productInfo";
import ProductReviews from "@/components/productDetail/productReviews";
import RelatedProducts from "@/components/productDetail/relatedProducts";
import { products } from "@/constants/productData";
import { getProductDetail } from "@/constants/productDetails";
import Breadcrumbs from "@/components/general/breadCrumb";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductDetail(slug);
  if (!product) notFound();

  const related = products.filter((item) => item.isActive && product.pairsWith.includes(item.slug));

  return (
    
    <div key={product.id} className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop All", href: "/shop" },
          { label: product.name },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <ProductGallery images={product.images} name={product.name} />
        <ProductInfo product={product} />
      </div>

      <ProductReviews product={product} />
      <RelatedProducts products={related} />
    </div>
  );
}