import type { Metadata } from "next";
import Image from "next/image";

import Breadcrumbs from "@/components/general/breadCrumb";
import ShopBanner from "@/components/shop/shopBanner";
import Commitments from "@/components/about/commitments";
import BrandPhilosophy from "@/components/landingPage/brandingPhilosophy";

export const metadata: Metadata = {
  title: "About Us | Skincare",
};

export default function AboutPage() {
  return (
    <>
      <ShopBanner
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About" },
            ]}
          />
        }
        title="Quiet Formulations for Resilient Skin"
        description="Skincare began with a simple observation: modern routines had grown louder, harsher and more complicated than skin ever needed. We formulate small-batch, lipid-first essentials in India using cold-pressed botanicals and biomimetic ceramides."
      />

      <main className="mx-auto w-full max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-12 lg:space-y-20 lg:px-8 lg:py-16">
        <section className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-4/3 overflow-hidden border border-outline-variant">
            <Image
              src="/assets/about.jpg"
              alt="Skincare serum and cream on a stone slab with an olive branch"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="py-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
              Our Story · Est. 2026
            </p>

            <h2 className="mt-3 font-display text-3xl leading-tight text-text sm:text-4xl">
              A More Thoughtful Way to Care for Skin
            </h2>

            <p className="mt-4 text-sm leading-7 text-secondary sm:text-base">
              We believe skincare should work in harmony with your skin, not
              overwhelm it. Every formulation reflects our commitment to
              thoughtful ingredients, purposeful routines and lasting skin
              health.
            </p>
          </div>
        </section>

        <Commitments />
        <BrandPhilosophy />
      </main>
    </>
  );
}