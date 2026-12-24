"use client";

import { useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export type DailyDrink = { id: string; name: string; portion: string; sugar: number };
export type DailyLimit = { id: string; label: string; grams: number };

const gramsPerCube = 3;
const maxCubes = 70;
const numberFormat = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

// Tap the drinks of the day: every lime cube is 3 g of the daily limit, orange cubes are above it.
export function DailySugarCalculator({ drinks, limits }: { drinks: DailyDrink[]; limits: DailyLimit[] }) {
  const [limitId, setLimitId] = useState(limits[0].id);
  const [counts, setCounts] = useState<Record<string, number>>({});

  const limit = limits.find((item) => item.id === limitId) ?? limits[0];
  const total = drinks.reduce((sum, drink) => sum + drink.sugar * (counts[drink.id] ?? 0), 0);
  const difference = Math.abs(limit.grams - total);
  const over = total > limit.grams;

  const limitCubes = Math.round(limit.grams / gramsPerCube);
  const filledCubes = Math.round(total / gramsPerCube);
  const shownCubes = Math.min(Math.max(limitCubes, filledCubes), maxCubes);

  function change(drink: DailyDrink, step: number) {
    setCounts((current) => ({ ...current, [drink.id]: Math.max((current[drink.id] ?? 0) + step, 0) }));
    if (step > 0) trackEvent("daily_sugar_add", { drink: drink.name });
  }

  return (
    <section className="mt-8 overflow-hidden rounded-lg border border-hair bg-mist shadow-card" aria-labelledby="daily-sugar-title">
      <div className="bg-[radial-gradient(120%_120%_at_100%_0%,#2c5a4a_0%,#1f4539_45%,#163328_100%)] p-5 text-[#f5f8f2] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="daily-sugar-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Was hast du heute getrunken?</h2>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-[#b9d4c3]">Für</span>
            <select
              value={limitId}
              onChange={(event) => setLimitId(event.target.value)}
              className="focus-ring h-11 rounded-full border border-white/20 bg-[#163328] px-3 text-sm text-white"
            >
              {limits.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        </div>

        <div aria-live="polite">
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular-nums">
            <span className="text-6xl font-extrabold leading-none tracking-[-0.05em]">{numberFormat.format(total)} g</span>
            <span className="text-lg text-[#d1e3d7]">von höchstens {numberFormat.format(limit.grams)} g am Tag</span>
          </p>
          <p className="mt-3 min-h-7 text-lg">
            {total === 0
              ? "Tippe unten auf Plus."
              : over
                ? <strong className="text-[#ffbf80]">{numberFormat.format(difference)} g über der Obergrenze</strong>
                : <strong className="text-[#d8f36a]">Noch {numberFormat.format(difference)} g frei, auch für Süßes und Saft</strong>}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
          {Array.from({ length: shownCubes }).map((_, index) => {
            const filled = index < filledCubes;
            const aboveLimit = index >= limitCubes;
            return (
              <span
                key={index}
                className={`h-5 w-5 rounded-[5px] border transition-colors duration-150 ${
                  !filled ? "border-white/30" : aboveLimit ? "border-[#ffa04d] bg-[#ffa04d]" : "border-[#d8f36a] bg-[#d8f36a]"
                }`}
              />
            );
          })}
        </div>
        <p className="mt-3 text-sm text-[#b9d4c3]">Ein Kästchen steht für einen Zuckerwürfel mit 3 g.</p>
      </div>

      <ul className="grid sm:grid-cols-2">
        {drinks.map((drink) => {
          const count = counts[drink.id] ?? 0;
          return (
            <li key={drink.id} className="flex items-center justify-between gap-3 border-b border-ash px-5 py-3 sm:odd:border-r">
              <span className="min-w-0">
                <span className="block font-semibold leading-tight">{drink.name}</span>
                <span className="mt-0.5 block text-sm text-slate tabular-nums">{drink.portion}, {numberFormat.format(drink.sugar)} g</span>
              </span>
              <span className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => change(drink, -1)}
                  disabled={count === 0}
                  aria-label={`${drink.name} entfernen`}
                  className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-hair transition hover:border-ink disabled:opacity-35 disabled:hover:border-hair"
                >
                  <Minus size={18} aria-hidden="true" />
                </button>
                <span className="w-6 text-center font-semibold tabular-nums">{count}</span>
                <button
                  type="button"
                  onClick={() => change(drink, 1)}
                  aria-label={`${drink.name} hinzufügen`}
                  className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition hover:opacity-85 active:translate-y-px"
                >
                  <Plus size={18} aria-hidden="true" />
                </button>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
        <span className="text-slate">Getränke mit Saft zählen ganz mit, weil Zucker aus Saft als freier Zucker gilt.</span>
        <button
          type="button"
          onClick={() => setCounts({})}
          disabled={total === 0}
          className="focus-ring inline-flex h-11 items-center gap-2 rounded-md font-medium text-slate hover:text-ink disabled:opacity-40"
        >
          <RotateCcw size={15} aria-hidden="true" /> Zurücksetzen
        </button>
      </div>
    </section>
  );
}
