"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

const study = {
  eyebrow: "28-Day Consumer Study · N=42",
  title: "Visible Barrier Recovery in Four Weeks",
  description:
    "Independent instrumental corneometer testing with twice-daily use of Botanical Barrier Serum and Ceramide Moisture Cream.",
};

const results = [
  { value: "94%", description: "Felt calmer, less tight skin within 7 days" },
  { value: "+62%", description: "Measured surface hydration at Week 4" },
  { value: "91%", description: "Noticed reduced visible redness & flaking" },
];

export default function BarrierRecovery() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const container = imageRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const newPosition = ((clientX - rect.left) / rect.width) * 100;

    setPosition(Math.min(100, Math.max(0, newPosition)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // left click, touch or pen only
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updatePosition(e.clientX);
  };

  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        {/* Before / After Comparison */}
        <div className="w-full">
          <div
            ref={imageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onLostPointerCapture={() => setIsDragging(false)}
            className={`relative aspect-[1.3/1] w-full touch-pan-y select-none overflow-hidden border border-outline-variant/70 ${
              isDragging ? "cursor-grabbing" : "cursor-ew-resize"
            }`}
          >
            {/* After Image */}
            <Image
              src="/assets/after.jpg"
              alt="Skin after four weeks of skincare"
              fill
              priority
              draggable={false}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="pointer-events-none object-cover"
            />

            {/* Before Image */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src="/assets/before.jpg"
                alt="Skin before starting the skincare routine"
                fill
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            {/* Before Label */}
            <span className="pointer-events-none absolute left-2 top-2 z-10 bg-surface px-2 py-1 font-body text-[9px] font-semibold uppercase tracking-wide text-primary sm:left-3 sm:top-3">
              Day 1 · Before
            </span>

            {/* After Label */}
            <span className="pointer-events-none absolute right-2 top-2 z-10 bg-surface px-2 py-1 font-body text-[9px] font-semibold uppercase tracking-wide text-primary sm:right-3 sm:top-3">
              Week 4 · After
            </span>

            {/* Comparison Divider */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-white"
              style={{ left: `${position}%` }}
            />

            {/* Comparison Handle */}
            <div
              className={`absolute top-1/2 z-20 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-primary text-white shadow-md transition-[scale] ${
                isDragging ? "scale-95 cursor-grabbing" : "cursor-grab hover:scale-110"
              }`}
              style={{ left: `${position}%` }}
            >
              <ArrowLeftRight size={15} strokeWidth={1.8} />
            </div>
          </div>

          {/* Bottom Comparison Slider */}
          <div className="mt-3 flex items-center gap-3">
            <span className="shrink-0 font-body text-[9px] font-semibold uppercase tracking-wide text-secondary">
              Drag to Compare
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Drag to compare before and after skin results"
              className="comparison-range min-w-0 flex-1 cursor-grab active:cursor-grabbing"
              style={{ "--range-progress": `${position}%` } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Study Information */}
        <div className="w-full">
          <span className="font-body text-[9px] font-semibold uppercase tracking-widest text-secondary sm:text-[10px]">
            {study.eyebrow}
          </span>

          <h2 className="mt-2 font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-primary sm:text-3xl lg:text-[32px]">
            {study.title}
          </h2>

          <p className="mt-4 font-body text-[11px] leading-[1.8] text-secondary sm:text-xs sm:leading-6">
            {study.description}
          </p>

          {/* Results */}
          <div className="mt-5 grid grid-cols-3 border-t border-outline-variant pt-4">
            {results.map((result) => (
              <div key={result.value} className="pr-2 sm:pr-4">
                <span className="font-display text-2xl font-normal leading-none text-primary sm:text-3xl">
                  {result.value}
                </span>
                <p className="mt-2 font-body text-[9px] leading-[1.6] text-secondary sm:text-[10px]">
                  {result.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}