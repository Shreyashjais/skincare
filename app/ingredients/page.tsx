import type { Metadata } from "next";
import FormulaPrinciples from "@/components/ingredients/formulaPrinciples";
import IngredientGlossary from "@/components/ingredients/ingredientGlossary";
import IngredientsHero from "@/components/ingredients/ingredientsHero";

export const metadata: Metadata = { title: "Ingredients & Science | Skincare" };

export default async function IngredientsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type = "all" } = await searchParams;

  return (
    <>
      <IngredientsHero />
      <IngredientGlossary type={type} />
      <FormulaPrinciples />
    </>
  );
}