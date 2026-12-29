"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Tag } from "lucide-react";

import { useCartStore, type ICartSummary } from "@/store/useCartStore";
import type { IProduct } from "@/interface/product";

interface OrderSummaryProps {
  summary: ICartSummary;
  selectedFreebie: IProduct | null;
}

const MOCK_COUPON = {
  code: "SAVE10",
  discount: 10,
  type: "percentage" as const,
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-secondary">{label}</dt>
      <dd className={`text-right ${highlight ? "text-success" : "text-text"}`}>
        {value}
      </dd>
    </div>
  );
}

export default function OrderSummary({
  summary,
  selectedFreebie,
}: OrderSummaryProps) {
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");

  const coupon = useCartStore((state) => state.coupon);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);

  const applyCode = (code: string) => {
    const value = code.trim().toUpperCase();

    if (!value) return setCouponError("Please enter a coupon code.");
    if (value !== MOCK_COUPON.code)
      return setCouponError("Invalid coupon code.");
    if (summary.subtotal <= 0)
      return setCouponError("Add products to your bag first.");

    applyCoupon(MOCK_COUPON);
    setCouponCode("");
    setCouponError("");
  };

  return (
    <aside className="border border-outline-variant bg-surface p-5 sm:p-6 lg:sticky lg:top-28">
      <h2 className="font-display text-xl text-text">Order Summary</h2>
      <div className="mt-2 border-b border-outline-variant py-5">
        {coupon ? (
          <div className="flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary-container text-success">
              <Check size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-text">
                {coupon.code} applied
              </p>
              <p className="text-[11px] text-success">
                You saved {formatPrice(summary.discount)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                removeCoupon();
                setCouponError("");
              }}
              className="cursor-pointer text-[11px] text-secondary underline underline-offset-4 hover:text-error"
            >
              Remove
            </button>
          </div>
        ) : (
          <>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                applyCode(couponCode);
              }}
              className={`flex items-center border bg-white focus-within:border-primary ${
                couponError ? "border-error" : "border-outline-variant"
              }`}
            >
              <Tag size={14} className="ml-3 shrink-0 text-secondary" />
              <input
                value={couponCode}
                onChange={(event) => {
                  setCouponCode(event.target.value);
                  setCouponError("");
                }}
                placeholder="Coupon code"
                aria-label="Coupon code"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base uppercase text-text outline-none placeholder:normal-case placeholder:text-secondary/60 sm:text-xs"
              />
              <button
                type="submit"
                className="cursor-pointer px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-primary"
              >
                Apply
              </button>
            </form>

            {couponError && (
              <p role="alert" className="mt-2 text-[11px] text-error">
                {couponError}
              </p>
            )}

            <button
              type="button"
              onClick={() => applyCode(MOCK_COUPON.code)}
              className="mt-3 flex w-full cursor-pointer items-center justify-between gap-3 border border-dashed border-outline-variant px-3 py-2.5 text-left transition-colors hover:border-primary"
            >
              <span className="text-[11px] text-secondary">
                <strong className="mr-2 font-mono text-xs text-text">
                  SAVE10
                </strong>
                10% off your order
              </span>
              <span className="text-[11px] font-bold text-primary">Use</span>
            </button>
          </>
        )}
      </div>

      <dl className="space-y-3 py-5 text-xs">
        <Row
          label={`Subtotal (${summary.totalItems} items)`}
          value={formatPrice(summary.subtotal)}
        />
        {summary.productDiscount > 0 && (
          <Row
            label="Product savings"
            value={`− ${formatPrice(summary.productDiscount)}`}
            highlight
          />
        )}
        {summary.discount > 0 && (
          <Row
            label="Coupon discount"
            value={`− ${formatPrice(summary.discount)}`}
            highlight
          />
        )}
        <Row
          label="Shipping"
          value={
            summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)
          }
          highlight={summary.shipping === 0}
        />
        {selectedFreebie && (
          <Row
            label="Gift"
            value={`${selectedFreebie.name} (Free)`}
            highlight
          />
        )}
      </dl>

      <div className="flex items-baseline justify-between border-t border-outline-variant pt-5">
        <span className="text-sm font-bold text-text">Total</span>
        <span className="font-display text-2xl text-text">
          {formatPrice(summary.total)}
        </span>
      </div>

      <Link
        href="/checkout"
        className="mt-5 flex w-full items-center justify-center gap-2 bg-primary px-5 py-4 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
      >
        Proceed to Checkout
        <ArrowRight size={15} />
      </Link>
    </aside>
  );
}
