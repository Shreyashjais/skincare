"use client";

import { ArrowRight, Gift, Truck } from "lucide-react";
import type { ICartSummary } from "@/store/useCartStore";
import type { IProduct } from "@/interface/product";
import Link from "next/link";
interface OrderSummaryProps {
  summary: ICartSummary;
  selectedFreebie: IProduct | null;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function OrderSummary({
  summary,
  selectedFreebie,
}: OrderSummaryProps) {
  const remainingForShipping = Math.max(0, 1001 - summary.subtotal);

  const remainingForGift = Math.max(0, 2000 - summary.subtotal);

  return (
    <aside className="border border-outline-variant bg-surface p-5 lg:sticky lg:top-28">
      <h2 className="font-display text-xl text-text">Order Summary</h2>

      <div className="mt-6 space-y-4 border-b border-outline-variant pb-5 text-xs">
        <div className="flex justify-between gap-3">
          <span className="text-secondary">
            Subtotal ({summary.totalItems} items)
          </span>

          <span className="font-medium text-text">
            {formatPrice(summary.subtotal)}
          </span>
        </div>

        {summary.productDiscount > 0 && (
          <div className="flex justify-between gap-3 text-primary">
            <span>Product Savings</span>
            <span>-{formatPrice(summary.productDiscount)}</span>
          </div>
        )}

        <div className="flex justify-between gap-3">
          <span className="flex items-center gap-2 text-secondary">
            <Truck size={14} />
            Shipping
          </span>

          <span className="font-medium text-text">
            {summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}
          </span>
        </div>

        {selectedFreebie && (
          <div className="flex justify-between gap-3">
            <span className="flex items-center gap-2 text-secondary">
              <Gift size={14} />
              Complimentary Freebie
            </span>

            <span className="max-w-[55%] text-right font-medium text-primary">
              {selectedFreebie.name} (Free)
            </span>
          </div>
        )}
      </div>

      {summary.subtotal <= 1000 && (
        <p className="mt-4 bg-surface-container p-3 text-[11px] leading-relaxed text-secondary">
          Add {formatPrice(remainingForShipping)} more to unlock free shipping.
        </p>
      )}

      {summary.subtotal > 1000 && summary.subtotal < 2000 && (
        <p className="mt-4 bg-surface-container p-3 text-[11px] leading-relaxed text-secondary">
          You&apos;ve unlocked free shipping! Add{" "}
          {formatPrice(remainingForGift)} more to unlock a complimentary gift.
        </p>
      )}

      {summary.subtotal >= 2000 && (
        <p className="mt-4 bg-primary/5 p-3 text-[11px] text-primary">
          You&apos;ve unlocked your complimentary ritual gift!
        </p>
      )}

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm font-semibold text-text">Total</span>

        <span className="text-lg font-semibold text-text">
          {formatPrice(summary.total)}
        </span>
      </div>

      <Link
        type="button"
        href="/checkout"
        className="mt-6 flex w-full items-center justify-center gap-2 bg-primary px-5 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
      >
        Proceed to Checkout
        <ArrowRight size={15} />
      </Link>
    </aside>
  );
}
