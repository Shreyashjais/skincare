"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, Trash2 } from "lucide-react";
import type { ICartItem } from "@/store/useCartStore";

interface CartItemProps {
  item: ICartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
  onSave: () => void;
}

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const stepButton =
  "grid size-9 cursor-pointer place-items-center transition-colors hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-30";

const actionButton =
  "flex cursor-pointer items-center gap-1.5 py-2 text-xs text-secondary transition-colors";

export default function CartItem({ item, onIncrease, onDecrease, onRemove, onSave }: CartItemProps) {
  const { product, variant, quantity } = item;

  const maxReached =
    variant.stockQuantity !== undefined && quantity >= variant.stockQuantity;
  const hasDiscount = variant.price > variant.priceAfterDiscount;
  const saved = (variant.price - variant.priceAfterDiscount) * quantity;

  return (
    <article className="mb-3 border border-outline-variant/70 bg-surface p-3 sm:p-4">
      <div className="flex gap-3 sm:gap-5">
        <Link
          href={`/shop/${product.slug}`}
          className="relative size-24 shrink-0 overflow-hidden bg-surface-container sm:size-32"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="128px"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">
                {product.category}
              </p>
              <Link
                href={`/shop/${product.slug}`}
                className="mt-1 block font-display text-base leading-snug text-text hover:text-primary sm:text-lg"
              >
                {product.name}
              </Link>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                <span className="rounded-sm border border-outline-variant px-2 py-1">
                  {variant.size} · {variant.label}
                </span>
                <span className={`flex items-center gap-1.5 ${variant.inStock ? "text-success" : "text-error"}`}>
                  <span className="size-1.5 rounded-full bg-current" />
                  {variant.inStock ? "In stock" : "Out of stock"}
                </span>
              </div>
            </div>

            <div className="shrink-0 sm:text-right">
              <p className="text-base font-bold text-text">
                {formatPrice.format(variant.priceAfterDiscount * quantity)}
              </p>
              {hasDiscount && (
                <>
                  <p className="text-xs text-secondary line-through">
                    {formatPrice.format(variant.price * quantity)}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-success">
                    You save {formatPrice.format(saved)}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-outline-variant bg-white">
                <button type="button" onClick={onDecrease} aria-label="Decrease quantity" className={stepButton}>
                  <Minus size={13} />
                </button>
                <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={onIncrease}
                  aria-label="Increase quantity"
                  disabled={maxReached || !variant.inStock || !product.isActive}
                  className={stepButton}
                >
                  <Plus size={13} />
                </button>
              </div>
              {maxReached && <span className="text-[11px] text-warning">Max stock reached</span>}
            </div>

            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <button type="button" onClick={onSave} aria-label="Save for Later" className={`${actionButton} hover:text-primary`}>
                <Heart size={14} />
                <span className="max-sm:hidden">Save for Later</span>
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-outline-variant" />
              <button type="button" onClick={onRemove} aria-label="Remove" className={`${actionButton} hover:text-error`}>
                <Trash2 size={14} />
                <span className="max-sm:hidden">Remove</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}