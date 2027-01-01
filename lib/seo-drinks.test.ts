import { expect, it } from "vitest";
import { sugarFreeDrinks, sugarFreeGroups } from "@/lib/seo-drinks";

it("lists every sugar-free drink in exactly one group", () => {
  const grouped = sugarFreeGroups().flatMap((group) => group.drinks.map((drink) => drink.id));
  expect([...grouped].sort()).toEqual(sugarFreeDrinks().map((drink) => drink.id).sort());
});

it("has a drink in every group", () => {
  for (const group of sugarFreeGroups()) expect(group.drinks.length).toBeGreaterThan(0);
});
