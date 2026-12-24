
"use client";

import { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  duration?: number;
  gap?: string;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
  trackClassName?: string;
}

export default function Marquee({
  children,
  duration = 30,
  gap = "24px",
  direction = "left",
  pauseOnHover = true,
  className = "",
  trackClassName = "",
}: MarqueeProps) {
  return (
    <div
      className={`marquee ${pauseOnHover ? "marquee-pause" : ""} ${className}`}
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--marquee-gap": gap,
          "--marquee-direction": direction === "left" ? "1" : "-1",
        } as React.CSSProperties
      }
    >
      <div className={`marquee-track ${trackClassName}`}>
        <div className="marquee-group">
          {children}
        </div>

        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
