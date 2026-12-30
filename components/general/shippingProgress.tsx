"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Truck, X } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

const FREE_SHIPPING_THRESHOLD = 1001;

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function Scooter() {
  return (
    <svg
      viewBox="0 0 48 32"
      className="h-6 w-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="25" r="5" />
      <circle cx="38" cy="25" r="5" />
      <path d="M4 8h12v10H4zM4 19h16l4 6h9M38 25 32 6h-6" />
    </svg>
  );
}

export default function ShippingProgress() {
  const subtotal = useCartStore((state) => state.getCartSummary().subtotal);
  const totalItems = useCartStore((state) => state.getCartSummary().totalItems);
  const isHydrated = useCartStore((state) => state.isHydrated);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const unlocked = remaining === 0;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const Icon = unlocked ? Check : Truck;
  const [wasUnlocked, setWasUnlocked] = useState<boolean | null>(null);
  const [isRiding, setIsRiding] = useState(false);
  const [dismissed, setDismissedState] = useState(
    () =>
      typeof window !== "undefined" &&
      sessionStorage.getItem("shippingBarDismissed") === "true",
  );

  const setDismissed = (value: boolean) => {
    sessionStorage.setItem("shippingBarDismissed", String(value));
    setDismissedState(value);
  };
  if (isHydrated && wasUnlocked !== unlocked) {
    setWasUnlocked(unlocked);
    const justUnlocked = wasUnlocked === false && unlocked;
    setIsRiding(
      justUnlocked &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (justUnlocked) setDismissed(false);
  }

  if (!isHydrated || totalItems === 0 || dismissed) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-24px)] max-w-sm -translate-x-1/2 overflow-hidden border border-outline-variant bg-surface shadow-lg">
      <div className="relative">
        {isRiding && (
          <div aria-hidden="true" className="absolute inset-0">
            <style>{`@keyframes scooter-ride { from { left: -2.25rem; } to { left: 100%; } }`}</style>
            <div
              onAnimationEnd={() => setIsRiding(false)}
              className="absolute top-1/2 -translate-y-1/2 animate-[scooter-ride_2.5s_ease-in-out_forwards] text-primary"
            >
              <Scooter />
            </div>
          </div>
        )}
        <div
          className={`flex items-center gap-3 py-3 pl-4 pr-2 ${isRiding ? "invisible" : ""}`}
        >
          <Icon size={16} className="shrink-0 text-primary" />

          <p role="status" className="min-w-0 flex-1 text-xs text-text">
            {unlocked ? (
              "You’ve unlocked free shipping."
            ) : (
              <>
                <strong className="text-primary">
                  {formatPrice(remaining)}
                </strong>{" "}
                away from free shipping
              </>
            )}
          </p>

          {!unlocked && (
            <Link
              href="/shop"
              className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-primary underline underline-offset-4"
            >
              Shop
            </Link>
          )}

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss"
            className="grid size-7 shrink-0 cursor-pointer place-items-center text-secondary hover:text-primary"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="h-0.5 bg-surface-container">
        <div
          className="h-full bg-primary transition-[width] duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
