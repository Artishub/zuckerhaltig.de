import { describe, expect, it } from "vitest";
import { drinks, uniqueProductRepresentatives } from "@/lib/data/drinks";
import { allStageDrinks } from "@/lib/stage-drinks";

const items = allStageDrinks();

describe("allStageDrinks", () => {
  it("lists every product once, most searched first", () => {
    expect(items).toHaveLength(uniqueProductRepresentatives(drinks).length);
    expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
    expect(items[0].id).toBe("coca-cola-classic-500");
  });

  it("starts with a size the drink really has", () => {
    for (const item of items) expect(item.sizes.map((size) => size.ml)).toContain(item.mainMl);
  });

  it("compares a swap at the same amounts and always with less sugar", () => {
    for (const item of items) {
      if (!item.swap) continue;
      expect(item.swap.sizes.map((size) => size.ml)).toEqual(item.sizes.map((size) => size.ml));
      item.swap.sizes.forEach((size, index) => expect(size.grams).toBeLessThan(item.sizes[index].grams));
    }
  });
});
