
import FilterTabs from "@/components/general/filterTabs";
import { INGREDIENT_TABS, INGREDIENTS } from "@/constants/ingredientsData";

export default function IngredientGlossary({ type }: { type: string }) {
  const items = INGREDIENTS.filter((item) => type === "all" || item.type === type);

  return (
    <section className="bg-surface px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-text">Active Ingredient Glossary</h2>
            <p className="mt-1 text-xs text-secondary">
              Transparent concentrations and clinical purpose for every key raw material.
            </p>
          </div>
          <FilterTabs tabs={INGREDIENT_TABS} paramKey="type" label="Ingredient types" />
        </div>

        {items.length === 0 ? (
          <p className="py-12 text-center text-sm text-secondary">No ingredients found.</p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.name} className="flex flex-col border border-outline-variant bg-white p-4">
                <p className="font-mono text-[11px] uppercase text-secondary">{item.tag}</p>
                <h3 className="mt-2 font-display text-lg leading-snug text-text">{item.name}</h3>
                <p className="mb-4 mt-2 text-xs leading-5 text-secondary">{item.description}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-outline-variant pt-3 text-[11px] font-bold">
                  <span>Found in: {item.foundIn}</span>
                 
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
