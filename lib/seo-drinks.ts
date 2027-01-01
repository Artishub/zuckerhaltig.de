import { brandById } from "@/lib/data/brands";
import { categoryById } from "@/lib/data/categories";
import { canonicalPackageDrinks, drinks, sugarCubes, totalSugarGrams, uniqueProductRepresentatives, type Drink } from "@/lib/data/drinks";
import { isSearchIndexableDrink } from "@/lib/seo-index";
import { drinkPageHref } from "@/lib/page-routing";

export function formatNumber(value: number) {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(value);
}

export function sizeLabel(drink: Drink) {
  return drink.sizeMl ? `${drink.sizeMl} ml` : "/";
}

export function brandName(drink: Drink) {
  return brandById[drink.brandId]?.name ?? "Marke";
}

export function categoryName(drink: Drink) {
  return categoryById[drink.categoryId]?.name ?? "Getränk";
}

export function drinkHref(drink: Drink) {
  return drinkPageHref(drink);
}

export function drinkSummary(drink: Drink) {
  const total = totalSugarGrams(drink);
  const cubes = sugarCubes(drink);
  const totalText = total === null ? "Packung offen" : `${formatNumber(total)} g pro Packung`;
  const cubesText = cubes === null ? "" : `, ca. ${formatNumber(cubes)} Zuckerwürfel`;
  return `${brandName(drink)} · ${sizeLabel(drink)} · ${formatNumber(drink.sugarPer100Ml)} g/100 ml · ${totalText}${cubesText}`;
}

export function drinksByCategory(categoryId: string) {
  return uniqueProductRepresentatives(drinks.filter((drink) => drink.categoryId === categoryId));
}

export function drinksByBrand(brandId: string, categoryIds?: string[]) {
  return uniqueProductRepresentatives(drinks.filter((drink) => {
    if (drink.brandId !== brandId) return false;
    return categoryIds ? categoryIds.includes(drink.categoryId) : true;
  }));
}

export function featuredIndexableDrinks(limit = 5) {
  const candidates = uniqueProductRepresentatives(
    canonicalPackageDrinks(drinks).filter(isSearchIndexableDrink),
  ).sort((a, b) => (
    b.sugarPer100Ml - a.sugarPer100Ml
      || brandName(a).localeCompare(brandName(b), "de")
      || a.name.localeCompare(b.name, "de")
  ));

  const selected: Drink[] = [];
  const selectedBrands = new Set<string>();
  const selectedCategories = new Set<string>();

  for (const drink of candidates) {
    if (selected.length >= limit) break;
    if (selectedBrands.has(drink.brandId) && selectedCategories.has(drink.categoryId)) continue;

    selected.push(drink);
    selectedBrands.add(drink.brandId);
    selectedCategories.add(drink.categoryId);
  }

  if (selected.length < limit) {
    for (const drink of candidates) {
      if (selected.length >= limit || selected.some((item) => item.id === drink.id)) continue;
      selected.push(drink);
    }
  }

  return selected;
}

export function highestSugarDrinks(limit: number) {
  return uniqueProductRepresentatives(drinks)
    .filter((drink) => totalSugarGrams(drink) !== null)
    .sort((a, b) => (totalSugarGrams(b) ?? 0) - (totalSugarGrams(a) ?? 0))
    .slice(0, limit);
}

export function sugarFreeDrinks() {
  return uniqueProductRepresentatives(drinks)
    .filter((drink) => drink.sugarPer100Ml <= 0.5)
    .sort((a, b) => brandName(a).localeCompare(brandName(b), "de") || a.name.localeCompare(b.name, "de"));
}

const sugarFreeGroupList = [
  { id: "cola", title: "Cola ohne Zucker", label: "Cola", categoryIds: ["cola"] },
  { id: "cola-mix", title: "Spezi und Cola-Mix ohne Zucker", label: "Cola-Mix", categoryIds: ["cola-mix"] },
  { id: "limonade", title: "Limonade und Mixgetränke ohne Zucker", label: "Limonade", categoryIds: ["lemon-lime", "orange-limo", "softdrink"] },
  { id: "eistee", title: "Eistee und Mate ohne Zucker", label: "Eistee und Mate", categoryIds: ["iced-tea", "mate"] },
  { id: "energy", title: "Energy Drinks ohne Zucker", label: "Energy Drinks", categoryIds: ["energy"] },
];

export function sugarFreeGroups() {
  const all = sugarFreeDrinks();
  return sugarFreeGroupList.map((group) => ({ ...group, drinks: all.filter((drink) => group.categoryIds.includes(drink.categoryId)) }));
}

export function lowSugarSoftDrinks(limit: number) {
  const softDrinkCategories = new Set(["softdrink", "cola", "cola-mix", "orange-limo", "lemon-lime", "bio-limo", "fassbrause"]);

  return uniqueProductRepresentatives(drinks)
    .filter((drink) => softDrinkCategories.has(drink.categoryId) && drink.sugarPer100Ml <= 2.5)
    .sort((a, b) => a.sugarPer100Ml - b.sugarPer100Ml || brandName(a).localeCompare(brandName(b), "de"))
    .slice(0, limit);
}

export function topBySugarPer100(items: Drink[], limit = 12) {
  return [...items].sort((a, b) => b.sugarPer100Ml - a.sugarPer100Ml).slice(0, limit);
}

export function averageSugar(items: Drink[]) {
  if (!items.length) return 0;
  return Math.round((items.reduce((sum, drink) => sum + drink.sugarPer100Ml, 0) / items.length) * 10) / 10;
}
