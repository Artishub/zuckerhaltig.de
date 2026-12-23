"use client";

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { Search } from "lucide-react";
import styles from "./drink-search.module.css";

const oneDigit = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

type SearchItem = { id: string; name: string; searchWords: string; per100: number };

// Search field with a list of hits, usable by keyboard. The caller decides what happens with the chosen drink.
export function DrinkSearch<Item extends SearchItem>({ items, placeholder, className, onPick }: {
  items: Item[];
  placeholder: string;
  className: string;
  onPick: (item: Item) => void;
}) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const index = useMemo(() => items.map((item) => ({ item, name: normalize(item.name), text: normalize(`${item.searchWords} ${item.name}`) })), [items]);

  const results = useMemo(() => {
    const search = normalize(query);
    if (!search) return [];
    const terms = search.split(" ");
    return index
      .filter(({ text }) => terms.every((term) => text.includes(term)))
      .sort((a, b) => Number(b.name.startsWith(search)) - Number(a.name.startsWith(search)))
      .slice(0, 8)
      .map(({ item }) => item);
  }, [index, query]);

  const showList = open && query.trim() !== "";

  function select(item: Item) {
    onPick(item);
    setQuery("");
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setOpen(false);
    if (!showList || !results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive((active + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      select(results[active]);
    }
  }

  return (
    <div className={`${styles.search} ${className}`}>
      <label className={styles.field}>
        <Search size={20} aria-hidden="true" />
        <span className="sr-only">Getränk suchen</span>
        <input
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && results.length ? `${listId}-${active}` : undefined}
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
        />
      </label>
      <ul id={listId} role="listbox" aria-label="Treffer" className={styles.hits} hidden={!showList} onPointerDown={(event) => event.preventDefault()}>
        {showList && results.map((item, position) => (
          <li key={item.id} id={`${listId}-${position}`} role="option" aria-selected={position === active} onPointerMove={() => setActive(position)} onClick={() => select(item)}>
            <span>{item.name}</span>
            <span>{oneDigit.format(item.per100)} g / 100 ml</span>
          </li>
        ))}
        {showList && !results.length && <li role="option" aria-selected={false} aria-disabled="true">Kein Getränk gefunden. Such zum Beispiel nach der Marke.</li>}
      </ul>
    </div>
  );
}
