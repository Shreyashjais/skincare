
"use client";

import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { SwiperSlide } from "swiper/react";

import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { useJsEnabled } from "@/hooks/useJsenabled";

import SectionHeader from "../general/sectionHeader";
import ProductCard from "../products/productCard";
import CustomSwiper from "../general/customSwiper";

export default function RecentlyViewed() {
  const products = useRecentlyViewedStore((state) => state.items);

  const hydrated = useRecentlyViewedStore(
    (state) => state.hasHydrated
  );

  const isJsEnabled = useJsEnabled();

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [canSwipe, setCanSwipe] = useState(false);

  const handleSwiperReady = useCallback((instance: SwiperType) => {
    setSwiper(instance);
  }, []);

  const handleSwipeAvailability = useCallback((available: boolean) => {
    setCanSwipe(available);
  }, []);

  if (!hydrated || !products.length) return null;

  return (
    <section className="mt-10 w-full border-t border-outline-variant pt-10">
      <div className="flex items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Your Browsing History"
          title="Recently Viewed"
        />
      </div>

      <div className="mt-6">
        {isJsEnabled ? (
          <CustomSwiper
            onSwiperReady={handleSwiperReady}
            onSwipeAvailabilityChange={handleSwipeAvailability}
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <ProductCard
                  product={product}
                  onAddToBag={(item) =>
                    console.log("Add to bag:", item.id)
                  }
                />
              </SwiperSlide>
            ))}
          </CustomSwiper>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToBag={(item) =>
                  console.log("Add to bag:", item.id)
                }
              />
            ))}
          </div>
        )}
      </div>

      {isJsEnabled && canSwipe && (
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Previous recently viewed products"
            onClick={() => swiper?.slidePrev()}
            className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 active:scale-95 hover:bg-primary hover:text-white"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Next recently viewed products"
            onClick={() => swiper?.slideNext()}
            className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 active:scale-95 hover:bg-primary hover:text-white"
          >
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
