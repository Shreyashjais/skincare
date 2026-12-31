import Link from "next/link";
import SectionHeader from "../general/sectionHeader";

const ingredients = [
  {
    concentration: "2.0% Concentration",
    name: "Bio-Identical Ceramides",
    description:
      "Mirrors the skin's natural lamellar lipid matrix to seal micro-fissures and prevent transepidermal water loss.",
  },
  {
    concentration: "10.0% Concentration",
    name: "Olive-Derived Squalane",
    description:
      "Weightless, non-comedogenic emollient that absorbs rapidly to soften dry texture and restore suppleness.",
  },
  {
    concentration: "Cold-Extracted",
    name: "Centella Asiatica",
    description:
      "Rich in madecassoside to visibly quiet redness and support calm recovery after environmental stress.",
  },
];

export default function IngredientScience() {
  return (
    <section className="bg-surface px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:mb-8">
          <SectionHeader
            eyebrow="Ingredients & Science"
            title="Formulated with Clinical Clarity"
          />

          <Link
            href="/ingredients"
            className="mb-1 w-fit shrink-0 border-b border-primary pb-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-text transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            Explore Ingredient Glossary
          </Link>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {ingredients.map((ingredient) => (
            <article
              key={ingredient.name}
              className="flex flex-col border border-outline-variant/70 bg-white px-5 py-5 sm:px-6 sm:py-6"
            >
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-secondary sm:text-[10px]">
                {ingredient.concentration}
              </span>

              <h3 className="mt-3 font-display text-lg font-normal leading-snug text-text sm:text-xl">
                {ingredient.name}
              </h3>

              <p className="mt-3 font-body text-xs leading-7 text-secondary sm:text-sm">
                {ingredient.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}