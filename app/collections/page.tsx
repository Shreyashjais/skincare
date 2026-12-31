import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import GiftSets from "@/components/collections/giftSets";
import BestSellers from "@/components/collections/bestSellers";
import NewArrivals from "@/components/collections/newArrivals";
import TrendingProducts from "@/components/collections/trending";
import { products } from "@/constants/productData";

export default function CollectionsPage() {
  const activeProducts = products.filter((product) => product.isActive);

  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Collections" },
            ]}
          />
        }
        title="Curated Skincare"
        description="Explore thoughtfully selected skincare essentials for every ritual and skin need."
        productCount={activeProducts.length}
      />

      <main className="mx-auto w-full max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-12 lg:space-y-20 lg:px-8 lg:py-16">
        <GiftSets />
        <BestSellers />
        <TrendingProducts />
        <NewArrivals />
      </main>
    </>
  );
}