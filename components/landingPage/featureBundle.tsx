import Image from "next/image";
import { ShoppingBag } from "lucide-react";

const bundle = {
  eyebrow: "SAVE 15% · RITUAL BUNDLE",
  name: "The Essential Barrier Trio",
  description:
    "Everything your skin needs for morning and evening equilibrium: Soothing Gel Cleanser, Botanical Barrier Serum, and Ceramide Moisture Cream.",
  price: 2549, 
  originalPrice: 2999, 
  image: "/assets/bundle.jpg",
  buttonText: "Add Ritual Set to Bag",
};

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function FeaturedBundle() {
  const discount = Math.round(
    ((bundle.originalPrice - bundle.price) / bundle.originalPrice) * 100
  );

  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[1.3/1] w-full overflow-hidden bg-surface-container">
          <Image
            src={bundle.image}
            alt={bundle.name}
            fill
            sizes="(max-width: 1024px) 100vw, 576px"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
            {bundle.eyebrow}
          </span>

          <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[40px]">
            {bundle.name}
          </h2>

          <p className="mt-4 max-w-xl text-xs leading-6 text-secondary sm:text-sm">
            {bundle.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="font-display text-2xl sm:text-3xl">
              {formatPrice.format(bundle.price)}
            </span>
            <span className="text-xs text-secondary line-through">
              {formatPrice.format(bundle.originalPrice)}
            </span>
            <span className="bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase tracking-wide">
              Save {discount}%
            </span>
          </div>

          <button
            type="button"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-container"
          >
            <ShoppingBag size={14} strokeWidth={1.7} />
            {bundle.buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}