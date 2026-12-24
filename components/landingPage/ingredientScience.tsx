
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
    <section className="bg-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto ">
        <div className="mb-6 flex items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Ingredients & Science"
            title="Formulated with Clinical Clarity"
          />

          <Link
            href="/ingredients"
            className="mb-1 shrink-0 border-b border-primary pb-1 font-body text-[10px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent sm:text-xs"
          >
            Explore Ingredient Glossary
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {ingredients.map((ingredient) => (
            <article
              key={ingredient.name}
              className="flex flex-col border border-outline-variant/70 bg-white px-4 py-4 sm:px-5 sm:py-5"
            >
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-secondary sm:text-[10px]">
                {ingredient.concentration}
              </span>

              <h3 className="mt-2 font-display text-base font-normal leading-snug text-primary sm:text-lg">
                {ingredient.name}
              </h3>

              <p className="mt-2 font-body text-[11px] leading-[1.7] text-secondary sm:text-xs">
                {ingredient.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
