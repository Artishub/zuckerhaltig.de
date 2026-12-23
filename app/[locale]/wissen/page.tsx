import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articleBySlug, articleTopics, type Article } from "@/lib/content/articles";
import { keepUnits } from "@/lib/keep-units";
import { beerTypes, oatDrinks } from "@/lib/content/sourced-values";
import { drinks } from "@/lib/data/drinks";
import { formatNumber } from "@/lib/seo-drinks";
import { pageMetadata } from "@/lib/site";
import { lowSugarMaxPer100Ml, whoDailyLimitGrams } from "@/lib/sugar-context";
import { PageHero } from "@/components/seo-drink-list";
import { Section, cardClass } from "@/components/ui/section";
import ui from "@/components/ui/ui.module.css";

export const metadata = pageMetadata("Zucker in Getränken: Wissen und Vergleiche", "Zucker in Getränken nachschlagen: Cola, Bier, Wein, Eistee, Apfelschorle, Saft und Hafermilch im Vergleich, dazu Tagesmenge, Umrechner und Etiketten.", "/de/wissen");

const calculators = [
  { href: "/de/wissen/wie-viel-zucker-am-tag", title: "Tagesrechner", text: "Getränke antippen und sehen, was von der Tagesgrenze übrig bleibt." },
  { href: "/de/wissen/zuckerwuerfel-als-orientierung", title: "Zucker umrechnen", text: "Gramm in Würfel, Teelöffel, Esslöffel und Milliliter." },
  { href: "/de/zuckerrechner", title: "Zucker pro Flasche", text: "Zucker pro 100 ml und Füllmenge vom Etikett eingeben." },
  { href: "/de/zuckersteuer", title: "Zuckersteuer 2028", text: "Was die Steuer für eine Flasche oder Dose ausmacht." },
];

export default function KnowledgePage() {
  const figures = keyFigures();

  return (
    <main className="pb-24">
      <PageHero title="Wie viel Zucker ist in Getränken?" text="Vergleiche nach Getränk, Rechner und Artikel zu Etiketten und Süßstoffen. Mit Werten aus der Datenbank und Quellen." />

      <section className="mx-auto max-w-page px-5" aria-labelledby="calculators-title">
        <h2 id="calculators-title" className="sr-only">Rechner</h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {calculators.map((calculator) => (
            <li key={calculator.href}>
              <Link href={calculator.href} className={`${cardClass} group flex h-full flex-col p-4 transition sm:p-5 hover:border-ink`}>
                <span className="flex items-center justify-between gap-2 font-semibold leading-snug sm:text-lg">
                  {calculator.title}
                  <ArrowRight size={18} className="shrink-0 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="mt-1.5 hidden text-sm leading-6 text-slate sm:block">{calculator.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {articleTopics.map((topic) => {
        const topicArticles = topic.slugs.map(getArticle);
        const lead = topicArticles.find((article) => article.image);
        const rest = topicArticles.filter((article) => article !== lead);
        return (
          <Section key={topic.id} id={topic.id} title={topic.title}>
            <div className={lead ? "grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start" : undefined}>
              {lead && <div><LeadCard article={lead} figure={figures[lead.slug]} /></div>}
              <ul className={`${cardClass} divide-y divide-hair px-5`}>
                {rest.map((article) => <ArticleRow key={article.slug} article={article} figure={figures[article.slug]} />)}
              </ul>
            </div>
          </Section>
        );
      })}
    </main>
  );
}

type Figure = { value: string; unit: string };

// The number each article is about, so the overview already answers the question.
function keyFigures(): Record<string, Figure> {
  const per100 = (id: string): Figure => {
    const drink = drinks.find((item) => item.id === id);
    if (!drink) throw new Error(`Getränk ${id} fehlt.`);
    return { value: `${formatNumber(drink.sugarPer100Ml)} g`, unit: `${drink.name}, 100 ml` };
  };
  const cola = drinks.find((item) => item.id === "coca-cola-classic-500")!;
  const pils = beerTypes.find((beer) => beer.name.startsWith("Pils"))!;
  const mostOat = Math.max(...oatDrinks.map((item) => item.sugar));
  return {
    "wie-viel-zucker-am-tag": { value: `${whoDailyLimitGrams} g`, unit: "höchstens am Tag" },
    "zucker-pro-100ml-verstehen": { value: `${formatNumber(lowSugarMaxPer100Ml)} g`, unit: "Grenze für zuckerarm, 100 ml" },
    "zuckerwuerfel-als-orientierung": { value: "3 g", unit: "je Zuckerwürfel" },
    "cola-zucker-pro-100ml": per100("coca-cola-classic-500"),
    "cola-kalorien": { value: `${cola.nutritionPer100Ml?.energyKcal} kcal`, unit: "Coca-Cola, 100 ml" },
    "energy-drinks-zucker-vergleichen": per100("red-bull-energy-drink-250"),
    "eistee-zucker-im-alltag": per100("lipton-ice-tea-pfirsich-1500"),
    "apfelschorle-zucker": per100("lift-apfelschorle-500"),
    "saft-ist-nicht-automatisch-zuckerarm": per100("hohes-c-orange-1000"),
    "hafermilch-zucker": { value: `0 bis ${formatNumber(mostOat)} g`, unit: "je nach Sorte, 100 ml" },
    "bier-zucker": { value: `${formatNumber(pils.sugar)} g`, unit: "Pils, 100 ml" },
    "wein-sekt-zucker": { value: "0,9 g", unit: "trockener Wein höchstens, 100 ml" },
  };
}

function LeadCard({ article, figure }: { article: Article; figure?: Figure }) {
  return (
    <Link href={`/de/wissen/${article.slug}`} className={ui.articleCard}>
      {article.image && (
        <Image src={article.image.src} alt="" width={article.image.width} height={article.image.height} sizes="(max-width: 1023px) 100vw, 480px" />
      )}
      <span className={ui.articleBody}>
        <strong>{article.title}</strong>
        {figure && <span className="text-sm text-slate"><b className="font-semibold text-ink">{figure.value}</b> {figure.unit}</span>}
      </span>
    </Link>
  );
}

function ArticleRow({ article, figure }: { article: Article; figure?: Figure }) {
  return (
    <li>
      <Link href={`/de/wissen/${article.slug}`} className="group flex items-center justify-between gap-4 py-4">
        <span className="min-w-0">
          <span className="block font-semibold group-hover:underline">{article.title}</span>
          <span className="mt-1 hidden text-sm leading-6 text-slate sm:block">{article.description}</span>
        </span>
        {figure ? (
          <span className="w-28 shrink-0 text-right">
            <span className="block whitespace-nowrap text-lg font-[750] tracking-[-0.02em] tabular-nums">{figure.value}</span>
            <span className="block text-xs leading-4 text-slate">{keepUnits(figure.unit)}</span>
          </span>
        ) : (
          <ArrowRight size={16} className="shrink-0 text-slate" aria-hidden="true" />
        )}
      </Link>
    </li>
  );
}

function getArticle(slug: string) {
  const article = articleBySlug[slug];
  if (!article) throw new Error(`Article ${slug} fehlt.`);
  return article;
}
