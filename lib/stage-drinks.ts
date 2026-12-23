import { brandById } from "@/lib/data/brands";
import { categoryById } from "@/lib/data/categories";
import { calculatePackageSugar, calculateSugarCubes, drinks, productFamilyDrinks, totalSugarGrams, uniqueProductRepresentatives, type Drink } from "@/lib/data/drinks";
import { drinkPageHref, drinkPath, recipePageDrink, searchImpressions } from "@/lib/page-routing";
import { swapAlternatives } from "@/lib/sugar-context";

// Compact drink data for the sugar stage (components/sugar-stage.tsx). Server only: the client gets the finished numbers.

export type StageSize = { ml: number; grams: number; cubes: number };

// The drink suggested as a swap, with its sugar for the same amounts as the drink itself.
export type StageSwap = { name: string; href: string; sizes: StageSize[] };

export type StageDrink = {
  id: string;
  name: string;
  // Brand and category, so the search also finds drinks by these.
  searchWords: string;
  href: string;
  per100: number;
  mainMl: number;
  sizes: StageSize[];
  swap: StageSwap | null;
  // Milk drinks contain lactose, which does not count as free sugar.
  showDaily: boolean;
};

export function stageDrink(item: Drink): StageDrink | null {
  const drink = recipePageDrink(item);
  const sizes = productFamilyDrinks(drink).flatMap((size) => {
    const grams = totalSugarGrams(size);
    return size.sizeMl && grams !== null ? [{ ml: size.sizeMl, grams, cubes: calculateSugarCubes(grams) }] : [];
  });
  if (!sizes.length) return null;
  const swap = drink.sugarPer100Ml > 0.5 ? swapAlternatives(drink, 1)[0] : undefined;
  return {
    id: drink.id,
    name: drink.name,
    searchWords: `${brandById[drink.brandId]?.name ?? ""} ${categoryById[drink.categoryId]?.name ?? ""}`,
    href: drinkPageHref(drink),
    per100: drink.sugarPer100Ml,
    mainMl: drink.sizeMl ?? sizes[0].ml,
    sizes,
    swap: swap ? {
      name: swap.name,
      href: drinkPageHref(swap),
      sizes: sizes.map(({ ml }) => {
        const grams = calculatePackageSugar(swap.sugarPer100Ml, ml);
        return { ml, grams, cubes: calculateSugarCubes(grams) };
      }),
    } : null,
    showDaily: drink.categoryId !== "milk-drink",
  };
}

// Most searched first (Search Console), which is also the order of the search results.
export function allStageDrinks() {
  const impressions = (drink: StageDrink) => searchImpressions(drinkPath(drink.id));
  return uniqueProductRepresentatives(drinks)
    .map(stageDrink)
    .filter((drink): drink is StageDrink => drink !== null)
    .sort((a, b) => impressions(b) - impressions(a) || a.name.localeCompare(b.name, "de"));
}
