
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function CartEmpty() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center px-5 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-surface-container">
        <ShoppingBag size={25} className="text-secondary" />
      </div>

      <h2 className="mt-6 font-display text-2xl text-text">
        Your bag is waiting
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-secondary">
        Discover thoughtfully formulated essentials for your daily skincare ritual.
      </p>

      <Link
        href="/shop"
        className="mt-7 bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
      >
        Explore Formulations
      </Link>
    </div>
  );
}
