import Image from "next/image";

const reviews = [
  {
    id: "review_001",
    quote:
      "Within ten days of switching to the Barrier Serum and Ceramide Cream, the flaking around my cheeks completely settled without feeling heavy.",
    customer: "Nadia K.",
    skinType: "Dry / Sensitive Skin",
  },
  {
    id: "review_002",
    quote:
      "Finally a mineral SPF that disappears into medium-tan skin with zero white cast and no stinging around the eyes.",
    customer: "Marcus T.",
    skinType: "Combination Skin",
  },
];

export default function CustomerReviews() {
  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary">
            Love Letters From Our Community
          </span>
          <h2 className="mt-1 font-display text-2xl leading-tight sm:text-3xl">
            Rated 4.9 / 5 Across 1,200+ Reviews
          </h2>
        </div>

        {/* Review Cards */}
        <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-2">
          {reviews.map((review) => (
            <article key={review.id} className="relative flex min-h-72 sm:min-h-80">
              {/* object-fill shows the whole image, so the torn edges stay at the same % */}
              <Image
                src="/assets/review.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 576px, 566px"
                className="object-fill"
              />

              {/* Light overlay to soften the paper */}
              <div aria-hidden="true" className="absolute inset-0 bg-white/35" />

              {/* Side padding keeps content inside the paper */}
              <div className="relative flex w-full flex-col justify-center px-[21%] py-8">
                <div className="flex gap-1 text-accent" role="img" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>

                <blockquote className="mt-2 font-display text-sm italic leading-relaxed sm:text-base">
                  “{review.quote}”
                </blockquote>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-primary/15 pt-3">
                  <span className="font-display text-xs font-semibold sm:text-sm">
                    — {review.customer}
                  </span>
                  <span className="text-[10px] text-secondary">{review.skinType}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}