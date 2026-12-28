
import type { Metadata } from "next";
import { Suspense } from "react";

import FormulaPrinciples from "@/components/ingredients/formulaPrinciples";
import IngredientGlossary from "@/components/ingredients/ingredientGlossary";
import IngredientsHero from "@/components/ingredients/ingredientsHero";

export const metadata: Metadata = {
  title: "Ingredients & Science | Skincare",
};

interface IngredientsPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default function IngredientsPage({
  searchParams,
}: IngredientsPageProps) {
  return (
    <Suspense fallback={<IngredientsFallback />}>
      <IngredientsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function IngredientsContent({
  searchParams,
}: IngredientsPageProps) {
  const { type = "all" } = await searchParams;

  return (
    <>
      <IngredientsHero />
      <IngredientGlossary type={type} />
      <FormulaPrinciples />
    </>
  );
}

function IngredientsFallback() {
  return (
    <>
      <div className="min-h-100 animate-pulse bg-surface-container" />
      <div className="min-h-125 animate-pulse bg-surface" />
      <div className="min-h-75 bg-surface-container" />
    </>
  );
}
