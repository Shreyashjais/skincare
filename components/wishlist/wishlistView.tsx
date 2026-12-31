"use client";

import Link from "next/link";
import { message } from "antd";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { useJsEnabled } from "@/hooks/useJsenabled";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import Breadcrumbs from "../general/breadCrumb";
import ShopBanner from "../shop/shopBanner";
import ProductCard from "../products/productCard";

export default function WishlistView() {
  const [messageApi, contextHolder] = message.useMessage();

  const isClient = useJsEnabled();
  const items = useWishlistStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);

  const available = items.filter(
    (product) =>
      product.isActive &&
      product.variants?.some((variant) => variant.inStock),
  );

  const addAllToBag = () => {
    if (!available.length) {
      messageApi.warning("No available products to add to your bag.");
      return;
    }

    available.forEach((product) => {
      const variant = product.variants?.find((item) => item.inStock);

      if (!variant) return;

      addToCart(product, variant, 1);
    });

    messageApi.success(
      `${available.length} ${available.length === 1 ? "product" : "products"} added to your bag.`,
    );
  };

  return (
    <>
      {contextHolder}

      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Wishlist" },
            ]}
          />
        }
        title="Saved Formulations"
        description="Curate your daily barrier ritual and move saved essentials directly to your shopping bag."
      >
        {isClient && items.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-bold text-text" role="status">
              {items.length} Saved {items.length === 1 ? "Item" : "Items"}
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
      </ShopBanner>

      <main className="mx-auto w-full max-w-7xl px-4 py-10  sm:py-12 l lg:py-16">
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
              className="mt-5 inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container"
            >
              Shop All
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                actionLabel="Move to Bag"
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}