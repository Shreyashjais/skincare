import Image from "next/image";
import Breadcrumbs from "@/components/general/breadCrumb";

export default function IngredientsHero() {
  return (
    <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container px-4 py-10 sm:px-6 lg:py-12">
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        <div>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Ingredients & Science" },
            ]}
          />


          <h1 className="mt-3 font-display text-4xl leading-tight text-text sm:text-5xl">
            Cold-Pressed Botanicals Meet Bio-Identical Science
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-secondary">
            Every active in our apothecary is selected for compatibility with
            the stratum corneum, supporting calm lipid synthesis without
            synthetic fragrance or harsh penetration enhancers.
          </p>
        </div>

        <div className="relative aspect-video overflow-hidden border border-outline-variant">
          <Image
            src="/assets/footer2.jpg"
            alt="Serum dropper bottle in warm light"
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