
"use client";

import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import OrderSummary from "@/components/cart/orderSummary";
import CartEmpty from "@/components/cart/cartEmpty";
import CartItem from "@/components/cart/cartItems";
import FreebieSelector from "@/components/cart/freebies";
import { freebieData } from "@/constants/freebieData";

export default function CartPage() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const isHydrated = useCartStore((state) => state.isHydrated);

  const selectedFreebie = useCartStore(
    (state) => state.selectedFreebie,
  );

  const setSelectedFreebie = useCartStore(
    (state) => state.setSelectedFreebie,
  );

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart,
  );

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity,
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity,
  );

  const summary = useCartStore(
    useShallow((state) => state.getCartSummary()),
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleItem,
  );

  if (!isHydrated) {
    return (
      <main className="min-h-screen bg-surface px-5 py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-8 w-40 bg-surface-container" />
          <div className="mt-8 h-64 bg-surface-container" />
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="bg-surface">
        <CartEmpty />
      </main>
    );
  }

  const isGiftEligible = summary.subtotal >= 2000;

  return (
    <main className="min-h-screen bg-surface px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">

          <h1 className="mt-2 font-display text-3xl text-text sm:text-4xl">
            Your Shopping Bag
          </h1>

          <p className="mt-2 text-sm text-secondary">
            {summary.totalItems} items in your bag
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-10">
          <div>
            <div className="border-t border-outline-variant">
              {items.map((item) => (
                <CartItem
                  key={`${item.product.id}-${item.variant.id}`}
                  item={item}
                  onIncrease={() =>
                    increaseQuantity(
                      item.product.id,
                      item.variant.id,
                    )
                  }
                  onDecrease={() =>
                    decreaseQuantity(
                      item.product.id,
                      item.variant.id,
                    )
                  }
                  onRemove={() =>
                    removeFromCart(
                      item.product.id,
                      item.variant.id,
                    )
                  }
                  onSave={() => {
                    toggleWishlist(item.product);

                    removeFromCart(
                      item.product.id,
                      item.variant.id,
                    );
                  }}
                />
              ))}
            </div>

            <FreebieSelector
              freebies={freebieData}
              selectedFreebie={selectedFreebie}
              isEligible={isGiftEligible}
              onSelect={setSelectedFreebie}
            />

            <div className="mt-6">
              <button
                type="button"
                onClick={() => router.push("/shop")}
                className="text-xs font-semibold uppercase tracking-wider text-primary underline underline-offset-4"
              >
                Continue Shopping
              </button>
            </div>
          </div>

          <OrderSummary
            summary={summary}
            selectedFreebie={
              isGiftEligible ? selectedFreebie : null
            }
           
          />
        </div>
      </div>
    </main>
  );
}
