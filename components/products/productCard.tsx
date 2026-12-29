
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
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );

  const selectedVariant: IProductVariant | null =
    product.variants?.find((variant) => variant.id === selectedVariantId) ??
    product.variants?.[0] ??
    null;


  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );

  const toggleItem = useWishlistStore((state) => state.toggleItem);

  const wishlisted = isClient && isSaved;

  const handleWishlist = () => {
    toggleItem(product);

    if (wishlisted) {
      messageApi.success(`${product.name} removed from wishlist`);
    } else {
      messageApi.success(`${product.name} added to wishlist`);
    }
  };


  const addToCart = useCartStore((state) => state.addToCart);

  const cartQuantity = useCartStore(
    (state) =>
      state.items.find(
        (item) =>
          item.product.id === product.id &&
          (item.variant?.id ?? null) === (selectedVariant?.id ?? null),
      )?.quantity ?? 0,
  );

  const available =
    product.isActive &&
    selectedVariant !== null &&
    selectedVariant.inStock;

  const originalPrice = selectedVariant?.price ?? 0;
  const discountedPrice = selectedVariant?.priceAfterDiscount ?? 0;
  const percentOff = selectedVariant?.percentOff ?? 0;
  const hasDiscount =
    percentOff > 0 && originalPrice > discountedPrice;

  const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: product.currency,
      maximumFractionDigits: 0,
    }).format(value);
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
      messageApi.warning(
        `${product.name} is unavailable or cannot be added`,
      );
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
          <Heart
            className={`size-4 ${
              wishlisted ? "fill-primary" : ""
            }`}
          />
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

          {hasDiscount && (
            <span className="absolute bottom-2 left-2 bg-primary px-2.5 py-1 text-[9px] font-bold tracking-wide text-white sm:text-[10px]">
              {percentOff}% OFF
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

              <span className="text-secondary">
                ({product.reviewCount})
              </span>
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
                  disabled={!variant.inStock}
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={isSelected}
                  className={`rounded-sm border px-2 py-1.5 text-[9px] transition-colors sm:text-[10px] ${
                    isSelected
                      ? "border-primary bg-surface-container text-primary"
                      : "border-outline-variant text-text"
                  } disabled:cursor-not-allowed disabled:opacity-50`}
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
        <div className="flex items-center gap-2 border-t border-outline-variant/60 px-2.5 py-2.5 text-text sm:px-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-xs font-bold text-primary sm:text-sm">
              {selectedVariant
                ? formatPrice(discountedPrice)
                : "Unavailable"}
            </span>
            {hasDiscount && (
              <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span className="text-[9px] text-secondary line-through sm:text-[10px]">
                  {formatPrice(originalPrice)}
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            disabled={!available}
            onClick={handleAddToCart}
            className="flex shrink-0 items-center justify-center whitespace-nowrap bg-primary px-2.5 py-2 text-[9px] font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-[11px]"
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
