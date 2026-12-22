import type { Drink } from "@/lib/data/drinks";

// German sugar tax on drinks. Every rule lives here; the page, the calculator and the tables read from it.
// Update `status`, `statusDate` and `sources` whenever the legislative process moves on.
export const sugarTax = {
  statusDate: "2026-12-18",
  status: "Der Bundestag hat die Zuckersteuer am 27. November 2026 beschlossen, der Bundesrat hat sie am 18. Dezember 2026 gebilligt.",
  startDate: "2028-01-01",
  // Ordered from the highest threshold down (§ 3 ZGStG in the Bundestag's decision).
  tiers: [
    { minPer100Ml: 9, centsPerLiter: 35 },
    { minPer100Ml: 7, centsPerLiter: 30 },
    { minPer100Ml: 5, centsPerLiter: 25 },
  ],
  exemptions: [
    "Getränke mit Süßungsmitteln statt Zucker, zum Beispiel Cola Zero und Cola Light",
    "Frucht- und Gemüsesäfte sowie Saftschorlen aus Saft und Wasser ohne Zuckerzusatz",
    "Milch sowie Hafer- und Reisdrinks",
    "alkoholfreie Alternativen bis 1,2 % Alkohol, zum Beispiel alkoholfreies Bier, Wein und Sekt",
    "kleine Hersteller bis 70.000 Liter im Jahr; bis 1 Million Liter erst, wenn die EU-Kommission zustimmt",
  ],
  sources: [
    { label: "Gesetzesbeschluss des Bundestags, Bundesrat-Drucksache 688/26", url: "https://dserver.bundestag.de/brd/2026/0688-26.pdf" },
    { label: "Bundesregierung: Bundesrat billigt die Zuckergetränkesteuer", url: "https://www.bundesregierung.de/breg-de/aktuelles/zuckergetraenkesteuer-2457018" },
    { label: "Bundesrat kompakt: Sitzung am 18. Dezember 2026", url: "https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/1071-node.html" },
    { label: "DIHK: Zuckergetränkesteuer ab 2028 vorgesehen", url: "https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/getraenke-und-verpackungen-zuckergetraenkesteuer-ab-2028-vorgesehen-194604" },
  ],
} as const;

export type SugarTaxRate = (typeof sugarTax.tiers)[number];

// The tier a drink falls into, or undefined below the lowest threshold.
export function sugarTaxRate(sugarPer100Ml: number): SugarTaxRate | undefined {
  return sugarTax.tiers.find((tier) => sugarPer100Ml >= tier.minPer100Ml);
}

// Tiers from the lowest threshold up, as the page lists them.
export const sugarTaxTiersAscending = [...sugarTax.tiers].reverse();

export function sugarTaxCentsPerLiter(sugarPer100Ml: number) {
  return sugarTaxRate(sugarPer100Ml)?.centsPerLiter ?? 0;
}

// Tax on one package in cents, rounded to a tenth of a cent.
export function sugarTaxPerPackageCents(sugarPer100Ml: number, sizeMl: number) {
  return Math.round(sugarTaxCentsPerLiter(sugarPer100Ml) * sizeMl / 100) / 10;
}

// Categories where our sugar value alone does not decide: juice and spritzers are exempt without added sugar, sweetened milk drinks depend on their tariff number.
export type SugarTaxCaveat = "juice" | "schorle" | "milk" | null;

export function sugarTaxCaveat(drink: Pick<Drink, "categoryId">): SugarTaxCaveat {
  if (drink.categoryId === "juice") return "juice";
  if (drink.categoryId === "schorle") return "schorle";
  if (drink.categoryId === "milk-drink") return "milk";
  return null;
}

export const sugarTaxCaveatText: Record<Exclude<SugarTaxCaveat, null>, string> = {
  juice: "Reiner Saft ist ausgenommen. Fruchtnektar und Fruchtsaftgetränke mit Zuckerzusatz fallen unter die Steuer.",
  schorle: "Schorlen nur aus Saft und Wasser sind ausgenommen. Mit zugesetztem Zucker fallen sie ab 5 g Zucker pro 100 ml unter die Steuer.",
  milk: "Milch ist ausgenommen. Ob ein gesüßtes Milchmischgetränk unter die Steuer fällt, hängt von seiner Zolltarifnummer ab.",
};

export function formatCents(cents: number) {
  return `${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(cents)} ct`;
}
