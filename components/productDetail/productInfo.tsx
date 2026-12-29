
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
import { IProductVariant } from "@/interface/product";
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
  // ============================================
  // STATE
  // ============================================

  const [variant, setVariant] = useState<IProductVariant | null>(
    product.variants[0] ?? null,
  );

  const [quantity, setQuantity] = useState(1);
  const [openSections, setOpenSections] = useState<number[]>([0]);

  const isClient = useJsEnabled();

  const [messageApi, contextHolder] = message.useMessage();

  // ============================================
  // WISHLIST
  // ============================================

  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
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

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToBag = () => {
    if (!variant) {
      messageApi.warning("No variants available for this product");
      return;
    }

    if (!product.isActive || !variant.inStock) {
      messageApi.warning("This variant is unavailable");
      return;
    }

    const success = addToCart(product, variant, quantity);

    if (success) {
      messageApi.success(
        `${product.name} (${variant.size}) added to bag`,
      );
    } else {
      messageApi.warning(
        "Unable to add this quantity to your bag",
      );
    }
  };

  // ============================================
  // QUANTITY
  // ============================================

  const maxQuantity = Math.min(
    10,
    variant?.stockQuantity ?? 10,
  );

  const decreaseQuantity = () => {
    if (quantity <= 1) {
      messageApi.info("Minimum quantity is 1");
      return;
    }

    const nextQuantity = quantity - 1;

    setQuantity(nextQuantity);

    messageApi.success(`Quantity decreased to ${nextQuantity}`);
  };

  const increaseQuantity = () => {
    if (!variant || !variant.inStock) {
      messageApi.warning("This variant is unavailable");
      return;
    }

    if (quantity >= maxQuantity) {
      messageApi.warning(
        `Maximum available quantity is ${maxQuantity}`,
      );
      return;
    }

    const nextQuantity = quantity + 1;

    setQuantity(nextQuantity);

    messageApi.success(`Quantity increased to ${nextQuantity}`);
  };

  // ============================================
  // VARIANT SELECTION
  // ============================================

  const handleVariantChange = (selectedVariant: IProductVariant) => {
    if (!selectedVariant.inStock) {
      messageApi.warning("This variant is currently out of stock");
      return;
    }

    setVariant(selectedVariant);
    setQuantity(1);
  };

  // ============================================
  // PRICING
  // ============================================

  const originalPrice = variant?.price ?? 0;

  const discountedPrice = variant?.priceAfterDiscount ?? 0;

  const percentOff = variant?.percentOff ?? 0;

  const hasDiscount =
    percentOff > 0 && originalPrice > discountedPrice;

  const savings = originalPrice - discountedPrice;

  // ============================================
  // AVAILABILITY
  // ============================================

  const available =
    product.isActive &&
    variant !== null &&
    variant.inStock;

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
        <ul className="space-y-2">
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
        : [...current, index],
    );
  };

  // ============================================
  // RENDER
  // ============================================

  if (!variant) return null;

  return (
    <div>
      {contextHolder}

      {/* Product Category & Rating */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.12em] text-secondary sm:text-[11px]">
        <span>
          {product.collection} · {product.category}
        </span>

        <span className="flex shrink-0 items-center gap-1">
          <Star className="size-3 fill-current" />
          {product.rating.toFixed(1)}
          <span className="font-normal tracking-normal">
            ({product.reviewCount} Reviews)
          </span>
        </span>
      </div>

      {/* Product Name */}
      <h1 className="mt-2 font-display text-3xl leading-tight tracking-tight text-text sm:text-4xl">
        {product.name}
      </h1>

      {/* ========================================
          PRICING
      ======================================== */}

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-3">
          {/* Discounted Price */}
          <span className="font-display text-3xl font-medium text-primary sm:text-4xl">
            {inr.format(discountedPrice)}
          </span>

          {/* Original Price */}
          {hasDiscount && (
            <span className="text-base text-secondary line-through">
              {inr.format(originalPrice)}
            </span>
          )}

          {/* Discount Badge */}
          {hasDiscount && (
            <span className="bg-primary px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">
              {percentOff}% OFF
            </span>
          )}
        </div>

        {/* Savings */}
        {hasDiscount && (
          <p className="mt-1.5 text-[11px] font-medium text-primary">
            You save {inr.format(savings)} on this size
          </p>
        )}
      </div>

      {/* Description */}
      <p className="mt-5 text-sm leading-6 text-secondary">
        {product.longDescription}
      </p>

      {/* ========================================
          VARIANT SELECTION
      ======================================== */}

      <fieldset className="mt-6">
        <legend className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-secondary">
          Select Size
        </legend>

        <div className="grid grid-cols-2 gap-2">
          {product.variants.map((item) => {
            const isSelected = variant.id === item.id;

            const itemHasDiscount =
              item.percentOff > 0 &&
              item.price > item.priceAfterDiscount;

            return (
              <button
                key={item.id}
                type="button"
                disabled={!item.inStock}
                onClick={() => handleVariantChange(item)}
                aria-pressed={isSelected}
                className={`relative border p-3 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-primary bg-surface-container"
                    : "border-outline-variant bg-white hover:border-primary/60"
                } disabled:cursor-not-allowed disabled:opacity-40`}
              >
                {/* Selected Indicator */}
                {isSelected && (
                  <span className="absolute right-2 top-2">
                    <CircleCheck className="size-4 text-primary" />
                  </span>
                )}

                {/* Size & Label */}
                <span className="block pr-5 text-xs font-bold text-text">
                  {item.size}
                </span>

                <span className="mt-0.5 block text-[10px] text-secondary">
                  {item.label}
                </span>

                {/* Variant Pricing */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-primary">
                    {inr.format(item.priceAfterDiscount)}
                  </span>

                  {itemHasDiscount && (
                    <span className="text-[9px] text-secondary line-through">
                      {inr.format(item.price)}
                    </span>
                  )}
                </div>

                {/* Discount */}
                {itemHasDiscount && (
                  <span className="mt-1 inline-block text-[9px] font-bold text-primary">
                    {item.percentOff}% OFF
                  </span>
                )}

                {/* Out of Stock */}
                {!item.inStock && (
                  <span className="mt-2 block text-[9px] font-bold uppercase text-error">
                    Sold Out
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* ========================================
          QUANTITY & CART
      ======================================== */}

      <div className="mt-5 flex gap-2">
        {/* Quantity Selector */}
        <div className="flex h-12 items-center border border-outline-variant bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={decreaseQuantity}
            className="grid h-full w-9 place-items-center"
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
            onClick={increaseQuantity}
            className="grid h-full w-9 place-items-center"
          >
            <Plus className="size-3" />
          </button>
        </div>

        {/* Add to Bag */}
        <button
          type="button"
          onClick={handleAddToBag}
          disabled={!available}
          className="flex h-12 flex-1 items-center justify-center gap-2 bg-primary text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag className="size-4" />
          {available ? "Add to Bag" : "Sold Out"}
        </button>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={wishlisted}
          className="grid size-12 shrink-0 place-items-center border border-outline-variant bg-white transition-colors hover:border-primary"
        >
          <Heart
            className={`size-4 transition-colors ${
              wishlisted ? "fill-primary text-primary" : ""
            }`}
          />
        </button>
      </div>

      {/* ========================================
          STOCK STATUS
      ======================================== */}

      <div className="mt-4 flex items-center gap-3 border border-outline-variant bg-surface-container p-3 text-xs">
        {available ? (
          <CircleCheck className="size-4 shrink-0 text-primary" />
        ) : (
          <CircleX className="size-4 shrink-0 text-error" />
        )}

        <p>
          <strong>
            {available ? "In stock" : "Out of stock"}
          </strong>

          {available &&
            " · Ships within 24 hours. Free shipping on orders over ₹999."}
        </p>
      </div>

      {/* ========================================
          PRODUCT INFORMATION ACCORDIONS
      ======================================== */}

      <div className="mt-6 border-t border-outline-variant">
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
                className="flex w-full items-center justify-between py-4 text-left text-xs font-bold text-text"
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
                  <div className="pb-4 text-xs leading-6 text-secondary">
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
