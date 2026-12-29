"use client";

import Image from "next/image";
import { Check, Gift, Lock } from "lucide-react";
import type { IProduct } from "@/interface/product";

interface FreebieSelectorProps {
  freebies: IProduct[];
  selectedFreebie: IProduct | null;
  isEligible: boolean;
  onSelect: (product: IProduct) => void;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function FreebieSelector({
  freebies,
  selectedFreebie,
  isEligible,
  onSelect,
}: FreebieSelectorProps) {
  return (
    <section className="mt-6 border border-outline-variant bg-surface-container/40 p-4 sm:p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wider text-secondary">
            Complimentary Ritual Gift · Limit 1 Per Order
          </p>
          <h3 className="mt-1 flex items-center gap-2 font-display text-lg text-text">
            <Gift size={17} />
            Choose Your Freebie
          </h3>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary">
          {selectedFreebie ? "1 / 1 Selected" : isEligible ? "1 Gift Available" : "Unlock at ₹2,000"}
        </span>
      </div>

      {!isEligible && (
        <p className="mb-4 flex items-center gap-2 text-[11px] text-secondary">
          <Lock size={13} />
          Add more products worth ₹2,000 to unlock your complimentary gift.
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {freebies.map((product, index) => {
          const variant = product.variants[0];
          const selected = selectedFreebie?.id === product.id;
          const available = product.isActive && Boolean(variant?.inStock);
          const disabled = !isEligible || !available;

          return (
            <button
              key={product.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(product)}
              aria-pressed={selected}
              className={`relative flex gap-3 border p-3 text-left transition-colors sm:flex-col ${
                selected ? "border-primary bg-primary/4" : "border-outline-variant bg-surface"
              } ${disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:border-primary"}`}
            >
              {selected && (
                <span className="absolute right-2 top-2 z-10 grid size-5 place-items-center rounded-full bg-primary text-white">
                  <Check size={12} />
                </span>
              )}

              <div className="relative size-20 shrink-0 overflow-hidden bg-surface-container sm:aspect-4/3 sm:h-auto sm:w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 80px, 300px"
                  className="object-cover"
                />
              </div>

              {/* flex-1 fills the card, mt-auto below pins the last row */}
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <span className="bg-surface-container px-2 py-0.5 text-[9px] text-text">
                  Option {index + 1}
                </span>

                <h4 className="mt-2 text-xs font-semibold text-text">{product.name}</h4>
                <p className="mt-1 text-[10px] text-secondary">{variant?.label ?? variant?.size}</p>

                <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 pt-3">
                  <span className="text-[11px] font-semibold text-primary">
                    {!available
                      ? "Out of Stock"
                      : selected
                        ? "Selected"
                        : isEligible
                          ? "Select Freebie"
                          : "Locked"}
                  </span>

                  <span className="text-[10px] text-secondary">
                    <span className="line-through">{formatPrice(variant?.price ?? 0)}</span>{" "}
                    <span className="font-semibold text-primary">Free</span>
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}