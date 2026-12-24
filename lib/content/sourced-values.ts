// Values for drinks that are not in the drink data (beer, wine, plant drinks) and for daily sugar limits.
// All values checked against the named source on 2026-12-23. The articles link the sources.

// DGE reference values for energy intake (derived 2015), low physical activity (PAL 1.4), kcal per day.
export const energyIntakeUrl = "https://www.dge.de/wissenschaft/referenzwerte/energie/";
export const energyIntakeByAge = [
  { age: "1 bis 3 Jahre", male: 1200, female: 1100 },
  { age: "4 bis 6 Jahre", male: 1400, female: 1300 },
  { age: "7 bis 9 Jahre", male: 1700, female: 1500 },
  { age: "10 bis 12 Jahre", male: 1900, female: 1700 },
  { age: "13 bis 14 Jahre", male: 2300, female: 1900 },
  { age: "15 bis 18 Jahre", male: 2600, female: 2000 },
  { age: "19 bis 24 Jahre", male: 2400, female: 1900 },
  { age: "25 bis 50 Jahre", male: 2300, female: 1800 },
  { age: "51 bis 64 Jahre", male: 2200, female: 1700 },
  { age: "ab 65 Jahren", male: 2100, female: 1700 },
];

const kcalPerGramSugar = 4;

// WHO and DGE: free sugars below 10 % of energy intake.
export function maxFreeSugarGrams(kcalPerDay: number) {
  return (kcalPerDay * 0.1) / kcalPerGramSugar;
}

// Deutscher Brauer-Bund, table based on the Bundeslebensmittelschlüssel, the DGE table and manufacturer data.
export const beerTableUrl = "https://brauer-bund.de/wp-content/uploads/2020/11/150727-Tabelle-Naehrwerte-bei-Bier-und-anderen-Getraenken.pdf";
export const beerTypes = [
  { name: "Leichtbier", sugar: 0.1, kcal: 27 },
  { name: "Pils", sugar: 0.2, kcal: 42 },
  { name: "Export", sugar: 0.2, kcal: 53 },
  { name: "Kölsch", sugar: 0.3, kcal: 53 },
  { name: "Bockbier, hell", sugar: 0.4, kcal: 70 },
  { name: "Weißbier", sugar: 0.6, kcal: 42 },
  { name: "Radler (Bier mit Limonade)", sugar: 3.5, kcal: 34 },
  { name: "Bier mit Cola", sugar: 4.4, kcal: 42 },
  { name: "Malztrunk", sugar: 6.4, kcal: 51 },
];

// From the same table, average grape juice.
export const grapeJuiceSugar = 16.6;

// Label values from the linked product pages.
export const beerBrands = [
  { name: "Krombacher Radler zuckerfrei", sugar: 0, kcal: 13, url: "https://www.rewe.de/shop/p/krombacher-radler-zuckerfrei-0-33l/8707233" },
  { name: "Jever Fun", sugar: 0.5, below: true, kcal: 15, url: "https://www.rewe.de/shop/p/jever-fun-pilsener-alkoholfrei-0-33l/8016496" },
  { name: "Franziskaner Weißbier alkoholfrei", sugar: 1.8, kcal: 21, url: "https://www.rewe.de/shop/p/franziskaner-weissbier-alkoholfrei-0-5l/2562022" },
  { name: "Beck's Blue", sugar: 2.4, kcal: 23, url: "https://www.rewe.de/shop/p/beck-s-blue-alkoholfrei-0-33l/7629770" },
  { name: "Erdinger Weißbier alkoholfrei", sugar: 3.6, kcal: 25, url: "https://www.rewe.de/shop/p/erdinger-weissbier-alkoholfrei-0-5l/7723814" },
  { name: "Bitburger Radler 0,0 %", sugar: 4.1, kcal: 24, url: "https://www.rewe.de/shop/p/bitburger-radler-0-0-alkoholfrei-0-33l/1138816" },
  { name: "Bitburger Pils 0,0 %", sugar: 4.4, kcal: 33, url: "https://www.rewe.de/shop/p/bitburger-pils-0-0-alkoholfrei-4x6x0-33l/1351702" },
  { name: "Gösser Natur Radler (2 % Alkohol)", sugar: 4.7, kcal: 40, url: "https://www.rewe.de/shop/p/goesser-natur-radler-0-5l/1936058" },
  { name: "Krombacher Radler (2,5 % Alkohol)", sugar: 4.8, kcal: 38, url: "https://www.rewe.de/shop/p/krombacher-radler-0-5l/3109151" },
  { name: "Krombacher Radler alkoholfrei", sugar: 5.2, kcal: 25, url: "https://www.rewe.de/shop/p/krombacher-radler-alkoholfrei-0-33l/7231332" },
  { name: "Vitamalz", sugar: 7.9, kcal: 42, url: "https://www.rewe.de/shop/p/vitamalz-malztrunk-0-75l/3036336" },
];

// Residual sugar in grams per litre, Annex III of Delegated Regulation (EU) 2019/33.
export const wineRegulationUrl = "https://eur-lex.europa.eu/eli/reg_del/2019/33/oj?locale=de";
export const sparklingWineSheetUrl = "https://rp-darmstadt.hessen.de/sites/rp-darmstadt.hessen.de/files/2022-11/_sekt.pdf";
export const wineLevels = [
  { name: "trocken", from: 0, to: 9 },
  { name: "halbtrocken", from: 0, to: 18 },
  { name: "lieblich", from: 0, to: 45 },
  { name: "süß", from: 45, to: null },
];
export const sparklingLevels = [
  { name: "brut nature", from: 0, to: 3 },
  { name: "extra brut", from: 0, to: 6 },
  { name: "brut", from: 0, to: 12 },
  { name: "extra trocken", from: 12, to: 17 },
  { name: "trocken", from: 17, to: 32 },
  { name: "halbtrocken", from: 32, to: 50 },
  { name: "mild", from: 50, to: null },
];

// Verbraucherzentrale NRW, market check of 160 plant drinks, July to September 2024, published 2 December 2024.
export const plantDrinkCheckUrl = "https://www.verbraucherzentrale.bayern/node/102840";
export const oatDrinks = [
  { name: "Oatly Ohne Zucker", sugar: 0 },
  { name: "Alpro Hafer Ohne Zucker", sugar: 0 },
  { name: "dm Bio Haferdrink Zuckerfrei", sugar: 0 },
  { name: "Kölln Hafer Drink 0 % Zucker", sugar: 0 },
  { name: "Kölln Hafer Drink Barista", sugar: 0.4 },
  { name: "Oatly Bio-Barista", sugar: 2.2 },
  { name: "Alpro Barista Hafer", sugar: 3.3 },
  { name: "Oatly Barista Edition", sugar: 3.4 },
  { name: "Allos Hafer Natur", sugar: 4 },
  { name: "take it veggie Haferdrink (Kaufland)", sugar: 4.2 },
  { name: "dennree Hafer Drink", sugar: 4.5 },
  { name: "dm Bio Haferdrink Natur", sugar: 5.2 },
  { name: "Alnatura Hafer Drink Natur", sugar: 5.2 },
  { name: "Berief Bio Hafer Natur", sugar: 5.2 },
  { name: "Voelkel Haferdrink glutenfrei", sugar: 6.1 },
];

// Loose granulated sugar: one US cup (237 ml) weighs 200 g, so about 0.85 g per ml.
export const kitchenMeasuresUrl = "https://www.aldi-sued.de/tipps-trends/kueche/masseinheiten-kochen";
export const sugarGramsPerMl = 0.85;
export const teaspoonMl = 5;
export const tablespoonMl = 15;
