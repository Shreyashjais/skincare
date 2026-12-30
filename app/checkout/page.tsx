"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";
import { useCartStore } from "@/store/useCartStore";
import AddressCard, { type IAddress } from "@/components/checkout/addressCard";
import AddressForm from "@/components/checkout/addressForm";
import CheckoutSummary from "@/components/checkout/checkoutSummary";

const SAVED_ADDRESSES: IAddress[] = [
  {
    id: "address_001",
    name: "Alex Johnson",
    phone: "+91 98765 43210",
    type: "Home",
    addressLine: "Flat 302, Green Residency, Sector 56",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
  },
  {
    id: "address_002",
    name: "Alex Johnson",
    phone: "+91 98765 43210",
    type: "Work",
    addressLine: "Office 402, Business Tower, Sector 62",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201309",
  },
];

export default function CheckoutPage() {
  const [selectedAddress, setSelectedAddress] = useState(SAVED_ADDRESSES[0].id);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const items = useCartStore((state) => state.items);
  const isHydrated = useCartStore((state) => state.isHydrated);
  const selectedFreebie = useCartStore((state) => state.selectedFreebie);
  const summary = useCartStore(useShallow((state) => state.getCartSummary()));
  const router = useRouter();

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-surface px-5 py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-8 w-48 bg-surface-container" />
          <div className="mt-8 h-72 bg-surface-container" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-surface px-5 text-center">
        <h1 className="font-display text-2xl text-text">Your bag is empty</h1>
        <p className="mt-2 text-sm text-secondary">
          Add some formulations before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 bg-primary px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Explore Formulations
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 pb-6">
          <h1 className="mt-7 font-display text-3xl text-text sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-secondary">
            Complete your details for a seamless delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:gap-12">
          <section>
            <h2 className="mb-5 font-display text-xl text-text">
              Delivery Address
            </h2>

            <div className="space-y-3">
              {SAVED_ADDRESSES.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  selected={selectedAddress === address.id}
                  onSelect={() => {
                    setSelectedAddress(address.id);
                    setShowAddressForm(false);
                  }}
                />
              ))}
            </div>

            {!showAddressForm ? (
              <button
                type="button"
                onClick={() => setShowAddressForm(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 border border-dashed border-outline-variant bg-surface px-5 py-4 text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:border-primary hover:bg-primary/2"
              >
                <Plus size={16} />
                Add New Address
              </button>
            ) : (
              <div className="mt-5">
                <AddressForm onClose={() => setShowAddressForm(false)} />
              </div>
            )}

            <div className="mt-8 border border-outline-variant bg-surface-container/40 p-4 sm:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
                A Little Note
              </p>
              <p className="mt-2 text-xs leading-relaxed text-secondary">
                Your skincare ritual deserves special care. Every order is
                thoughtfully prepared and packed to reach you safely.
              </p>
            </div>
          </section>
          <section className="lg:sticky lg:top-28">
            <CheckoutSummary
              items={items}
              summary={summary}
              selectedFreebie={
                summary.subtotal >= 2000 ? selectedFreebie : null
              }
            />

            <button
              type="button"
              onClick={() => router.push("/thank-you")}
              className="mt-5 w-full bg-primary px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
            >
              Place Order
            </button>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-secondary">
              By placing your order, you agree to our{" "}
              <Link href="/terms" className="underline">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
