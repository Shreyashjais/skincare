
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { IProduct } from "@/interface/product";

const MAX_ITEMS = 8;

interface RecentlyViewedState {
  items: IProduct[];
  hasHydrated: boolean;
  addItem: (product: IProduct) => void;
  clear: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,

      addItem: (product) =>
        set((state) => ({
          items: [
            product,
            ...state.items.filter((item) => item.id !== product.id),
          ].slice(0, MAX_ITEMS),
        })),

      clear: () => set({ items: [] }),

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "recently-viewed",

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
