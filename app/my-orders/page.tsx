
import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import OrderCard from "@/components/orders/orderCard";
import { mockOrders } from "@/constants/mockOrder";

export const metadata: Metadata = {
  title: "My Orders | Skincare",
  description: "View your orders and track their delivery status.",
};

export default function MyOrdersPage() {
  const sortedOrders = [...mockOrders].sort(
    (a, b) =>
      new Date(b.placedAt).getTime() -
      new Date(a.placedAt).getTime(),
  );

  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "My Orders" },
            ]}
          />
        }
        title="My Orders"
        description="View your purchases and keep track of your deliveries."
      />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-3 flex items-center justify-between pb-5">
          <div>
            <h2 className="font-display text-xl font-normal text-text sm:text-2xl">
              Order History
            </h2>

            <p className="mt-1 text-xs text-secondary">
              Your recent purchases and delivery updates.
            </p>
          </div>

          <span className="text-[11px] text-secondary">
            {sortedOrders.length}{" "}
            {sortedOrders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>
        {sortedOrders.length > 0 ? (
          <div className="space-y-4">
            {sortedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-outline-variant px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-normal text-text">
              No orders yet
            </h2>

            <p className="mt-2 max-w-sm text-xs leading-5 text-secondary">
              You haven&apos;t placed any orders yet. Explore our collection
              and discover your skincare essentials.
            </p>

            <Link
              href="/shop"
              className="mt-6 bg-primary px-7 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-container"
            >
              Explore Collection
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
