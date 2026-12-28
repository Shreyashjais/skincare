import Image from "next/image";
import Breadcrumbs from "../general/breadCrumb";

export default function OurStory() {
  return (
    <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container px-4 py-10 sm:px-6 lg:py-14">
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About" },
            ]}
          />
          <p className="text-[11px] font-bold uppercase text-secondary">
            Our Story · Est. 2026
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl text-text">
            Quiet Formulations <br className="hidden sm:block" />
            for Resilient Skin
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-secondary sm:text-base">
            Skincare began with a simple observation: modern routines had grown
            louder, harsher and more complicated than skin ever needed. We
            formulate small-batch, lipid-first essentials in India using
            cold-pressed botanicals and biomimetic ceramides.
          </p>
        </div>

        <div className="relative aspect-4/3 overflow-hidden border border-outline-variant">
          <Image
            src="/assets/about.jpg"
            alt="Skincare serum and cream on a stone slab with an olive branch"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 576px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
