import Link from "next/link";
import { Check, HeartHandshake, Package, Truck } from "lucide-react";

const SCENES = [
  {
    message: "Your order will be packed soon.",
    icon: Package,
    motion: "ty-float",
  },
  {
    message: "We’ll prepare it with care.",
    icon: HeartHandshake,
    motion: "ty-breathe",
  },
  {
    message: "Then it will head your way.",
    icon: Truck,
    motion: "ty-glide",
  },
];

const animations = `
  @keyframes ty-scene {
    0% { opacity: 0; }
    5%, 29% { opacity: 1; }
    33.33%, 100% { opacity: 0; }
  }
  @keyframes ty-float { 50% { transform: translateY(-4px); } }
  @keyframes ty-breathe { 50% { transform: scale(1.06); } }
  @keyframes ty-glide { 50% { transform: translateX(6px); } }
`;

export default function OrderSuccessPage() {
  return (
    <main className="flex min-h-[70svh] items-center justify-center bg-[#FFF9F2] px-4 py-10">
      <style>{animations}</style>

      <div className="w-full max-w-xl border border-[#e8dfd7] bg-white px-5 py-12 text-center shadow-sm  sm:px-10">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-white">
          <Check className="size-7" />
        </div>

        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Order Placed
        </p>
        <h1 className="mt-2 font-display text-3xl text-text sm:text-4xl">
          Thank you for your order
        </h1>

        <div className="relative mt-8 h-24">
          {SCENES.map(({ message, icon: Icon, motion }, index) => (
            <div
              key={message}
              style={{ animationDelay: `${index * 3}s` }}
              className={`absolute inset-0 flex flex-col items-center opacity-0 motion-safe:animate-[ty-scene_9s_infinite_both] ${
                index === 0 ? "motion-reduce:opacity-100" : ""
              }`}
            >
              <span
                style={{ animationName: motion }}
                className="text-primary motion-safe:[animation-duration:3s] motion-safe:[animation-iteration-count:infinite] motion-safe:[animation-timing-function:ease-in-out]"
              >
                <Icon aria-hidden="true" strokeWidth={1.25} className="size-12" />
              </span>
              <p className="mt-4 text-sm text-secondary">{message}</p>
            </div>
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-8 inline-block w-full bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container sm:w-auto sm:px-10"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}