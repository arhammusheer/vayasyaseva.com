"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "@/components/i18n/link";
import { Section } from "@/components/layout/section";
import { REGION_STATE_SLUGS } from "@/content/registry/identifiers";
import { noteRateState } from "@/context/runtime";
import { useVisitorContext } from "@/context/use-context";
import { canonicalRegion } from "@/markets/index";

/**
 * /resources (owner, 22 Dec 2026): the state first, in one control, then the
 * state's own answers.
 *
 * The state comes from a shared link (#punjab), then the reader's last
 * choice, then the visitor context (docs/visitor-context.md): the state it
 * last read about, else the one it points to. A state we chose says so under
 * the field. A pick here goes back to the context (noteRateState), so the
 * footer and the other pages follow it.
 *
 * The rows are the same before and after a state is known (topic, answer,
 * note), so the page does not jump when the state arrives.
 */

export type ResourcesAnswer = { href: string; value: string; note?: string };
export type ResourcesTopic = { hub: string; label: string; about: string; count: number };
/** `order`: the topics' indexes, most searched in this state first. `near`: slugs of nearby states. `cost`: the CTC calculator can open at it. */
export type ResourcesState = { slug: string; name: string; cells: (ResourcesAnswer | "none" | "gap")[]; order: number[]; near: string[]; cost: boolean };
export type ResourcesData = { topics: ResourcesTopic[]; states: ResourcesState[]; central: (ResourcesAnswer & { label: string })[] };

const STORE = "vs-resources-state";
const isAnswer = (c: ResourcesAnswer | "none" | "gap"): c is ResourcesAnswer => typeof c === "object";
/** "Professional Tax and Labour Welfare Fund", "A, B and C". */
const listed = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

/** One field: shows the state, opens to a list to type in or click. */
function StatePicker({ states, state, guessed, onPick }: { states: ResourcesState[]; state?: ResourcesState; guessed: boolean; onPick: (slug: string) => void }) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    // A match at the start of any word: "pradesh" lists all of them, "ka" gives Karnataka.
    const hit = (s: ResourcesState) => !q || ` ${s.name.toLowerCase()}`.includes(` ${q}`);
    const near = q ? [] : (state?.near ?? []).map((n) => states.find((s) => s.slug === n)).filter((s): s is ResourcesState => !!s).slice(0, 3);
    return [
      ...(near.length ? [{ label: `Near ${state!.name}`, items: near }] : []),
      { label: near.length ? "All states" : "", items: states.filter(hit) },
    ];
  }, [query, state, states]);
  const flat = groups.flatMap((g) => g.items);

  useEffect(() => {
    if (!open) return;
    // No keyboard over the list on a phone: typing there is the reader's choice.
    if (window.matchMedia("(pointer: fine)").matches) field.current?.focus();
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };
  const show = () => {
    setQuery("");
    setActive(-1);
    setOpen(true);
  };
  const pick = (slug: string) => {
    onPick(slug);
    close();
  };
  const move = (by: number) => {
    if (!flat.length) return;
    const next = (Math.max(active, by > 0 ? -1 : 0) + by + flat.length) % flat.length;
    setActive(next);
    document.getElementById(`${id}-o${next}`)?.scrollIntoView({ block: "nearest" });
  };

  let index = -1;
  return (
    <div className="res-pick" ref={root}>
      <button
        ref={toggle}
        type="button"
        className="res-pick-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={state ? `Your state: ${state.name}. Change state` : "Select your state"}
        onClick={() => (open ? close() : show())}
      >
        <span>{state ? state.name : "Select your state"}</span>
        <span className="res-pick-change" aria-hidden="true">
          {state && "Change"}
          <ChevronDown size={20} />
        </span>
      </button>
      {(!state || guessed) && <p className="res-pick-note">{state ? "Selected automatically. If your state is different, change it here." : "Rates, slabs and due dates will be shown for your state."}</p>}
      {open && (
        <div
          className="res-pick-panel"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              close();
            }
          }}
          onBlur={(e) => {
            if (e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) setOpen(false);
          }}
        >
          <input
            ref={field}
            role="combobox"
            aria-label="Search state"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${id}-o${active}` : undefined}
            placeholder="Search state"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(e.target.value.trim() ? 0 : -1);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
              } else if (e.key === "Enter" && flat[active]) {
                e.preventDefault();
                pick(flat[active].slug);
              }
            }}
          />
          <div id={`${id}-list`} role="listbox" aria-label="States" className="res-pick-list">
            {groups.map((g) => (
              <div key={g.label} role="group" aria-label={g.label || "States"}>
                {g.label && <p aria-hidden="true">{g.label}</p>}
                <div className="res-pick-options">
                  {g.items.map((s) => {
                    const i = (index += 1);
                    return (
                      <div
                        key={s.slug}
                        id={`${id}-o${i}`}
                        role="option"
                        aria-selected={s.slug === state?.slug}
                        className={i === active ? "is-active" : undefined}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pick(s.slug)}
                      >
                        {s.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            {flat.length === 0 && <p role="status">No state with this name.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ href, label, value, note, place, calculator }: { href: string; label: string; value: string; note?: string; place?: string; calculator?: string }) {
  return (
    <li>
      <Link href={href} className="res-row">
        <span className="res-topic">
          {label}
          {place && <span className="sr-only"> in {place}</span>}
        </span>
        <span className="res-answer">
          <strong>{value}</strong>
          {note && <span>{note}</span>}
        </span>
        <ArrowRight size={20} aria-hidden="true" />
      </Link>
      {calculator && (
        <Link href={calculator} className="res-calc">
          {label} calculator
        </Link>
      )}
    </li>
  );
}

export function ResourcesGuide({ data, crumbs }: { data: ResourcesData; crumbs: React.ReactNode }) {
  const [own, setOwn] = useState<string>();
  const ctx = useVisitorContext();
  // The rows stay hidden (their space kept) until the visitor's state is read, so they appear once, in the right order. No script: globals.css never hides them.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ctx ? 0 : 500);
    return () => window.clearTimeout(t);
  }, [ctx]);
  const known = (s: string | null | undefined) => (s && data.states.some((x) => x.slug === s) ? s : undefined);

  useEffect(() => {
    const fromHash = () => known(decodeURIComponent(window.location.hash.slice(1)));
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORE);
    } catch {}
    const start = fromHash() ?? known(stored);
    // Read once on arrival: the link and the last choice live only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (start) setOwn(start);
    const onHash = () => {
      const h = fromHash();
      if (h) setOwn(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // The data is static for the page's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const guess = known(REGION_STATE_SLUGS[canonicalRegion(ctx?.region.about) ?? ""]);
  const state = data.states.find((s) => s.slug === (own ?? guess));
  const central = state?.slug === "central";
  const place = central ? "the central sphere" : state?.name;

  const choose = (slug: string) => {
    try {
      window.localStorage.setItem(STORE, slug);
    } catch {}
    window.history.replaceState(null, "", `#${slug}`);
    setOwn(slug);
    const region = Object.keys(REGION_STATE_SLUGS).find((code) => REGION_STATE_SLUGS[code] === slug);
    if (region) noteRateState(region);
  };

  const order = state?.order ?? data.topics.map((_, i) => i);
  const answered = state ? order.filter((i) => isAnswer(state.cells[i])) : order;
  // The central government has no Professional Tax, Shops Act or fund of its own, so nothing is missing there.
  const missing = (kind: "none" | "gap") => (state && !central ? order.filter((i) => state.cells[i] === kind).map((i) => data.topics[i]) : []);
  const none = missing("none");
  const gaps = missing("gap");

  return (
    <>
      <section className="res-guide site-shell" data-wait={ready ? undefined : ""}>
        {crumbs}
        <div className="res-split">
          <div className="res-ask">
            <h1>
              Labour laws <span>in {place ?? "India"}.</span>
            </h1>
            <StatePicker states={data.states} state={state} guessed={!own} onPick={choose} />
          </div>
          <div>
            <ul className="res-rows">
              {answered.map((i) => {
                const t = data.topics[i];
                const cell = state?.cells[i];
                return cell && isAnswer(cell) ? (
                  <Row key={t.hub} label={t.label} place={place} {...cell} />
                ) : (
                  <Row key={t.hub} href={t.hub} label={t.label} value={t.about} note={`${t.count} states`} />
                );
              })}
            </ul>
            {(none.length > 0 || gaps.length > 0) && (
              <p className="res-missing">
                {none.length > 0 && (
                  <>
                    {listed(none.map((t) => t.label))} not applicable in {place}.{" "}
                  </>
                )}
                {gaps.length > 0 && (
                  <>
                    {place} page for {listed(gaps.map((t) => t.label))} is not available yet.
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </section>

      <Section id="central-law" className="res-band res-central">
        <div className="res-split">
          <div>
            <h2>Same in all states.</h2>
            <p>Central labour laws, applicable to employers across India.</p>
          </div>
          <ul className="res-rows">
            {data.central.map((c) => (
              <Row key={c.href} {...c} calculator={`${c.href}#calculator`} />
            ))}
          </ul>
        </div>
      </Section>

      <Section id="ctc" className="res-band res-ctc">
        <div className="res-split">
          <h2>What is the cost of one worker{state?.cost ? ` in ${place}` : ""}?</h2>
          <div>
            <p>Salary breakup, in-hand salary, CTC and cost per day, with PF, ESI and other statutory dues.</p>
            <Link href={state?.cost ? `/ctc-calculator?state=${state.slug}` : "/ctc-calculator"} className="ctc-crew-button">
              Open CTC calculator <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="states" className="res-band res-index">
        <details>
          <summary>
            All states and topics <span aria-hidden="true">+</span>
          </summary>
          <ul>
            {data.states.map((s) => (
              <li key={s.slug}>
                <span>{s.name}</span>
                {s.cells.map(
                  (c, i) =>
                    isAnswer(c) &&
                    c.href !== data.topics[i].hub && (
                      <Link key={c.href} href={c.href}>
                        {data.topics[i].label}
                        <span className="sr-only"> in {s.name}</span>
                      </Link>
                    ),
                )}
              </li>
            ))}
          </ul>
        </details>
      </Section>
    </>
  );
}
