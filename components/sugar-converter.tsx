"use client";

import { useState } from "react";

export type SugarUnit = { id: string; label: string; short: string; grams: number };

const numberFormat = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

function parse(value: string) {
  const normalized = value.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : null;
}

// One amount in any unit, shown in all the others.
export function SugarConverter({ units }: { units: SugarUnit[] }) {
  const [amount, setAmount] = useState("35");
  const [unitId, setUnitId] = useState(units[0].id);
  const unit = units.find((item) => item.id === unitId) ?? units[0];
  const value = parse(amount);
  const grams = value === null ? null : value * unit.grams;

  return (
    <section className="mt-8 rounded-lg border border-hair bg-mist p-5 shadow-card sm:p-6" aria-labelledby="sugar-converter-title">
      <h2 id="sugar-converter-title" className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">Zuckermenge umrechnen</h2>
      <div className="mt-4 flex gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Menge</span>
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value.slice(0, 8))}
            inputMode="decimal"
            autoComplete="off"
            className="focus-ring h-14 w-full rounded-md border border-ash bg-paper px-4 text-2xl font-bold tabular-nums"
          />
        </label>
        <label>
          <span className="sr-only">Einheit</span>
          <select value={unitId} onChange={(event) => setUnitId(event.target.value)} className="focus-ring h-14 rounded-md border border-ash bg-paper px-3 font-medium">
            {units.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-live="polite">
        {units.filter((item) => item.id !== unit.id).map((item) => (
          <div key={item.id} className="flex flex-col-reverse justify-end rounded-md bg-cream px-4 py-3">
            <dt className="text-sm text-slate">{item.short}</dt>
            <dd className="text-2xl font-[750] tracking-[-0.03em] tabular-nums">{grams === null ? "?" : numberFormat.format(grams / item.grams)}</dd>
          </div>
        ))}
      </dl>
      {grams === null && <p className="mt-3 text-sm text-red-700 dark:text-red-300">Bitte gib eine Zahl ein, zum Beispiel 35 oder 12,5.</p>}
    </section>
  );
}
