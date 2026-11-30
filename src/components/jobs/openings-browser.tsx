"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { subscribe } from "@/context/runtime";

/**
 * The open jobs on /jobs (docs/job-postings.md), ordered by the visitor
 * context before paint, with place and work filters.
 *
 * Order is CSS only (src/context/css.ts), so nothing re-renders or moves
 * when the context decides: the jobs sit in groups by market inside a
 * `.ctx-j` list (the visitor's markets, then nearby ones, first), and inside
 * each group in a `.ctx-w` list (the visitor's work first, model 12). With
 * no place decided the groups step aside (display: contents), so the
 * visitor's work leads the whole list. The
 * place chips are a `.ctx-j` list too and the work chips a `.ctx-wg` list,
 * so the filters a visitor most likely wants come first. Filters only hide.
 *
 * Every job is in the server HTML (crawlable links); past LIMIT, the ones
 * further down the visitor's order fold under "Show all" after hydration.
 */
export type OpeningItem = { code: string; href: string; title: string; meta: string; market: string; role: string; group: string };
type Option = { id: string; label: string };

const LIMIT = 8;
const byOrder = (els: Element[]) =>
  els
    .map((el, i) => ({ el, i, o: Number(getComputedStyle(el).order) || 0 }))
    .sort((a, b) => a.o - b.o || a.i - b.i)
    .map((x) => x.el);

export function OpeningsBrowser({
  items,
  places,
  groups,
  labels,
}: {
  items: OpeningItem[];
  places: Option[];
  groups: Option[];
  labels: { where: string; work: string; allPlaces: string; anyWork: string; showAll: string; showFewer: string; noMatch: string };
}) {
  const [where, setWhere] = useState("all");
  const [work, setWork] = useState("all");
  const [expanded, setExpanded] = useState(false);
  /** The codes in the visitor's order (null before hydration: everything shows). */
  const [order, setOrder] = useState<string[] | null>(null);
  const list = useRef<HTMLOListElement>(null);

  const measure = useCallback(() => {
    const root = list.current;
    if (!root) return;
    // With no place decided the groups are display: contents and the jobs order as one list (globals.css).
    const flat = getComputedStyle(root.children[0] ?? root).display === "contents";
    const items = flat
      ? byOrder([...root.querySelectorAll("li[data-code]")])
      : byOrder([...root.children]).flatMap((g) => byOrder([...(g.querySelector("ul")?.children ?? [])]));
    setOrder(items.map((li) => (li as HTMLElement).dataset.code ?? ""));
  }, []);
  useLayoutEffect(() => {
    measure();
    const stop = subscribe(measure);
    return () => {
      stop();
    };
  }, [measure]);

  const matches = (i: OpeningItem) => (where === "all" || i.market === where) && (work === "all" || i.group === work);
  const shown = items.filter(matches);
  const ranked = order ? order.filter((c) => shown.some((i) => i.code === c)) : shown.map((i) => i.code);
  const folded = !expanded && ranked.length > LIMIT ? new Set(ranked.slice(LIMIT)) : new Set<string>();
  const visible = (i: OpeningItem) => matches(i) && !folded.has(i.code);
  const markets = [...new Set(items.map((i) => i.market))];

  return (
    <div className="openings-browser">
      {places.length > 1 && (
        <Chips label={labels.where} all={labels.allPlaces} value={where} onChange={setWhere} options={places} className="ctx-j" attr="data-m" />
      )}
      {groups.length > 1 && <Chips label={labels.work} all={labels.anyWork} value={work} onChange={setWork} options={groups} className="ctx-wg" attr="data-wg" />}
      <ol ref={list} className="ctx-j open-now-list">
        {markets.map((m) => (
          <li key={m || "other"} data-m={m} hidden={!items.some((i) => i.market === m && visible(i))}>
            <ul className="ctx-w">
              {items
                .filter((i) => i.market === m)
                .map((i) => (
                  <li key={i.code} data-w={i.role} data-code={i.code} hidden={!visible(i)}>
                    <NextLink href={i.href} className="open-now-link">
                      <span className="open-now-title">
                        {i.title} <ArrowUpRight size={18} aria-hidden="true" />
                      </span>
                      <span className="open-now-meta">{i.meta}</span>
                    </NextLink>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ol>
      {shown.length === 0 && <p className="openings-none">{labels.noMatch}</p>}
      {ranked.length > LIMIT && (
        <button type="button" className="openings-more" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
          {expanded ? labels.showFewer : labels.showAll} <ArrowRight size={18} aria-hidden="true" className={expanded ? "-rotate-90" : "rotate-90"} />
        </button>
      )}
    </div>
  );
}

function Chips({
  label,
  all,
  value,
  onChange,
  options,
  className,
  attr,
}: {
  label: string;
  all: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  className: string;
  attr: "data-m" | "data-wg";
}) {
  return (
    <div className="openings-filter" role="group" aria-label={label}>
      <span className="openings-filter-label">{label}</span>
      <ul className={className}>
        <li className="openings-chip-all">
          <button type="button" className="openings-chip" aria-pressed={value === "all"} onClick={() => onChange("all")}>
            {all}
          </button>
        </li>
        {options.map((o) => (
          <li key={o.id} {...{ [attr]: o.id }}>
            <button type="button" className="openings-chip" aria-pressed={value === o.id} onClick={() => onChange(value === o.id ? "all" : o.id)}>
              {o.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
