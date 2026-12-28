import ReviewCard from "../reviews/reviewCard";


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
        <div className="text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary">
            Love Letters From Our Community
          </span>

          <h2 className="mt-1 font-display text-2xl leading-tight sm:text-3xl text-text">
            Rated 4.9 / 5 Across 1,200+ Reviews
          </h2>
        </div>

        <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-2">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              quote={review.quote}
              customer={review.customer}
              skinType={review.skinType}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
