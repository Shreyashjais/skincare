
"use client";

import { IProduct, IProductVariant } from "@/interface/product";


import { create } from "zustand";
import {
  persist,
  createJSONStorage,
} from "zustand/middleware";

// ============================================
// TYPES
// ============================================

export interface ICartItem {
  product: IProduct;
  variant: IProductVariant | null;
  quantity: number;
  addedAt: string;
}

export interface ICartSummary {
  totalItems: number;
  uniqueItems: number;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface ICartCoupon {
  code: string;
  discount: number;
  type: "percentage" | "fixed";
}

interface ICartStore {
  items: ICartItem[];
  coupon: ICartCoupon | null;
  isHydrated: boolean;

  // Cart actions
  addToCart: (
    product: IProduct,
    variant?: IProductVariant,
    quantity?: number
  ) => boolean;

  removeFromCart: (
    productId: string,
    variantId?: string
  ) => void;

  increaseQuantity: (
    productId: string,
    variantId?: string
  ) => void;

  decreaseQuantity: (
    productId: string,
    variantId?: string
  ) => void;

  updateQuantity: (
    productId: string,
    quantity: number,
    variantId?: string
  ) => void;

  clearCart: () => void;

  // Coupon actions
  applyCoupon: (coupon: ICartCoupon) => void;
  removeCoupon: () => void;

  // Cart getters
  getItem: (
    productId: string,
    variantId?: string
  ) => ICartItem | undefined;

  isInCart: (
    productId: string,
    variantId?: string
  ) => boolean;

  getQuantity: (
    productId: string,
    variantId?: string
  ) => number;

  getCartSummary: () => ICartSummary;

  // Hydration
  setHydrated: (value: boolean) => void;
}

// ============================================
// HELPERS
// ============================================

// Unique cart item identification
const isSameCartItem = (
  item: ICartItem,
  productId: string,
  variantId?: string
) => {
  return (
    item.product.id === productId &&
    (item.variant?.id ?? null) === (variantId ?? null)
  );
};

// Get maximum available quantity
const getMaxQuantity = (
  product: IProduct,
  variant?: IProductVariant
): number => {
  if (!product.isActive || !product.inStock) {
    return 0;
  }

  if (variant) {
    if (!variant.inStock) return 0;

    if (variant.stockQuantity !== undefined) {
      return Math.max(
        0,
        Math.floor(variant.stockQuantity)
      );
    }
  }

  return Number.MAX_SAFE_INTEGER;
};

// Get effective price
const getItemPrice = (item: ICartItem): number => {
  return item.variant?.price ?? item.product.price;
};

// ============================================
// CART SUMMARY
// ============================================

const calculateSummary = (
  items: ICartItem[],
  coupon: ICartCoupon | null
): ICartSummary => {
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) =>
      total + getItemPrice(item) * item.quantity,
    0
  );

  let discount = 0;

  if (coupon) {
    discount =
      coupon.type === "percentage"
        ? (subtotal * coupon.discount) / 100
        : coupon.discount;

    discount = Math.min(
      subtotal,
      Math.max(0, discount)
    );
  }

  // Connect these to backend pricing later
  const tax = 0;
  const shipping = 0;

  return {
    totalItems,
    uniqueItems: items.length,
    subtotal,
    discount,
    tax,
    shipping,
    total: Math.max(
      0,
      subtotal - discount + tax + shipping
    ),
  };
};

// ============================================
// CART STORE
// ============================================

export const useCartStore = create<ICartStore>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      isHydrated: false,

      // ========================================
      // ADD TO CART
      // ========================================

      addToCart: (product, variant, quantity = 1) => {
        const maxQuantity = getMaxQuantity(
          product,
          variant
        );

        if (maxQuantity <= 0) return false;

        if (!Number.isFinite(quantity) || quantity <= 0) {
          return false;
        }

        const requestedQuantity = Math.floor(quantity);

        const existingItem = get().items.find((item) =>
          isSameCartItem(
            item,
            product.id,
            variant?.id
          )
        );

        if (existingItem) {
          const newQuantity = Math.min(
            existingItem.quantity + requestedQuantity,
            maxQuantity
          );

          if (newQuantity === existingItem.quantity) {
            return false;
          }

          set((state) => ({
            items: state.items.map((item) =>
              isSameCartItem(
                item,
                product.id,
                variant?.id
              )
                ? {
                    ...item,
                    product,
                    variant: variant ?? null,
                    quantity: newQuantity,
                  }
                : item
            ),
          }));
        } else {
          set((state) => ({
            items: [
              ...state.items,
              {
                product,
                variant: variant ?? null,
                quantity: Math.min(
                  requestedQuantity,
                  maxQuantity
                ),
                addedAt: new Date().toISOString(),
              },
            ],
          }));
        }

        return true;
      },

      // ========================================
      // REMOVE FROM CART
      // ========================================

      removeFromCart: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !isSameCartItem(
                item,
                productId,
                variantId
              )
          ),
        }));
      },

      // ========================================
      // INCREASE QUANTITY
      // ========================================

      increaseQuantity: (productId, variantId) => {
        set((state) => ({
          items: state.items.map((item) => {
            if (
              !isSameCartItem(
                item,
                productId,
                variantId
              )
            ) {
              return item;
            }

            const maxQuantity = getMaxQuantity(
              item.product,
              item.variant ?? undefined
            );

            return {
              ...item,
              quantity: Math.min(
                item.quantity + 1,
                maxQuantity
              ),
            };
          }),
        }));
      },

      // ========================================
      // DECREASE QUANTITY
      // ========================================

      decreaseQuantity: (productId, variantId) => {
        set((state) => ({
          items: state.items
            .map((item) =>
              isSameCartItem(
                item,
                productId,
                variantId
              )
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        }));
      },

      // ========================================
      // UPDATE QUANTITY
      // ========================================

      updateQuantity: (
        productId,
        quantity,
        variantId
      ) => {
        if (!Number.isFinite(quantity)) return;

        const safeQuantity = Math.floor(quantity);

        if (safeQuantity <= 0) {
          get().removeFromCart(
            productId,
            variantId
          );
          return;
        }

        set((state) => ({
          items: state.items.map((item) => {
            if (
              !isSameCartItem(
                item,
                productId,
                variantId
              )
            ) {
              return item;
            }

            const maxQuantity = getMaxQuantity(
              item.product,
              item.variant ?? undefined
            );

            return {
              ...item,
              quantity: Math.min(
                safeQuantity,
                maxQuantity
              ),
            };
          }),
        }));
      },

      // ========================================
      // CLEAR CART
      // ========================================

      clearCart: () => {
        set({
          items: [],
          coupon: null,
        });
      },

      // ========================================
      // COUPON MANAGEMENT
      // ========================================

      applyCoupon: (coupon) => {
        if (
          !coupon.code.trim() ||
          !Number.isFinite(coupon.discount) ||
          coupon.discount <= 0
        ) {
          return;
        }

        if (
          coupon.type === "percentage" &&
          coupon.discount > 100
        ) {
          return;
        }

        set({ coupon });
      },

      removeCoupon: () => {
        set({ coupon: null });
      },

      // ========================================
      // GET CART ITEM
      // ========================================

      getItem: (productId, variantId) =>
        get().items.find((item) =>
          isSameCartItem(
            item,
            productId,
            variantId
          )
        ),

      // ========================================
      // CHECK PRODUCT IN CART
      // ========================================

      isInCart: (productId, variantId) =>
        get().items.some((item) =>
          isSameCartItem(
            item,
            productId,
            variantId
          )
        ),

      // ========================================
      // GET PRODUCT QUANTITY
      // ========================================

      getQuantity: (productId, variantId) =>
        get().items.find((item) =>
          isSameCartItem(
            item,
            productId,
            variantId
          )
        )?.quantity ?? 0,

      // ========================================
      // CART SUMMARY
      // ========================================

      getCartSummary: () =>
        calculateSummary(
          get().items,
          get().coupon
        ),

      // ========================================
      // HYDRATION
      // ========================================

      setHydrated: (value) => {
        set({ isHydrated: value });
      },
    }),

    {
      name: "skincare-cart",

      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        items: state.items,
        coupon: state.coupon,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
