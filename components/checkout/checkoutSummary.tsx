"use client";

import Image from "next/image";
import Link from "next/link";
import { Gift } from "lucide-react";
import type { ICartItem, ICartSummary } from "@/store/useCartStore";
import type { IProduct } from "@/interface/product";

interface CheckoutSummaryProps {
  items: ICartItem[];
  summary: ICartSummary;
  selectedFreebie: IProduct | null;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-secondary">{label}</dt>
      <dd className={highlight ? "font-bold text-success" : "font-bold text-text"}>{value}</dd>
    </div>
  );
}

export default function CheckoutSummary({ items, summary, selectedFreebie }: CheckoutSummaryProps) {
  const giftValue = selectedFreebie?.variants[0]?.price ?? 0;
  const savings = summary.productDiscount + giftValue;

  return (
    <aside className="border border-outline-variant bg-surface">
      <div className="px-5 py-4">
        <h2 className="font-display text-xl text-text">Order Summary</h2>
      </div>

      <ul className="max-h-80 divide-y divide-outline-variant/60 overflow-y-auto px-5">
        {items.map((item) => (
          <li key={`${item.product.id}-${item.variant.id}`} className="flex items-center gap-3 py-3">
            <Link
              href={`/shop/${item.product.slug}`}
              className="relative size-16 shrink-0 overflow-hidden border border-outline-variant/60 bg-surface-container"
            >
              <Image src={item.product.image} alt={item.product.name} fill sizes="64px" className="object-cover" />
            </Link>

            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 font-display text-sm leading-snug text-text">{item.product.name}</p>
              <p className="mt-1 text-[11px] text-secondary">
                {item.variant.label} · Qty {item.quantity}
              </p>
            </div>

            <p className="shrink-0 text-sm font-bold text-text">
              {formatPrice(item.variant.priceAfterDiscount * item.quantity)}
            </p>
          </li>
        ))}

        {selectedFreebie && (
          <li className="flex items-center gap-3 py-3">
            <div className="relative size-16 shrink-0 overflow-hidden border border-outline-variant/60 bg-surface-container">
              <Image src={selectedFreebie.image} alt={selectedFreebie.name} fill sizes="64px" className="object-cover" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 font-display text-sm leading-snug text-text">{selectedFreebie.name}</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-success">
                <Gift size={12} />
                Complimentary gift
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-sm font-bold text-success">Free</p>
              <p className="text-[11px] text-secondary line-through">{formatPrice(giftValue)}</p>
            </div>
          </li>
        )}
      </ul>

      <dl className="space-y-2.5 border-t border-outline-variant px-5 py-4 text-xs">
        <Row label="Subtotal" value={formatPrice(summary.subtotal)} />
        {summary.productDiscount > 0 && (
          <Row label="Product discount" value={`− ${formatPrice(summary.productDiscount)}`} highlight />
        )}
        <Row
          label="Shipping"
          value={summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}
          highlight={summary.shipping === 0}
        />
        <Row label="Tax" value={formatPrice(summary.tax)} />
      </dl>

      <div className="mx-5 border-t border-dashed border-outline-variant py-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-text">Total Amount</p>
            <p className="text-[10px] text-secondary">Inclusive of applicable taxes</p>
          </div>
          <p className="font-display text-2xl text-text">{formatPrice(summary.total)}</p>
        </div>

        {savings > 0 && (
          <p className="mt-3 bg-secondary-container px-3 py-2 text-center text-xs font-bold text-primary">
            You’re saving {formatPrice(savings)} on this order
          </p>
        )}
      </div>
    </aside>
  );
}