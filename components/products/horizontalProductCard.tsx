
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { message } from "antd";
import { IProduct, IProductVariant } from "@/interface/product";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";

interface HorizontalProductCardProps {
  product: IProduct;
  eyebrow: string;
}

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function HorizontalProductCard({
  product,
  eyebrow,
}: HorizontalProductCardProps) {
  const [messageApi, contextHolder] = message.useMessage();

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );

  const selectedVariant: IProductVariant | null =
    product.variants?.find((variant) => variant.id === selectedVariantId) ??
    product.variants?.[0] ??
    null;


  const addToCart = useCartStore((state) => state.addToCart);

  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );

  const toggleItem = useWishlistStore((state) => state.toggleItem);

  const handleWishlist = () => {
    toggleItem(product);

    if (isSaved) {
      messageApi.success(`${product.name} removed from wishlist`);
    } else {
      messageApi.success(`${product.name} added to wishlist`);
    }
  };


  const available =
    product.isActive &&
    selectedVariant !== null &&
    selectedVariant.inStock;

  const originalPrice = selectedVariant?.price ?? 0;

  const discountedPrice = selectedVariant?.priceAfterDiscount ?? 0;

  const percentOff = selectedVariant?.percentOff ?? 0;

  const hasDiscount =
    percentOff > 0 && originalPrice > discountedPrice;

  const savings = originalPrice - discountedPrice;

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
      messageApi.warning("Unable to add this variant to bag");
    }
  };


  return (
    <>
      {contextHolder}

      <section className="bg-background lg:py-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="group relative min-h-80 sm:min-h-105 lg:min-h-120">
            <Link
              href={`/shop/${product.slug}`}
              aria-label={`View ${product.name}`}
              className="absolute inset-0 block overflow-hidden bg-surface-container"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>
            {hasDiscount && (
              <span className="absolute bottom-3 left-3 z-10 bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
                {percentOff}% OFF
              </span>
            )}
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                isSaved ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={isSaved}
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white text-primary shadow-sm transition-transform hover:scale-110 active:scale-95"
            >
              <Heart
                size={18}
                className={isSaved ? "fill-primary" : ""}
              />
            </button>
          </div>
          <div className="flex h-full flex-col items-center justify-center text-center lg:items-start lg:py-8 lg:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
              {eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight text-text sm:text-4xl lg:text-4xl">
              {product.name}
            </h2>
            <p className="mt-4 max-w-xl text-xs leading-6 text-secondary sm:text-sm">
              {product.description}
            </p>
            {product.variants && product.variants.length > 0 && (
              <div className="mt-5 w-full">
                <div className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                  Select Size
                </div>

                <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={!variant.inStock}
                        onClick={() => setSelectedVariantId(variant.id)}
                        aria-pressed={isSelected}
                        className={`rounded-sm border px-3 py-2 text-[10px] transition-all duration-200 ${
                          isSelected
                            ? "border-primary bg-surface-container text-primary"
                            : "border-outline-variant text-text hover:border-primary/60"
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
            )}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="font-display text-2xl font-medium text-primary sm:text-3xl">
                {selectedVariant
                  ? formatPrice.format(discountedPrice)
                  : "Unavailable"}
              </span>
              {hasDiscount && (
                <span className="text-sm text-secondary line-through">
                  {formatPrice.format(originalPrice)}
                </span>
              )}
              {hasDiscount && (
                <span className="bg-secondary-container px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wide text-primary">
                  {percentOff}% OFF
                </span>
              )}
            </div>
            {hasDiscount && (
              <p className="mt-1 text-[11px] font-medium text-primary">
                You save {formatPrice.format(savings)}
              </p>
            )}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!available}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag size={14} strokeWidth={1.7} />

              {!selectedVariant
                ? "Unavailable"
                : available
                  ? "Add to Bag"
                  : "Sold Out"}
            </button>

            {!selectedVariant && (
              <p className="mt-2 text-xs text-secondary">
                No variants available for this product.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
