
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

interface HorizontalProductCardProps {
  slug: string;
  eyebrow: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt?: string;
}

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function HorizontalProductCard({
  slug,
  eyebrow,
  name,
  description,
  price,
  originalPrice,
  image,
  imageAlt,
}: HorizontalProductCardProps) {
  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <section className="bg-background lg:py-4">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-12">
        <Link
          href={`/shop/${slug}`}
          aria-label={`View ${name}`}
          className="relative block aspect-[1.3/1] w-full overflow-hidden bg-surface-container"
        >
          <Image
            src={image}
            alt={imageAlt || name}
            fill
            sizes="(max-width: 1024px) 100vw, 576px"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        </Link>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
            {eyebrow}
          </span>

          <h2 className="mt-2 font-display text-3xl leading-tight text-text tracking-tight sm:text-4xl lg:text-4xl">
            {name}
          </h2>

          <p className="mt-4 max-w-xl text-xs leading-6 text-secondary sm:text-sm">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="font-display text-2xl sm:text-3xl text-text">
              {formatPrice.format(price)}
            </span>

            {originalPrice && originalPrice > price && (
              <>
                <span className="text-xs text-secondary line-through">
                  {formatPrice.format(originalPrice)}
                </span>

                <span className="bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase tracking-wide">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-container"
          >
            <ShoppingBag size={14} strokeWidth={1.7} />
            Add to Bag
          </button>
        </div>
      </div>
    </section>
  );
}
