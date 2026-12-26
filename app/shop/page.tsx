
import { Suspense } from "react";

import FilterTabs from "@/components/general/filterTabs";
import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import FilterPanel from "@/components/shop/filterPanel";
import ShopToolbar from "@/components/shop/shopToolbar";
import ProductGrid from "@/components/shop/productGrid";

import { products } from "@/constants/productData";

const CATEGORY_TABS = [
  { label: "All", value: "all", category: null },
  { label: "Cleansers", value: "cleansers", category: "Cleanser" },
  { label: "Serums & Oils", value: "serums-oils", category: "Serum" },
  { label: "Moisturizers", value: "moisturizers", category: "Moisturizer" },
  { label: "Sun Care", value: "sun-care", category: "Sun Care" },
  { label: "Sets & Travel", value: "sets-travel", category: "Set" },
];

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    concern?: string;
    ingredient?: string;
    stock?: string;
    sort?: string;
  }>;
}

// Main page - remains a Server Component
export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <Suspense fallback={<ShopPageSkeleton />}>
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}

// Async component - handles URL parameters and filtering
async function ShopContent({ searchParams }: ShopPageProps) {
  const {
    category = "all",
    concern,
    ingredient,
    stock,
    sort,
  } = await searchParams;

  const selected = CATEGORY_TABS.find(
    (tab) => tab.value === category
  );

  const matches = (
    param?: string,
    values: string[] = []
  ) =>
    !param ||
    param
      .split(",")
      .some((value) => values.includes(value));

  const activeProducts = products.filter(
    (product) => product.isActive
  );

  const filteredProducts = activeProducts
    .filter(
      (product) =>
        (category === "all" ||
          product.category === selected?.category) &&
        matches(concern, product.concerns) &&
        matches(ingredient, product.ingredients) &&
        (stock !== "in" || product.inStock)
    )
    .sort((a, b) => {
      if (sort === "price-asc") {
        return a.price - b.price;
      }

      if (sort === "price-desc") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

      return Number(b.isFeatured) - Number(a.isFeatured);
    });

  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop All" },
            ]}
          />
        }
        title="All Formulations"
        description="Science-backed daily essentials formulated without synthetic fragrance to support a calm, resilient skin barrier."
        productCount={filteredProducts.length}
      >
        <FilterTabs
          tabs={CATEGORY_TABS}
          paramKey="category"
          label="Product categories"
        />
      </ShopBanner>

      <div className="grid gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden border-r border-outline-variant pr-5 lg:block">
          <FilterPanel />
        </aside>

        <div className="min-w-0">
          <ShopToolbar
            shown={filteredProducts.length}
            total={activeProducts.length}
          />

          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </>
  );
}

// Loading fallback for prerendering and Suspense
function ShopPageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-56 bg-[#F5F3EF]" />

      <div className="grid gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="hidden space-y-4 lg:block">
          <div className="h-6 w-32 rounded bg-gray-200" />
          <div className="h-8 w-full rounded bg-gray-200" />
          <div className="h-8 w-full rounded bg-gray-200" />
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item}>
              <div className="aspect-3/4 rounded bg-gray-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
