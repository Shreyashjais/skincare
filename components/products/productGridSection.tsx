"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { SwiperSlide } from "swiper/react";

import type { IProduct } from "@/interface/product";
import { useJsEnabled } from "@/hooks/useJsenabled";

import SectionHeader from "../general/sectionHeader";
import ProductCard from "./productCard";
import CustomSwiper from "../general/customSwiper";

interface ProductGridSectionProps {
  eyebrow: string;
  title: string;
  products: IProduct[];
  viewAllHref: string;
}

export default function ProductGridSection({
  eyebrow,
  title,
  products,
  viewAllHref,
}: ProductGridSectionProps) {
  const isJsEnabled = useJsEnabled();

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [canSwipe, setCanSwipe] = useState(false);

  const handleSwiperReady = useCallback((instance: SwiperType) => {
    setSwiper(instance);
  }, []);

  const handleSwipeAvailability = useCallback((available: boolean) => {
    setCanSwipe(available);
  }, []);

  return (
    <section className="w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4">
          <SectionHeader eyebrow={eyebrow} title={title} />

          <Link
            href={viewAllHref}
            className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-text transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            View All
          </Link>
        </div>

        {/* Products */}
        <div className="mt-6 sm:mt-8">
          {isJsEnabled ? (
            <CustomSwiper
              onSwiperReady={handleSwiperReady}
              onSwipeAvailabilityChange={handleSwipeAvailability}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id} className="h-auto">
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </CustomSwiper>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Slider Controls */}
        {isJsEnabled && canSwipe && (
          <div className="mt-6 flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Previous products"
              disabled={!swiper || swiper.isBeginning}
              onClick={() => swiper?.slidePrev()}
              className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 hover:bg-primary hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label="Next products"
              disabled={!swiper || swiper.isEnd}
              onClick={() => swiper?.slideNext()}
              className="grid size-9 place-items-center border border-outline-variant text-primary transition-all duration-200 hover:bg-primary hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}