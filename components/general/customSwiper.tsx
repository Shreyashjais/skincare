
"use client";

import React, { useState, useEffect } from "react";
import { Swiper } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode } from "swiper/modules";

import "swiper/css";

interface CustomSwiperProps {
  children: React.ReactNode;
  onSwiperReady?: (swiper: SwiperType) => void;
  onSwipeAvailabilityChange?: (canSwipe: boolean) => void;
}

const CustomSwiper: React.FC<CustomSwiperProps> = ({
  children,
  onSwiperReady,
  onSwipeAvailabilityChange,
}) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (!swiper) return;

    const updateSwipeAvailability = () => {
      onSwipeAvailabilityChange?.(!swiper.isLocked);
    };

    onSwiperReady?.(swiper);

    updateSwipeAvailability();

    swiper.on("lock", updateSwipeAvailability);
    swiper.on("unlock", updateSwipeAvailability);
    swiper.on("resize", updateSwipeAvailability);
    swiper.on("breakpoint", updateSwipeAvailability);
    swiper.on("slidesUpdated", updateSwipeAvailability);

    return () => {
      swiper.off("lock", updateSwipeAvailability);
      swiper.off("unlock", updateSwipeAvailability);
      swiper.off("resize", updateSwipeAvailability);
      swiper.off("breakpoint", updateSwipeAvailability);
      swiper.off("slidesUpdated", updateSwipeAvailability);
    };
  }, [swiper, onSwiperReady, onSwipeAvailabilityChange]);

  return (
    <div className="w-full">
      <Swiper
        modules={[FreeMode]}
        onSwiper={setSwiper}
        freeMode
        loop
        watchOverflow
        centeredSlidesBounds
        grabCursor
        slidesPerView={1}
        spaceBetween={12}
        scrollbar={false}
        style={{ padding: "20px 0" }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {children}
      </Swiper>
    </div>
  );
};

export default CustomSwiper;
