
import Image from "next/image";
import { PackageCheck, Truck, CheckCircle2 } from "lucide-react";
import OrderTimeline from "./orderTimeline";
import { IOrder, OrderStatus } from "@/constants/mockOrder";
import { products } from "@/constants/productData";

interface OrderCardProps {
  order: IOrder;
}

const STATUS_CONFIG: Record<
  OrderStatus,
  {
    label: string;
    icon: typeof PackageCheck;
  }
> = {
  packed: {
    label: "Packed",
    icon: PackageCheck,
  },
  in_transit: {
    label: "In Transit",
    icon: Truck,
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle2,
  },
};

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function OrderCard({ order }: OrderCardProps) {
  const status = STATUS_CONFIG[order.status];
  const StatusIcon = status.icon;

  return (
    <article className="overflow-hidden border border-outline-variant bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant bg-surface-container/50 px-4 py-3 sm:px-5">
        <div className="grid flex-1 grid-cols-3 gap-3 sm:flex sm:gap-10">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-secondary">
              Order Number
            </p>
            <p className="mt-1 text-[11px] font-medium text-text">
              #{order.orderNumber}
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-secondary">
              Placed On
            </p>
            <p className="mt-1 text-[11px] text-text">
              {formatDate(order.placedAt)}
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-secondary">
              Total
            </p>
            <p className="mt-1 text-[11px] font-semibold text-text">
              {formatPrice(order.total)}
            </p>
          </div>
        </div>
      <span
  className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
    order.status === "delivered"
      ? "bg-[#dce9dd] text-[#245832]"
      : order.status === "in_transit"
        ? "bg-[#e5e8d5] text-[#505b25]"
        : "bg-[#f3e4d1] text-[#805321]"
  }`}
>
  <StatusIcon size={12} strokeWidth={2} />
  {status.label}
</span>
      </div>
      <div className="px-4 sm:px-5">
        {order.items.map((item, index) => {
          const product = products.find(
            (product) => product.id === item.productId,
          );

          const variant = product?.variants.find(
            (variant) => variant.id === item.variantId,
          );

          if (!product) return null;

          return (
            <div
              key={`${item.productId}-${item.variantId}`}
              className={`flex items-center gap-3 py-3 ${
                index !== order.items.length - 1
                  ? "border-b border-outline-variant"
                  : ""
              }`}
            >
              <div className="relative size-14 shrink-0 overflow-hidden border border-outline-variant bg-surface-container sm:size-16">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold text-text">
                  {product.name}
                </h3>

                <p className="mt-1 text-[10px] text-secondary">
                  {variant?.size ?? "Standard"} · Qty {item.quantity}
                </p>
              </div>
              <p className="shrink-0 text-[11px] font-medium text-text">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="border-t border-outline-variant bg-surface-container/30 px-4 py-4 sm:px-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-text">
            Delivery Progress
          </p>

          {order.status === "delivered" ? (
            <p className="text-[10px] text-secondary">
              Delivered {order.deliveredAt && formatDate(order.deliveredAt)}
            </p>
          ) : (
            order.estimatedDeliveryAt && (
              <p className="text-[10px] text-secondary">
                Expected {formatDate(order.estimatedDeliveryAt)}
              </p>
            )
          )}
        </div>

        <OrderTimeline events={order.timeline} />
      </div>
    </article>
  );
}
