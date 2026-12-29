
import type { IProduct, IProductVariant } from "@/interface/product";
import { create } from "zustand";
import {
  persist,
  createJSONStorage,
} from "zustand/middleware";

export interface ICartItem {
  product: IProduct;
  variant: IProductVariant;
  quantity: number;
  addedAt: string;
}

export interface ICartSummary {
  totalItems: number;
  uniqueItems: number;
  originalSubtotal: number;
  subtotal: number;
  productDiscount: number;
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
  selectedFreebie: IProduct | null;
  isHydrated: boolean;

  addToCart: (
    product: IProduct,
    variant: IProductVariant,
    quantity?: number,
  ) => boolean;

  removeFromCart: (
    productId: string,
    variantId: string,
  ) => void;

  increaseQuantity: (
    productId: string,
    variantId: string,
  ) => void;

  decreaseQuantity: (
    productId: string,
    variantId: string,
  ) => void;

  updateQuantity: (
    productId: string,
    quantity: number,
    variantId: string,
  ) => void;

  clearCart: () => void;

  applyCoupon: (coupon: ICartCoupon) => void;
  removeCoupon: () => void;

  setSelectedFreebie: (product: IProduct | null) => void;

  getItem: (
    productId: string,
    variantId: string,
  ) => ICartItem | undefined;

  isInCart: (
    productId: string,
    variantId: string,
  ) => boolean;

  getQuantity: (
    productId: string,
    variantId: string,
  ) => number;

  getCartSummary: () => ICartSummary;
  setHydrated: (value: boolean) => void;
}

const FREE_SHIPPING_THRESHOLD = 1000;
const FREEBIE_THRESHOLD = 2000;
const SHIPPING_CHARGE = 30;

const isSameCartItem = (
  item: ICartItem,
  productId: string,
  variantId: string,
): boolean => {
  return (
    item.product.id === productId &&
    item.variant.id === variantId
  );
};

const getMaxQuantity = (
  product: IProduct,
  variant: IProductVariant,
): number => {
  if (!product.isActive || !variant.inStock) {
    return 0;
  }

  if (variant.stockQuantity !== undefined) {
    return Math.max(0, Math.floor(variant.stockQuantity));
  }

  return Number.MAX_SAFE_INTEGER;
};

const getItemOriginalPrice = (item: ICartItem): number => {
  return item.variant.price;
};

const getItemPrice = (item: ICartItem): number => {
  return item.variant.priceAfterDiscount;
};

const calculateSummary = (
  items: ICartItem[],
  coupon: ICartCoupon | null,
): ICartSummary => {
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const originalSubtotal = items.reduce(
    (total, item) =>
      total + getItemOriginalPrice(item) * item.quantity,
    0,
  );

  const subtotal = items.reduce(
    (total, item) =>
      total + getItemPrice(item) * item.quantity,
    0,
  );

  const productDiscount = Math.max(
    0,
    originalSubtotal - subtotal,
  );

  let discount = 0;

  if (coupon) {
    discount =
      coupon.type === "percentage"
        ? (subtotal * coupon.discount) / 100
        : coupon.discount;

    discount = Math.min(
      subtotal,
      Math.max(0, discount),
    );
  }

  const tax = 0;

  const shipping =
    items.length === 0
      ? 0
      : subtotal > FREE_SHIPPING_THRESHOLD
        ? 0
        : SHIPPING_CHARGE;

  return {
    totalItems,
    uniqueItems: items.length,
    originalSubtotal,
    subtotal,
    productDiscount,
    discount,
    tax,
    shipping,
    total: Math.max(
      0,
      subtotal - discount + tax + shipping,
    ),
  };
};

const getValidSelectedFreebie = (
  items: ICartItem[],
  coupon: ICartCoupon | null,
  selectedFreebie: IProduct | null,
): IProduct | null => {
  if (!selectedFreebie) return null;

  const summary = calculateSummary(items, coupon);

  if (summary.subtotal < FREEBIE_THRESHOLD) {
    return null;
  }

  return selectedFreebie;
};

export const useCartStore = create<ICartStore>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      selectedFreebie: null,
      isHydrated: false,

      addToCart: (product, variant, quantity = 1) => {
        if (
          !product.isActive ||
          !variant.inStock ||
          !product.variants.some(
            (item) => item.id === variant.id,
          )
        ) {
          return false;
        }

        const maxQuantity = getMaxQuantity(product, variant);

        if (maxQuantity <= 0) return false;

        if (!Number.isFinite(quantity) || quantity <= 0) {
          return false;
        }

        const requestedQuantity = Math.floor(quantity);

        const state = get();

        const existingItem = state.items.find((item) =>
          isSameCartItem(item, product.id, variant.id),
        );

        let updatedItems: ICartItem[];

        if (existingItem) {
          const newQuantity = Math.min(
            existingItem.quantity + requestedQuantity,
            maxQuantity,
          );

          if (newQuantity === existingItem.quantity) {
            return false;
          }

          updatedItems = state.items.map((item) =>
            isSameCartItem(item, product.id, variant.id)
              ? {
                  ...item,
                  product,
                  variant,
                  quantity: newQuantity,
                }
              : item,
          );
        } else {
          updatedItems = [
            ...state.items,
            {
              product,
              variant,
              quantity: Math.min(
                requestedQuantity,
                maxQuantity,
              ),
              addedAt: new Date().toISOString(),
            },
          ];
        }

        set({
          items: updatedItems,
          selectedFreebie: getValidSelectedFreebie(
            updatedItems,
            state.coupon,
            state.selectedFreebie,
          ),
        });

        return true;
      },

      removeFromCart: (productId, variantId) => {
        set((state) => {
          const updatedItems = state.items.filter(
            (item) =>
              !isSameCartItem(item, productId, variantId),
          );

          return {
            items: updatedItems,
            selectedFreebie: getValidSelectedFreebie(
              updatedItems,
              state.coupon,
              state.selectedFreebie,
            ),
          };
        });
      },

      increaseQuantity: (productId, variantId) => {
        set((state) => {
          const updatedItems = state.items.map((item) => {
            if (!isSameCartItem(item, productId, variantId)) {
              return item;
            }

            const maxQuantity = getMaxQuantity(
              item.product,
              item.variant,
            );

            return {
              ...item,
              quantity: Math.min(
                item.quantity + 1,
                maxQuantity,
              ),
            };
          });

          return {
            items: updatedItems,
            selectedFreebie: getValidSelectedFreebie(
              updatedItems,
              state.coupon,
              state.selectedFreebie,
            ),
          };
        });
      },

      decreaseQuantity: (productId, variantId) => {
        set((state) => {
          const updatedItems = state.items
            .map((item) =>
              isSameCartItem(item, productId, variantId)
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item,
            )
            .filter((item) => item.quantity > 0);

          return {
            items: updatedItems,
            selectedFreebie: getValidSelectedFreebie(
              updatedItems,
              state.coupon,
              state.selectedFreebie,
            ),
          };
        });
      },

      updateQuantity: (productId, quantity, variantId) => {
        if (!Number.isFinite(quantity)) return;

        const safeQuantity = Math.floor(quantity);

        if (safeQuantity <= 0) {
          get().removeFromCart(productId, variantId);
          return;
        }

        set((state) => {
          const updatedItems = state.items.map((item) => {
            if (!isSameCartItem(item, productId, variantId)) {
              return item;
            }

            const maxQuantity = getMaxQuantity(
              item.product,
              item.variant,
            );

            return {
              ...item,
              quantity: Math.min(safeQuantity, maxQuantity),
            };
          });

          return {
            items: updatedItems,
            selectedFreebie: getValidSelectedFreebie(
              updatedItems,
              state.coupon,
              state.selectedFreebie,
            ),
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          coupon: null,
          selectedFreebie: null,
        });
      },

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

        set((state) => ({
          coupon,
          selectedFreebie: getValidSelectedFreebie(
            state.items,
            coupon,
            state.selectedFreebie,
          ),
        }));
      },

      removeCoupon: () => {
        set({ coupon: null });
      },

      setSelectedFreebie: (product) => {
        if (!product) {
          set({ selectedFreebie: null });
          return;
        }

        const state = get();

        const summary = calculateSummary(
          state.items,
          state.coupon,
        );

        if (
          summary.subtotal < FREEBIE_THRESHOLD ||
          !product.isFreebie ||
          !product.isActive ||
          !product.variants.some((variant) => variant.inStock)
        ) {
          return;
        }

        set({ selectedFreebie: product });
      },

      getItem: (productId, variantId) =>
        get().items.find((item) =>
          isSameCartItem(item, productId, variantId),
        ),

      isInCart: (productId, variantId) =>
        get().items.some((item) =>
          isSameCartItem(item, productId, variantId),
        ),

      getQuantity: (productId, variantId) =>
        get().items.find((item) =>
          isSameCartItem(item, productId, variantId),
        )?.quantity ?? 0,

      getCartSummary: () =>
        calculateSummary(get().items, get().coupon),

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
        selectedFreebie: state.selectedFreebie,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
