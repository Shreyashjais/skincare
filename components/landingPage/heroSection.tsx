
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

import { products } from "@/constants/productData";
import FeaturedHeroProduct from "./featuredHeroProduct";

const heroSlides = [
  {
    productId: "prod_001",
    video: "/assets/heroVideo.mp4",
    poster: "/images/hero-1.jpg",
    eyebrow: "Barrier-first formulations",
    heading: (
      <>
        Quiet Luxury for <br className="hidden sm:block" />
        Resilient Skin
      </>
    ),
    description:
      "Cold-pressed botanical lipids and bio-identical ceramides formulated in small batches to restore calm, lasting hydration.",
  },
  {
    productId: "prod_006",
    video: "/assets/video2.mp4",
    poster: "/assets/pinkBottle.jpg",
    eyebrow: "Targeted nourishment",
    heading: (
      <>
        Brighter Ritual <br className="hidden sm:block" />
        for Eyes.
      </>
    ),
    description:
      "A lightweight nourishing eye cream for a smoother-looking eye area, delivering lasting hydration and daily nourishment.",
  },
];

export default function Hero() {
  const swiperRef = useRef<SwiperType | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex) {
        video.currentTime = 0;
        video.play().catch((error) => {
          console.warn("Hero video playback failed:", error);
        });
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeIndex]);

  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <Swiper
        modules={[EffectFade]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={1200}
        rewind
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="min-h-[calc(100svh-8rem)] lg:min-h-[calc(100svh-7.0625rem)]"
      >
        {heroSlides.map((slide, index) => {
          const featuredProduct = products.find(
            (product) =>
              product.id === slide.productId && product.isActive
          );

          const featuredVariant = featuredProduct?.variants.find(
            (variant) => variant.inStock
          );

          return (
            <SwiperSlide key={slide.productId}>
              <div className="relative flex min-h-[calc(100svh-8rem)] flex-col justify-end overflow-hidden bg-primary text-white lg:min-h-[calc(100svh-7.0625rem)]">
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  src={slide.video}
                  poster={slide.poster}
                  muted
                  playsInline
                  preload={index === 0 ? "auto" : "metadata"}
                  aria-hidden="true"
                  onEnded={() => {
                    if (index === activeIndex) {
                      swiperRef.current?.slideNext();
                    }
                  }}
                  className="absolute inset-0 size-full object-cover object-[65%_center] lg:object-center"
                />
                <div className="absolute inset-0 bg-text/40" />
                <div className="absolute inset-0 bg-linear-to-t from-text/65 via-text/20 to-transparent lg:bg-linear-to-r lg:from-text/55 lg:via-text/15 lg:to-transparent" />
                <div className="relative flex flex-1 flex-col justify-end gap-6 px-5 pb-6 pt-16 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
                  <div className="max-w-4xl [text-shadow:0_2px_12px_rgb(36_30_24/0.5)] lg:self-center">
                    <p className="text-sm font-bold uppercase lg:text-base">
                      {slide.eyebrow}
                    </p>

                    <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl 2xl:text-8xl">
                      {slide.heading}
                    </h1>

                    <p className="mt-5 hidden max-w-2xl text-lg leading-8 sm:block lg:text-xl">
                      {slide.description}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 text-shadow-none sm:flex-row sm:gap-4">
                      <Link
                        href="/shop"
                        className="rounded-sm bg-white px-8 py-4 text-center text-base font-bold text-text transition-colors hover:bg-surface-container"
                      >
                        Shop Bestsellers
                      </Link>

                      <Link
                        href="/collections"
                        className="rounded-sm border border-white/50 px-8 py-4 text-center text-base font-bold transition-colors hover:bg-white/10"
                      >
                        Explore Ritual Sets
                      </Link>
                    </div>
                  </div>
                  <div className="flex w-full flex-col items-end gap-3 lg:w-auto">
                    {featuredProduct && featuredVariant && (
                      <FeaturedHeroProduct
                        product={featuredProduct}
                        variant={featuredVariant}
                      />
                    )}
                    <div className="flex items-center gap-3">
                      <span className="mr-2 text-[10px] font-bold tracking-[0.2em] text-white/70">
                        0{activeIndex + 1} / 0{heroSlides.length}
                      </span>

                      <button
                        type="button"
                        onClick={() => swiperRef.current?.slidePrev()}
                        aria-label="Previous slide"
                        className="grid size-10 place-items-center border border-white/40 text-white transition-colors hover:bg-white hover:text-primary"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => swiperRef.current?.slideNext()}
                        aria-label="Next slide"
                        className="grid size-10 place-items-center border border-white/40 text-white transition-colors hover:bg-white hover:text-primary"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
