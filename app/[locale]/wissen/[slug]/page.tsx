import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articleSnippet } from "@/lib/search-snippets";
import { per100Benchmarks } from "@/lib/sugar-benchmarks";
import { lowSugarMaxPer100Ml, whoDailyLimitGrams } from "@/lib/sugar-context";
import { notFound } from "next/navigation";
import { articleBlocks } from "@/components/article-blocks";
import { DrinkRows } from "@/components/seo-drink-list";
import { articleBySlug, articles } from "@/lib/content/articles";
import { calculatePackageSugar, drinks, sugarCubes, totalSugarGrams, type Drink } from "@/lib/data/drinks";
import { averageSugar, drinksByCategory, formatNumber } from "@/lib/seo-drinks";
import { SortableDrinkRows } from "@/components/sortable-drink-list";
import { pageMetadata, siteUrl } from "@/lib/site";
import { keepUnits } from "@/lib/keep-units";
import { drinkPageHref } from "@/lib/page-routing";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug[slug];
  if (!article) return {};
  const snippet = articleSnippet(article.slug);
  const metadata = pageMetadata(
    snippet?.title ?? metaTitle(article.slug, article.title),
    snippet?.description ?? metaDescription(article.slug, article.description),
    `/de/wissen/${article.slug}`,
    {
      type: "article",
      ...(article.image ? { image: article.image } : {}),
    },
  );
  // Snippet titles are written to fit 60 characters; the site suffix would push them over.
  return snippet ? { ...metadata, title: { absolute: snippet.title } } : metadata;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug[slug];
  if (!article) notFound();
  const comparison = articleComparison(article.slug);
  const lead = articleSnippet(article.slug)?.lead ?? article.description;
  const { Top, Bottom } = articleBlocks[article.slug] ?? {};

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-12 md:pt-16">
      <p className="text-sm font-medium text-slate">{article.minutes} Minuten Lesezeit</p>
      <h1 className="mt-3 text-[clamp(2.2rem,4.6vw,3.4rem)] font-[750] leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">{article.title}</h1>
      <p className="mt-5 text-lg leading-8 text-slate">{keepUnits(lead)}</p>
      {article.updatedAt && <p className="mt-3 text-sm text-slate">Aktualisiert am {formatArticleDate(article.updatedAt)}</p>}
      {article.image && (
        <div className="mt-8 overflow-hidden rounded-lg border border-hair bg-mist shadow-card">
          <Image
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
            className="h-auto w-full"
            priority
          />
        </div>
      )}
      {article.slug === "cola-zucker-pro-100ml" && <ColaAnswer />}
      {article.slug === "cola-zero-light-und-klassisch" && <ZeroLightAnswer />}
      {article.slug === "energy-drinks-zucker-vergleichen" && <EnergyCans />}
      {Top && <Top />}
      {article.quickAnswer && (
        <section className="mt-8 rounded-lg border border-hair bg-mist p-6 shadow-card">
          <p className="text-sm font-semibold text-slate">Kurzantwort</p>
          <p className="mt-2 text-lg leading-8">{article.quickAnswer}</p>
        </section>
      )}
      {article.slug === "zucker-pro-100ml-verstehen" && <Per100Benchmarks />}
      <nav aria-label="Rechner und Vergleiche" className="mt-6 flex flex-wrap gap-2 text-sm">
        <Link href="/de/zuckersteuer" className="rounded-full border border-hair bg-mist px-3.5 py-1.5 font-medium transition hover:border-ink">
          Zuckersteuer-Rechner
        </Link>
        <Link href="/de/zuckerrechner" className="rounded-full border border-hair bg-mist px-3.5 py-1.5 font-medium transition hover:border-ink">
          Zucker pro Flasche rechnen
        </Link>
        <Link href="/de/getraenke/vergleich" className="rounded-full border border-hair bg-mist px-3.5 py-1.5 font-medium transition hover:border-ink">
          Getränke vergleichen
        </Link>
      </nav>
      {!!article.body.length && (
        <div className="mt-10 space-y-5 border-t border-ash pt-8 text-lg leading-8 text-ink">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{keepUnits(paragraph)}</p>
          ))}
        </div>
      )}
      {comparison && <ArticleComparison title={comparison.title} intro={comparison.intro} drinks={comparison.drinks} />}
      {!!article.sections?.length && (
        <div className="mt-10 space-y-10 border-t border-ash pt-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[1.6rem] font-[750] leading-tight tracking-[-0.03em]">{section.heading}</h2>
              <div className="mt-4 space-y-5 text-lg leading-8 text-ink">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{keepUnits(paragraph)}</p>)}
              </div>
            </section>
          ))}
        </div>
      )}
      {Bottom && <Bottom />}
      {article.slug === "cola-zucker-pro-100ml" && <ColaComparison />}
      {articleCategoryLists[article.slug] && <CategoryProductList {...articleCategoryLists[article.slug]} />}
      {!!article.faq?.length && (
        <section className="mt-10 border-t border-ash pt-8">
          <h2 className="text-[1.6rem] font-[750] leading-tight tracking-[-0.03em]">Häufige Fragen</h2>
          <div className="mt-4 divide-y divide-ash border-y border-ash">
            {article.faq.map((item) => (
              <article key={item.question} className="py-5">
                <h3 className="font-semibold">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate">{keepUnits(item.answer)}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {!!article.sources?.length && (
        <section className="mt-10 border-t border-ash pt-8">
          <h2 className="text-[1.6rem] font-[750] leading-tight tracking-[-0.03em]">Quellen</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-ash underline-offset-4 hover:decoration-ink">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-10 border-t border-ash pt-8">
        <h2 className="text-[1.6rem] font-[750] leading-tight tracking-[-0.03em]">Passend dazu</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {relatedLinks(article.slug).map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg border border-hair bg-mist p-5 shadow-card transition hover:border-ink">
              <p className="font-semibold">{item.label}</p>
              <p className="mt-2 text-sm leading-6 text-slate">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
      {!!article.faq?.length && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: article.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            }),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.description,
            mainEntityOfPage: `${siteUrl}/de/wissen/${article.slug}`,
            ...(article.image ? { image: `${siteUrl}${article.image.src}` } : {}),
            author: { "@type": "Organization", name: "Zuckerhaltig.de", url: `${siteUrl}/de/ueber` },
            publisher: { "@type": "Organization", name: "Zuckerhaltig.de", url: siteUrl },
            ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
            ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
          }),
        }}
      />
    </main>
  );
}

function formatArticleDate(value: string) {
  return new Intl.DateTimeFormat("de-DE", { dateStyle: "long" }).format(new Date(`${value}T00:00:00Z`));
}

const colaTableSizes = [330, 500, 1000];

// Answer first: the comparison table sits at the top so search snippets can use it.
function ColaAnswer() {
  const classic = drinks.find((item) => item.id === "coca-cola-classic-500");
  const rows = colaComparisonIds
    .map((id) => drinks.find((drink) => drink.id === id))
    .filter((drink): drink is Drink => Boolean(drink));
  if (!classic || !rows.length) return null;

  return (
    <section className="mt-8 rounded-lg border border-hair bg-mist p-6 shadow-card" aria-labelledby="cola-answer-title">
      <p className="text-sm font-semibold text-slate">Kurzantwort</p>
      <h2 id="cola-answer-title" className="mt-2 text-lg font-normal leading-8">
        Zucker in {classic.name} und anderen Colas pro 100 ml, pro Dose, pro Flasche und pro Liter:
      </h2>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-collapse text-sm tabular-nums">
          <caption className="sr-only">Zucker in Cola pro 100 ml, 330 ml, 500 ml und 1 Liter</caption>
          <thead>
            <tr className="text-left text-sm text-slate">
              <th scope="col" className="py-2 pr-3 font-semibold">Cola</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">pro 100 ml</th>
              {colaTableSizes.map((size) => <th key={size} scope="col" className="px-3 py-2 text-right font-semibold">{size >= 1000 ? "1 l" : `${size} ml`}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((drink) => (
              <tr key={drink.id} className="border-t border-ash">
                <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                  <Link href={drinkPageHref(drink)} className="underline decoration-ash underline-offset-4 hover:decoration-ink">{drink.name}</Link>
                </th>
                <td className="px-3 py-2.5 text-right font-semibold">{formatNumber(drink.sugarPer100Ml)} g</td>
                {colaTableSizes.map((size) => <td key={size} className="px-3 py-2.5 text-right">{formatNumber(calculatePackageSugar(drink.sugarPer100Ml, size))} g</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate">Packungswerte rechnerisch aus dem 100-ml-Wert. Quellen stehen am Ende des Artikels.</p>
    </section>
  );
}

const zeroLightIds = ["coca-cola-classic-500", "coca-cola-zero-sugar-500", "coca-cola-light-500", "coca-cola-zero-sugar-zero-koffein-330", "pepsi-zero-330"];

// Ingredients as listed by Coca-Cola Deutschland; every source is listed at the end of the article.
const lightZeroDifferences = [
  { label: "Süßstoffe", light: "Natriumcyclamat, Acesulfam K, Aspartam", zero: "Natriumcyclamat, Acesulfam K, Aspartam, Steviolglycoside" },
  { label: "Säure", light: "Phosphorsäure, Citronensäure", zero: "Phosphorsäure, Natriumcitrate als Säureregulator" },
  { label: "Koffein", light: "12 mg pro 100 ml", zero: "10 mg pro 100 ml" },
  { label: "Eingeführt", light: "1983", zero: "2006" },
];

// Cola Zero vs. Light: first the difference in the recipe, then sugar and energy per 100 ml next to Classic.
function ZeroLightAnswer() {
  const rows = zeroLightIds
    .map((id) => drinks.find((drink) => drink.id === id))
    .filter((drink): drink is Drink => Boolean(drink));
  const classic = rows.find((drink) => drink.id === "coca-cola-classic-500");
  const zero = rows.find((drink) => drink.id === "coca-cola-zero-sugar-500");
  const light = rows.find((drink) => drink.id === "coca-cola-light-500");
  if (!classic || !zero || !light) return null;

  return (
    <>
      <section className="mt-8 rounded-lg border border-hair bg-mist p-6 shadow-card" aria-labelledby="light-zero-difference-title">
        <h2 id="light-zero-difference-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Was ist der Unterschied zwischen Cola Light und Cola Zero?</h2>
        <p className="mt-3 text-lg leading-8">
          Beide haben {formatNumber(zero.sugarPer100Ml)} g Zucker, der Unterschied liegt im Geschmack und in der Rezeptur. Cola Zero soll wie die klassische Cola schmecken, Cola Light hat eine eigene Aromamischung. Nur Zero enthält Steviolglycoside und Natriumcitrate, nur Light enthält Citronensäure und etwas mehr Koffein.
        </p>
        <table className="mt-5 w-full border-collapse text-sm">
          <caption className="sr-only">Coca-Cola Light und Coca-Cola Zero Sugar: Süßstoffe, Säure, Koffein und Einführungsjahr</caption>
          <thead>
            <tr className="text-left text-sm text-slate">
              <td className="py-2 pr-3" />
              <th scope="col" className="px-2 py-2 font-semibold sm:px-3">Light</th>
              <th scope="col" className="py-2 pl-2 font-semibold sm:pl-3">Zero Sugar</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {lightZeroDifferences.map((row) => (
              <tr key={row.label} className="border-t border-ash">
                <th scope="row" className="py-2.5 pr-3 text-left font-medium">{row.label}</th>
                <td className="hyphens-auto px-2 py-2.5 sm:px-3">{row.light}</td>
                <td className="hyphens-auto py-2.5 pl-2 sm:pl-3">{row.zero}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs leading-5 text-slate">Zutaten laut Coca-Cola Deutschland, geprüft am 23. Dezember 2026. Alle Quellen stehen am Ende des Artikels.</p>
      </section>
      <section className="mt-6 rounded-lg border border-hair bg-mist p-6 shadow-card" aria-labelledby="zero-light-title">
        <h2 id="zero-light-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Zucker in Cola, Cola Zero und Cola Light</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm tabular-nums">
            <caption className="sr-only">Zucker und Energie von Cola Classic, Zero und Light pro 100 ml und pro 500 ml</caption>
            <thead>
              <tr className="text-left text-sm text-slate">
                <th scope="col" className="py-2 pr-3 font-semibold">Cola</th>
                <th scope="col" className="px-3 py-2 text-right font-semibold">Zucker / 100 ml</th>
                <th scope="col" className="px-3 py-2 text-right font-semibold">kcal / 100 ml</th>
                <th scope="col" className="px-3 py-2 text-right font-semibold">Zucker / 500 ml</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((drink) => (
                <tr key={drink.id} className="border-t border-ash">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                    <Link href={drinkPageHref(drink)} className="underline decoration-ash underline-offset-4 hover:decoration-ink">{drink.name}</Link>
                  </th>
                  <td className="px-3 py-2.5 text-right font-semibold">{formatNumber(drink.sugarPer100Ml)} g</td>
                  <td className="px-3 py-2.5 text-right">{drink.nutritionPer100Ml ? formatNumber(drink.nutritionPer100Ml.energyKcal) : "/"}</td>
                  <td className="px-3 py-2.5 text-right">{formatNumber(calculatePackageSugar(drink.sugarPer100Ml, 500))} g</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate">Werte laut hinterlegter Quelle auf der jeweiligen Produktseite; 500-ml-Werte rechnerisch.</p>
      </section>
    </>
  );
}

const energyCanIds = ["red-bull-energy-drink-250", "red-bull-energy-drink-355", "red-bull-energy-drink-473", "monster-energy-original-500", "red-bull-sugarfree-250", "monster-ultra-white-500"];

function EnergyCans() {
  const rows = energyCanIds
    .map((id) => drinks.find((drink) => drink.id === id))
    .filter((drink): drink is Drink => Boolean(drink));

  return (
    <section className="mt-8 rounded-lg border border-hair bg-mist p-6 shadow-card" aria-labelledby="energy-cans-title">
      <h2 id="energy-cans-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Zucker pro Dose bei Red Bull und Monster</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm tabular-nums">
          <caption className="sr-only">Zucker in Red Bull und Monster nach Dosengröße, pro 100 ml, pro Dose und in Zuckerwürfeln</caption>
          <thead>
            <tr className="text-left text-sm text-slate">
              <th scope="col" className="py-2 pr-3 font-semibold">Dose</th>
              <th scope="col" className="px-2 py-2 text-right font-semibold sm:px-3">pro 100 ml</th>
              <th scope="col" className="px-2 py-2 text-right font-semibold sm:px-3">pro Dose</th>
              <th scope="col" className="py-2 pl-3 text-right font-semibold">Würfel</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((drink) => (
              <tr key={drink.id} className="border-t border-ash">
                <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                  <Link href={drinkPageHref(drink)} className="underline decoration-ash underline-offset-4 hover:decoration-ink">{drink.name}</Link>, {drink.sizeMl} ml
                </th>
                <td className="whitespace-nowrap px-2 py-2.5 text-right sm:px-3">{formatNumber(drink.sugarPer100Ml)} g</td>
                <td className="whitespace-nowrap px-2 py-2.5 text-right font-semibold sm:px-3">{formatNumber(totalSugarGrams(drink) ?? 0)} g</td>
                <td className="py-2.5 pl-3 text-right">{formatNumber(sugarCubes(drink) ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate">Rechnerisch aus dem 100-ml-Wert, ein Würfel entspricht 3 g. Red Bull selbst nennt etwas weniger: 27 g für 250 ml, 37 g für 355 ml und 51 g für 473 ml.</p>
    </section>
  );
}

const colaComparisonIds = [
  "coca-cola-classic-500",
  "coca-cola-zero-sugar-500",
  "pepsi-500",
  "afri-cola-classic-330",
  "paulaner-spezi-500",
  "mezzo-mix-original-500",
  "fritz-kola-original-330",
  "vita-cola-original-1000",
];

function ColaComparison() {
  const comparisonDrinks = colaComparisonIds
    .map((id) => drinks.find((drink) => drink.id === id))
    .filter((drink): drink is Drink => Boolean(drink));

  return (
    <section className="mt-12 border-t border-ash pt-8">
      <section>
        <h2 className="text-xl font-semibold tracking-tight">Quellen zu den Vergleichswerten</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">
          {comparisonDrinks.map((drink) => (
            <li key={drink.id}>
              <a href={drink.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-ash underline-offset-4 hover:decoration-ink">
                {drink.name}: {drink.source}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}

function ArticleComparison({ title, intro, drinks: comparisonDrinks }: { title: string; intro: string; drinks: Drink[] }) {
  return (
    <section className="mt-12 border-t border-ash pt-8">
      <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-[750] leading-tight tracking-[-0.03em]">{title}</h2>
      <p className="mb-5 mt-3 leading-7 text-slate">{intro}</p>
      <DrinkRows drinks={comparisonDrinks} />
      <ul className="mt-5 space-y-2 text-sm leading-6">
        {comparisonDrinks.map((drink) => (
          <li key={drink.id}>
            <a href={drink.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-ash underline-offset-4 hover:decoration-ink">
              Quelle für {drink.name}: {drink.source}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function articleComparison(slug: string) {
  const configs: Record<string, { title: string; intro: string; ids: string[] }> = {
    "zuckerwuerfel-als-orientierung": {
      title: "Zuckerwürfel im direkten Vergleich",
      intro: "Beispiele aus der Datenbank. Ein Zuckerwürfel entspricht hier 3 g Zucker.",
      ids: ["coca-cola-classic-500", "fanta-orange-500", "sprite-500", "red-bull-energy-drink-250"],
    },
    "bekannte-softdrinks-im-zuckervergleich": {
      title: "Bekannte Softdrinks vergleichen",
      intro: "Coca-Cola, Pepsi, Fanta, Sprite und Cola-Mix mit hinterlegtem Wert pro 100 ml und pro Packung.",
      ids: ["coca-cola-classic-500", "pepsi-500", "fanta-orange-500", "sprite-500", "paulaner-spezi-500", "spezi-original-500", "mezzo-mix-original-500"],
    },
  };
  const config = configs[slug];
  if (!config) return null;

  const comparisonDrinks = config.ids
    .map((id) => drinks.find((drink) => drink.id === id))
    .filter((drink): drink is Drink => Boolean(drink));

  return comparisonDrinks.length ? { ...config, drinks: comparisonDrinks } : null;
}

function metaTitle(slug: string, fallback: string) {
  const titles: Record<string, string> = {
    "zucker-pro-100ml-verstehen": "Zucker pro 100 ml: Was ist viel?",
    "cola-zucker-pro-100ml": "Cola Zucker: Wie viel steckt in 100 ml, 500 ml und 1 Liter?",
    "cola-zero-light-und-klassisch": "Cola Zero oder Light: Unterschied beim Zucker im Vergleich",
    "energy-drinks-zucker-vergleichen": "Energy Drink Zucker: Red Bull, Monster und 500-ml-Dosen",
    "getraenkeetiketten-naehrwerttabelle-verstehen": "Getränkeetiketten: Zucker richtig lesen",
    "saft-zucker-reduzieren-schorle-sirup": "Zucker im Saft senken: Schorle und Sirup",
    "sugar-light-weniger-zucker-natuerlicher-geschmack": "Sugar Light: weniger Zucker, echter Geschmack",
    "nachhaltige-zuckerarme-getraenke-verpackung": "Zuckerarm trinken: Verpackung mitdenken",
  };

  return titles[slug] ?? fallback;
}

function metaDescription(slug: string, fallback: string) {
  const descriptions: Record<string, string> = {
    "cola-zucker-pro-100ml": "Wie viel Zucker hat Cola? Vergleiche Coca-Cola, Pepsi, afri cola, Zero und Cola-Mix pro 100 ml, Flasche und als Zuckerwürfel.",
    "cola-zero-light-und-klassisch": "Cola Zero oder Light: Was ist der Unterschied? Zucker und Kalorien von Coca-Cola Zero, Light und Classic pro 100 ml und pro 500-ml-Flasche im Vergleich.",
    "zucker-pro-100ml-verstehen": "Zucker pro 100 ml verstehen: Cola, Eistee, Energy Drinks, Saft und Limo fair vergleichen. Mit Beispielrechnung für Packung, Portion und Zuckerwürfel.",
    "eistee-zucker-im-alltag": "Wie viel Zucker hat Eistee? Pfirsich, Zitrone und große Flaschen nach Zucker pro 100 ml, Packungsgröße und Zuckerwürfeln im Alltag einordnen.",
    "packungsgroesse-entscheidet": "Zucker pro Flasche berechnen: warum 250 ml, 330 ml, 500 ml und 1 Liter bei gleichem 100-ml-Wert sehr unterschiedliche Mengen ergeben.",
  };

  const description = descriptions[slug] ?? fallback;
  return description.length >= 120
    ? description
    : `${description} Dazu findest du Rechenwege und passende Produktvergleiche.`;
}

function relatedLinks(slug: string) {
  const links: Record<string, { href: string; label: string; description: string }[]> = {
    "wie-viel-zucker-am-tag": [
      { href: "/de/wissen/zuckerwuerfel-als-orientierung", label: "Zucker umrechnen", description: "Gramm in Würfel, Teelöffel, Esslöffel und Milliliter." },
      { href: "/de/wissen/zucker-pro-100ml-verstehen", label: "Zucker pro 100 ml: Was ist viel?", description: "Ab wann ein Getränk zuckerfrei oder zuckerarm heißen darf." },
      { href: "/de/wissen/saft-ist-nicht-automatisch-zuckerarm", label: "Zucker in Saft", description: "Orangensaft, Apfelsaft und Traubensaft neben Cola." },
      { href: "/de/rankings/zuckerarme-softdrinks", label: "Zuckerarme Softdrinks", description: "Limonaden und Colas mit wenig Zucker, sortiert." },
    ],
    "cola-kalorien": [
      { href: "/de/wissen/cola-zucker-pro-100ml", label: "Zucker in Cola", description: "Coca-Cola, Pepsi und weitere Colas pro Dose, Flasche und Liter." },
      { href: "/de/rankings/kalorien-getraenke", label: "Kalorien in Getränken", description: "Alle Getränke der Datenbank nach Kalorien sortiert." },
      { href: "/de/wissen/cola-zero-light-und-klassisch", label: "Cola Light und Cola Zero", description: "Unterschied bei Rezeptur, Süßstoffen und Koffein." },
      { href: "/de/wissen/bier-zucker", label: "Zucker in Bier", description: "Pils, Radler, Malzbier und alkoholfreies Bier im Vergleich." },
    ],
    "bier-zucker": [
      { href: "/de/wissen/wein-sekt-zucker", label: "Zucker in Wein und Sekt", description: "Was trocken, halbtrocken, lieblich und brut in Gramm bedeuten." },
      { href: "/de/wissen/cola-kalorien", label: "Kalorien in Cola", description: "Pro Glas, Dose und Flasche, dazu Pepsi, Spezi und Cola Zero." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
      { href: "/de/wissen/apfelschorle-zucker", label: "Zucker in Apfelschorle", description: "Marken im Vergleich und eine Tabelle zum Selbermischen." },
    ],
    "wein-sekt-zucker": [
      { href: "/de/wissen/bier-zucker", label: "Zucker in Bier", description: "Pils, Radler, Malzbier und alkoholfreies Bier im Vergleich." },
      { href: "/de/wissen/saft-ist-nicht-automatisch-zuckerarm", label: "Zucker in Saft", description: "Orangensaft, Apfelsaft und Traubensaft neben Cola." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
    ],
    "hafermilch-zucker": [
      { href: "/de/getraenke/muellermilch-schoko-400", label: "Müllermilch Schoko", description: "Zucker und Nährwerte der 400-ml-Flasche." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
      { href: "/de/wissen/getraenkeetiketten-naehrwerttabelle-verstehen", label: "Getränkeetiketten lesen", description: "Nährwerttabelle, Portionsgrößen und Zutaten richtig einordnen." },
      { href: "/de/zuckersteuer", label: "Zuckersteuer 2028", description: "Welche Getränke betroffen sind und welche ausgenommen." },
    ],
    "apfelschorle-zucker": [
      { href: "/de/kategorien/schorle", label: "Alle Schorlen", description: "Apfel, Rhabarber und weitere Sorten nach Zucker pro 100 ml." },
      { href: "/de/wissen/saft-ist-nicht-automatisch-zuckerarm", label: "Zucker in Saft", description: "Orangensaft, Apfelsaft und Traubensaft neben Cola." },
      { href: "/de/getraenke/lift-apfelschorle-1250", label: "Lift Apfelschorle", description: "Zucker und Nährwerte aller Flaschengrößen." },
      { href: "/de/zuckersteuer", label: "Zuckersteuer und Schorle", description: "Wann Schorle ausgenommen ist und wann nicht." },
    ],
    "zuckerwuerfel-als-orientierung": [
      { href: "/de/zuckerrechner", label: "Zucker pro Flasche berechnen", description: "Zucker pro 100 ml und Packungsgröße selbst eingeben." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
      { href: "/de/wissen/cola-zucker-pro-100ml", label: "Zucker in Cola", description: "Coca-Cola, Pepsi und weitere Colas pro Dose, Flasche und Liter." },
    ],
    "bekannte-softdrinks-im-zuckervergleich": [
      { href: "/de/zuckersteuer", label: "Zuckersteuer-Rechner 2028", description: "Welcher Steuersatz auf Cola, Fanta, Sprite und Spezi kommt." },
      { href: "/de/wissen/apfelschorle-zucker", label: "Zucker in Apfelschorle", description: "Marken im Vergleich und eine Tabelle zum Selbermischen." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
      { href: "/de/wissen/cola-zucker-pro-100ml", label: "Zucker in Cola", description: "Coca-Cola, Pepsi und weitere Colas pro Dose, Flasche und Liter." },
      { href: "/de/marken/fanta", label: "Fanta-Sorten im Überblick", description: "Fanta Orange und alle weiteren Sorten nach Zucker pro 100 ml." },
      { href: "/de/marken/sprite", label: "Sprite-Sorten im Überblick", description: "Sprite, Zero Sugar und Mint Chill nach Zucker pro 100 ml." },
      { href: "/de/vergleiche/spezi-vs-mezzo-mix-zucker", label: "Spezi vs. Mezzo Mix", description: "Die beiden Cola-Mixe nach Zucker und Kalorien vergleichen." },
      { href: "/de/marken/pepsi", label: "Pepsi-Sorten im Überblick", description: "Pepsi Original, Zero Zucker und Varianten nach Zucker pro 100 ml." },
      { href: "/de/wissen/sugar-light-weniger-zucker-natuerlicher-geschmack", label: "Sugar Light & weniger Zucker", description: "Wie zuckerreduzierte Rezepturen im Vergleich abschneiden." },
      { href: "/de/wissen/getraenkeetiketten-naehrwerttabelle-verstehen", label: "Getränkeetiketten lesen", description: "Nährwerttabelle, Portionsgrößen und Zutaten richtig einordnen." },
    ],
    "zucker-pro-100ml-verstehen": [
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
      { href: "/de/wissen/zuckerwuerfel-als-orientierung", label: "Zucker umrechnen", description: "Gramm in Würfel, Teelöffel, Esslöffel und Milliliter." },
      { href: "/de/getraenke", label: "Getränke nach Zucker sortieren", description: "Vergleiche alle Produkte direkt nach Zucker pro 100 ml." },
      { href: "/de/zuckerrechner", label: "Zucker pro Flasche berechnen", description: "Zuckerwert und Füllmenge direkt umrechnen." },
      { href: "/de/wissen/getraenkeetiketten-naehrwerttabelle-verstehen", label: "Getränkeetiketten lesen", description: "Wie du Zuckerangaben auf Etiketten sicher einordnest." },
      { href: "/de/wissen/sugar-light-weniger-zucker-natuerlicher-geschmack", label: "Weniger Zucker im Alltag", description: "Zuckerarme Alternativen ohne reinen Süßstoff-Fokus." },
      { href: "/de/wissen/bekannte-softdrinks-im-zuckervergleich", label: "Softdrinks im Zuckervergleich", description: "Cola, Pepsi, Fanta, Sprite und Spezi nebeneinander." },
    ],
    "energy-drinks-zucker-vergleichen": [
      { href: "/de/zuckersteuer", label: "Zuckersteuer auf Energy Drinks", description: "Welcher Steuersatz ab Januar 2028 auf welche Dose kommt." },
      { href: "/de/vergleiche/red-bull-vs-monster-zucker", label: "Red Bull vs. Monster", description: "Die beiden größten Marken direkt nach Zucker gegenüberstellen." },
      { href: "/de/getraenke/red-bull-energy-drink-250", label: "Red Bull Energy Drink", description: "Zucker und Nährwerte der 250-ml-Dose ansehen." },
    ],
    "cola-zero-light-und-klassisch": [
      { href: "/de/wissen/cola-zucker-pro-100ml", label: "Cola vergleichen", description: "Classic, Zero und weitere Cola-Produkte nach Zucker vergleichen." },
      { href: "/de/getraenke/coca-cola-classic-500", label: "Coca-Cola Classic", description: "Zuckerwerte der 500-ml-Flasche im Detail." },
      { href: "/de/rankings/zuckerfreie-getraenke", label: "Zuckerfreie Getränke", description: "Alle Getränke mit höchstens 0,5 g Zucker pro 100 ml." },
    ],
    "cola-zucker-pro-100ml": [
      { href: "/de/wissen/cola-kalorien", label: "Kalorien in Cola", description: "Pro Glas, Dose und Flasche, dazu Pepsi, Spezi und Cola Zero." },
      { href: "/de/zuckersteuer", label: "Zuckersteuer auf Cola", description: "Wie viel Steuer auf eine Flasche Cola kommt, mit Rechner." },
      { href: "/de/marken/coca-cola", label: "Coca-Cola-Produkte", description: "Classic, Zero und weitere Varianten nach Zucker pro 100 ml vergleichen." },
      { href: "/de/marken/pepsi", label: "Pepsi-Produkte", description: "Pepsi Original, Zero Zucker und Cherry im Zuckervergleich." },
      { href: "/de/getraenke/coca-cola-classic-500", label: "Coca-Cola Classic 500 ml", description: "53 g Zucker pro 500 ml aus dem 100-ml-Wert berechnen." },
      { href: "/de/getraenke/afri-cola-classic-330", label: "afri cola classic", description: "afri cola nach Zucker pro 100 ml und pro Dose einordnen." },
      { href: "/de/wissen/cola-zero-light-und-klassisch", label: "Cola, Zero und Light", description: "Classic-Cola mit Zero- und Light-Varianten vergleichen." },
      { href: "/de/vergleiche/spezi-vs-mezzo-mix-zucker", label: "Spezi vs. Mezzo Mix", description: "Die beiden bekanntesten Cola-Mixe nach Zucker und Kalorien vergleichen." },
      { href: "/de/wissen/bekannte-softdrinks-im-zuckervergleich", label: "Softdrinks im Zuckervergleich", description: "Cola, Pepsi, Fanta, Sprite und Spezi nebeneinander." },
    ],
    "saft-ist-nicht-automatisch-zuckerarm": [
      { href: "/de/zuckersteuer", label: "Zuckersteuer und Saft", description: "Reiner Saft ist ausgenommen, Nektar nicht." },
      { href: "/de/kategorien/juice", label: "Säfte vergleichen", description: "Saft, Nektar und Fruchtsaftgetränke nach Zucker einordnen." },
      { href: "/de/wissen/apfelschorle-zucker", label: "Zucker in Apfelschorle", description: "Marken im Vergleich und eine Tabelle zum Selbermischen." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
    ],
    "eistee-zucker-im-alltag": [
      { href: "/de/zuckersteuer", label: "Zuckersteuer auf Eistee", description: "Welche Eistees über 5, 7 oder 9 g Zucker pro 100 ml liegen." },
      { href: "/de/marken/fuze-tea", label: "Fuze Tea vergleichen", description: "Sorten und Packungsgrößen der Marke nach Zucker ansehen." },
      { href: "/de/wissen/packungsgroesse-entscheidet", label: "Packungsgröße prüfen", description: "Warum große Flaschen trotz moderater 100-ml-Werte relevant sind." },
      { href: "/de/wissen/apfelschorle-zucker", label: "Zucker in Apfelschorle", description: "Marken im Vergleich und eine Tabelle zum Selbermischen." },
      { href: "/de/wissen/wie-viel-zucker-am-tag", label: "Wie viel Zucker am Tag?", description: "Obergrenze nach Alter und Tagesrechner für Getränke." },
    ],
    "packungsgroesse-entscheidet": [
      { href: "/de/zuckerrechner", label: "Zucker pro Flasche berechnen", description: "Zucker pro 100 ml und Packungsgröße selbst eingeben." },
      { href: "/de/getraenke", label: "Getränke vergleichen", description: "Gesamtzucker und Packungsgrößen vorhandener Produkte ansehen." },
      { href: "/de/wissen/nachhaltige-zuckerarme-getraenke-verpackung", label: "Verpackung & zuckerarme Getränke", description: "Gebinde, Mehrweg und Zuckerwerte zusammen denken." },
    ],
    "zuckerfreie-getraenke-in-der-datenbank": [
      { href: "/de/getraenke", label: "Zuckerarme Getränke finden", description: "Filtere nach niedrigen Zuckerwerten und Zero-Produkten." },
      { href: "/de/wissen/cola-zero-light-und-klassisch", label: "Cola Zero und Light", description: "Was sich bei Zuckerwerten und Varianten unterscheidet." },
      { href: "/de/rankings/zuckerfreie-getraenke", label: "Zuckerfreie Getränke", description: "Alle Getränke mit höchstens 0,5 g Zucker pro 100 ml." },
    ],
    "suessstoffe-aspartam-zuckerfreie-getraenke": [
      { href: "/de/zuckersteuer", label: "Zuckersteuer und Zero-Getränke", description: "Warum auf Cola Zero und Light keine Steuer anfällt." },
      { href: "/de/rankings/zuckerfreie-getraenke", label: "Zuckerfreie Getränke vergleichen", description: "Zero- und Light-Produkte ausschließlich nach ihrem Zuckerwert vergleichen." },
      { href: "/de/wissen/getraenkeetiketten-naehrwerttabelle-verstehen", label: "Getränkeetiketten lesen", description: "Zutatenliste, Nährwerte und Packungsgröße richtig einordnen." },
    ],
  };

  return links[slug] ?? [
    { href: "/de/getraenke", label: "Getränkedatenbank öffnen", description: "Alle Produkte nach Marke, Kategorie und Zuckerwerten filtern." },
    { href: "/de/wissen/zucker-pro-100ml-verstehen", label: "Zucker pro 100 ml verstehen", description: "Der wichtigste Vergleichswert für Getränke." },
  ];
}

// Category product lists merged into articles (the former /de/eistee-zucker and /de/energy-drinks-zucker pages).
const articleCategoryLists: Record<string, { categoryId: string; title: string; text: string }> = {
  "eistee-zucker-im-alltag": {
    categoryId: "iced-tea",
    title: "Alle Eistees nach Zucker",
    text: "Sortiert nach Zucker pro 100 ml. Große Flaschen erhöhen den Gesamtzucker schnell.",
  },
  "energy-drinks-zucker-vergleichen": {
    categoryId: "energy",
    title: "Alle Energy Drinks nach Zucker",
    text: "Sortiert nach Zucker pro 100 ml. Jede Zeile zeigt auch den Zucker pro Dose.",
  },
};

function CategoryProductList({ categoryId, title, text }: { categoryId: string; title: string; text: string }) {
  const items = drinksByCategory(categoryId);
  if (!items.length) return null;
  return (
    <section id="produkte" className="mt-12 border-t border-ash pt-8">
      <h2 className="text-[1.6rem] font-[750] leading-tight tracking-[-0.03em]">{title}</h2>
      <p className="mt-3 leading-7 text-slate">{items.length} Produkte, Durchschnitt {formatNumber(averageSugar(items))} g Zucker pro 100 ml. {text}</p>
      <div className="mt-6">
        <SortableDrinkRows drinks={items} />
      </div>
    </section>
  );
}

// Search Console shows questions like "sind 5 g zucker auf 100 ml viel"; the answer comes from the drink data.
const per100Examples = [
  { drinkId: "coca-cola-classic-500", label: "Cola", href: "/de/wissen/cola-zucker-pro-100ml" },
  { drinkId: "red-bull-energy-drink-250", label: "Red Bull", href: "/de/wissen/energy-drinks-zucker-vergleichen" },
  { drinkId: "paulaner-spezi-500", label: "Paulaner Spezi", href: "/de/getraenke/paulaner-spezi-500" },
  { drinkId: "sprite-500", label: "Sprite", href: "/de/marken/sprite" },
  { drinkId: "fanta-orange-500", label: "Fanta Orange", href: "/de/marken/fanta" },
];

function Per100Benchmarks() {
  const rows = per100Benchmarks();
  const five = rows.find((row) => row.value === 5);
  if (!five) return null;
  return (
    <section className="mt-8 rounded-lg border border-hair bg-mist p-6 shadow-card" aria-labelledby="per100-benchmarks-title">
      <h2 id="per100-benchmarks-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Ist 5 g Zucker pro 100 ml viel?</h2>
      <p className="mt-3 text-lg leading-8">
        5 g liegt doppelt so hoch wie die Grenze für „zuckerarm“ ({formatNumber(lowSugarMaxPer100Ml)} g). {five.lessShare} % der Getränke in unserer Datenbank haben weniger. Eine 500-ml-Flasche mit 5 g pro 100 ml enthält {formatNumber(five.per500)} g Zucker, die Hälfte der {whoDailyLimitGrams} g, die die WHO als Obergrenze für einen Tag nennt.
      </p>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-collapse text-sm tabular-nums">
          <caption className="sr-only">Zuckerwerte pro 100 ml eingeordnet: pro 500 ml, Anteil an 50 g und Anteil der Getränke mit weniger Zucker</caption>
          <thead>
            <tr className="text-left text-sm text-slate">
              <th scope="col" className="py-2 pr-3 font-semibold">pro 100 ml</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">in 500 ml</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">von {whoDailyLimitGrams} g</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">Getränke mit weniger</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.value} className="border-t border-ash">
                <th scope="row" className="py-2.5 pr-3 text-left font-semibold">{formatNumber(row.value)} g</th>
                <td className="px-3 py-2.5 text-right">{formatNumber(row.per500)} g</td>
                <td className="px-3 py-2.5 text-right">{row.dailyShare} %</td>
                <td className="px-3 py-2.5 text-right">{row.lessShare} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 leading-7">
        Zucker pro 100 ml bei bekannten Getränken:{" "}
        {per100Examples.map((example, index) => {
          const drink = drinks.find((item) => item.id === example.drinkId);
          return drink ? (
            <span key={example.drinkId}>
              {index > 0 && ", "}
              <Link href={example.href} className="underline decoration-ash underline-offset-4 hover:decoration-ink">{example.label}</Link> {formatNumber(drink.sugarPer100Ml)} g
            </span>
          ) : null;
        })}
        .
      </p>
    </section>
  );
}
