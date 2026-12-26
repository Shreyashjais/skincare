
"use client";

import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { SwiperSlide } from "swiper/react";
import { IProduct } from "@/interface/product";
import { useJsEnabled } from "@/hooks/useJsenabled";
import SectionHeader from "../general/sectionHeader";
import ProductCard from "../products/productCard";
import CustomSwiper from "../general/customSwiper";

interface RelatedProductsProps {
  products: IProduct[];
}

export default function RelatedProducts({
  products,
}: RelatedProductsProps) {
  const isJsEnabled = useJsEnabled();

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [canSwipe, setCanSwipe] = useState(false);

  const handleSwiperReady = useCallback((instance: SwiperType) => {
    setSwiper(instance);
  }, []);

  const handleSwipeAvailability = useCallback((available: boolean) => {
    setCanSwipe(available);
  }, []);

  if (!products.length) return null;

  return (
    <section className="mt-10 w-full border-t border-outline-variant pt-10">
      <div className="flex items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Complete the Ritual"
          title="Pairs Well With"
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
            aria-label="Previous related products"
            disabled={!canSwipe}
            onClick={() => swiper?.slidePrev()}
            className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 active:scale-95 hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Next related products"
            disabled={!canSwipe}
            onClick={() => swiper?.slideNext()}
            className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 active:scale-95 hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
