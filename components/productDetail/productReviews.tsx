import { IProductDetail } from "@/interface/productDetail";

export default function ProductReviews({ product }: { product: IProductDetail }) {
  return (
    <section className="mt-10 grid gap-4 border-t border-outline-variant pt-10 md:grid-cols-3">
      <div>
        <p className="text-[11px] font-bold uppercase text-secondary">Customer Reviews</p>
        <h2 className="mt-2 font-display text-3xl text-text">{product.rating.toFixed(1)} out of 5</h2>
        <p className="mt-2 text-xs text-secondary">{product.reviewSummary}</p>
      </div>

      {product.reviews.map((review) => (
        <article key={review.id} className="border border-outline-variant bg-surface-container p-4 text-xs">
          <div className="flex justify-between gap-2">
            <h3 className="font-bold">{review.author}</h3>
            <span role="img" aria-label={`${review.rating} out of 5 stars`}>
              {"★".repeat(review.rating)}
            </span>
          </div>
          <p className="mt-2 leading-5">“{review.comment}”</p>
          <p className="mt-2 text-[11px] font-bold text-secondary">
            {review.isVerified && "Verified Buyer · "}
            {review.skinType}
          </p>
        </article>
      ))}
    </section>
  );
}
