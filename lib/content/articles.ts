import { sugarTax } from "@/lib/sugar-tax";
import {
  beerTableUrl,
  energyIntakeUrl,
  kitchenMeasuresUrl,
  plantDrinkCheckUrl,
  sparklingWineSheetUrl,
  wineRegulationUrl,
} from "@/lib/content/sourced-values";
import { whoGuidelineUrl } from "@/lib/sugar-context";

const sugarTaxLawSource = sugarTax.sources[0];
const consensusSource = { label: "DAG, DDG und DGE: Konsensuspapier zur Zuckerzufuhr in Deutschland (2018)", url: "https://webarchiv.it.ls.tum.de/kem.wzw.tum.de/fileadmin/pdf/Konsensuspapier_Zucker_DAG_DDG_DGE_2018.pdf" };

export type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  minutes: number;
  image?: ArticleImage;
  publishedAt?: string;
  updatedAt?: string;
  body: string[];
  quickAnswer?: string;
  sections?: {
    heading: string;
    paragraphs: string[];
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
  sources?: { label: string; url: string }[];
};

export const homepageArticleSlugs = [
  "suessstoffe-aspartam-zuckerfreie-getraenke",
  "zucker-pro-100ml-verstehen",
  "getraenkeetiketten-naehrwerttabelle-verstehen",
] as const;

// Topics on /de/wissen, in the order they appear. Every article belongs to exactly one topic.
export const articleTopics: { id: string; title: string; slugs: string[] }[] = [
  {
    id: "basics",
    title: "Menge und Etikett",
    slugs: [
      "wie-viel-zucker-am-tag",
      "zucker-pro-100ml-verstehen",
      "zuckerwuerfel-als-orientierung",
      "getraenkeetiketten-naehrwerttabelle-verstehen",
      "packungsgroesse-entscheidet",
      "nachhaltige-zuckerarme-getraenke-verpackung",
    ],
  },
  {
    id: "soft-drinks",
    title: "Cola, Limo und Energy Drinks",
    slugs: [
      "cola-zucker-pro-100ml",
      "cola-kalorien",
      "bekannte-softdrinks-im-zuckervergleich",
      "energy-drinks-zucker-vergleichen",
      "low-sugar-energy-drinks-trend",
      "functional-drinks-adaptogene-vitamine-zucker",
    ],
  },
  {
    id: "juice-tea-milk",
    title: "Saft, Schorle, Eistee und Milch",
    slugs: [
      "eistee-zucker-im-alltag",
      "apfelschorle-zucker",
      "saft-ist-nicht-automatisch-zuckerarm",
      "saft-zucker-reduzieren-schorle-sirup",
      "hafermilch-zucker",
      "kindergetraenke-und-zucker",
      "kombucha-probiotische-getraenke-zucker",
    ],
  },
  {
    id: "beer-wine",
    title: "Bier, Wein und Mocktails",
    slugs: ["bier-zucker", "wein-sekt-zucker", "mocktails-alkoholfreie-cocktails-wenig-zucker"],
  },
  {
    id: "sugar-free",
    title: "Ohne Zucker und Süßstoffe",
    slugs: [
      "cola-zero-light-und-klassisch",
      "suessstoffe-aspartam-zuckerfreie-getraenke",
      "zuckerfreie-getraenke-in-der-datenbank",
      "sugar-light-weniger-zucker-natuerlicher-geschmack",
    ],
  },
];

export const articles: Article[] = [
  {
    slug: "wie-viel-zucker-am-tag",
    title: "Wie viel Zucker am Tag? Obergrenze und Tagesrechner",
    description: "Höchstens 50 g freier Zucker am Tag für Erwachsene, für Kinder weniger. Mit Tabelle nach Alter und einem Rechner für deine Getränke.",
    minutes: 4,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Welcher Zucker zählt mit?",
        paragraphs: [
          "Die 50 g gelten für freien Zucker. Dazu gehört aller Zucker, den Hersteller oder du selbst zugeben, und der Zucker aus Honig, Sirup, Fruchtsaft und Saftkonzentrat. Zucker in ganzem Obst, in Gemüse und in Milch zählt nicht dazu.",
          "Deshalb steht Orangensaft im Rechner oben, eine Orange aber nicht. Beim Pressen wird aus dem Zucker im Obst freier Zucker.",
        ],
      },
      {
        heading: "Wie viel Zucker nehmen Menschen in Deutschland zu sich?",
        paragraphs: [
          "Mehr als empfohlen. Laut Konsensuspapier der Fachgesellschaften machen freie Zucker bei Frauen 13,9 Prozent der Energie aus und bei Männern 13,0 Prozent. Bei Kindern und Jugendlichen sind es je nach Alter 15 bis 17,5 Prozent.",
          "36 Prozent davon stammen aus Süßwaren, 26 Prozent aus Säften und Nektaren und 12 Prozent aus Limonaden. Getränke liefern also mehr als ein Drittel des freien Zuckers.",
        ],
      },
      {
        heading: "Woher kommen die 25 g, die man oft liest?",
        paragraphs: [
          "Die Weltgesundheitsorganisation empfiehlt höchstens 10 Prozent der Energie aus freiem Zucker. Zusätzlich schlägt sie vor, unter 5 Prozent zu bleiben. Bei 2.000 kcal sind das 25 g. Dieses strengere Ziel lässt sich im Rechner auswählen.",
        ],
      },
    ],
    faq: [
      { question: "Sind 30 g Zucker am Tag viel?", answer: "Für Erwachsene mit 2.000 kcal am Tag sind 30 g gut die Hälfte der Obergrenze von 50 g. Für ein Kind unter 4 Jahren wäre die Obergrenze damit erreicht." },
      { question: "Wie viele Zuckerwürfel sind 50 g Zucker?", answer: "Rund 17 Würfel mit je 3 g. In gestrichenen Teelöffeln sind es etwa 12." },
    ],
    sources: [
      { label: "WHO: Guideline on sugars intake for adults and children (2015)", url: whoGuidelineUrl },
      consensusSource,
      { label: "DGE: Referenzwerte für die Energiezufuhr", url: energyIntakeUrl },
    ],
  },
  {
    slug: "cola-kalorien",
    title: "Wie viele Kalorien hat Cola?",
    description: "Kalorien von Coca-Cola, Pepsi, Spezi und Cola Zero pro 100 ml, Dose, Flasche und Liter im Vergleich.",
    minutes: 3,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Woher kommen die Kalorien in der Cola?",
        paragraphs: [
          "Komplett aus dem Zucker. Ein Gramm Zucker liefert 4 kcal, und 10,6 g Zucker pro 100 ml ergeben gut 42 kcal. Fett und Eiweiß enthält Cola nicht.",
          "Darum sinken die Kalorien im gleichen Maß wie der Zucker. Pepsi hat in Deutschland nur noch 7 g Zucker und damit 28 kcal pro 100 ml. Cola Zero und Cola Light kommen ohne Zucker auf 0,2 kcal.",
        ],
      },
      {
        heading: "Hat Cola mehr Kalorien als Saft oder Bier?",
        paragraphs: [
          "Nein, alle drei liegen dicht beieinander. Orangensaft hat rund 43 kcal pro 100 ml, Pils nach der Tabelle des Deutschen Brauer-Bunds 42 kcal, Cola ebenfalls 42 kcal. Beim Bier stammen die Kalorien vor allem aus dem Alkohol, bei Cola und Saft aus dem Zucker.",
        ],
      },
      {
        heading: "Wie viel ist eine Flasche Cola am Tagesbedarf?",
        paragraphs: [
          "Eine 500-ml-Flasche Coca-Cola hat 210 kcal. Bei einem Bedarf von 2.000 kcal ist das gut ein Zehntel. Mit 53 g Zucker ist die empfohlene Obergrenze von 50 g am Tag dann aber schon überschritten.",
        ],
      },
    ],
    sources: [
      { label: "Coca-Cola Deutschland: Coca-Cola Original Taste", url: "https://www.coca-cola.com/de/de/brands/brand-coca-cola" },
      { label: "Deutscher Brauer-Bund: Nährwerte von Bier und anderen Getränken", url: beerTableUrl },
      { label: "DGE: Referenzwerte für die Energiezufuhr", url: energyIntakeUrl },
    ],
  },
  {
    slug: "bier-zucker",
    title: "Wie viel Zucker hat Bier?",
    description: "Zuckergehalt von Pils, Weißbier, Radler, Malzbier und alkoholfreiem Bier pro 100 ml und pro halbem Liter.",
    minutes: 4,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Warum hat Bier so wenig Zucker?",
        paragraphs: [
          "Beim Brauen entsteht aus der Stärke im Malz zuerst Malzzucker. Die Hefe macht daraus Alkohol und Kohlensäure. Im fertigen Pils bleiben rund 0,2 g Zucker pro 100 ml übrig.",
          "Die Kalorien verschwinden dadurch nicht. Pils hat 42 kcal pro 100 ml, genauso viel wie Coca-Cola. Sie kommen vor allem aus dem Alkohol.",
        ],
      },
      {
        heading: "Hat alkoholfreies Bier mehr Zucker?",
        paragraphs: [
          "Oft ja, denn es kommt auf das Verfahren an. Wird die Gärung früh gestoppt, bleibt ein Teil des Malzzuckers im Bier. Wird das Bier normal vergoren und der Alkohol danach entzogen, enthält es kaum Zucker.",
          "Auf der Vorderseite steht das meist nicht. Verlass dich auf die Zeile „davon Zucker“ in der Nährwerttabelle: In unserer Liste reicht alkoholfreies Bier von unter 0,5 g bis 4,4 g pro 100 ml.",
        ],
      },
      {
        heading: "Radler: Der Zucker kommt aus der Limonade",
        paragraphs: [
          "Ein klassisches Radler besteht zur Hälfte aus Zitronenlimonade. Ein halber Liter Krombacher Radler enthält 24 g Zucker, das sind 8 Würfel. Dieselbe Marke verkauft auch ein zuckerfreies Radler mit 0 g.",
          "Unter die Zuckersteuer ab 2028 fallen alkoholfreies Bier und andere alkoholfreie Alternativen bis 1,2 Prozent Alkohol nicht.",
        ],
      },
    ],
    faq: [
      { question: "Was hat mehr Zucker, Bier oder Wein?", answer: "Pils hat rund 0,2 g Zucker pro 100 ml. Trockener Wein darf bis zu 0,9 g enthalten, lieblicher bis zu 4,5 g. Ein Radler liegt mit etwa 3,5 bis 5 g über trockenem und halbtrockenem Wein." },
      { question: "Wie viel Zucker hat Malzbier?", answer: "Malztrunk hat im Schnitt 6,4 g Zucker pro 100 ml, Vitamalz 7,9 g. In einem halben Liter sind das 32 bis 39,5 g." },
    ],
    sources: [
      { label: "Deutscher Brauer-Bund: Nährwerte von Bier und anderen Getränken", url: beerTableUrl },
      { label: "Verbraucherzentrale Bayern: Enthalten alkoholfreie Biere immer Zucker?", url: "https://www.verbraucherzentrale.bayern/faq/enthalten-alkoholfreie-biere-immer-zucker-55495" },
      { label: "AOK: Alkoholfreies Bier, Wein und Mocktails", url: "https://www.aok.de/pk/magazin/ernaehrung/lebensmittel/alkoholfreies-bier-wein-und-mocktails-so-gesund-sind-sie-wirklich/" },
      sugarTaxLawSource,
    ],
  },
  {
    slug: "wein-sekt-zucker",
    title: "Wie viel Zucker hat Wein? Und wie viel Sekt?",
    description: "Restzucker in trockenem, halbtrockenem, lieblichem und süßem Wein sowie in Sekt von brut nature bis mild, pro Liter und pro Glas.",
    minutes: 3,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Trocken ist beim Sekt nicht trocken",
        paragraphs: [
          "Dasselbe Wort steht für ganz verschiedene Mengen. Trockener Wein hat höchstens 9 g Zucker pro Liter, trockener Sekt 17 bis 32 g. Er darf damit süßer sein als ein halbtrockener Wein.",
          "Wer wenig Zucker möchte, greift beim Sekt zu brut, extra brut oder brut nature. In einem Glas brut mit 0,1 Litern stecken höchstens 1,2 g, in einem Glas trocken bis zu 3,2 g.",
        ],
      },
      {
        heading: "Wo steht der Zucker auf der Flasche?",
        paragraphs: [
          "Weine, die nach dem 8. Dezember 2023 hergestellt wurden, brauchen eine Zutatenliste und Nährwerte. Von den Nährwerten muss auf dem Etikett selbst nur der Brennwert stehen. Den Zuckergehalt findest du oft erst über den QR-Code neben „Zutaten und Nährwerte“.",
          "Bei älteren Jahrgängen hilft nur die Geschmacksangabe aus der Tabelle oben.",
        ],
      },
      {
        heading: "Hat Wein weniger Zucker als Cola?",
        paragraphs: [
          "Deutlich weniger, solange er nicht süß ist. Ein Glas Cola mit 0,2 Litern enthält 21,2 g Zucker, ein Glas trockener Wein höchstens 1,8 g. Kalorienarm ist Wein trotzdem nicht: Alkohol liefert 7 kcal pro Gramm, trockener Weißwein kommt so auf rund 72 kcal pro 100 ml, Cola auf 42 kcal.",
        ],
      },
    ],
    sources: [
      { label: "Verordnung (EU) 2019/33, Anhang III: Angabe des Zuckergehalts", url: wineRegulationUrl },
      { label: "Regierungspräsidium Darmstadt: Merkblatt Sekt (Stand 1. Dezember 2022)", url: sparklingWineSheetUrl },
      { label: "LGL Bayern: Zutaten und Nährwerte auf Wein", url: "https://www.lgl.bayern.de/lebensmittel/warengruppen/wc_33_weine/doc/wein_infoblatt_zutaten_naehrwerte.pdf" },
      { label: "Deutscher Brauer-Bund: Nährwerte von Bier und anderen Getränken", url: beerTableUrl },
    ],
  },
  {
    slug: "hafermilch-zucker",
    title: "Wie viel Zucker hat Hafermilch?",
    description: "Zucker in Haferdrinks von Oatly, Alpro, dm, Alnatura und Kölln pro 100 ml, dazu Kuhmilch, Mandel, Soja und Reis im Vergleich.",
    minutes: 4,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Woher kommt der Zucker, wenn keiner zugesetzt ist?",
        paragraphs: [
          "Aus dem Hafer selbst. Hafer besteht zum großen Teil aus Stärke. Bei der Herstellung spalten Enzyme diese Stärke in kleinere Zucker wie Glukose und Maltose. Der Drink wird dadurch süß, obwohl in der Zutatenliste kein Zucker steht.",
          "„Ohne Zuckerzusatz“ sagt deshalb wenig aus. Das bayerische Landesamt für Lebensmittelsicherheit nennt für klassische Haferdrinks etwa 3 bis 5,5 g Zucker pro 100 ml.",
        ],
      },
      {
        heading: "Stimmen die Angaben „0 % Zucker“?",
        paragraphs: [
          "In der Untersuchung des Landesamts ja. Neun Hafergetränke mit dieser Werbung lagen alle unter 0,5 g pro 100 ml und durften sich zuckerfrei nennen. Bei 52 von 55 Proben passte der gemessene Zucker insgesamt zur Angabe auf der Packung.",
        ],
      },
      {
        heading: "Hafer, Mandel, Soja, Reis oder Kuhmilch?",
        paragraphs: [
          "Ungesüßte Mandel- und Sojadrinks haben am wenigsten Zucker, im Marktcheck der Verbraucherzentralen meist 0 bis 0,8 g pro 100 ml. Reisdrinks liegen mit 3,5 bis 7,7 g am höchsten.",
          "Kuhmilch enthält rund 5 g Milchzucker pro 100 ml, also etwa so viel wie viele Haferdrinks. Milchzucker in Milch zählt nicht zum freien Zucker, den die WHO begrenzen will.",
          "Kakao und Milchmischgetränke sind eine andere Liga: Müllermilch Schoko hat 10,2 g Zucker pro 100 ml, die Flasche mit 400 ml fast 41 g.",
        ],
      },
      {
        heading: "Gilt die Zuckersteuer für Hafermilch?",
        paragraphs: [
          "Nein. Milch sowie Hafer- und Reisdrinks sind von der Steuer ab 2028 ausgenommen.",
        ],
      },
    ],
    sources: [
      { label: "Verbraucherzentrale: Marktcheck Pflanzendrinks (Stand 2. Dezember 2024, PDF)", url: plantDrinkCheckUrl },
      { label: "LGL Bayern: Pflanzendrinks als Milchalternative haben unterschiedliche Zuckergehalte", url: "https://www.lgl.bayern.de/lebensmittel/warengruppen/wc_01_milch/ue_2024_pflanzendrinks.htm" },
      { label: "Max Rubner-Institut: Bericht zu Pflanzendrinks (PDF)", url: "https://www.mri.bund.de/fileadmin/MRI/Institute/OG/MRI-Pflanzendrinks.pdf" },
      { label: "Verbraucherzentrale: Laktosefreie Lebensmittel (12 g Laktose in 250 ml Milch)", url: "https://www.verbraucherzentrale.de/laktosefreie-lebensmittel" },
      { label: "WHO: Guideline on sugars intake for adults and children (2015)", url: whoGuidelineUrl },
      sugarTaxLawSource,
    ],
  },
  {
    slug: "apfelschorle-zucker",
    title: "Wie viel Zucker hat Apfelschorle?",
    description: "Zucker in Apfelschorle von Gerolsteiner, Lift, Adelholzener und ViO pro 100 ml und pro Flasche, dazu eine Tabelle zum Selbermischen.",
    minutes: 3,
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Hat Apfelschorle viel Zucker?",
        paragraphs: [
          "Im Vergleich zu Cola etwa die Hälfte, im Vergleich zu Wasser viel. In 500 ml Lift Apfelschorle stecken 29 g Zucker, das ist mehr als die Hälfte der empfohlenen Tagesobergrenze von 50 g.",
          "Der Zucker stammt bei Schorle aus dem Apfelsaft. Er zählt trotzdem voll mit, denn Zucker aus Fruchtsaft gilt als freier Zucker.",
        ],
      },
      {
        heading: "Warum unterscheiden sich die Marken?",
        paragraphs: [
          "Weil unterschiedlich viel Saft drin ist. ViO besteht laut Hersteller zu 65 Prozent aus Apfelsaft und hat 7,5 g Zucker pro 100 ml, Lift zu 55 Prozent und hat 5,8 g. Gerolsteiner nimmt 50 Prozent Saft und kommt auf 5,2 g, die Leichte Schorle derselben Marke mit 30 Prozent auf 3,1 g.",
          "Je mehr Wasser, desto weniger Zucker. Zugesetzter Zucker steht bei Lift und ViO nicht in der Zutatenliste.",
        ],
      },
      {
        heading: "Kommt die Zuckersteuer auf Apfelschorle?",
        paragraphs: [
          "Auf Schorle nur aus Saft und Wasser nicht, sie ist ab 2028 ausgenommen. Wird Zucker zugesetzt, gelten dieselben Stufen wie für Limonade.",
        ],
      },
    ],
    sources: [
      { label: "Coca-Cola Deutschland: Zutaten Lift Apfelschorle", url: "https://www.coca-cola.com/de/de/brands/lift-apfelschorle" },
      { label: "Coca-Cola Deutschland: Zutaten ViO Schorle", url: "https://www.coca-cola.com/de/de/brands/vio-schorle" },
      { label: "Gerolsteiner: Schorlen und Fruchtgehalt", url: "https://www.gerolsteiner.de/produkte/schorlen" },
      consensusSource,
      sugarTaxLawSource,
    ],
  },
  {
    slug: "zucker-pro-100ml-verstehen",
    title: "Zucker pro 100 ml: Was ist viel?",
    description: "Zucker pro 100 ml einordnen und Getränke fair vergleichen. Mit Schwellen für zuckerarm und zuckerfrei sowie einer Rechnung für ganze Packungen.",
    minutes: 3,
    updatedAt: "2026-07-17",
    image: {
      src: "/images/wissen/zucker-pro-100ml-illustration.webp",
      alt: "Symbolbild: Markenfreie Getränkeflasche, Messglas und lose Zuckerwürfel",
      width: 1536,
      height: 1024,
    },
    quickAnswer: "Eine allgemeine Grenze für viel Zucker gibt es nicht. Viele zuckergesüßte Getränke liegen laut DGE bei etwa 8 bis 10 g Zucker pro 100 ml. Für den Vergleich zählt zuerst der 100-ml-Wert, danach die Packungsgröße.",
    body: [
      "Eine allgemeine Grenze dafür, ab wann ein Getränk viel Zucker hat, gibt es nicht. Für Angaben auf Verpackungen gelten aber feste EU-Schwellen: Als zuckerarm darf ein Getränk bis 2,5 g Zucker pro 100 ml bezeichnet werden, als zuckerfrei bis 0,5 g.",
      "Zur Einordnung nennt die Deutsche Gesellschaft für Ernährung für viele zuckergesüßte Getränke etwa 80 bis 100 g Zucker pro Liter. Das entspricht 8 bis 10 g pro 100 ml.",
      "Der Wert pro 100 ml macht unterschiedliche Getränke vergleichbar. Die Packungsgröße zeigt anschließend, wie viel Zucker insgesamt enthalten ist. Ein Getränk mit 8 g pro 100 ml kommt bei 250 ml auf 20 g und bei 1 Liter auf 80 g.",
      "Lies deshalb zuerst Zucker pro 100 ml und dann die Füllmenge. Aus beiden Werten lässt sich der Gesamtzucker berechnen: Zucker pro 100 ml mal Milliliter, geteilt durch 100.",
      "Zuckerwürfel sind nur eine Rechenhilfe. Zuckerhaltig.de teilt den Gesamtzucker durch 3 g pro Würfel, damit sich Packungen leichter vergleichen lassen.",
    ],
    sources: [
      { label: "EU-Verordnung zu den Angaben zuckerarm und zuckerfrei", url: "https://eur-lex.europa.eu/eli/reg/2006/1924/oj?locale=de" },
      { label: "DGE: Getränke", url: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/getraenke/" },
    ],
  },
  {
    slug: "zuckerwuerfel-als-orientierung",
    title: "Zucker umrechnen: Gramm in Würfel, Teelöffel und ml",
    description: "Gramm Zucker in Zuckerwürfel, Teelöffel, Esslöffel und Milliliter umrechnen. Mit Rechner, Tabelle und Beispielen für Cola, Fanta, Sprite und Red Bull.",
    minutes: 3,
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Wie viele Würfel und Löffel sind das?",
        paragraphs: [
          "Ein handelsüblicher Zuckerwürfel wiegt 3 g. Teile die Gramm auf dem Etikett durch 3, dann hast du die Zahl der Würfel. 35 g Zucker, so viel wie in einer 330-ml-Dose Cola, sind fast 12 Würfel.",
          "Ein gestrichener Teelöffel fasst 5 ml und damit gut 4 g Zucker, ein gestrichener Esslöffel knapp 13 g. Gehäufte Löffel wiegen mehr.",
        ],
      },
      {
        heading: "Warum sind 100 g Zucker nicht 100 ml?",
        paragraphs: [
          "Zwischen den Kristallen ist Luft. Ein Milliliter loser Zucker wiegt nur rund 0,85 g, deshalb füllen 100 g im Messbecher etwa 118 ml. Umgekehrt sind 100 ml Zucker etwa 85 g.",
          "Puderzucker ist noch lockerer, für ihn passen die Werte nicht. Beim Backen ist eine Waage genauer.",
        ],
      },
    ],
    sources: [
      { label: "Bundeszentrum für Ernährung: Zuckergehalte schätzen (1 Würfel = 3 g, PDF)", url: "https://www.bzfe.de/fileadmin/resources/Ernaehrung_allgemein/Vorlage_Zuckergehalte_schaetzen.pdf" },
      { label: "Küchenmaße: ein Cup (237 ml) Zucker wiegt 200 g", url: kitchenMeasuresUrl },
    ],
  },
  {
    slug: "cola-zucker-pro-100ml",
    title: "Cola Zucker: Wie viel steckt in 100 ml, 500 ml und 1 Liter?",
    description: "Wie viel Zucker hat Cola? Vergleiche Coca-Cola, Pepsi, afri cola, Zero und Cola-Mix pro 100 ml, Flasche und als Zuckerwürfel.",
    minutes: 4,
    updatedAt: "2026-07-30",
    image: {
      src: "/images/wissen/cola-zucker-illustration.webp",
      alt: "Symbolbild: Markenfreie Cola-Flasche und Glas neben losen Zuckerwürfeln",
      width: 1536,
      height: 1024,
    },
    body: [
      "Coca-Cola Classic enthält in unserer Datenbank 10,6 g Zucker pro 100 ml. Eine 500-ml-Flasche kommt damit auf 53 g Zucker, rechnerisch etwa 17,7 Zuckerwürfel.",
      "Der 100-ml-Wert zeigt, wie süß ein Getränk ist. Für die tatsächlich getrunkene Menge zählt zusätzlich die Packungsgröße: Eine 1-Liter-Flasche mit demselben Wert enthält doppelt so viel Zucker wie 500 ml.",
      "Cola ist nicht gleich Cola. Classic, Zero und Light unterscheiden sich deutlich; auch Pepsi, afri cola und Cola-Mix haben eigene Zuckerwerte. Deshalb stehen die Produkte unten nebeneinander, jeweils mit Wert pro 100 ml und pro Packung.",
      "Die Angaben stammen aus den auf den Produktseiten verlinkten Quellen. Zucker pro Packung und Zuckerwürfel berechnet Zuckerhaltig.de aus dem 100-ml-Wert und der Füllmenge; ein Zuckerwürfel entspricht dabei 3 g.",
    ],
    faq: [
      {
        question: "Wie viel Zucker hat Cola pro 100 ml?",
        answer: "Coca-Cola Classic liegt in der Datenbank bei 10,6 g Zucker pro 100 ml. Andere Marken und Varianten können abweichen, deshalb lohnt sich der direkte Vergleich.",
      },
      {
        question: "Wie viel Zucker sind in 500 ml Coca-Cola?",
        answer: "Bei 10,6 g Zucker pro 100 ml ergeben 500 ml rechnerisch 53 g Zucker. Das entspricht ungefähr 17,7 Zuckerwürfeln bei 3 g pro Würfel.",
      },
      {
        question: "Hat Cola Zero Zucker?",
        answer: "Coca-Cola Zero Sugar ist in der Datenbank mit 0 g Zucker pro 100 ml erfasst. Prüfe bei anderen Zero- oder Light-Produkten dennoch immer die jeweilige Nährwerttabelle.",
      },
      {
        question: "Warum zählt Zucker pro 100 ml?",
        answer: "Der Wert macht Getränke mit unterschiedlichen Packungsgrößen vergleichbar. Die Füllmenge zeigt danach, wie viel Zucker die ganze Dose oder Flasche enthält.",
      },
    ],
  },
  {
    slug: "saft-ist-nicht-automatisch-zuckerarm",
    title: "Wie viel Zucker hat Saft?",
    description: "Zucker in Orangensaft, Apfelsaft, Multivitaminsaft und Traubensaft pro 100 ml und pro Glas, im Vergleich mit Cola.",
    minutes: 3,
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Hat Saft so viel Zucker wie Cola?",
        paragraphs: [
          "Fast. Apfel- und Multivitaminsaft liegen bei rund 10 g pro 100 ml, Coca-Cola bei 10,6 g. Orangensaft hat mit knapp 9 g etwas weniger, Traubensaft mit etwa 16,6 g deutlich mehr als Cola.",
          "Dafür bringt Saft Vitamine und andere Stoffe aus der Frucht mit. Am Zucker ändert das nichts.",
        ],
      },
      {
        heading: "Was bedeutet „ohne Zuckerzusatz“ auf Saft?",
        paragraphs: [
          "Dass niemand Zucker dazugegeben hat. Der Zucker aus der Frucht ist trotzdem drin und steht in der Nährwerttabelle unter „davon Zucker“. Zuckerfrei dürfte ein Getränk erst ab höchstens 0,5 g pro 100 ml heißen, davon ist jeder Saft weit entfernt.",
        ],
      },
      {
        heading: "Zählt Zucker aus Saft zur Tagesgrenze?",
        paragraphs: [
          "Ja. WHO und DGE rechnen Zucker aus Fruchtsaft zum freien Zucker, von dem Erwachsene höchstens 50 g am Tag aufnehmen sollen. Ein Glas Apfelsaft mit 200 ml verbraucht davon schon 20 g. Zucker in ganzem Obst zählt nicht dazu.",
          "Mit Wasser gemischt sinkt der Zucker im gleichen Maß. Halb Saft, halb Wasser bedeutet halb so viel Zucker im Glas.",
        ],
      },
    ],
    sources: [
      consensusSource,
      { label: "Deutscher Brauer-Bund: Nährwerte von Bier und anderen Getränken (Traubensaft)", url: beerTableUrl },
      { label: "EU-Verordnung zu den Angaben zuckerarm und zuckerfrei", url: "https://eur-lex.europa.eu/eli/reg/2006/1924/oj?locale=de" },
    ],
  },
  {
    slug: "energy-drinks-zucker-vergleichen",
    title: "Energy Drink Zucker: Red Bull, Monster und 500-ml-Dosen",
    description: "Wie viel Zucker haben Red Bull und Monster? Energy Drinks nach Zucker pro 100 ml, Dose und Zuckerwürfeln vergleichen.",
    minutes: 3,
    updatedAt: "2026-12-23",
    image: {
      src: "/images/wissen/energy-drinks-zucker-illustration.webp",
      alt: "Symbolbild: Zwei markenfreie Energy-Drink-Dosen in unterschiedlicher Größe",
      width: 1536,
      height: 1024,
    },
    body: [
      "Die Red Bull Editions mit Zucker liegen in unserer Datenbank ebenfalls bei 11 g pro 100 ml, Red Bull Sugarfree bei 0 g. Bei Monster haben Zero Sugar und die Ultra-Sorten 0 g Zucker.",
      "Eine 500-ml-Dose mit 11 g pro 100 ml enthält 55 g Zucker. Das ist mehr als die 50 g, die die WHO als Obergrenze für einen ganzen Tag nennt.",
    ],
    sources: [
      { label: "Red Bull Deutschland: Zucker pro Dose (geprüft am 23. Dezember 2026)", url: "https://www.redbull.com/de-de/energydrink/questions/wieviel-zucker-ist-in-einer-dose-red-bull" },
    ],
  },
  {
    slug: "cola-zero-light-und-klassisch",
    title: "Cola Light und Cola Zero: Unterschied und Zuckergehalt",
    description: "Cola Light und Cola Zero im Vergleich: Zucker, Süßungsmittel, Säure und Koffein nebeneinander.",
    minutes: 3,
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Welche Süßungsmittel sind in Cola Light und Cola Zero?",
        paragraphs: [
          "Natriumcyclamat, Acesulfam K und Aspartam stehen bei beiden auf der Zutatenliste. Bei Coca-Cola Zero Sugar kommen Steviolglycoside dazu, in der Variante ohne Koffein fehlen sie. Wie viel von jedem Süßungsmittel enthalten ist, gibt Coca-Cola auf den Produktseiten nicht an.",
        ],
      },
      {
        heading: "Hat Cola Light oder Cola Zero mehr Koffein?",
        paragraphs: [
          "Cola Light hat etwas mehr: 12 mg Koffein pro 100 ml. Cola Zero kommt wie die klassische Cola auf 10 mg. In einer 330-ml-Dose sind das rund 40 mg und 33 mg.",
          "Auf den deutschen Produktseiten nennt Coca-Cola keine Menge. Die Werte für Light und Zero stammen von Utopia und der Stuttgarter Zeitung. Ohne Koffein gibt es beide auch, als Coca-Cola light koffeinfrei und als Zero Sugar Zero Koffein.",
        ],
      },
      {
        heading: "Ist in Cola Light Zucker?",
        paragraphs: [
          "Nein. Coca-Cola gibt für Light und für Zero Sugar 0 g Zucker pro 100 ml an. Zuckerfrei darf ein Getränk in der EU heißen, wenn es höchstens 0,5 g pro 100 ml enthält. Auf beide fällt ab 2028 auch keine Zuckersteuer an.",
        ],
      },
    ],
    sources: [
      { label: "Coca-Cola Deutschland: Zutaten von Coca-Cola light (geprüft am 23. Dezember 2026)", url: "https://www.coca-cola.com/de/de/brands/coca-cola-light" },
      { label: "Coca-Cola Deutschland: Zutaten von Coca-Cola Zero Sugar (geprüft am 23. Dezember 2026)", url: "https://www.coca-cola.com/de/de/brands/coca-cola-zero-sugar" },
      { label: "Coca-Cola Deutschland: 20 Jahre Coca-Cola Zero Sugar", url: "https://www.coca-cola.com/de/de/media-center/coca-cola-20-jahre-zero" },
      { label: "Coca-Cola Österreich: Geschmack von Zero Zucker und light", url: "https://www.coca-cola.com/at/de/about-us/faq/unterschied-coca-cola-zero-zucker-und-coca-cola-light" },
      { label: "Utopia: Coca-Cola Light und Cola Zero, Koffein", url: "https://utopia.de/ratgeber/coca-cola-light-vs-cola-zero-macht-das-einen-unterschied_607375/" },
      { label: "Stuttgarter Zeitung: Coca-Cola light und Coca-Cola Zero, Koffein", url: "https://www.stuttgarter-zeitung.de/wissen/unterschied-cola-light-cola-zero-mhsd-78938995.html" },
      { label: "EU-Verordnung zu den Angaben zuckerarm und zuckerfrei", url: "https://eur-lex.europa.eu/eli/reg/2006/1924/oj?locale=de" },
    ],
  },
  {
    slug: "eistee-zucker-im-alltag",
    title: "Wie viel Zucker hat Eistee?",
    description: "Zucker in Eistee von Lipton, Fuze Tea, Pfanner, AriZona und Durstlöscher pro 100 ml, pro halbem Liter und pro Liter.",
    minutes: 3,
    updatedAt: "2026-12-23",
    image: {
      src: "/images/wissen/eistee-zucker-illustration.webp",
      alt: "Symbolbild: Bernsteinfarbener Eistee mit Eis, Zitrone und Pfirsich",
      width: 1536,
      height: 1024,
    },
    body: [],
    sections: [
      {
        heading: "Ist in Eistee mehr Zucker als in Cola?",
        paragraphs: [
          "Nein, kein Eistee in der Datenbank erreicht die 10,6 g von Coca-Cola. Durstlöscher Eistee kommt mit 8,8 g pro 100 ml am nächsten. Die meisten Sorten liegen zwischen 3 und 7 g.",
          "Bei großen Packungen gleicht sich das wieder aus. Eine Flasche Fuze Tea Pfirsich mit 1,25 Litern enthält gut 86 g Zucker, eine 500-ml-Flasche Cola 53 g.",
        ],
      },
      {
        heading: "Wie viele Zuckerwürfel sind in einem Liter Eistee?",
        paragraphs: [
          "Bei Lipton Ice Tea Pfirsich sind es 10 Würfel, bei Fuze Tea Pfirsich 23 und bei Durstlöscher Eistee gut 29. Ein Würfel entspricht 3 g.",
        ],
      },
      {
        heading: "Welcher Eistee hat keinen Zucker?",
        paragraphs: [
          "Zero-Sorten von Lipton, Rauch und Durstlöscher stehen mit 0 g in der Datenbank, ebenso Fuze Tea Wassermelone Minze. Süß schmecken sie durch Süßstoffe. Ohne Zucker und ohne Süßstoff geht es mit selbst gekochtem, gekühltem Tee.",
        ],
      },
    ],
  },
  {
    slug: "packungsgroesse-entscheidet",
    title: "Zucker pro Flasche berechnen: warum die Größe zählt",
    description: "Zucker pro Flasche berechnen: 250 ml, 330 ml, 500 ml und 1 Liter nach derselben Formel vergleichen.",
    minutes: 3,
    body: [
      "Zucker pro 100 ml ist der Startpunkt. Die Packungsgröße entscheidet, wie viel Zucker am Ende wirklich im Getränk steckt.",
      "Ein Getränk mit 8 g Zucker pro 100 ml enthält in 250 ml etwa 20 g Zucker, in 500 ml etwa 40 g und in 1 Liter etwa 80 g.",
      "Deshalb kann ein kleiner Energy Drink mit hohem 100-ml-Wert weniger Gesamtzucker liefern als eine große Limonade mit etwas niedrigerem Wert.",
      "Die Formel bleibt einfach: Zucker pro 100 ml mal Milliliter geteilt durch 100. Zuckerhaltig.de nutzt diese Rechnung für Dose, Flasche, Karton und Trinkpäckchen.",
      "Gerade bei Vorratsflaschen lohnt der Gesamtwert. Viele trinken nicht die ganze Flasche auf einmal, aber große Packungen machen größere Mengen im Alltag leichter.",
    ],
  },
  {
    slug: "kindergetraenke-und-zucker",
    title: "Kindergetränke unter der Lupe: Zuckerfallen erkennen",
    description: "Zucker in Kindergetränken prüfen: Trinkpäckchen, Saftgetränke, Limo und Schorle nach 100 ml und Packung einordnen.",
    minutes: 5,
    body: [
      "Kindergetränke wirken durch kleine Packungen oft überschaubar. Ein Trinkpäckchen ist schnell leer, eine kleine Flasche passt in jede Brotdose, und Wörter wie Frucht, mild oder Vitamine klingen erst einmal freundlich. Der Zuckerwert steht trotzdem in der Nährwerttabelle.",
      "Der beste Einstieg bleibt Zucker pro 100 ml. Ein 200-ml-Trinkpäckchen mit 8 g Zucker pro 100 ml enthält rechnerisch etwa 16 g Zucker. Bei 9 g pro 100 ml sind es 18 g. Die Portion ist kleiner als bei einer 500-ml-Flasche, aber die Rezeptur ist deshalb nicht automatisch zuckerarm.",
      "Gerade Saftgetränke machen die Einordnung schwer. „Ohne Zuckerzusatz“ kann stimmen und trotzdem bleibt natürlich enthaltener Fruchtzucker übrig. Bei Nektar, Fruchtsaftgetränken und Schorlen lohnt sich deshalb dieselbe Reihenfolge wie bei Cola: erst 100 ml lesen, dann die Packung rechnen.",
      "Eltern suchen oft nach gesunden Getränken für Kinder. Für den Alltag sind Wasser und stark verdünnte Schorlen meist einfacher als ständig neue Spezialprodukte. Wenn ein süßes Getränk dabei ist, hilft die Menge: kleine Packung, nicht nebenbei nachfüllen, Werte vergleichen.",
      "Wer Werbesprache ausblenden will, achtet auf drei Stellen auf dem Etikett: Zucker pro 100 ml, Packungsgröße und die Zutatenliste. Stehen Saftkonzentrat, Zucker, Glukose-Fruktose-Sirup oder mehrere süße Bestandteile weit vorn, ist das kein Zufall.",
      "Zuckerhaltig.de bewertet keine Brotdose. Die Daten machen nur sichtbar, ob ein Getränk eher wie eine leichte Schorle wirkt oder beim Nachrechnen näher an Limo liegt.",
    ],
  },
  {
    slug: "bekannte-softdrinks-im-zuckervergleich",
    title: "Softdrinks im Zuckervergleich: Cola, Fanta, Sprite und Spezi",
    description: "Zuckergehalt von Coca-Cola, Pepsi, Fanta, Sprite und Spezi pro 100 ml und pro Flasche vergleichen. Mit Quellen und Zuckerwürfeln.",
    minutes: 3,
    updatedAt: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "Wie viel Zucker haben Cola und Pepsi?",
        paragraphs: [
          "Coca-Cola Classic hat 10,6 g Zucker pro 100 ml, eine 500-ml-Flasche enthält 53 g. Pepsi hat 7 g pro 100 ml und kommt in 500 ml auf 35 g. Coca-Cola Vanilla liegt mit 11,1 g pro 100 ml etwas über der klassischen Cola.",
        ],
      },
      {
        heading: "Wie viel Zucker hat Fanta?",
        paragraphs: [
          "Fanta Orange hat 7,6 g Zucker pro 100 ml, eine 500-ml-Flasche enthält 38 g. Fanta Orange ohne Zucker liegt bei 0,3 g pro 100 ml. Importierte Sorten können deutlich abweichen, hier zählt die Nährwerttabelle auf der Dose.",
        ],
      },
      {
        heading: "Wie viel Zucker hat Sprite?",
        paragraphs: [
          "Sprite hat 7,9 g Zucker pro 100 ml, eine 500-ml-Flasche enthält 39,5 g. Sprite Zero Sugar hat 0 g.",
        ],
      },
      {
        heading: "Wie viel Zucker hat Spezi?",
        paragraphs: [
          "Paulaner Spezi hat 9,2 g Zucker pro 100 ml, Spezi Original 9,8 g und Mezzo Mix 7,9 g. Eine 500-ml-Flasche enthält damit 46 g, 49 g oder 39,5 g Zucker. Paulaner Spezi Zero kommt auf 0,5 g pro 100 ml.",
        ],
      },
      {
        heading: "Wie viele Zuckerwürfel sind das?",
        paragraphs: [
          "Wir rechnen mit 3 g pro Würfel. 500 ml Coca-Cola entsprechen rund 17,7 Würfeln, 500 ml Paulaner Spezi 15,3 und 500 ml Fanta Orange 12,7.",
        ],
      },
    ],
  },
  {
    slug: "low-sugar-energy-drinks-trend",
    title: "Low-Sugar-Energy-Drinks: was wirklich zuckerarm ist",
    description: "Zuckerfreie Energy Drinks, Low-Sugar-Sorten und klassische Dosen nach Zucker pro 100 ml und Süßstoffen einordnen.",
    minutes: 6,
    body: [
      "Zuckerarme Energy Drinks stehen inzwischen direkt neben klassischen Dosen. Red Bull Sugarfree, Monster Ultra, Rockstar Sugar Free oder effect Zero wirken auf den ersten Blick wie die einfache Lösung: Koffein bleibt, Zucker verschwindet.",
      "Für die Zuckerfrage stimmt das oft. Red Bull Sugarfree ist in der Datenbank mit 0 g Zucker pro 100 ml erfasst. Monster Energy Ultra White liegt ebenfalls bei 0 g. effect Zero ist mit 0 g pro 100 ml hinterlegt. Wer nur Zucker reduzieren will, findet hier klare Unterschiede zu klassischen Energy Drinks.",
      "Der Vergleich kippt aber, wenn man aus „zuckerarm“ automatisch „gesund“ macht. Energy Drinks enthalten Koffein, Säuren, Aromen und oft Süßstoffe. Diese Stoffe sind nicht dasselbe wie Zucker, aber sie lösen die Frage nach Trinkmenge und Gewohnheit nicht.",
      "Bei klassischen Varianten wird die Packung wichtig. 11 g Zucker pro 100 ml ergeben bei 500 ml 55 g Zucker. Eine große Dose kann damit mehr Zucker liefern als manche Limonade, obwohl beide auf dem Etikett ähnlich harmlos aussehen.",
      "Viele Suchanfragen lauten „zuckerfreier Energy Drink“ oder „gesunde Energy Drinks“. Besser ist eine engere Frage: Wie viel Zucker hat genau diese Dose, und trinke ich sie wegen Geschmack, Koffein oder Gewohnheit? Die Antwort verändert die Einordnung.",
      "Süßstoffe machen Produkte nicht automatisch schlecht. Sie machen sie aber auch nicht zu Wasser. Wer Energy Drinks vergleicht, sollte Zucker, Koffein und Packungsgröße getrennt lesen, sonst vermischt man drei verschiedene Themen.",
      "Der praktische Filter: Kategorie Energy Drink öffnen, nach Zucker pro 100 ml sortieren und Zero-Sorten neben klassische Varianten legen. Dann sieht man sofort, ob eine Sorte wirklich zuckerfrei ist oder nur weniger Zucker enthält.",
    ],
  },
  {
    slug: "kombucha-probiotische-getraenke-zucker",
    title: "Kombucha und probiotische Getränke: was steckt drin?",
    description: "Kombucha, Kefir und probiotische Getränke einordnen: Fermentation, Säure, Zucker und Marketing sauber trennen.",
    minutes: 5,
    body: [
      "Kombucha klingt nach Teepilz, Fermentation und Darmgefühl. Genau deshalb landet das Getränk oft in einer anderen Schublade als Limo. Für die Zuckerfrage reicht dieses Image nicht.",
      "Bei fermentierten Getränken passiert etwas, das normale Softdrinks nicht haben: Mikroorganismen bauen einen Teil des Zuckers um. Trotzdem kann am Ende Zucker übrig bleiben, und manche Produkte werden nach der Fermentation noch gesüßt oder mit Saft gemischt.",
      "Wer nach „Kombucha Zuckergehalt“ sucht, sollte deshalb nicht nur auf Begriffe wie probiotisch, lebende Kulturen oder fermentiert achten. Entscheidend bleibt die Nährwerttabelle pro 100 ml. Ein Getränk kann sauer schmecken und trotzdem Zucker enthalten.",
      "Kefir, Wasserkefir, Kombucha und prebiotische Limonaden unterscheiden sich stark. Manche gehören eher in die Nähe von Teegetränken, andere schmecken wie Limo mit funktionalem Etikett. Ohne konkreten Zuckerwert bleibt das Gefühl unscharf.",
      "Auch die Portion zählt. Eine kleine Glasflasche mit moderatem Zuckerwert ist etwas anderes als eine große Flasche, die man über den Nachmittag verteilt trinkt. Der Körper liest keine Trendbegriffe, sondern Mengen.",
      "Für die Datenbank heißt das: Sobald Kombucha oder ähnliche Getränke mit belastbaren Nährwerten vorliegen, gehören sie ganz normal in den Vergleich. Zucker pro 100 ml, Packung, Quelle. Mehr braucht es für den ersten Blick nicht.",
    ],
  },
  {
    slug: "sugar-light-weniger-zucker-natuerlicher-geschmack",
    title: "Weniger Zucker, echter Geschmack: was Sugar Light meint",
    description: "Sugar-Light-Getränke verstehen: weniger Zucker, natürliche Süße, Süßstoffe und Zuckergehalt pro 100 ml vergleichen.",
    minutes: 5,
    body: [
      "Viele Menschen wollen nicht unbedingt ein komplett zuckerfreies Getränk. Sie wollen weniger Zucker, aber keinen Geschmack, der sofort nach Ersatzlösung schmeckt. Genau in diese Lücke fallen Produkte, die mit reduzierter Süße arbeiten.",
      "Der Begriff Sugar Light ist nicht so eindeutig wie Zero. Bei Zero erwartet man 0 g oder fast 0 g Zucker pro 100 ml. Bei weniger Zucker muss man genauer hinsehen: Wie viel weniger? Gegenüber welcher Rezeptur? Und wurde Zucker durch Süßstoff ersetzt oder einfach reduziert?",
      "Ein Getränk mit 5 g Zucker pro 100 ml kann im Vergleich zu 10 g deutlich niedriger liegen. Bei einer 500-ml-Flasche sind es aber immer noch 25 g Zucker. Wer nur das Wort light liest, übersieht schnell die Packung.",
      "Natürliche Süße klingt angenehm, sagt aber wenig über die Menge. Saftkonzentrat, Fruchtsüße, Agavendicksaft oder Dattelsirup liefern ebenfalls Zucker. Anders benannt ist nicht automatisch weniger.",
      "Für Hersteller ist reduzierte Süße schwierig, weil viele Käufer den gewohnten Geschmack erwarten. Wer zu stark kürzt, bekommt Beschwerden über wässrigen Geschmack. Wer Süßstoffe einsetzt, verliert andere Käufer. Deshalb landen viele Produkte irgendwo dazwischen.",
      "Für Verbraucher ist die Lösung weniger romantisch, aber zuverlässiger: 100-ml-Wert lesen, Flasche rechnen, ähnliche Produkte vergleichen. Dann erkennt man schnell, ob „weniger Zucker“ nur gut klingt oder wirklich einen Abstand schafft.",
    ],
  },
  {
    slug: "functional-drinks-adaptogene-vitamine-zucker",
    title: "Functional Drinks: Adaptogene, Vitamine und Zucker",
    description: "Funktionale Getränke mit Vitaminen, Ginseng, Ashwagandha oder Pilzen prüfen: Wirkungsaussagen und Zucker getrennt lesen.",
    minutes: 6,
    body: [
      "Functional Drinks versprechen selten nur Durstlöschen. Auf Dosen und Flaschen stehen Begriffe wie Fokus, Balance, Immun, Beauty oder Relax. Dazu kommen Vitamine, Pflanzenextrakte, Ginseng, Ashwagandha, Lion’s Mane oder Magnesium.",
      "Für den Zuckerwert ist das erst einmal egal. Ein Getränk mit funktionalen Zutaten kann zuckerfrei sein, leicht gesüßt oder so süß wie klassische Limo. Die Zutaten erzählen eine Geschichte; die Nährwerttabelle liefert die Menge.",
      "Adaptogene klingen nach Apotheke, aber Getränke sind keine neutrale Darreichungsform. Häufig kommen Säure, Aroma, Süßstoffe oder Zucker dazu, damit das Produkt trinkbar schmeckt. Gerade bittere Pflanzenextrakte brauchen Gegengewicht.",
      "Wer nach „Adaptogene Getränke“ oder „funktionale Getränke Zucker“ sucht, sollte Wirkung und Zucker trennen. Ob ein Pflanzenstoff sinnvoll dosiert ist, steht auf einem anderen Blatt. Die Zuckerfrage lässt sich sofort prüfen: Gramm pro 100 ml und Packungsgröße.",
      "Vitamingetränke verdienen denselben Blick. Ein Getränk kann Vitamin C enthalten und trotzdem viel Zucker liefern. Das eine löscht das andere nicht aus. Bei Kindern, Sportgetränken und Büro-Drinks wird dieser Punkt leicht übersehen.",
      "Viele funktionale Getränke arbeiten mit kleinen Dosen oder schlanken Flaschen. Das senkt den Gesamtzucker, falls der 100-ml-Wert moderat bleibt. Bei 500 ml oder größeren Flaschen lohnt sich die Rechnung doppelt.",
      "Für Zuckerhaltig.de gehören Functional Drinks nicht in eine Sonderwelt. Sobald Quelle, Zuckerwert und Packungsgröße vorliegen, lassen sie sich neben Energy Drinks, Eistee und Limo stellen. Genau dort wird das Marketing leiser.",
    ],
  },
  {
    slug: "mocktails-alkoholfreie-cocktails-wenig-zucker",
    title: "Mocktails ohne Zucker-Overload: so geht es einfacher",
    description: "Alkoholfreie Cocktails und Mocktails mit wenig Zucker planen: Saft, Sirup, Tonic und Limo richtig dosieren.",
    minutes: 5,
    body: [
      "Mocktails klingen automatisch leichter als Cocktails, weil Alkohol fehlt. Beim Zucker stimmt das nicht immer. Saft, Sirup, Limonade, Tonic Water und fertige Mixer können aus einem alkoholfreien Drink schnell eine süße Angelegenheit machen.",
      "Der größte Hebel ist nicht ein exotisches Rezept, sondern das Mischverhältnis. Viel Eis, Mineralwasser, ungesüßter Tee, Limette, Kräuter und ein kleiner Anteil Saft reichen oft aus. Wenn ein Glas hauptsächlich aus Mango- oder Ananassaft besteht, wird es dagegen schnell zuckerreich.",
      "Sirup ist praktisch, aber konzentriert. Ein Esslöffel klingt wenig, mehrere Gläser später merkt man den Unterschied. Wer Sirup nutzt, sollte ihn wie Zucker behandeln und nicht wie Aroma.",
      "Alkoholfreie Cocktails mit wenig Zucker funktionieren besser, wenn Bitterkeit und Säure mitspielen. Grapefruit, Zitrone, Limette, Gurke, Minze, Rosmarin oder Ingwer geben Geschmack, ohne dass immer mehr Süße nötig wird.",
      "Fertige Mixer verdienen einen Blick auf 100 ml. Manche Tonic- oder Ginger-Ale-Produkte liegen deutlich niedriger als klassische Limo, andere nicht. Bei einem Mocktail zählt am Ende die gesamte Mischung, nicht der gesündeste Bestandteil.",
      "Eine einfache Faustformel: ein Teil Saft oder süßer Mixer, zwei bis vier Teile Wasser, Tee oder Soda. Das ist kein Gesetz, aber es verhindert, dass ein alkoholfreier Abend unbemerkt zur Sirupprobe wird.",
    ],
  },
  {
    slug: "saft-zucker-reduzieren-schorle-sirup",
    title: "Zucker reduzieren beim Saft: Schorle und Sirup richtig nutzen",
    description: "Saftschorle selbst machen, Sirup dosieren und Zucker in Saftgetränken senken, ohne den Geschmack komplett zu verlieren.",
    minutes: 5,
    body: [
      "Saft hat ein gutes Image, aber sein Zucker verschwindet nicht, nur weil er aus Früchten stammt. Orangensaft, Multivitaminsaft und Apfelsaft können pro 100 ml in Bereichen liegen, die man bei Limo sofort ernst nehmen würde.",
      "Die einfachste Senkung heißt Verdünnen. Eine Schorle aus einem Teil Saft und einem Teil Wasser halbiert den Zucker pro Glas ungefähr. Wer ein Teil Saft mit zwei Teilen Wasser mischt, senkt ihn noch stärker, ohne komplett auf Geschmack zu verzichten.",
      "Bei Kindern und großen Vorratsflaschen macht das viel aus. Ein Liter Saft ist schnell offen, und ein großes Glas wird selten exakt abgemessen. Schorle verzeiht solche Mengen eher als purer Saft.",
      "DIY-Sirupe sind nicht automatisch zuckerarm. Dattelsirup, Agavendicksaft, Honig oder Fruchtsirup klingen natürlicher, liefern aber ebenfalls Zucker. Der Vorteil liegt eher in der Dosierung: Man kann sehr wenig nehmen und mit Wasser, Tee, Zitrone oder Kräutern strecken.",
      "Wer Saftschorle selbst macht, sollte den Saft als Geschmacksgeber behandeln, nicht als Basis. Das verändert den Blick. Plötzlich reichen 50 bis 100 ml Saft in einem großen Glas, statt dass das Glas fast voll damit ist.",
      "Für die Datenbank bleibt Saft trotzdem Saft. Zuckerhaltig.de zeigt den Wert pro 100 ml des Produkts. Was du zu Hause daraus machst, entscheidet dann das Mischverhältnis.",
    ],
  },
  {
    slug: "getraenkeetiketten-naehrwerttabelle-verstehen",
    title: "Getränkeetiketten verstehen: Zuckerangaben richtig lesen",
    description: "Nährwerttabelle erklärt: Zucker pro 100 ml, Kohlenhydrate, kcal, Portion und Packungsgröße bei Getränken verstehen.",
    minutes: 6,
    image: {
      src: "/images/wissen/getraenkeetikett-illustration.webp",
      alt: "Symbolbild: Markenfreie Getränkeflasche mit neutralem Etikett und Lupe",
      width: 1536,
      height: 1024,
    },
    body: [
      "Viele Etiketten wirken komplizierter, als sie sind. Für Zucker in Getränken brauchst du zuerst zwei Zeilen: „Kohlenhydrate“ und darunter „davon Zucker“. Der zweite Wert ist der, den die meisten suchen.",
      "Die Angabe steht fast immer pro 100 ml. Das ist praktisch, weil alle Getränke damit dieselbe Basis haben. Eine Dose mit 250 ml, eine Flasche mit 500 ml und ein Literkarton lassen sich so überhaupt erst vergleichen.",
      "Der Fehler passiert danach. Wer nur 100 ml liest, unterschätzt größere Packungen. Die Rechnung lautet: Zucker pro 100 ml mal Packungsgröße in ml, geteilt durch 100. Bei 8 g pro 100 ml und 500 ml sind das 40 g Zucker.",
      "Kohlenhydrate und Zucker sind nicht identisch. Bei vielen Softdrinks liegen beide Werte nah beieinander, weil fast alle Kohlenhydrate Zucker sind. Bei Milchgetränken, Säften oder Spezialprodukten kann der Unterschied stärker auffallen.",
      "Kilokalorien helfen beim Gesamtbild, beantworten aber nicht die Zuckerfrage. Ein Getränk kann wenig Zucker enthalten und trotzdem Kalorien aus anderen Bestandteilen liefern. Umgekehrt kann ein Zuckerwert niedrig sein, weil Süßstoffe statt Zucker eingesetzt wurden.",
      "Portionsangaben auf der Vorderseite können irritieren. Eine Flasche kann zwei Portionen enthalten, obwohl viele sie allein trinken. Deshalb ist die Packungsgröße für den Alltag oft ehrlicher als die Portion, die ein Hersteller vorschlägt.",
      "Wenn du wenig Zeit hast, lies in dieser Reihenfolge: Zucker pro 100 ml, Packungsgröße, Zucker pro Packung, Zutatenliste. Danach weißt du mehr als durch jedes grüne Blatt auf dem Etikett.",
    ],
  },
  {
    slug: "nachhaltige-zuckerarme-getraenke-verpackung",
    title: "Zuckerarm und nachhaltiger trinken: Verpackung mitdenken",
    description: "Zuckerarme Getränke und Verpackungen einordnen: Mehrweg, Dose, PET, Glas und große Flaschen nicht getrennt betrachten.",
    minutes: 5,
    body: [
      "Zuckerarm und nachhaltig werden oft getrennt diskutiert. Im Regal stehen sie aber nebeneinander: Zero-Limo in der Einwegflasche, Bio-Limo im Glas, Saft im Karton, Energy Drink in der Dose.",
      "Für den Zuckervergleich zählt zuerst der Inhalt. 0 g Zucker pro 100 ml bleiben 0 g, egal ob die Verpackung aus Glas, PET oder Aluminium besteht. Für die Kaufentscheidung reicht das aber nicht jedem.",
      "Mehrwegflaschen können sinnvoll sein, wenn sie im passenden System bleiben und nicht quer durch Europa reisen. Große Einwegflaschen wirken manchmal praktisch, führen aber schneller dazu, dass mehr getrunken wird. Beim Zucker zählt dann wieder die Menge.",
      "Kleine Glasflaschen bremsen den Konsum oft ganz banal: Sie sind teurer, schwerer und schneller leer. Das kann beim Zucker helfen, sagt aber noch nichts über die Umweltbilanz eines konkreten Produkts.",
      "Wer umweltfreundliche Verpackung sucht, sollte regionales Mehrweg, Nachfülloptionen und Leitungswasser nicht ausblenden. Ein zuckerarmes Getränk in einer aufwendigen Verpackung ist nicht automatisch die sauberste Wahl.",
      "Der ehrliche Vergleich fragt deshalb doppelt: Wie viel Zucker steckt pro 100 ml und pro Packung drin? Und welche Verpackung kaufe ich dafür jedes Mal mit? Erst zusammen wird daraus eine brauchbare Entscheidung.",
    ],
  },
  {
    slug: "zuckerfreie-getraenke-in-der-datenbank",
    title: "Welche Getränke haben wenig oder keinen Zucker?",
    description: "Getränke ohne Zucker finden: Zero, Light und zuckerarme Varianten direkt mit klassischen Getränken vergleichen.",
    minutes: 2,
    body: [
      "Getränke ohne Zucker gehören in dieselbe Datenbank wie klassische Varianten. Nur so sieht man den Abstand wirklich.",
      "Eine Cola Classic kann deutlich Zucker enthalten, während eine Zero-Variante mit 0 g Zucker pro 100 ml deklariert ist. Bei anderen Marken sieht es wieder anders aus.",
      "Wenig Zucker bedeutet nicht automatisch „beste Wahl“. Süßstoffe, Koffein, Säuren und Gewohnheit bleiben eigene Fragen.",
      "Für die reine Zuckerfrage ist der Filter trotzdem hilfreich. Sortiere nach Zucker pro 100 ml oder setze eine Obergrenze, dann tauchen Zero-Produkte und zuckerärmere Varianten schneller auf.",
      "Gerade Marken mit vielen Sorten profitieren davon. Classic, Light, Zero und Sondergeschmack stehen nicht mehr getrennt im Kopf, sondern direkt nebeneinander.",
    ],
  },
  {
    slug: "suessstoffe-aspartam-zuckerfreie-getraenke",
    title: "Aspartam und Süßstoffe: Ist zuckerfrei automatisch gesund?",
    description: "Was zuckerfrei wirklich bedeutet, wie Aspartam bewertet wird und warum Zero-Getränke kein allgemeines Gesundheitsurteil verdienen.",
    minutes: 7,
    image: {
      src: "/images/wissen/suessstoffe-zero-illustration.webp",
      alt: "Symbolbild: Zwei markenfreie Softdrinks neben Zuckerwürfeln und neutralen Süßstoffpäckchen",
      width: 1536,
      height: 1024,
    },
    body: [],
    quickAnswer: "Zuckerfrei bedeutet bei Getränken höchstens 0,5 g Zucker pro 100 ml. Die Angabe bewertet weder das ganze Getränk noch die Ernährungsweise. Zero-Getränke können gegenüber zuckergesüßten Varianten Zucker und Kalorien sparen, sind aber nicht mit Wasser oder ungesüßtem Tee gleichzusetzen.",
    sections: [
      {
        heading: "Was „zuckerfrei“ tatsächlich sagt",
        paragraphs: [
          "Nach der EU-Verordnung darf ein Getränk als zuckerfrei bezeichnet werden, wenn es höchstens 0,5 g Zucker pro 100 ml enthält. Das ist eine klare Aussage über Zucker. Sie sagt nichts darüber, ob das Getränk Koffein, Säuren, Aromen oder Süßstoffe enthält.",
          "Wer eine klassische Limo durch eine Zero-Variante ersetzt, nimmt in der Regel deutlich weniger Zucker auf. Daraus folgt aber kein allgemeines Gesundheitsurteil. Menge, Trinkhäufigkeit und die übrige Ernährung bleiben wichtig.",
        ],
      },
      {
        heading: "Welche Süßstoffe stecken häufig in Getränken?",
        paragraphs: [
          "Das BfR nennt für Erfrischungsgetränke vor allem Acesulfam K (E 950), Aspartam (E 951), Cyclamat (E 952), Saccharin (E 954), Sucralose (E 955) und Steviolglykoside (E 960). Hersteller kombinieren Stoffe häufig, weil sie unterschiedlich süßen und schmecken.",
          "Acesulfam K, Aspartam, Cyclamat, Saccharin und Sucralose sind synthetisch hergestellte Süßstoffe. Steviolglykoside werden aus Bestandteilen der Steviapflanze gewonnen. Für jeden Stoff gelten eigene Bewertungen und Aufnahmewerte; der Aspartam-Wert lässt sich nicht auf andere Süßstoffe übertragen.",
          "Die Zutatenliste zeigt, welche Stoffe ein konkretes Produkt verwendet, nennt aber meist nicht deren Menge. Zuckerhaltig.de erfasst derzeit keine Zutaten je Getränk. Deshalb behaupten unsere Produktseiten nicht, dass ein bestimmtes Getränk Aspartam oder einen anderen Süßstoff enthält.",
        ],
      },
      {
        heading: "Aspartam: Gefährdung ist nicht dasselbe wie Risiko",
        paragraphs: [
          "Die Krebsforschungsagentur IARC stufte Aspartam 2023 als „möglicherweise krebserregend für Menschen“ ein. Diese Einstufung beschreibt, ob ein Stoff grundsätzlich eine Gefahr verursachen könnte. Sie berechnet nicht das Risiko bei einer bestimmten aufgenommenen Menge.",
          "Der gemeinsame Sachverständigenausschuss von WHO und FAO prüfte gleichzeitig die tatsächliche Aufnahme und bestätigte den akzeptablen Tageswert von 0 bis 40 mg Aspartam je Kilogramm Körpergewicht. Auch die EFSA betrachtet 40 mg/kg Körpergewicht pro Tag als schützenden Wert für die Allgemeinbevölkerung.",
          "Für Menschen mit Phenylketonurie (PKU) gilt diese Einordnung nicht. Sie müssen Phenylalanin streng begrenzen. Lebensmittel mit Aspartam tragen deshalb einen entsprechenden Hinweis auf dem Etikett.",
        ],
      },
      {
        heading: "Helfen Süßstoffe beim Abnehmen?",
        paragraphs: [
          "Die WHO rät davon ab, zuckerfreie Süßstoffe als langfristige Strategie zur Gewichtskontrolle oder zur Vorbeugung ernährungsbedingter Krankheiten zu verwenden. Die Empfehlung ist bedingt, weil Beobachtungsdaten durch bestehende Unterschiede zwischen den untersuchten Personen verzerrt sein können.",
          "Diese WHO-Empfehlung ersetzt keine Sicherheitsbewertung einzelner Stoffe und ändert keine festgelegten Tageswerte. Sie beantwortet eine andere Frage: Ob Süßstoffe langfristig beim Gewichtsmanagement helfen. Das ist nicht dasselbe wie die toxikologische Frage, welche Menge als akzeptabel gilt.",
        ],
      },
      {
        heading: "So liest du ein Zero-Getränk",
        paragraphs: [
          "Prüfe zuerst Zucker pro 100 ml und danach die Zutatenliste. Bei koffeinhaltigen Getränken gehört auch der Koffeinhinweis dazu. Die Packungsgröße zeigt, wie viel du tatsächlich trinkst.",
          "Für den täglichen Durst empfehlen DGE und andere Fachstellen Wasser oder ungesüßten Tee. Ein Zero-Getränk kann eine zuckerreiche Variante ersetzen, muss deshalb aber nicht zum Standardgetränk werden.",
        ],
      },
    ],
    faq: [
      {
        question: "Ist Aspartam in üblichen Mengen gefährlich?",
        answer: "JECFA und EFSA halten einen täglichen Wert bis 40 mg pro Kilogramm Körpergewicht für die Allgemeinbevölkerung für akzeptabel. Menschen mit Phenylketonurie müssen Aspartam beziehungsweise Phenylalanin meiden oder streng begrenzen.",
      },
      {
        question: "Bedeutet die IARC-Einstufung, dass Aspartam Krebs verursacht?",
        answer: "Nein. Die Einstufung „möglicherweise krebserregend“ beschreibt eine mögliche Gefährdung. Das persönliche Risiko hängt unter anderem von der aufgenommenen Menge ab; die Evidenz beim Menschen wurde als begrenzt bewertet.",
      },
      {
        question: "Sind Zero-Getränke gesünder als zuckerhaltige Getränke?",
        answer: "Sie enthalten meist deutlich weniger Zucker und Kalorien. Das macht sie für die Zuckerfrage günstiger, aber nicht automatisch zu einem empfehlenswerten Alltagsgetränk.",
      },
      {
        question: "Wo sehe ich, welcher Süßstoff enthalten ist?",
        answer: "In der Zutatenliste stehen Süßstoffe mit ihrem Namen oder ihrer E-Nummer. Zuckerhaltig.de erfasst diese Angaben derzeit nicht für einzelne Produkte.",
      },
    ],
    sources: [
      { label: "EU-Verordnung: Bedingungen für die Angabe „zuckerfrei“", url: "https://eur-lex.europa.eu/eli/reg/2006/1924/oj?locale=de" },
      { label: "IARC und WHO: Bewertung von Aspartam, 14. Juli 2023", url: "https://www.iarc.who.int/news-events/aspartame-hazard-and-risk-assessment-results-released/" },
      { label: "WHO/JECFA: Aspartam und akzeptable tägliche Aufnahmemenge", url: "https://apps.who.int/food-additives-contaminants-jecfa-database/Home/Chemical/62" },
      { label: "EFSA: Aspartam", url: "https://www.efsa.europa.eu/en/topics/topic/aspartame" },
      { label: "WHO-Leitlinie zu zuckerfreien Süßstoffen", url: "https://www.who.int/publications/i/item/9789240073616" },
      { label: "BfR: Süßungsmittel in Lebensmitteln", url: "https://www.bfr.bund.de/fragen-und-antworten/thema/suessungsmittel-in-lebensmitteln-ausgewaehlte-fragen-und-antworten/" },
      { label: "DGE: Getränke", url: "https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/getraenke/" },
      { label: "EU-Kennzeichnung für Aspartam und Süßstoffe", url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32011R1169" },
    ],
  },
];

export const articleBySlug = Object.fromEntries(articles.map((article) => [article.slug, article]));
