import Image from "next/image";

interface ReviewCardProps {
  quote: string;
  customer: string;
  skinType: string;
  productName?: string;
}

export default function ReviewCard({
  quote,
  customer,
  skinType,
  productName,
}: ReviewCardProps) {
  return (
    <article className="relative flex min-h-72 sm:min-h-80">
      <Image
        src="/assets/review.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 576px, 566px"
        className="object-fill"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-white/35" />
      <div className="relative flex w-full flex-col justify-center px-[21%] py-8">
        <p className="text-[10px] font-bold uppercase flex justify-between">
          <span
            className="text-accent"
            role="img"
            aria-label="5 out of 5 stars"
          >
            ★★★★★
          </span>
          <div> {productName && ` · ${productName}`}</div>
        </p>
        <blockquote className="mt-2 font-display text-sm italic leading-relaxed text-text line-clamp-4">
          “{quote}”
        </blockquote>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-primary/15 pt-3">
          <span className="font-display text-xs font-semibold sm:text-sm text-text">
            — {customer}
          </span>
          <span className="text-[10px] text-secondary">{skinType}</span>
        </div>
      </div>
    </article>
  );
}
