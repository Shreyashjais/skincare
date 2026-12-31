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

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <CategorySections />
      </main>
    </>
  );
}