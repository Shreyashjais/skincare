import Link from "next/link";

const animations = `
  @keyframes page-enter {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes gentle-float {
    50% { transform: translateY(-6px); }
  }
`;

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] items-center justify-center bg-[#FFF9F2] px-4 py-10">
      <style>{animations}</style>

      <div className="w-full max-w-xl border border-[#e8dfd7] bg-white px-5 py-12 text-center shadow-sm motion-safe:animate-[page-enter_0.5s_ease-out_both] sm:rounded-2xl sm:px-10">
        <p className="font-display text-6xl text-primary motion-safe:animate-[gentle-float_3s_ease-in-out_infinite] sm:text-7xl">
          404
        </p>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Page Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl text-text sm:text-4xl">
          This page isn’t here
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-secondary">
          The page you’re looking for may have moved or no longer exists.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="flex-1 bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="flex-1 border border-primary px-6 py-3 text-xs font-bold text-primary transition-colors hover:bg-surface-container"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}