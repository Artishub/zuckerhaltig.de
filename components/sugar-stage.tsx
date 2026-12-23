"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight } from "lucide-react";
import { DrinkSearch } from "@/components/drink-search";
import { OtherDrinkSearch } from "@/components/other-drink-search";
import { trackEvent } from "@/lib/analytics";
import type { StageDrink } from "@/lib/stage-drinks";
import { sugarWall, sugarWallDataUri, type SugarWall } from "@/lib/sugar-wall";
import styles from "./sugar-stage.module.css";

const gramsPerCube = 3;
const daysPerYear = 365;
const oneDigit = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
const twoDigits = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

const volume = (ml: number) => (ml >= 1000 ? `${twoDigits.format(ml / 1000)} l` : `${ml} ml`);

// Top of the homepage and of drink pages: the sugar of one package as a wall of cubes, for one day or a whole year.
export function SugarStage({ items, startId, dailyGrams, quickIds, crumbs, children }: {
  items: StageDrink[];
  startId: string;
  dailyGrams: number;
  // With quick picks the search changes the drink on the stage. Without, it opens the page of the other drink.
  quickIds?: string[];
  crumbs?: ReactNode;
  children: ReactNode;
}) {
  const [drink, setDrink] = useState(() => items.find((item) => item.id === startId) ?? items[0]);
  const [ml, setMl] = useState(drink.mainMl);
  const [swapped, setSwapped] = useState(false);
  const [year, setYear] = useState(false);

  const swap = drink.swap;
  const shown = swapped && swap ? swap : drink;
  const other = swapped ? drink : swap;
  const sizeIndex = Math.max(drink.sizes.findIndex((item) => item.ml === ml), 0);
  const size = shown.sizes[sizeIndex];
  const saved = swapped ? drink.sizes[sizeIndex].grams - size.grams : 0;
  const ghost = swapped ? drink.sizes[sizeIndex].cubes : 0;
  const limit = drink.showDaily ? dailyGrams / gramsPerCube : null;
  const overDaily = limit !== null && size.cubes > limit;
  const wall = useMemo(
    () => sugarWall({ cubes: size.cubes, ghost, limit }),
    [size.cubes, ghost, limit],
  );
  const yearGrams = size.grams * daysPerYear;

  function pick(next: StageDrink) {
    setDrink(next);
    setMl(next.mainMl);
    setSwapped(false);
    trackEvent("home_search_select", { drink: next.name });
  }

  function toggleSwap() {
    setSwapped(!swapped);
    if (!swapped && swap) trackEvent("stage_swap", { from: drink.name, to: swap.name });
  }

  return (
    <section className={styles.stage}>
      {crumbs && <div className={styles.crumbs}>{crumbs}</div>}
      <div className={styles.inner}>
        <div className={styles.intro}>
          {children}
          {quickIds ? (
            <>
              <DrinkSearch className={styles.search} items={items} placeholder="Getränk oder Marke suchen" onPick={pick} />
              <div className={styles.quick} role="group" aria-label="Häufig gesucht">
                {quickIds.map((id) => {
                  const item = items.find((entry) => entry.id === id);
                  return item && (
                    <button key={id} type="button" aria-pressed={id === drink.id} onClick={() => pick(item)}>{item.name}</button>
                  );
                })}
              </div>
            </>
          ) : <OtherDrinkSearch className={`${styles.search} ${styles.otherSearch}`} />}
          <Sizes drink={drink} current={size.ml} onChange={(next) => {
            setMl(next);
            trackEvent("stage_size", { drink: drink.name, size: next });
          }} />
        </div>

        <div className={styles.result}>
          <div aria-live="polite">
            <p className={styles.number}>
              <b>{year && yearGrams >= 1000 ? oneDigit.format(yearGrams / 1000) : oneDigit.format(year ? Math.round(yearGrams) : size.grams)}</b>
              <span>
                {year && yearGrams >= 1000 ? "kg" : "g"} Zucker<br />
                {year ? "in einem Jahr" : `in ${volume(size.ml)}`}
                {/* On a drink page the name already stands in the heading. */}
                {(quickIds || swapped) && <>{year ? " mit " : " "}<Link href={shown.href}>{shown.name}</Link></>}
              </span>
            </p>
            <p className={styles.note}>
              {year
                ? `Jeden Tag eine Packung mit ${volume(size.ml)}: ${daysPerYear} × ${oneDigit.format(size.grams)} g.`
                : `${oneDigit.format(size.cubes)} Zuckerwürfel zu je ${gramsPerCube} g.`}
              {!year && swapped && ` Das sind ${oneDigit.format(saved)} g weniger als ${drink.name}.`}
              {!year && !swapped && limit !== null && drink.per100 > 0.5 && ` Das sind ${Math.round((size.grams / dailyGrams) * 100)} % der DGE-Orientierung für einen Tag (${dailyGrams} g).`}
            </p>
          </div>
          <Wall wall={wall} year={year} cubes={size.cubes} empty={size.cubes < 0.05 && !swapped} />
          <p className={styles.key} data-shown={overDaily}><i aria-hidden="true" /> über der DGE-Orientierung für einen Tag</p>
          <div className={styles.actions}>
            <div className={styles.bar} role="group" aria-label="Zeitraum">
              <button type="button" aria-pressed={!year} onClick={() => setYear(false)}>Eine Packung</button>
              <button type="button" aria-pressed={year} onClick={() => {
                setYear(true);
                trackEvent("stage_year", { drink: drink.name });
              }}>1 Jahr täglich</button>
            </div>
            {other && (
              <button type="button" className={styles.swap} onClick={toggleSwap}>
                <ArrowLeftRight size={18} aria-hidden="true" /> {other.name}: {oneDigit.format(other.sizes[sizeIndex].grams)} g
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Sizes({ drink, current, onChange }: { drink: StageDrink; current: number; onChange: (ml: number) => void }) {
  const labelId = useId();
  const row = useRef<HTMLDivElement>(null);

  // On phones the sizes scroll sideways: keep the chosen one in view.
  useEffect(() => {
    const chosen = row.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (row.current && chosen) row.current.scrollLeft = chosen.offsetLeft - (row.current.clientWidth - chosen.offsetWidth) / 2;
  }, [drink.id, current]);

  return (
    <div className={styles.sizes} role="group" aria-labelledby={labelId}>
      <p id={labelId}>Packungsgröße</p>
      <div className={styles.bar}>
        <div ref={row}>
          {drink.sizes.map(({ ml }) => (
            <button key={ml} type="button" aria-pressed={ml === current} onClick={() => onChange(ml)}>{volume(ml)}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Wall({ wall, year, cubes, empty }: { wall: SugarWall; year: boolean; cubes: number; empty: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const days = useRef<HTMLDivElement>(null);
  const wasYear = useRef(false);

  // The year is one wall tiled 365 times. Zooming out only changes the tile size, so the browser draws a single small image.
  useEffect(() => {
    const area = box.current;
    const field = days.current;
    if (!year || !area || !field) {
      wasYear.current = false;
      return;
    }

    const layout = () => {
      const { clientWidth: width, clientHeight: height } = area;
      const ratio = wall.width / wall.height;
      let perRow = Math.ceil(Math.sqrt((daysPerYear * width) / (height * ratio)));
      while (Math.ceil(daysPerYear / perRow) * (width / perRow / ratio) > height) perRow += 1;
      const tile = width / perRow;
      const rows = Math.ceil(daysPerYear / perRow);
      const top = height - rows * (tile / ratio);
      const lastRowEnd = (daysPerYear - (rows - 1) * perRow) * tile;
      const lastRowBottom = top + tile / ratio;
      const oneWidth = Math.min(width, height * ratio);
      return {
        from: {
          backgroundSize: `${oneWidth}px ${oneWidth / ratio}px`,
          clipPath: `polygon(0 0, ${oneWidth}px 0, ${oneWidth}px 0, ${width}px 0, ${width}px 100%, 0 100%)`,
        },
        to: {
          backgroundSize: `${tile}px ${tile / ratio}px`,
          clipPath: `polygon(0 ${top}px, ${lastRowEnd}px ${top}px, ${lastRowEnd}px ${lastRowBottom}px, ${width}px ${lastRowBottom}px, ${width}px 100%, 0 100%)`,
        },
      };
    };

    const { from, to } = layout();
    Object.assign(field.style, to);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wasYear.current && !reduced) field.animate([from, to], { duration: 1500, easing: "cubic-bezier(0.77, 0, 0.175, 1)" });
    wasYear.current = true;

    const observer = new ResizeObserver(() => Object.assign(field.style, layout().to));
    observer.observe(area);
    return () => observer.disconnect();
  }, [year, wall]);

  return (
    <div ref={box} className={styles.wall}>
      {year ? (
        <div ref={days} className={styles.days} style={{ backgroundImage: sugarWallDataUri(wall) }} role="img" aria-label={`${daysPerYear} Stapel mit je ${oneDigit.format(cubes)} Zuckerwürfeln`} />
      ) : (
        <svg
          viewBox={`0 0 ${wall.width} ${wall.height}`}
          preserveAspectRatio="xMinYMax meet"
          role="img"
          aria-label={`${oneDigit.format(cubes)} Zuckerwürfel`}
          dangerouslySetInnerHTML={{ __html: wall.markup }}
        />
      )}
      {empty && <p className={styles.empty}>Kein Zuckerwürfel</p>}
    </div>
  );
}
