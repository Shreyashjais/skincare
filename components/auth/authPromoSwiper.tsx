"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/assets/loginBanner1.jpeg",
    id: 1,
  },
  {
    image: "/assets/loginBanner2.jpeg",
    id: 2,
  },
];

export default function AuthPromoSwiper() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative h-full min-h-105 overflow-hidden bg-primary text-white">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        speed={1000}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex h-full min-h-105 flex-col justify-between">
              <Image
                src={slide.image}
                alt="auth"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-black/10" />
              <div className="relative z-10 flex items-start justify-end p-5 lg:p-6">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous promotion"
                    className="grid size-8 place-items-center rounded-full bg-white/90 text-text transition-colors hover:bg-white"
                  >
                    <ChevronLeft size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next promotion"
                    className="grid size-8 place-items-center rounded-full bg-white/90 text-text transition-colors hover:bg-white"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
              <div className="relative z-10 max-w-lg p-5 lg:p-6">
                <div className="mt-5 flex items-center gap-1.5">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => swiperRef.current?.slideToLoop(index)}
                      aria-label={`Go to promotion ${index + 1}`}
                      aria-current={activeIndex === index ? "true" : undefined}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        activeIndex === index
                          ? "w-8 bg-white"
                          : "w-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
