"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";

const animations = `
  @keyframes page-enter {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes short-shake {
    25% { transform: rotate(-8deg); }
    50% { transform: rotate(8deg); }
    75% { transform: rotate(-4deg); }
  }
`;

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70svh] items-center justify-center bg-[#FFF9F2] px-4 py-10">
      <style>{animations}</style>

      <div className="w-full max-w-xl border border-[#e8dfd7] bg-white px-5 py-12 text-center shadow-sm motion-safe:animate-[page-enter_0.5s_ease-out_both] sm:rounded-2xl sm:px-10">
        <CircleAlert
          strokeWidth={1.25}
          className="mx-auto size-14 text-primary motion-safe:animate-[short-shake_0.6s_ease-in-out_0.4s]"
        />
        <h1 className="mt-6 font-display text-3xl text-text sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-secondary">
          We couldn’t load this page. Please try again in a moment.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="flex-1 cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container"
          >
            Try Again
          </button>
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