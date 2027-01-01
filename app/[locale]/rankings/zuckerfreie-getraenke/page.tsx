import Link from "next/link";
import { PageHero } from "@/components/seo-drink-list";
import { SortableDrinkRows } from "@/components/sortable-drink-list";
import { Section, textLinkClass } from "@/components/ui/section";
import { sugarFreeGroups } from "@/lib/seo-drinks";
import { pageMetadata } from "@/lib/site";
import { drinkListJsonLd } from "@/lib/structured-data";

const groups = sugarFreeGroups();
const drinks = groups.flatMap((group) => group.drinks);

export const metadata = pageMetadata(
  `Zuckerfreie Getränke: Liste mit ${drinks.length} Sorten`,
  `${drinks.length} Getränke ohne Zucker: Cola Zero, Limonade, Eistee und Energy Drinks mit höchstens 0,5 g Zucker pro 100 ml. Und was ohne Süßstoff bleibt.`,
  "/de/rankings/zuckerfreie-getraenke",
);

export default function SugarFreeRankingPage() {
  const jsonLd = drinkListJsonLd({ name: "Zuckerfreie Getränke", path: "/de/rankings/zuckerfreie-getraenke", drinks });

  return (
    <main className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Zuckerfreie Getränke" text={`Diese ${drinks.length} Getränke enthalten höchstens 0,5 g Zucker pro 100 ml. Bis zu diesem Wert darf ein Getränk in der EU als „zuckerfrei“ bezeichnet werden.`} />
      <nav aria-label="Getränkearten" className="mx-auto flex max-w-page flex-wrap gap-2 px-5">
        {groups.map((group) => (
          <a key={group.id} href={`#${group.id}`} className="rounded-full border border-hair px-4 py-2 text-sm font-semibold transition hover:border-ink">{group.label} ({group.drinks.length})</a>
        ))}
        <a href="#ohne-suessstoff" className="rounded-full border border-hair px-4 py-2 text-sm font-semibold transition hover:border-ink">Ohne Süßstoff</a>
      </nav>

      {groups.map((group) => (
        <Section key={group.id} id={group.id} title={group.title}>
          <SortableDrinkRows drinks={group.drinks} defaultSort="brand" />
          {group.id === "cola" && (
            <p className="mt-4 max-w-2xl leading-7 text-slate">
              Von den Eigenmarken der Supermärkte sind bisher zwei erfasst: <Link href="/de/getraenke/ja-cola-zero-1500" className={textLinkClass}>ja! Cola ohne Zucker</Link> von Rewe und <Link href="/de/getraenke/freeway-cola-zero-1500" className={textLinkClass}>Freeway Cola Zero</Link> von Lidl. Beide haben 0 g Zucker pro 100 ml.
            </p>
          )}
        </Section>
      ))}

      <Section id="ohne-suessstoff" title="Getränke ohne Zucker und ohne Süßstoff">
        <div className="max-w-2xl space-y-4 leading-7">
          <p>
            Ohne Zucker und ohne Süßstoff bleiben vor allem Wasser und ungesüßter Tee. Beides empfiehlt auch die <a href="https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/getraenke/" target="_blank" rel="noreferrer" className={textLinkClass}>Deutsche Gesellschaft für Ernährung</a>. Light- und Zero-Getränke hält sie wegen der zugesetzten Süß-, Farb- und Aromastoffe für weniger empfehlenswert.
          </p>
          <p>
            Aus der Liste oben gehört <Link href="/de/getraenke/thomas-henry-soda-water-200" className={textLinkClass}>Thomas Henry Soda Water</Link> dazu. Es besteht laut <a href="https://www.thomas-henry.com/produkte/soda-water/" target="_blank" rel="noreferrer" className={textLinkClass}>Hersteller</a> nur aus Wasser, Kohlensäure und Natriumhydrogencarbonat (geprüft am 1. Januar 2027).
          </p>
          <p>
            Bei den anderen Getränken hilft der Blick auf die Zutatenliste. Dort stehen Süßstoffe mit Namen oder E-Nummer, zum Beispiel Aspartam (E 951), Acesulfam K (E 950) oder Sucralose (E 955). <Link href="/de/wissen/suessstoffe-aspartam-zuckerfreie-getraenke" className={textLinkClass}>Süßstoffe einordnen</Link>
          </p>
        </div>
        <p className="mt-8 text-sm text-slate">
          Etwas mehr Spielraum: <Link href="/de/rankings/zuckerarme-softdrinks" className={textLinkClass}>Softdrinks bis 2,5 g Zucker pro 100 ml</Link>
        </p>
      </Section>
    </main>
  );
}
