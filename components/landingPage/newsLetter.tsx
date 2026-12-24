
"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className=" bg-background px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">

        {/* Eyebrow */}
        <span className="font-body text-[9px] font-semibold uppercase tracking-[0.12em] text-secondary sm:text-[10px]">
          Stay Informed
        </span>

        {/* Heading */}
        <h2 className="mt-3 font-display text-2xl font-normal leading-tight text-primary sm:text-3xl">
          Formulation Notes & Early Access
        </h2>

        {/* Description */}
        <p className="mt-3 max-w-md font-body text-[11px] leading-[1.8] text-secondary sm:text-[11px]">
          Join our dispatch for seasonal batch releases and ingredient essays.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex w-full max-w-93.75 flex-col gap-2 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            disabled={subscribed}
            aria-label="Email address"
          className="h-11 w-full min-w-0 border border-outline-variant bg-white px-3 font-body text-base text-primary outline-none transition-colors placeholder:text-secondary/60 focus:border-primary disabled:opacity-60 sm:flex-1 sm:text-[11px]"  />

          <button
            type="submit"
            disabled={subscribed}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-primary px-5 font-body text-[12px] font-semibold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70"
          >
            {subscribed ? (
              <>
                Subscribed <Check size={13} />
              </>
            ) : (
              <>
                Subscribe <ArrowRight size={13} />
              </>
            )}
          </button>
        </form>

        {subscribed && (
          <p className="mt-3 font-body text-[10px] text-secondary" role="status">
            Thank you for joining our community.
          </p>
        )}

      </div>
    </section>
  );
}
