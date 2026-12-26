import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/productDetail/productGallery";
import ProductInfo from "@/components/productDetail/productInfo";
import ProductReviews from "@/components/productDetail/productReviews";
import RelatedProducts from "@/components/productDetail/relatedProducts";
import { products } from "@/constants/productData";
import { getProductDetail } from "@/constants/productDetails";
import Breadcrumbs from "@/components/general/breadCrumb";
import TrackRecentlyViewed from "@/components/productDetail/trackRecentlyViewed";
import RecentlyViewed from "@/components/productDetail/recentlyViewed";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductDetail(slug);

  if (!product) {
    notFound();
  }

  const related = products.filter(
    (item) => item.isActive && product.pairsWith.includes(item.slug),
  );

  return (
    <div
      key={product.id}
      className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6"
    >
      <TrackRecentlyViewed
        product={products.find((item) => item.id === product.id)!}
      />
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
      <RecentlyViewed/>
    </div>
  );
}

function ProductPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl animate-pulse px-4 py-6 sm:px-6">
      <div className="mb-8 h-4 w-48 rounded bg-gray-200" />
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="aspect-square rounded bg-gray-200" />
        <div className="space-y-5">
          <div className="h-6 w-3/4 rounded bg-gray-200" />
          <div className="h-4 w-1/2 rounded bg-gray-200" />
          <div className="h-10 w-1/3 rounded bg-gray-200" />
          <div className="h-24 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
