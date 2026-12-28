import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import GiftSets from "@/components/collections/giftSets";
import BestSellers from "@/components/collections/bestSellers";
import NewArrivals from "@/components/collections/newArrivals";
import { products } from "@/constants/productData";
import TrendingProducts from "@/components/collections/trending";

export default function CollectionsPage() {
  const activeProducts = products.filter((product) => product.isActive);

  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Collections" }
            ]}
          />
        }
        title="Curated Skincare"
        description="Explore thoughtfully selected skincare essentials for every ritual and skin need."
        productCount={activeProducts.length}
      />
      <GiftSets />
      <BestSellers />
      <TrendingProducts />
      <NewArrivals />
    </>
  );
}