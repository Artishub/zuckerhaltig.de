import { ArticleTable, type ArticleTableRow } from "@/components/article-table";
import { DailySugarCalculator } from "@/components/daily-sugar-calculator";
import { SugarConverter, type SugarUnit } from "@/components/sugar-converter";
import {
  beerBrands,
  beerTypes,
  energyIntakeByAge,
  grapeJuiceSugar,
  maxFreeSugarGrams,
  oatDrinks,
  sparklingLevels,
  sugarGramsPerMl,
  tablespoonMl,
  teaspoonMl,
  wineLevels,
} from "@/lib/content/sourced-values";
import { calculatePackageSugar, calculateSugarCubes, drinks, type Drink } from "@/lib/data/drinks";
import { drinkPageHref } from "@/lib/page-routing";
import { formatNumber } from "@/lib/seo-drinks";
import { whoDailyLimitGrams, whoIdealLimitGrams } from "@/lib/sugar-context";

const g = (value: number) => `${formatNumber(value)} g`;
const cubes = (grams: number) => formatNumber(calculateSugarCubes(grams));

function drink(id: string): Drink {
  const found = drinks.find((item) => item.id === id);
  if (!found) throw new Error(`article-blocks: ${id} fehlt in den Daten`);
  return found;
}

function energy(item: Drink) {
  if (!item.nutritionPer100Ml) throw new Error(`article-blocks: ${item.id} hat keine Energieangabe`);
  return item.nutritionPer100Ml.energyKcal;
}

const kcal = (value: number) => `${formatNumber(value < 10 ? value : Math.round(value))} kcal`;

/* Zucker am Tag */

const dayDrinks = [
  { id: "coca-cola-classic-330", portion: "Dose, 330 ml" },
  { id: "coca-cola-zero-sugar-330", portion: "Dose, 330 ml" },
  { id: "fanta-orange-500", portion: "Flasche, 500 ml" },
  { id: "paulaner-spezi-500", portion: "Flasche, 500 ml" },
  { id: "fuze-tea-pfirsich-330", portion: "Dose, 330 ml" },
  { id: "lift-apfelschorle-500", portion: "Flasche, 500 ml" },
  { id: "red-bull-energy-drink-250", portion: "Dose, 250 ml" },
  { id: "monster-energy-original-500", portion: "Dose, 500 ml" },
  { id: "hohes-c-orange-1000", portion: "Glas, 200 ml", ml: 200 },
  { id: "capri-sun-orange-200", portion: "Beutel, 200 ml" },
  { id: "club-mate-original-500", portion: "Flasche, 500 ml" },
];

function DayTop() {
  const calculatorDrinks = [
    ...dayDrinks.map(({ id, portion, ml }) => {
      const item = drink(id);
      return { id, name: item.name, portion, sugar: calculatePackageSugar(item.sugarPer100Ml, ml ?? item.sizeMl ?? 0) };
    }),
    { id: "coffee", name: "Kaffee oder Tee, gesüßt", portion: "mit 2 Zuckerwürfeln", sugar: 6 },
  ];
  const child = energyIntakeByAge.slice(1, 5).map((group) => ({
    id: group.age,
    label: `Kind, ${group.age}`,
    grams: maxFreeSugarGrams(Math.min(group.male, group.female)),
  }));
  return (
    <>
      <DailySugarCalculator
        drinks={calculatorDrinks}
        limits={[
          { id: "adult", label: "Erwachsene, 2.000 kcal", grams: whoDailyLimitGrams },
          { id: "ideal", label: "Erwachsene, strenges Ziel", grams: whoIdealLimitGrams },
          ...child,
        ]}
      />
      <ArticleTable
        id="limit-by-age-title"
        title="Obergrenze nach Alter"
        text="Die Fachgesellschaften nennen keine feste Grammzahl für jedes Alter, sondern höchstens 10 Prozent der Energie. Mit den Richtwerten der DGE für den Energiebedarf bei wenig Bewegung ergibt das:"
        caption="Höchstmenge freier Zucker am Tag nach Alter, für Jungen und Männer sowie Mädchen und Frauen"
        columns={["Alter", "männlich", "weiblich"]}
        rows={energyIntakeByAge.map((group) => ({
          key: group.age,
          label: group.age,
          cells: [g(maxFreeSugarGrams(group.male)), g(maxFreeSugarGrams(group.female))],
        }))}
        note="Rechnung: 10 % der Energie geteilt durch 4 kcal je Gramm Zucker, Energiebedarf bei wenig Bewegung (PAL 1,4). Mit mehr Bewegung steigt der Energiebedarf und damit die Obergrenze."
      />
    </>
  );
}

const amountDrinkIds = ["mio-mio-cola-500", "coca-cola-classic-500", "red-bull-energy-drink-250", "hohes-c-orange-1000", "capri-sun-orange-200", "fanta-orange-500", "fuze-tea-pfirsich-330", "lift-apfelschorle-500", "lipton-ice-tea-pfirsich-500"];

function DayBottom() {
  const amounts = amountDrinkIds
    .map((id) => drink(id))
    .sort((a, b) => b.sugarPer100Ml - a.sugarPer100Ml)
    .map((item) => ({ item, ml: Math.round((whoDailyLimitGrams / item.sugarPer100Ml) * 10) * 10 }));
  const most = Math.max(...amounts.map(({ ml }) => ml));
  return (
    <ArticleTable
      id="fifty-grams-title"
      title="So viel Getränk sind 50 g Zucker"
      text="Andersherum gerechnet: Ab dieser Menge ist die Tagesgrenze für Erwachsene allein mit dem Getränk erreicht."
      caption="Menge verschiedener Getränke, in der 50 g Zucker stecken"
      columns={["Getränk", "50 g Zucker in", "pro 100 ml"]}
      rows={amounts.map(({ item, ml }) => ({
        key: item.id,
        label: item.name,
        href: drinkPageHref(item),
        bar: ml / most,
        cells: [ml >= 1000 ? `${formatNumber(ml / 1000)} l` : `${ml} ml`, g(item.sugarPer100Ml)],
      }))}
      note="Auf 10 ml gerundet, berechnet aus dem Zucker pro 100 ml. Die Quelle steht auf der Produktseite."
    />
  );
}

/* Bier */

function BeerTop() {
  const most = Math.max(...beerTypes.map((beer) => beer.sugar));
  return (
    <ArticleTable
      id="beer-types-title"
      title="Zuckergehalt von Bier nach Sorte"
      caption="Zucker und Kalorien von Biersorten pro 100 ml und pro halbem Liter"
      columns={["Sorte", "pro 100 ml", "in 0,5 l", "kcal pro 100 ml"]}
      rows={beerTypes.map((beer) => ({
        key: beer.name,
        label: beer.name,
        bar: beer.sugar / most,
        cells: [g(beer.sugar), g(calculatePackageSugar(beer.sugar, 500)), String(beer.kcal)],
      }))}
      note="Orientierungswerte des Deutschen Brauer-Bunds, je nach Marke weicht das Etikett ab. Werte für 0,5 l sind berechnet."
    />
  );
}

function BeerBottom() {
  const most = Math.max(...beerBrands.map((beer) => beer.sugar));
  return (
    <ArticleTable
      id="beer-brands-title"
      title="Alkoholfreies Bier, Radler und Malzbier nach Marke"
      caption="Zucker in alkoholfreiem Bier, Radler und Malzbier pro 100 ml und pro halbem Liter"
      columns={["Produkt", "pro 100 ml", "in 0,5 l"]}
      rows={beerBrands.map((beer) => {
        const prefix = beer.below ? "unter " : "";
        return {
          key: beer.name,
          label: beer.name,
          href: beer.url,
          bar: beer.sugar / most,
          cells: [`${prefix}${g(beer.sugar)}`, `${prefix}${g(calculatePackageSugar(beer.sugar, 500))}`],
        };
      })}
      note="Nährwertangaben der verlinkten Produktseiten, abgerufen im Dezember 2026. Wo nichts anderes steht, ist das Getränk alkoholfrei oder hat höchstens 1 % Alkohol."
    />
  );
}

/* Wein und Sekt */

type SweetnessLevel = { name: string; from: number; to: number | null };

// Residual sugar per litre as text, converted to another amount.
function sweetnessRange(level: SweetnessLevel, ml: number) {
  const toAmount = (perLitre: number) => formatNumber((perLitre * ml) / 1000);
  if (level.to === null) return `über ${toAmount(level.from)} g`;
  return level.from === 0 ? `bis ${toAmount(level.to)} g` : `${toAmount(level.from)} bis ${toAmount(level.to)} g`;
}

const sweetnessBarMax = 60;

function sweetnessRows(levels: SweetnessLevel[], amountsMl: number[]): ArticleTableRow[] {
  return levels.map((level) => ({
    key: level.name,
    label: level.name,
    bar: (level.to ?? sweetnessBarMax) / sweetnessBarMax,
    cells: amountsMl.map((ml) => sweetnessRange(level, ml)),
  }));
}

function WineTop() {
  return (
    <>
      <ArticleTable
        id="wine-title"
        title="Zucker im Wein: trocken, halbtrocken, lieblich, süß"
        caption="Erlaubter Restzucker im Wein je Geschmacksangabe pro Liter, pro 100 ml und pro Glas mit 0,2 Litern"
        columns={["Auf dem Etikett", "pro Liter", "pro 100 ml", "Glas 0,2 l"]}
        rows={sweetnessRows(wineLevels, [1000, 100, 200])}
        note="Höchstwerte nach EU-Recht. „Trocken“ gilt sicher bis 4 g pro Liter und bis 9 g, wenn der Wein genug Säure hat. „Halbtrocken“ gilt sicher bis 12 g, mit genug Säure bis 18 g."
      />
      <ArticleTable
        id="sparkling-title"
        title="Zucker im Sekt: von brut nature bis mild"
        caption="Erlaubter Zucker in Sekt, Champagner und Schaumwein je Geschmacksangabe pro Liter und pro Glas mit 0,1 Litern"
        columns={["Auf dem Etikett", "pro Liter", "Glas 0,1 l"]}
        rows={sweetnessRows(sparklingLevels, [1000, 100])}
        note="Gilt auch für Champagner, Crémant, Cava und Prosecco Spumante. Eine Abweichung von 3 g pro Liter ist erlaubt."
      />
    </>
  );
}

/* Cola-Kalorien */

const colaSizes = [
  { ml: 100, label: "100 ml" },
  { ml: 200, label: "Glas, 200 ml" },
  { ml: 330, label: "Dose, 330 ml" },
  { ml: 500, label: "Flasche, 500 ml" },
  { ml: 1000, label: "Flasche, 1 l" },
  { ml: 1500, label: "Flasche, 1,5 l" },
];

function ColaKcalTop() {
  const classic = drink("coca-cola-classic-500");
  const zero = drink("coca-cola-zero-sugar-500");
  return (
    <ArticleTable
      id="cola-sizes-title"
      title="Kalorien pro Glas, Dose und Flasche"
      caption="Kalorien und Zucker in Coca-Cola und Kalorien in Coca-Cola Zero Sugar nach Menge"
      columns={["Menge", "Coca-Cola", "Zucker", "Cola Zero"]}
      rows={colaSizes.map((size) => ({
        key: size.label,
        label: size.label,
        bar: size.ml / 1500,
        cells: [kcal((energy(classic) * size.ml) / 100), g(calculatePackageSugar(classic.sugarPer100Ml, size.ml)), kcal((energy(zero) * size.ml) / 100)],
      }))}
      note="Berechnet aus den Angaben von Coca-Cola Deutschland pro 100 ml: 42 kcal (180 kJ) für Coca-Cola und 0,2 kcal für Zero Sugar."
    />
  );
}

const colaKcalIds = ["coca-cola-vanilla-500", "coca-cola-classic-500", "fritz-kola-original-330", "spezi-original-500", "schwip-schwap-500", "paulaner-spezi-500", "mezzo-mix-original-500", "pepsi-500", "coca-cola-zero-sugar-500", "coca-cola-light-500", "pepsi-zero-330"];
const otherKcalIds = ["red-bull-energy-drink-250", "hohes-c-orange-1000", "fanta-orange-500", "fuze-tea-pfirsich-330", "lift-apfelschorle-500"];

function kcalRows(ids: string[], most: number): ArticleTableRow[] {
  return ids
    .map((id) => drink(id))
    .sort((a, b) => energy(b) - energy(a))
    .map((item) => ({
      key: item.id,
      label: item.name,
      href: drinkPageHref(item),
      bar: energy(item) / most,
      cells: [kcal(energy(item)), kcal(energy(item) * 5), g(item.sugarPer100Ml)],
    }));
}

function ColaKcalBottom() {
  const most = Math.max(...[...colaKcalIds, ...otherKcalIds].map((id) => energy(drink(id))));
  const columns = ["Getränk", "pro 100 ml", "in 0,5 l", "Zucker pro 100 ml"];
  return (
    <>
      <ArticleTable
        id="cola-brands-title"
        title="Kalorien von Cola und Cola-Mix nach Marke"
        caption="Kalorien und Zucker von Cola-Marken und Cola-Mix pro 100 ml und pro halbem Liter"
        columns={columns}
        rows={kcalRows(colaKcalIds, most)}
        note="Werte aus der Datenbank, die Quelle steht auf der jeweiligen Produktseite. Werte für 0,5 l sind berechnet."
      />
      <ArticleTable
        id="other-drinks-kcal-title"
        title="Zum Vergleich: Kalorien anderer Getränke"
        caption="Kalorien und Zucker von Energy Drink, Orangensaft, Limonade, Eistee und Apfelschorle"
        columns={columns}
        rows={kcalRows(otherKcalIds, most)}
      />
    </>
  );
}

/* Hafermilch */

function OatTop() {
  const most = Math.max(...oatDrinks.map((item) => item.sugar));
  return (
    <ArticleTable
      id="oat-drinks-title"
      title="Haferdrinks nach Zucker"
      caption="Zucker in Haferdrinks pro 100 ml und pro Glas mit 200 ml"
      columns={["Haferdrink", "pro 100 ml", "Glas 200 ml"]}
      rows={oatDrinks.map((item) => ({
        key: item.name,
        label: item.name,
        bar: item.sugar / most,
        cells: [g(item.sugar), g(calculatePackageSugar(item.sugar, 200))],
      }))}
      note="Auswahl aus dem Marktcheck der Verbraucherzentralen mit 160 Pflanzendrinks, Erhebung Juli bis September 2024. Rezepturen können sich ändern, es zählt das Etikett. Glaswerte sind berechnet."
    />
  );
}

/* Apfelschorle */

const spritzerIds = ["gerolsteiner-leichte-schorle-apfel-750", "adelholzener-apfelschorle-500", "gerolsteiner-apfelschorle-750", "lift-apfelschorle-500", "proviant-apfelschorle-330", "fritz-spritz-bio-apfelschorle-330", "vio-schorle-apfel-250"];

function SpritzerTop() {
  const cola = drink("coca-cola-classic-500");
  const items = [...spritzerIds.map((id) => drink(id)).sort((a, b) => a.sugarPer100Ml - b.sugarPer100Ml), cola];
  return (
    <ArticleTable
      id="spritzer-title"
      title="Apfelschorlen nach Zucker"
      caption="Zucker in Apfelschorle pro 100 ml, pro halbem Liter und in Zuckerwürfeln, dazu Cola zum Vergleich"
      columns={["Schorle", "pro 100 ml", "in 0,5 l", "Würfel"]}
      rows={items.map((item) => {
        const half = calculatePackageSugar(item.sugarPer100Ml, 500);
        return {
          key: item.id,
          label: item === cola ? `Zum Vergleich: ${item.name}` : item.name,
          href: drinkPageHref(item),
          bar: item.sugarPer100Ml / cola.sugarPer100Ml,
          cells: [g(item.sugarPer100Ml), g(half), cubes(half)],
        };
      })}
      note="Werte aus der Datenbank, die Quelle steht auf der jeweiligen Produktseite. Werte für 0,5 l sind berechnet, ein Würfel entspricht 3 g."
    />
  );
}

const mixes = [
  { label: "nur Saft", juice: 1 },
  { label: "2 Teile Saft, 1 Teil Wasser", juice: 2 / 3 },
  { label: "1 Teil Saft, 1 Teil Wasser", juice: 1 / 2 },
  { label: "1 Teil Saft, 2 Teile Wasser", juice: 1 / 3 },
  { label: "1 Teil Saft, 3 Teile Wasser", juice: 1 / 4 },
];

function SpritzerBottom() {
  const juice = drink("granini-trinkgenuss-apfel-1000");
  return (
    <ArticleTable
      id="mix-title"
      title="Schorle selbst mischen: So viel Zucker bleibt"
      caption="Zucker in selbst gemischter Apfelschorle nach Mischverhältnis pro 100 ml und pro Glas mit 300 ml"
      columns={["Mischung", "pro 100 ml", "Glas 300 ml"]}
      rows={mixes.map((mix) => ({
        key: mix.label,
        label: mix.label,
        bar: mix.juice,
        cells: [g(juice.sugarPer100Ml * mix.juice), g(calculatePackageSugar(juice.sugarPer100Ml * mix.juice, 300))],
      }))}
      note={`Gerechnet mit Apfelsaft mit ${g(juice.sugarPer100Ml)} Zucker pro 100 ml, wie ${juice.name}.`}
    />
  );
}

/* Eistee */

const icedTeaIds = ["lipton-ice-tea-pfirsich-500", "volvic-tee-pfirsich-1500", "charitea-black-330", "fuze-tea-pfirsich-hibiskus-400", "pfanner-eistee-pfirsich-500", "rauch-eistee-pfirsich-330", "fuze-tea-pfirsich-330", "fuze-tea-zitrone-330", "arizona-iced-tea-peach-500", "durstloescher-eistee-pfirsich-500"];

function IcedTeaTop() {
  const items = icedTeaIds.map((id) => drink(id)).sort((a, b) => a.sugarPer100Ml - b.sugarPer100Ml);
  const cola = drink("coca-cola-classic-500");
  return (
    <ArticleTable
      id="iced-tea-title"
      title="Bekannte Eistees nach Zucker"
      caption="Zucker in Eistee nach Marke pro 100 ml, pro halbem Liter und pro Liter"
      columns={["Eistee", "pro 100 ml", "in 0,5 l", "in 1 l"]}
      rows={items.map((item) => ({
        key: item.id,
        label: item.name,
        href: drinkPageHref(item),
        bar: item.sugarPer100Ml / cola.sugarPer100Ml,
        cells: [g(item.sugarPer100Ml), g(calculatePackageSugar(item.sugarPer100Ml, 500)), g(calculatePackageSugar(item.sugarPer100Ml, 1000))],
      }))}
      note={`Ein voller Balken entspräche Coca-Cola mit ${g(cola.sugarPer100Ml)} pro 100 ml. Mengen über 100 ml sind berechnet.`}
    />
  );
}

/* Saft */

const juiceIds = ["granini-trinkgenuss-apfel-kirsch-1000", "hohes-c-orange-1000", "granini-trinkgenuss-orange-1000", "hohes-c-milder-apfel-1500", "granini-trinkgenuss-apfel-1000", "hohes-c-multivitamin-1000", "valensina-mildes-fruehstueck-multivitamin-1000"];

function JuiceTop() {
  const cola = drink("coca-cola-classic-500");
  const row = (key: string, label: string, sugar: number, href?: string): ArticleTableRow => ({
    key,
    label,
    href,
    bar: sugar / grapeJuiceSugar,
    cells: [g(sugar), g(calculatePackageSugar(sugar, 200)), cubes(calculatePackageSugar(sugar, 200))],
  });
  return (
    <ArticleTable
      id="juice-title"
      title="Säfte nach Zucker, mit Cola zum Vergleich"
      caption="Zucker in Orangensaft, Apfelsaft, Multivitaminsaft, Traubensaft und Cola pro 100 ml und pro Glas mit 200 ml"
      columns={["Saft", "pro 100 ml", "Glas 200 ml", "Würfel"]}
      rows={[
        ...juiceIds.map((id) => drink(id)).sort((a, b) => a.sugarPer100Ml - b.sugarPer100Ml).map((item) => row(item.id, item.name, item.sugarPer100Ml, drinkPageHref(item))),
        row(cola.id, `Zum Vergleich: ${cola.name}`, cola.sugarPer100Ml, drinkPageHref(cola)),
        row("grape", "Traubensaft (Durchschnitt)", grapeJuiceSugar),
      ]}
      note="Werte aus der Datenbank, die Quelle steht auf der jeweiligen Produktseite. Traubensaft: Durchschnittswert aus der Nährwerttabelle des Deutschen Brauer-Bunds. Glaswerte sind berechnet, ein Würfel entspricht 3 g."
    />
  );
}

/* Zucker umrechnen */

const sugarUnits: SugarUnit[] = [
  { id: "gram", label: "Gramm", short: "Gramm", grams: 1 },
  { id: "cube", label: "Zuckerwürfel", short: "Zuckerwürfel", grams: 3 },
  { id: "teaspoon", label: "Teelöffel", short: "Teelöffel, gestrichen", grams: teaspoonMl * sugarGramsPerMl },
  { id: "tablespoon", label: "Esslöffel", short: "Esslöffel, gestrichen", grams: tablespoonMl * sugarGramsPerMl },
  { id: "ml", label: "Milliliter", short: "ml im Messbecher", grams: sugarGramsPerMl },
];

const convertedGrams = [3, 10, 25, 35, 50, 100, 150, 180, 200, 250, 500];

function ConverterTop() {
  return (
    <>
      <SugarConverter units={sugarUnits} />
      <ArticleTable
      id="conversion-title"
      title="Tabelle: Gramm Zucker in Würfel, Löffel und ml"
      caption="Umrechnung von Gramm Zucker in Zuckerwürfel, Teelöffel, Esslöffel und Milliliter"
      columns={["Zucker", "ml", "Würfel", "TL", "EL"]}
      rows={convertedGrams.map((grams) => ({
        key: String(grams),
        label: `${grams} g`,
        cells: [
          `${formatNumber(Math.round(grams / sugarGramsPerMl))} ml`,
          formatNumber(grams / 3),
          formatNumber(grams / (teaspoonMl * sugarGramsPerMl)),
          formatNumber(grams / (tablespoonMl * sugarGramsPerMl)),
        ],
      }))}
      note="Gilt für losen Kristallzucker mit rund 0,85 g pro Milliliter. Teelöffel 5 ml, Esslöffel 15 ml, beide gestrichen."
      />
    </>
  );
}

// Blocks above and below the article text, by article slug.
export const articleBlocks: Record<string, { Top?: () => React.ReactNode; Bottom?: () => React.ReactNode }> = {
  "wie-viel-zucker-am-tag": { Top: DayTop, Bottom: DayBottom },
  "bier-zucker": { Top: BeerTop, Bottom: BeerBottom },
  "wein-sekt-zucker": { Top: WineTop },
  "cola-kalorien": { Top: ColaKcalTop, Bottom: ColaKcalBottom },
  "hafermilch-zucker": { Top: OatTop },
  "apfelschorle-zucker": { Top: SpritzerTop, Bottom: SpritzerBottom },
  "eistee-zucker-im-alltag": { Top: IcedTeaTop },
  "saft-ist-nicht-automatisch-zuckerarm": { Top: JuiceTop },
  "zuckerwuerfel-als-orientierung": { Top: ConverterTop },
};
