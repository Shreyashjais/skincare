
"use client";

import Image from "next/image";
import { message } from "antd";
import type { IProduct } from "@/interface/product";
import { useCartStore } from "@/store/useCartStore";

interface FeaturedHeroProductProps {
  product: IProduct;
  variant: IProduct["variants"][number];
}

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function FeaturedHeroProduct({
  product,
  variant,
}: FeaturedHeroProductProps) {
  const [messageApi, contextHolder] = message.useMessage();
  const addToCart = useCartStore((state) => state.addToCart);
  const sellingPrice = variant.priceAfterDiscount ?? variant.price;
  const hasDiscount = sellingPrice < variant.price;

  const handleAddToBag = () => {
    if (!variant.inStock || !product.isActive) {
      messageApi.warning(
        `${product.name} is currently unavailable`
      );
      return;
    }

    const success = addToCart(product, variant, 1);

    if (success) {
      messageApi.success(
        `${product.name} (${variant.size}) added to bag`
      );
    } else {
      messageApi.warning(
        `${product.name} is unavailable or cannot be added`
      );
    }
  };

  return (
    <>
      {contextHolder}

      <div className="flex w-full gap-4 rounded-sm bg-white p-3 text-text sm:max-w-md lg:w-100 lg:shrink-0 lg:p-4">
        <Image
          src={product.image}
          alt={product.name}
          width={84}
          height={100}
          className="h-20 w-16 shrink-0 rounded-sm object-cover lg:h-25 lg:w-21"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase text-secondary max-sm:hidden">
              Featured Product
            </span>

            <div className="ml-auto flex items-center gap-2">
              {hasDiscount && (
                <span className="text-xs text-secondary line-through">
                  {formatPrice(variant.price)}
                </span>
              )}

              <span className="text-sm font-bold">
                {formatPrice(sellingPrice)}
              </span>
            </div>
          </div>

          <h2 className="font-display text-base lg:text-xl">
            {product.name}
          </h2>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="rounded-sm border border-outline-variant bg-surface-container px-2 py-0.5 font-mono text-xs">
              {variant.size}
            </span>

            {variant.percentOff > 0 && (
              <span className="text-xs font-bold text-primary">
                {variant.percentOff}% OFF
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToBag}
            disabled={!variant.inStock || !product.isActive}
            className="mt-2 w-full rounded-sm bg-primary py-2 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!variant.inStock || !product.isActive
              ? "Out of Stock"
              : "Add to Bag"}
          </button>
        </div>
      </div>
    </>
  );
}
