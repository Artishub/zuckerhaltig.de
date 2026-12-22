import type { Drink } from "@/lib/data/drinks";
import { drinkPageHref } from "@/lib/page-routing";
import { siteUrl } from "@/lib/site";

export function drinkListJsonLd({
  name,
  path,
  drinks,
}: {
  name: string;
  path: string;
  drinks: Drink[];
}) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name,
        url,
        inLanguage: "de",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: drinks.length,
          itemListElement: drinks.map((drink, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: drink.name,
            url: `${siteUrl}${drinkPageHref(drink)}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${siteUrl}/de` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
