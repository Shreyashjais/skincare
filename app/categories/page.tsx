import CategorySections from "@/components/categories/categorySection";
import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";

export default function CategoriesPage() {
  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Categories" },
            ]}
          />
        }
        title="Explore by Category"
        description="Discover skincare essentials curated for every step of your daily routine."
      />

      <CategorySections/>
    </>
  );
}