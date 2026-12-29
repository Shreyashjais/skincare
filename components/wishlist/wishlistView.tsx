
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";

import { useJsEnabled } from "@/hooks/useJsenabled";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";

import Breadcrumbs from "../general/breadCrumb";

export default function WishlistView() {
  const isClient = useJsEnabled();

  const items = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);

  const addToCart = useCartStore((state) => state.addToCart);

  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});

  const available = items.filter(
    (product) =>
      product.isActive &&
      product.variants?.some((variant) => variant.inStock)
  );

  const getSelectedVariant = (product: (typeof items)[number]) => {
    const variants = product.variants ?? [];

    return (
      variants.find(
        (variant) =>
          variant.id === selectedVariants[product.id] &&
          variant.inStock
      ) ?? variants.find((variant) => variant.inStock)
    );
  };

  const moveToBag = (product: (typeof items)[number]) => {
    const variant = getSelectedVariant(product);

    if (!product.isActive || !variant?.inStock) return;

    addToCart(product, variant, 1);

    // Remove from wishlist after adding to cart
    toggleItem(product);
  };

  const addAllToBag = () => {
    available.forEach((product) => {
      const variant = getSelectedVariant(product);

      if (!variant) return;

      addToCart(product, variant, 1);
      toggleItem(product);
    });
  };

  return (
    <>
      {/* Header */}
      <section className="border-b border-outline-variant bg-surface-container px-4 py-6 sm:px-6 lg:py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Wishlist" },
          ]}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl leading-tight text-text sm:text-4xl">
              Saved Formulations
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-secondary">
              Curate your daily barrier ritual and move saved essentials
              directly to your shopping bag.
            </p>
          </div>

          {isClient && items.length > 0 && (
            <div className="flex shrink-0 items-center justify-between gap-4">
              <p className="text-xs font-bold" role="status">
                {items.length} Saved{" "}
                {items.length === 1 ? "Item" : "Items"}
              </p>

              <button
                type="button"
                disabled={!available.length}
                onClick={addAllToBag}
                className="flex cursor-pointer items-center gap-2 bg-primary px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag size={14} />
                Add All to Bag
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Wishlist Products */}
      <section className="px-4 py-8 sm:px-6 lg:py-12">
        {!isClient ? (
          <p className="py-16 text-center text-sm text-secondary">
            Loading your wishlist…
          </p>
        ) : items.length === 0 ? (
          <div className="py-16 text-center">
            <Heart className="mx-auto mb-4 size-8 text-outline" />

            <p className="font-display text-2xl text-text">
              Your wishlist is empty
            </p>

            <p className="mt-2 text-sm text-secondary">
              Save your favourite formulations for later.
            </p>

            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-bold text-white hover:bg-primary-container"
            >
              Shop All
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {items.map((product) => {
                const variant = getSelectedVariant(product);
                const isAvailable =
                  product.isActive && !!variant?.inStock;

                return (
                  <article
                    key={product.id}
                    className="group min-w-0"
                  >
                    {/* Image */}
                    <div className="relative aspect-4/5 overflow-hidden bg-surface-container">
                      <Link href={`/shop/${product.slug}`}>
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleItem(product)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="absolute right-2 top-2 grid size-8 place-items-center bg-white/90 text-primary transition-colors hover:bg-white"
                      >
                        <Heart size={16} fill="currentColor" />
                      </button>

                      {!isAvailable && (
                        <div className="absolute inset-x-0 bottom-0 bg-black/60 py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-white">
                          {product.isActive
                            ? "Out of Stock"
                            : "Unavailable"}
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="pt-3">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-secondary">
                        {product.category}
                      </p>

                      <Link href={`/shop/${product.slug}`}>
                        <h3 className="mt-1 font-display text-base text-text transition-colors hover:text-primary sm:text-lg">
                          {product.name}
                        </h3>
                      </Link>

                      {/* Variant selector */}
                      <div className="mt-3">
                        <select
                          value={variant?.id ?? ""}
                          disabled={!product.isActive}
                          onChange={(event) =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [product.id]: event.target.value,
                            }))
                          }
                          aria-label={`Select ${product.name} variant`}
                          className="w-full cursor-pointer border border-outline-variant bg-transparent px-2 py-2 text-[11px] text-text outline-none focus:border-primary disabled:opacity-50"
                        >
                          {(product.variants ?? []).map((item) => (
                            <option
                              key={item.id}
                              value={item.id}
                              disabled={!item.inStock}
                            >
                              {item.label || item.size}
                              {!item.inStock ? " (Out of stock)" : ""}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Price */}
                      {variant && (
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-sm font-bold text-text">
                            ₹{variant.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}

                      {/* Move to Bag */}
                      <button
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => moveToBag(product)}
                        className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 bg-primary px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <ShoppingBag size={13} />
                        {isAvailable ? "Move to Bag" : "Unavailable"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>
    </>
  );
}
