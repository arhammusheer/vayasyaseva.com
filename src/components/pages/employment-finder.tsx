"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Words people search with, and what the notifications call the same work.
 * Same meaning only: a job done in every business (a driver, a helper) has no
 * entry here, and the no-match line explains how it is paid instead.
 */
const SAME_WORK: string[][] = [
  ["security", "guard", "guards", "watchman", "watchmen", "chowkidar", "watch and ward"],
  ["warehouse", "godown"],
  ["housekeeping", "cleaner", "sweeper", "sweeping", "cleaning"],
  ["restaurant", "dhaba", "eatery", "hotel"],
  ["shop", "store", "showroom", "retail"],
  ["office", "commercial establishment"],
  ["loader", "hamali", "loading"],
  ["garment", "apparel", "tailoring"],
  ["clinic", "hospital", "nursing home"],
  ["maid", "domestic worker"],
  ["garage", "automobile"],
];
const SMALL_WORDS = new Set(["and", "or", "of", "in", "the", "for", "a"]);
/** "hotels" and "hotel", "pharmacy" and "pharmacies" are one search. */
const stem = (word: string) => (word.length > 4 ? word.replace(/(ies|y|s)$/, "") : word);
const forms = (word: string) => SAME_WORK.find((g) => g.includes(word) || g.includes(stem(word))) ?? [stem(word)];
/** At the start of a word, so "shop" does not find every workshop. */
const has = (text: string, word: string) => forms(word).some((f) => ` ${text.replace(/[^\p{L}\p{N}]+/gu, " ")}`.includes(` ${f}`));

/**
 * A search box over the scheduled-employment list. The list is server
 * rendered and complete without JavaScript; this only hides the entries that
 * do not match. An entry's own kinds of work (`data-names`, one a line) come
 * first; its job rows (`data-jobs`: "watchman", "packer") only when no kind
 * of work matches, since every industry lists some of the same jobs. The
 * line under the box names the kinds of work that matched, because one entry
 * can cover eighty (22 Dec 2026: "security" on Delhi's page said nothing
 * matched).
 */
export function EmploymentFinder({ label, hint, noMatch, found, jobsOnly, first, showAll, children }: { label: string; hint: string; noMatch: string; found: string; jobsOnly: string; /** Rows on show before "Show all" (globals.css, .is-first-6). */ first?: 6; showAll?: string; children: React.ReactNode }) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  // A search looks through every row, also the ones behind "Show all".
  const [short, setShort] = useState(Boolean(first));
  const [searching, setSearching] = useState(false);

  function filter(query: string) {
    const words = query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w && !SMALL_WORDS.has(w));
    setSearching(words.length > 0);
    const items = [...(list.current?.querySelectorAll<HTMLElement>("[data-names]") ?? [])];
    const all = (text: string) => words.every((w) => has(text.toLowerCase(), w));
    const names = (el: HTMLElement) => (el.dataset.names ?? "").split("\n");
    const byName = items.filter((el) => names(el).some(all));
    const shown = !words.length ? items : byName.length ? byName : items.filter((el) => all(el.dataset.jobs ?? ""));
    for (const el of items) el.hidden = !shown.includes(el);
    if (!words.length) return setStatus("");
    if (!shown.length) return setStatus(noMatch);
    if (!byName.length) return setStatus(jobsOnly);
    const matched = [...new Set(byName.flatMap((el) => names(el).filter(all)))];
    setStatus(`${found} ${matched.slice(0, 3).join("; ")}${matched.length > 3 ? "; and others" : ""}.`);
  }

  return (
    <div className="wage-emp-finder">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="search" placeholder={hint} autoComplete="off" onChange={(e) => filter(e.target.value)} />
      <p className="wage-note" role="status" hidden={!status}>
        {status}
      </p>
      <div ref={list} className={short && !searching ? `is-first-${first}` : undefined}>
        {children}
      </div>
      {short && !searching && (
        <button type="button" className="wage-show-all" onClick={() => setShort(false)}>
          {showAll} <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
