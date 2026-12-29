"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { message } from "antd";
import { IProduct, IProductVariant } from "@/interface/product";
import { useJsEnabled } from "@/hooks/useJsenabled";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";

interface ProductCardProps {
  product: IProduct;
  actionLabel?: string;
}

export default function ProductCard({
  product,
  actionLabel = "Add to Bag",
}: ProductCardProps) {
  const isClient = useJsEnabled();
  const [messageApi, contextHolder] = message.useMessage();

  // Selected variant ID
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );

  // First variant selected by default
  const selectedVariant: IProductVariant | null =
    product.variants?.find((variant) => variant.id === selectedVariantId) ??
    product.variants?.[0] ??
    null;

  // Wishlist
  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );

  const toggleItem = useWishlistStore((state) => state.toggleItem);

  // Cart
  const addToCart = useCartStore((state) => state.addToCart);

  const cartQuantity = useCartStore(
    (state) =>
      state.items.find(
        (item) =>
          item.product.id === product.id &&
          (item.variant?.id ?? null) === (selectedVariant?.id ?? null),
      )?.quantity ?? 0,
  );

  const wishlisted = isClient && isSaved;

  // Availability
  const available =
    product.isActive &&
    product.inStock &&
    selectedVariant !== null &&
    selectedVariant.inStock;

  // Current price
  const currentPrice = selectedVariant?.price ?? product.price;

  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(currentPrice);

  // Original price
  const originalPrice = selectedVariant?.originalPrice;

  const discount =
    originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : 0;

  // Wishlist Handler
  const handleWishlist = () => {
    toggleItem(product);

    if (wishlisted) {
      messageApi.success(`${product.name} removed from wishlist`);
    } else {
      messageApi.success(`${product.name} added to wishlist`);
    }
  };

  // Add to Cart Handler
  const handleAddToCart = () => {
    if (!selectedVariant) {
      messageApi.warning("No variants available for this product");
      return;
    }

    if (!available) {
      messageApi.warning("This variant is currently unavailable");
      return;
    }

    const success = addToCart(product, selectedVariant, 1);

    if (success) {
      messageApi.success(
        `${product.name} (${selectedVariant.size}) added to bag`,
      );
    } else {
      messageApi.warning(`${product.name} is unavailable or cannot be added`);
    }
  };

  return (
    <>
      {contextHolder}

      <article className="group relative flex h-full flex-col overflow-hidden border border-outline-variant/70 bg-surface">
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={`Wishlist ${product.name}`}
          aria-pressed={wishlisted}
          className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white text-primary shadow-sm transition-transform hover:scale-110 active:scale-95"
        >
          <Heart className={`size-4 ${wishlisted ? "fill-primary" : ""}`} />
        </button>
        <Link
          href={`/shop/${product.slug}`}
          className="relative block aspect-square overflow-hidden bg-surface-container"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {product.badge && (
            <span className="absolute left-2 top-2 max-w-[calc(100%-3.5rem)] truncate bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase tracking-wide sm:text-[10px]">
              {product.badge}
            </span>
          )}
        </Link>
        <div className="flex flex-1 flex-col p-2.5 sm:p-3">
          <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10px]">
            <span className="min-w-0 truncate text-secondary">
              {product.category}
            </span>

            <span className="flex shrink-0 items-center gap-1">
              <Star className="size-3 fill-primary" />
              {product.rating.toFixed(1)}
              <span className="text-secondary">({product.reviewCount})</span>
            </span>
          </div>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="mt-1 line-clamp-1 font-display text-sm font-medium text-text transition-colors sm:text-base">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 min-h-[2lh] text-[10px] leading-normal text-secondary sm:text-[11px]">
            {product.description}
          </p>
          <div className="mt-auto flex min-h-11 flex-wrap items-end gap-1.5 pt-3">
            {product.variants?.map((variant) => {
              const isSelected = selectedVariant?.id === variant.id;

              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={isSelected}
                  className={`rounded-sm border px-2 py-1.5 text-[9px] transition-colors sm:text-[10px] ${
                    isSelected
                      ? "border-primary bg-surface-container text-primary"
                      : "border-outline-variant text-text"
                  }`}
                >
                  {variant.size}
                  {!variant.inStock && (
                    <span className="ml-1 opacity-70">(Out)</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 px-2.5 py-2 text-text sm:px-3 sm:py-2.5">
          {/* Price */}
          <div className="flex min-w-0 flex-col">
            <span className="text-xs font-bold sm:text-sm">{price}</span>

            {originalPrice && originalPrice > currentPrice && (
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-secondary line-through">
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: product.currency,
                    maximumFractionDigits: 0,
                  }).format(originalPrice)}
                </span>

                <span className="text-[9px] font-bold text-primary">
                  {discount}% OFF
                </span>
              </div>
            )}
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            disabled={!available}
            onClick={handleAddToCart}
            className="shrink-0 bg-primary px-3 py-2 text-[10px] font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-[11px]"
          >
            {!selectedVariant
              ? "Unavailable"
              : available
                ? cartQuantity > 0
                  ? "Add More"
                  : actionLabel
                : "Sold Out"}
          </button>
        </div>
      </article>
    </>
  );
}
