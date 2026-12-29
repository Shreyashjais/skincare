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

  // Selected variant ID
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );

  // First variant selected by default
  const selectedVariant: IProductVariant | null =
    product.variants?.find((variant) => variant.id === selectedVariantId) ??
    product.variants?.[0] ??
    null;

  // Cart
  const addToCart = useCartStore((state) => state.addToCart);

  // Wishlist
  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );

  const toggleItem = useWishlistStore((state) => state.toggleItem);

  // Product availability
  const available =
    product.isActive &&
    product.inStock &&
    selectedVariant !== null &&
    selectedVariant.inStock;

  // Current price
  const currentPrice = selectedVariant?.price ?? product.price;

  // Original price
  const originalPrice = selectedVariant?.originalPrice;

  // Discount
  const discount =
    originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : 0;

  // Add to Cart
  const handleAddToCart = () => {
    if (!selectedVariant) {
      messageApi.warning("Please select a product size");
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
  const handleWishlist = () => {
    toggleItem(product);

    if (isSaved) {
      messageApi.success(`${product.name} removed from wishlist`);
    } else {
      messageApi.success(`${product.name} added to wishlist`);
    }
  };

  return (
    <>
      {contextHolder}

      <section className="bg-background lg:py-4">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-12">
          {/* Product Image */}
          <div className="group relative">
            <Link
              href={`/shop/${product.slug}`}
              aria-label={`View ${product.name}`}
              className="relative block aspect-[1.3/1] w-full overflow-hidden bg-surface-container"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Wishlist */}
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isSaved}
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white text-primary shadow-sm transition-transform hover:scale-110 active:scale-95"
            >
              <Heart size={18} className={isSaved ? "fill-primary" : ""} />
            </button>
          </div>

          {/* Product Details */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Eyebrow */}
            <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
              {eyebrow}
            </span>

            {/* Product Name */}
            <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight text-text sm:text-4xl lg:text-4xl">
              {product.name}
            </h2>
            <p className="mt-4 max-w-xl text-xs leading-6 text-secondary sm:text-sm">
              {product.description}
            </p>

            {product.variants && product.variants.length > 0 && (
              <div className="mt-2 w-full">
                <div className="flex flex-wrap justify-center gap-2 lg:justify-start">

                  {product.variants && product.variants.length > 0 && (
                    <div className="mt-5 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                      {product.variants.map((variant) => {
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
                  )}
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="font-display text-2xl text-text sm:text-3xl">
                {formatPrice.format(currentPrice)}
              </span>

              {originalPrice && originalPrice > currentPrice && (
                <>
                  <span className="text-xs text-secondary line-through">
                    {formatPrice.format(originalPrice)}
                  </span>

                  <span className="bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase tracking-wide">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!available}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-[11px] font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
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
