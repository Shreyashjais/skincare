
"use client";

import { useState } from "react";
import {
  ChevronDown,
  CircleCheck,
  CircleX,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";
import { message } from "antd";

import { IProductDetail } from "@/interface/productDetail";
import { useJsEnabled } from "@/hooks/useJsenabled";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductInfo({
  product,
}: {
  product: IProductDetail;
}) {
  const [variant, setVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [openSections, setOpenSections] = useState<number[]>([0]);

  const isClient = useJsEnabled();

  const [messageApi, contextHolder] = message.useMessage();

  // ============================================
  // WISHLIST
  // ============================================

  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id)
  );

  const toggleItem = useWishlistStore((state) => state.toggleItem);

  const wishlisted = isClient && isSaved;

  const handleWishlist = () => {
    toggleItem(product);

    if (wishlisted) {
      messageApi.success(`${product.name} removed from wishlist`);
    } else {
      messageApi.success(`${product.name} added to wishlist`);
    }
  };

  // ============================================
  // CART
  // ============================================
const addToCart = useCartStore(
  (state) => state.addToCart
);

const handleAddToBag = () => {
  if (!variant.inStock) {
    messageApi.warning("This variant is unavailable");
    return;
  }

  const success = addToCart(
    product,
    variant,
    quantity
  );

  if (success) {
    messageApi.success(
      `${product.name} (${variant.size}) added to bag`
    );
  } else {
    messageApi.warning(
      "Unable to add this quantity to your bag"
    );
  }
};
  // ============================================
  // QUANTITY
  // ============================================

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    setQuantity((current) => Math.min(10, current + 1));
  };

  // ============================================
  // VARIANT SELECTION
  // ============================================

  const handleVariantChange = (
    selectedVariant: (typeof product.variants)[number]
  ) => {
    setVariant(selectedVariant);
    setQuantity(1);
  };

  // ============================================
  // ACCORDIONS
  // ============================================

  const sections = [
    {
      title: "Benefits & Skin Types",
      content: <p>{product.benefits}</p>,
    },
    {
      title: "Key Ingredients",
      content: (
        <ul className="space-y-1">
          {product.keyIngredients.map((item) => (
            <li key={item.name}>
              <strong className="text-text">{item.name}:</strong>{" "}
              {item.description}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "How to Use",
      content: <p>{product.howToUse}</p>,
    },
    {
      title: "Full Formulation & Packaging",
      content: <p>{product.formulation}</p>,
    },
  ];

  const toggleSection = (index: number) => {
    setOpenSections((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  if (!variant) return null;

  return (
    <div>
      {contextHolder}

      {/* Product Category & Rating */}
      <div className="flex justify-between gap-3 text-[11px] font-bold uppercase text-secondary">
        <span>
          {product.collection} · {product.category}
        </span>

        <span className="flex shrink-0 items-center gap-1">
          <Star className="size-3 fill-current" />
          {product.rating.toFixed(1)} ({product.reviewCount} Reviews)
        </span>
      </div>

      {/* Product Name */}
      <h1 className="mt-1 font-display text-3xl leading-tight text-text sm:text-4xl">
        {product.name}
      </h1>

      {/* Price */}
      <div className="mt-2 flex items-center gap-3">
        <p className="font-display text-2xl text-text">
          {inr.format(variant.price)}
        </p>

        {variant.originalPrice &&
          variant.originalPrice > variant.price && (
            <>
              <span className="text-sm text-secondary line-through">
                {inr.format(variant.originalPrice)}
              </span>

              <span className="bg-secondary-container px-2 py-1 text-[9px] font-bold uppercase">
                Save{" "}
                {Math.round(
                  ((variant.originalPrice - variant.price) /
                    variant.originalPrice) *
                    100
                )}
                %
              </span>
            </>
          )}
      </div>

      {/* Description */}
      <p className="mt-4 text-sm leading-6 text-secondary">
        {product.longDescription}
      </p>

      {/* Variant Selection */}
      <fieldset className="mt-5">
        <legend className="mb-2 text-xs font-bold text-text">
          Select Size
        </legend>

        <div className="grid grid-cols-2 gap-2">
          {product.variants.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={!item.inStock}
              onClick={() => handleVariantChange(item)}
              aria-pressed={variant.id === item.id}
              className="cursor-pointer border border-outline-variant bg-white p-3 text-left transition-colors aria-pressed:border-primary aria-pressed:bg-surface-container disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="block text-xs font-bold">
                {item.size} · {item.label}
              </span>

              <span className="text-[11px] text-secondary">
                {inr.format(item.price)}
              </span>

              {!item.inStock && (
                <span className="mt-1 block text-[9px] font-bold uppercase text-error">
                  Sold Out
                </span>
              )}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Quantity & Cart */}
      <div className="mt-4 flex gap-2">
        <div className="flex h-11 items-center border border-outline-variant bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={decreaseQuantity}
            className="grid h-full w-9 cursor-pointer place-items-center disabled:opacity-30"
          >
            <Minus className="size-3" />
          </button>

          <span
            className="w-6 text-center text-sm"
            aria-live="polite"
          >
            {quantity}
          </span>

          <button
            type="button"
            aria-label="Increase quantity"
            disabled={
              quantity === 10 ||
              (variant.stockQuantity !== undefined &&
                quantity >= variant.stockQuantity)
            }
            onClick={increaseQuantity}
            className="grid h-full w-9 cursor-pointer place-items-center disabled:opacity-30"
          >
            <Plus className="size-3" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToBag}
          disabled={!variant.inStock}
          className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 bg-primary text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag className="size-4" />
          {variant.inStock ? "Add to Bag" : "Sold Out"}
        </button>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={wishlisted}
          className="grid size-11 shrink-0 cursor-pointer place-items-center border border-outline-variant bg-white transition-colors hover:border-primary"
        >
          <Heart
            className={`size-4 transition-colors ${
              wishlisted ? "fill-primary text-primary" : ""
            }`}
          />
        </button>
      </div>

      {/* Stock Status */}
      <div className="mt-4 flex items-center gap-3 border border-outline-variant bg-surface-container p-3 text-xs">
        {variant.inStock ? (
          <CircleCheck className="size-4 shrink-0 text-primary" />
        ) : (
          <CircleX className="size-4 shrink-0 text-error" />
        )}

        <p>
          <strong>
            {variant.inStock ? "In stock" : "Out of stock"}
          </strong>

          {variant.inStock &&
            " · Ships within 24 hours. Free shipping on orders over ₹999."}
        </p>
      </div>

      {/* Product Information Accordions */}
      <div className="mt-5 border-t border-outline-variant">
        {sections.map((section, index) => {
          const isOpen = openSections.includes(index);

          return (
            <div
              key={section.title}
              className="border-b border-outline-variant"
            >
              <button
                type="button"
                onClick={() => toggleSection(index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between py-3 text-left text-xs font-bold"
              >
                {section.title}

                <ChevronDown
                  className={`size-4 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-4 text-xs leading-5 text-secondary">
                    {section.content}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
