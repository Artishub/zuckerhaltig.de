import Link from "next/link";
import { keepUnits } from "@/lib/keep-units";

export type ArticleTableRow = {
  key: string;
  label: string;
  href?: string;
  // Length of the bar under the label, 0 to 1.
  bar?: number;
  cells: string[];
};

const linkClass = "underline decoration-ash underline-offset-4 hover:decoration-ink";

function RowLabel({ row }: { row: ArticleTableRow }) {
  if (!row.href) return row.label;
  if (row.href.startsWith("/")) return <Link href={row.href} className={linkClass}>{row.label}</Link>;
  return <a href={row.href} target="_blank" rel="noreferrer" className={linkClass}>{row.label}</a>;
}

// Table card for articles: first column with an optional bar, the first value column in bold.
export function ArticleTable({ id, title, text, caption, columns, rows, note }: {
  id: string;
  title: string;
  text?: string;
  caption: string;
  columns: string[];
  rows: ArticleTableRow[];
  note?: React.ReactNode;
}) {
  return (
    <section className="mt-8 rounded-lg border border-hair bg-mist p-5 shadow-card sm:p-6" aria-labelledby={id}>
      <h2 id={id} className="text-[1.4rem] font-[750] leading-tight tracking-[-0.02em]">{title}</h2>
      {text && <p className="mt-3 leading-7">{keepUnits(text)}</p>}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm tabular-nums">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="text-left text-sm text-slate">
              {columns.map((column, index) => (
                <th key={column} scope="col" className={index === 0 ? "py-2 pr-2 font-semibold sm:pr-3" : "py-2 pl-2 text-right font-semibold sm:pl-3"}>{keepUnits(column)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-t border-ash">
                <th scope="row" className="w-[45%] py-2.5 pr-2 sm:pr-3 text-left font-medium">
                  <RowLabel row={row} />
                  {row.bar !== undefined && (
                    <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-hair" aria-hidden="true">
                      <span className="block h-full rounded-full bg-[var(--dot)]" style={{ width: `${Math.min(row.bar, 1) * 100}%` }} />
                    </span>
                  )}
                </th>
                {row.cells.map((cell, index) => (
                  <td key={columns[index + 1]} className={`whitespace-nowrap py-2.5 pl-2 text-right sm:pl-3 ${index === 0 ? "font-semibold" : ""}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-3 text-xs leading-5 text-slate">{note}</p>}
    </section>
  );
}
