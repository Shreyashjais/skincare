"use client";

import Link from "next/link";
import { useJsEnabled } from "@/hooks/useJsenabled";
import { IProduct } from "@/interface/product";
import { useWishlistStore } from "@/store/useWishlistStore";
import Breadcrumbs from "../general/breadCrumb";
import ProductCard from "../products/productCard";


export default function WishlistView() {
  const isClient = useJsEnabled();
  const items = useWishlistStore((state) => state.items);
  const available = items.filter((item) => item.isActive && item.inStock);

  const addToBag = (products: IProduct[]) => {
    // TODO: add to your cart store, then remove from the wishlist
    console.log("Add to bag:", products.map((product) => product.id));
  };

  return (
    <>
      <section className="border-b border-outline-variant bg-surface-container px-4 py-6 sm:px-6 lg:py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl leading-tight sm:text-4xl text-text">Saved Formulations</h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-secondary">
              Curate your daily barrier ritual and move saved essentials directly to your shopping bag.
            </p>
          </div>

          {isClient && items.length > 0 && (
            <div className="flex shrink-0 items-center justify-between gap-4">
              <p className="text-xs font-bold" role="status">
                {items.length} Saved {items.length === 1 ? "Item" : "Items"}
              </p>
              <button
                type="button"
                disabled={!available.length}
                onClick={() => addToBag(available)}
                className="cursor-pointer bg-primary px-5 py-3 text-xs font-bold text-white hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add All to Bag
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:py-12">
        {!isClient ? (
          <p className="py-16 text-center text-sm text-secondary">Loading your wishlist…</p>
        ) : items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl">Your wishlist is empty</p>
            <Link href="/shop" className="mt-5 inline-block bg-primary px-6 py-3 text-xs font-bold text-white hover:bg-primary-container">
              Shop All
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                actionLabel="Move to Bag"
                onAddToBag={(item) => addToBag([item])}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}