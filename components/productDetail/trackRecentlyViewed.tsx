"use client";

import { useEffect } from "react";
import { IProduct } from "@/interface/product";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";

export default function TrackRecentlyViewed({ product }: { product: IProduct }) {
  const addItem = useRecentlyViewedStore((state) => state.addItem);

  useEffect(() => {
    addItem(product);
  }, [product, addItem]);

  return null;
}