
import { products } from "@/constants/productData";
import Link from "next/link";
import FeaturedHeroProduct from "./featuredHeroProduct";


export default function Hero() {
  const featuredProduct = products.find(
    (product) => product.id === "prod_001" && product.isActive
  );

  const featuredVariant = featuredProduct?.variants.find(
    (variant) => variant.inStock
  );

  return (
    <section className="relative flex min-h-[calc(100svh-8rem)] flex-col justify-end overflow-hidden bg-primary text-white lg:min-h-[calc(100svh-7.0625rem)]">
      <video
        src="/assets/heroVideo.mp4"
        poster="/images/hero-1.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-[65%_center] lg:object-center"
      />

      <div className="absolute inset-0 bg-text/40" />
      <div className="absolute inset-0 bg-linear-to-t from-text/65 via-text/20 to-transparent lg:bg-linear-to-r lg:from-text/55 lg:via-text/15 lg:to-transparent" />

      <div className="relative flex flex-1 flex-col justify-end gap-6 px-5 pb-6 pt-16 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
        <div className="max-w-4xl [text-shadow:0_2px_12px_rgb(36_30_24/0.5)] lg:self-center">
          <p className="text-sm font-bold uppercase lg:text-base">
            Barrier-first formulations
          </p>

          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl 2xl:text-8xl">
            Quiet Luxury for <br className="hidden sm:block" />
            Resilient Skin
          </h1>

          <p className="mt-5 hidden max-w-2xl text-lg leading-8 sm:block lg:text-xl">
            Cold-pressed botanical lipids and bio-identical ceramides formulated
            in small batches to restore calm, lasting hydration.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-shadow-none sm:flex-row sm:gap-4">
            <Link
              href="/shop"
              className="rounded-sm bg-white px-8 py-4 text-center text-base font-bold text-text hover:bg-surface-container"
            >
              Shop Bestsellers
            </Link>

            <Link
              href="/shop"
              className="rounded-sm border border-white/50 px-8 py-4 text-center text-base font-bold hover:bg-white/10"
            >
              Explore Ritual Sets
            </Link>
          </div>
        </div>

        {featuredProduct && featuredVariant && (
          <FeaturedHeroProduct
            product={featuredProduct}
            variant={featuredVariant}
          />
        )}
      </div>
    </section>
  );
}
