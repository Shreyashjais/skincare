
import type { Metadata } from "next";
import { Suspense } from "react";

import FilterTabs from "@/components/general/filterTabs";
import Breadcrumbs from "@/components/general/breadCrumb";
import ReviewCard from "@/components/reviews/reviewCard";
import { REVIEWS, SKIN_TABS } from "@/constants/reviewData";

export const metadata: Metadata = {
  title: "Customer Reviews | Skincare",
};

interface ReviewsPageProps {
  searchParams: Promise<{ skin?: string }>;
}

export default function ReviewsPage({ searchParams }: ReviewsPageProps) {
  return (
    <Suspense fallback={<ReviewsFallback />}>
      <ReviewsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ReviewsContent({ searchParams }: ReviewsPageProps) {
  const { skin = "all" } = await searchParams;

  const reviews = REVIEWS.filter(
    (review) => skin === "all" || review.skin === skin,
  );

  const skinLabel = (value: string) =>
    SKIN_TABS.find((tab) => tab.value === value)?.label ?? value;

  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container px-4 py-10 sm:px-6 lg:py-12">
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
          <div>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Customer Reviews" },
              ]}
            />

            <h1 className="mt-3 font-display text-4xl leading-tight text-text sm:text-5xl">
              Customer Reviews
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-secondary">
              Customers share how our barrier formulations fit into their daily
              ritual.
            </p>
          </div>

          <div className="border border-outline-variant bg-surface p-6 sm:p-8">
            <p className="font-display text-6xl text-text">4.9</p>
            <p className="mt-1 text-sm text-secondary">
              Based on 430 reviews
            </p>

            <div className="-mx-1 mt-5">
              <FilterTabs
                tabs={SKIN_TABS}
                paramKey="skin"
                label="Skin types"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {reviews.length === 0 ? (
            <p className="py-12 text-center text-sm text-secondary">
              No reviews for this skin type yet.
            </p>
          ) : (
            <div className="mx-auto grid max-w-xl gap-4 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  quote={review.quote}
                  customer={review.customer}
                  skinType={skinLabel(review.skin)}
                  productName={review.product}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ReviewsFallback() {
  return (
    <>
      <section className="min-h-70 animate-pulse bg-surface-container" />
      <section className="min-h-100 bg-surface px-4 py-12 sm:px-6" />
    </>
  );
}
