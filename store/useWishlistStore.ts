import { create } from "zustand";
import { persist } from "zustand/middleware";
import { IProduct } from "@/interface/product";

interface WishlistState {
  items: IProduct[];
  toggleItem: (product: IProduct) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggleItem: (product) =>
        set((state) => ({
          items: state.items.some((item) => item.id === product.id)
            ? state.items.filter((item) => item.id !== product.id)
            : [product, ...state.items],
        })),
    }),
    { name: "wishlist" }
  )
);