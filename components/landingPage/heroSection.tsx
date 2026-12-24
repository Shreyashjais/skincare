import Image from "next/image";
import Link from "next/link";

const price = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
}).format(1499);

export default function Hero() {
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
      <div className="absolute inset-0 bg-primary/30" />
      <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/40 to-transparent lg:bg-linear-to-r lg:from-primary/85 lg:via-primary/50" />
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
            Cold-pressed botanical lipids and bio-identical ceramides
            formulated in small batches to restore calm, lasting hydration.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-shadow-none sm:flex-row sm:gap-4">
            <Link
              href="/shop/bestsellers"
              className="rounded-sm bg-white px-8 py-4 text-center text-base font-bold text-primary hover:bg-surface-container"
            >
              Shop Bestsellers
            </Link>

            <Link
              href="/shop/bundles"
              className="rounded-sm border border-white/50 px-8 py-4 text-center text-base font-bold hover:bg-white/10"
            >
              Explore Ritual Sets
            </Link>
          </div>
        </div>
        <div className="flex w-full gap-4 rounded-sm bg-white p-3 text-primary sm:max-w-md lg:w-100 lg:shrink-0 lg:p-4">
          <Image
            src="/assets/serum.jpg"
            alt="Botanical Barrier Serum bottle"
            width={84}
            height={100}
            className="h-20 w-16 shrink-0 rounded-sm object-cover lg:h-25 lg:w-21"
          />

          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-2">
              <span className="text-xs font-bold uppercase text-secondary max-sm:hidden">
                Featured Product
              </span>
              <span className="ml-auto text-sm font-bold">{price}</span>
            </div>

            <h2 className="font-display text-base lg:text-xl">
              Botanical Barrier Serum
            </h2>

            <ul className="mt-1 hidden gap-2 font-mono text-xs sm:flex">
              {["2% Ceramides", "10% Squalane"].map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-outline-variant bg-surface-container px-2 py-0.5"
                >
                  {item}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="mt-2 w-full rounded-sm bg-primary py-2 text-xs font-bold text-white hover:bg-primary-container"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}