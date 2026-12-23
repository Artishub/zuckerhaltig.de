"use client";

import { useRouter } from "next/navigation";
import { DrinkSearch } from "@/components/drink-search";
import { brandById } from "@/lib/data/brands";
import { categoryById } from "@/lib/data/categories";
import { canonicalPackageDrinks, drinks, uniqueProductRepresentatives } from "@/lib/data/drinks";
import { trackEvent } from "@/lib/analytics";
import { drinkPageHref } from "@/lib/page-routing";

// The header search already loads the drink data on every page, so this list adds nothing to the download.
const items = uniqueProductRepresentatives(canonicalPackageDrinks(drinks)).map((drink) => ({
  id: drink.id,
  name: drink.name,
  searchWords: `${brandById[drink.brandId]?.name ?? ""} ${categoryById[drink.categoryId]?.name ?? ""}`,
  per100: drink.sugarPer100Ml,
  href: drinkPageHref(drink),
}));

// Search on a drink page: opens the page of the chosen drink.
export function OtherDrinkSearch({ className }: { className: string }) {
  const router = useRouter();

  return (
    <DrinkSearch
      className={className}
      items={items}
      placeholder="Anderes Getränk suchen"
      onPick={(item) => {
        trackEvent("stage_search_open", { drink: item.name });
        router.push(item.href);
      }}
    />
  );
}
