import Link from "next/link";
import { sugarCubes, type Drink } from "@/lib/data/drinks";
import { formatNumber, summarize } from "@/lib/drink-summary";
import { cubeParts, sugarWall } from "@/lib/sugar-wall";
import styles from "./cube-shelf.module.css";

// Drinks next to each other as towers of sugar cubes, all drawn at the same scale.
export function CubeShelf({ drinks, limit }: { drinks: Drink[]; limit: number }) {
  const items = drinks
    .map((drink) => ({ ...summarize(drink), cubes: sugarCubes(drink) ?? 0 }))
    .sort((a, b) => (b.total ?? 0) - (a.total ?? 0));

  return (
    <>
      <ul className={styles.shelf}>
        {items.map((item) => {
          const tower = sugarWall({ cubes: item.cubes, limit, cols: 2 });
          return (
            <li key={item.id}>
              <Link href={item.href}>
                {item.cubes > 0 && <svg viewBox={`0 0 ${tower.width} ${tower.height}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: tower.markup }} />}
                <span className={styles.tag}>
                  <b>{formatNumber(item.total ?? 0)} g</b>
                  <strong>{item.name}</strong>
                  <span>in {item.sizeMl} ml</span>
                  <span>{formatNumber(item.per100)} g pro 100 ml</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className={styles.key}><i aria-hidden="true" /> über 50 g, der DGE-Orientierung für freien Zucker am Tag. Ein Würfel steht für 3 g.</p>
    </>
  );
}

const perRow = 36;
const cell = 9.5;

// One package as two short rows of cubes, for table cells. Decorative: the numbers stand next to it.
export function CubeStrip({ cubes, limit }: { cubes: number; limit: number | null }) {
  const cube = (x: number, y: number, share: number) => (share > 0 ? `M${x} ${y}h${+(share * 8).toFixed(1)}v8H${x}z` : "");
  let belowPath = "";
  let abovePath = "";
  for (let index = 0; index < cubes; index += 1) {
    const { below, above } = cubeParts(index, cubes, limit);
    const x = Math.floor(index / 2) * cell;
    const y = (index % 2) * cell;
    belowPath += cube(x, y, below);
    abovePath += cube(+(x + below * 8).toFixed(1), y, above);
  }

  return (
    <svg viewBox={`0 0 ${perRow * cell} ${2 * cell}`} className={styles.strip} aria-hidden="true">
      <path d={belowPath} className={styles.below} />
      {abovePath && <path d={abovePath} className={styles.above} />}
    </svg>
  );
}
