"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/components/i18n/link";
import { useVisitorContext } from "@/context/use-context";
import { REGION_ALIASES } from "@/markets/data";
import { track } from "@/lib/measurement/gateway";
import { COST_DAYS_A_MONTH, defaultSwitches, workerCost, type Charge, type ChargeId, type CostSwitches, type PayKind, type PayLine } from "@/content/worker-cost";
import type { CostState } from "@/content/worker-cost-states";

/**
 * /ctc-calculator: the state's minimum wage prefilled as Basic and VDA, pay
 * lines to add (each with a typical amount), the dues each state asks for
 * switched on with a switch each, and the cost a month, a year and a day.
 * Arithmetic: src/content/worker-cost.ts. The server HTML shows the first
 * state's answer; on load it moves to ?state= (the wage pages' link) or the
 * visitor's own state, until the reader changes something.
 */

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const toNumber = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;
const r10 = (n: number) => Math.round(n / 10) * 10;

type Suggestion = {
  id: string;
  label: string;
  kind: PayKind;
  overtime?: boolean;
  hint: string;
  /** Typical amounts on these wages (basic + VDA a month). */
  presets: (wages: number) => { label: string; amount: number }[];
};

const overtimeHours = (wages: number, hours: number) => r10((wages / COST_DAYS_A_MONTH / 8) * 2 * hours);
const share = (wages: number, pct: number) => ({ label: `${pct}%`, amount: r10((wages * pct) / 100) });

const SUGGESTIONS: Suggestion[] = [
  { id: "hra", label: "HRA", kind: "excluded", hint: "Left out of wages", presets: (w) => [share(w, 5), share(w, 10), share(w, 20)] },
  { id: "conveyance", label: "Conveyance", kind: "excluded", hint: "Left out of wages", presets: () => [500, 1000, 1600].map((a) => ({ label: inr(a), amount: a })) },
  { id: "special", label: "Special allowance", kind: "wages", hint: "Counts as wages", presets: (w) => [share(w, 5), share(w, 10), { label: inr(1000), amount: 1000 }] },
  { id: "attendance", label: "Attendance allowance", kind: "wages", hint: "Counts as wages", presets: () => [300, 500, 1000].map((a) => ({ label: inr(a), amount: a })) },
  { id: "night", label: "Night shift allowance", kind: "wages", hint: "Counts as wages", presets: () => [300, 600, 1000].map((a) => ({ label: inr(a), amount: a })) },
  { id: "washing", label: "Washing or uniform", kind: "excluded", hint: "Left out of wages", presets: () => [200, 300, 500].map((a) => ({ label: inr(a), amount: a })) },
  {
    id: "overtime",
    label: "Overtime",
    kind: "excluded",
    overtime: true,
    hint: "At twice the hourly rate; left out of wages and of leave pay",
    presets: (w) => [8, 16, 24].map((h) => ({ label: `${h} hours`, amount: overtimeHours(w, h) })),
  },
];

type Line = PayLine & { fixed?: boolean; hint?: string; suggestion?: string };

function Money({ label, value, onChange, labelledBy }: { label: string; value: number; onChange: (n: number) => void; labelledBy?: string }) {
  // The reader's own text while they type; the value itself otherwise, so a preset or a new state shows at once.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <span className="ctc-money">
      <span aria-hidden="true">₹</span>
      <input
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        inputMode="decimal"
        autoComplete="off"
        value={draft ?? String(value)}
        onFocus={(e) => {
          setDraft(String(value));
          e.target.select();
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(toNumber(e.target.value));
        }}
        onBlur={() => setDraft(null)}
      />
    </span>
  );
}

const EMPLOYER_LABELS: Record<ChargeId, string> = {
  epf: "EPF",
  esic: "ESIC",
  bonus: "Bonus",
  leave: "Leave with wages",
  holidays: "Paid holidays",
  gratuity: "Gratuity",
  lwf: "Welfare fund",
  pt: "Professional tax",
};

const BONUS_RATES = [100 / 12, 10, 15, 20];
const pct = (r: number) => (Math.abs(r - 100 / 12) < 0.001 ? "8.33%" : `${r}%`);

const noSubscribe = () => () => {};
const askedState = () => new URLSearchParams(window.location.search).get("state");

type Choice = { slug: string; zone: string; skill: string };

export function WorkerCostCalculator({ states }: { states: CostState[] }) {
  const id = useId();
  const ctx = useVisitorContext();
  // Until the reader picks: the wage page's ?state=, else the visitor's own state, else the first. The server renders the first.
  const asked = useSyncExternalStore(noSubscribe, askedState, () => null);
  const visitorRaw = ctx?.region.state?.replace(/^IN-/, "");
  const visitor = visitorRaw && (REGION_ALIASES[visitorRaw] ?? visitorRaw);
  const start = states.find((s) => s.slug === asked) ?? states.find((s) => s.region === visitor) ?? states[0];
  const [choice, setChoice] = useState<Choice | null>(null);
  const state = states.find((s) => s.slug === choice?.slug) ?? start;
  const zone = choice && state.zones.some((z) => z.id === choice.zone) ? choice.zone : state.zones[0].id;
  const skill = choice && state.skills.some((k) => k.id === choice.skill) ? choice.skill : state.skills[0].id;
  const rate = state.rates.find((r) => r.zone === zone && r.skill === skill) ?? state.rates.find((r) => r.zone === zone) ?? state.rates[0];

  // The reader's own numbers: edits to the minimum wage (until the next pick), added pay, and the switches they flipped.
  const [own, setOwn] = useState<{ basic?: number; vda?: number }>({});
  const [extras, setExtras] = useState<Line[]>([]);
  const [flipped, setFlipped] = useState<Partial<CostSwitches>>({});
  const [fresh, setFresh] = useState<string | null>(null);
  const seq = useRef(0);
  const touched = useRef(false);

  const switches: CostSwitches = { ...defaultSwitches(state.rules), ...flipped };
  const vdaLabel = state.table.vdaLabel.length <= 24 ? state.table.vdaLabel : "VDA";
  const lines: Line[] = [
    { id: "basic", label: "Basic", amount: own.basic ?? rate.basic, kind: "wages", fixed: true, hint: "Minimum wage" },
    ...(rate.vda > 0 || own.vda !== undefined ? [{ id: "vda", label: vdaLabel, amount: own.vda ?? rate.vda, kind: "wages" as const, fixed: true, hint: "Minimum wage" }] : []),
    ...extras,
  ];

  function used(firstChange: "state" | "pay" | "charge") {
    // Hold the starting state from here on, whatever the visitor context says later.
    if (!choice) setChoice({ slug: state.slug, zone, skill });
    if (touched.current) return;
    touched.current = true;
    track("cost_calc_use", { state: state.slug, first: firstChange });
  }
  function pick(next: Choice) {
    used("state");
    setChoice(next);
    setOwn({});
  }

  const r = workerCost(lines, rate.monthly, state.rules, switches);
  const wagesBase = rate.basic + rate.vda;
  const notAdded = SUGGESTIONS.filter((s) => !extras.some((l) => l.suggestion === s.id));

  const setLine = (lineId: string, patch: Partial<Line>) => {
    used("pay");
    if (lineId === "basic" || lineId === "vda") setOwn((o) => ({ ...o, [lineId]: patch.amount }));
    else setExtras((ls) => ls.map((l) => (l.id === lineId ? { ...l, ...patch } : l)));
  };
  const remove = (lineId: string) => {
    used("pay");
    setExtras((ls) => ls.filter((l) => l.id !== lineId));
  };
  const add = (s?: Suggestion) => {
    used("pay");
    seq.current += 1;
    const lineId = `${s?.id ?? "other"}-${seq.current}`;
    const amount = s ? s.presets(wagesBase)[0].amount : 0;
    setExtras((ls) => [...ls, { id: lineId, label: s?.label ?? "", amount, kind: s?.kind ?? "wages", overtime: s?.overtime, hint: s?.hint, suggestion: s?.id }]);
    setFresh(lineId);
  };
  const flip = (k: keyof CostSwitches) => {
    used("charge");
    setFlipped((f) => ({ ...f, [k]: !switches[k] }));
  };
  const setBonusRate = (b: number) => {
    used("charge");
    setFlipped((f) => ({ ...f, bonusRate: b }));
  };

  const employerNote = (c: Charge): string | undefined => {
    if (!c.due) return c.why;
    switch (c.id) {
      case "epf":
        return r.epfCapped ? "12% + 1% on the ₹25,000 ceiling" : "12%, with EDLI and admin 0.5% each";
      case "esic":
        return "3.25% of wages";
      case "bonus":
        return `${pct(switches.bonusRate)} of a year's wages, a twelfth a month`;
      case "leave":
        return "1.3 days a month: one for every 20 worked";
      case "holidays":
        return state.notes.holidays;
      case "gratuity":
        return "15 days' wages a year, due after five years";
      case "lwf":
        return state.notes.lwf;
    }
  };
  const workerNote = (c: Charge): string | undefined => {
    if (!c.due) return c.why;
    if (c.id === "esic" && c.amount === 0) return c.why;
    return { epf: "12% of wages", esic: "0.75% of wages", pt: state.notes.pt, lwf: "The worker's share" }[c.id as "epf" | "esic" | "pt" | "lwf"];
  };

  // A charge the state does not levy at all is named once under the lists, not shown as an empty row.
  const levied = (c: Charge) => (c.id === "pt" ? Boolean(state.rules.pt) : c.id === "lwf" ? Boolean(state.rules.lwf) : c.id === "holidays" ? Boolean(state.rules.holidays) : true);
  const absent = [!state.rules.pt && "professional tax", !state.rules.lwf && "regular welfare fund contribution", !state.rules.holidays && "holidays law of its own"].filter(Boolean) as string[];
  const freshLine = lines.find((l) => l.id === fresh);
  const freshSuggestion = SUGGESTIONS.find((s) => s.id === freshLine?.suggestion);

  return (
    <div className="ctc">
      <div className="ctc-inputs">
        <fieldset className="ctc-where">
          <legend className="sr-only">Whose minimum wage</legend>
          <div>
            <label htmlFor={`${id}-state`}>State</label>
            <select
              id={`${id}-state`}
              value={state.slug}
              onChange={(e) => pick({ slug: e.target.value, zone, skill })}
            >
              {states.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          {state.zones.length > 1 && (
            <div>
              <label htmlFor={`${id}-zone`}>Zone</label>
              <select
                id={`${id}-zone`}
                value={zone}
                onChange={(e) => pick({ slug: state.slug, zone: e.target.value, skill })}
              >
                {state.zones.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor={`${id}-skill`}>Skill</label>
            <select
              id={`${id}-skill`}
              value={skill}
              onChange={(e) => pick({ slug: state.slug, zone, skill: e.target.value })}
            >
              {state.skills.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <h3 className="ctc-h3" id={`${id}-pay`}>
          Pay a month
        </h3>
        <ul className="ctc-lines" aria-labelledby={`${id}-pay`}>
          {lines.map((l) => (
            <li key={l.id} className={l.id === fresh ? "is-fresh" : undefined}>
              <div className="ctc-line">
                <div className="ctc-line-name">
                  {l.suggestion || l.fixed ? (
                    <span id={`${id}-${l.id}`}>{l.label}</span>
                  ) : (
                    <input className="ctc-name-input" aria-label="Name of this pay" placeholder="Name, e.g. Shift allowance" value={l.label} onChange={(e) => setLine(l.id, { label: e.target.value })} />
                  )}
                  {l.suggestion || l.fixed ? (
                    <small>{l.hint}</small>
                  ) : (
                    <select aria-label={`How ${l.label || "this pay"} counts`} value={l.kind} onChange={(e) => setLine(l.id, { kind: e.target.value as PayKind })}>
                      <option value="wages">Counts as wages</option>
                      <option value="excluded">Left out of wages</option>
                    </select>
                  )}
                </div>
                <Money label={l.label || "Amount"} labelledBy={l.suggestion || l.fixed ? `${id}-${l.id}` : undefined} value={l.amount} onChange={(n) => setLine(l.id, { amount: n })} />
                {l.fixed ? (
                  <span className="ctc-remove-gap" aria-hidden="true" />
                ) : (
                  <button
                    type="button"
                    className="ctc-remove"
                    aria-label={`Remove ${l.label || "this line"}`}
                    onClick={() => remove(l.id)}
                  >
                    ×
                  </button>
                )}
              </div>
              {l.id === fresh && freshSuggestion && (
                <div className="ref-presets ctc-line-presets" role="group" aria-label={`Typical ${l.label}`}>
                  {freshSuggestion.presets(wagesBase).map((p) => (
                    <button key={p.label} type="button" aria-pressed={l.amount === p.amount} onClick={() => setLine(l.id, { amount: p.amount })}>
                      {p.label === inr(p.amount) ? p.label : `${p.label} · ${inr(p.amount)}`}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="ctc-add" role="group" aria-label="Add pay">
          {notAdded.map((s) => (
            <button key={s.id} type="button" onClick={() => add(s)}>
              + {s.label}
            </button>
          ))}
          <button type="button" onClick={() => add()}>
            + Other
          </button>
        </div>
        <dl className="ctc-sums">
          <div>
            <dt>Pay</dt>
            <dd>{inr(r.gross)}</dd>
          </div>
          <div>
            <dt>Wages for EPF, ESIC and bonus</dt>
            <dd>{inr(r.wages)}</dd>
          </div>
        </dl>
        {r.addedBack > 0 && <p className="ref-calc-note mt-3">{inr(r.addedBack)} of allowances count as wages: the allowances left out may not be more than half of pay.</p>}
        {r.belowMinimum && (
          <p className="ref-calc-note is-warn mt-3">
            Wages are below {state.name}&apos;s minimum of {inr(rate.monthly)}. Allowances left out of wages do not make up the difference.
          </p>
        )}

        <h3 className="ctc-h3">You pay on top</h3>
        <ul className="ctc-charges">
          {r.employer.filter(levied).map((c) => (
            <ChargeRow key={c.id} label={EMPLOYER_LABELS[c.id]} note={employerNote(c)} charge={c} onFlip={() => flip(c.id as keyof CostSwitches)}>
              {c.id === "bonus" && c.on && c.due && (
                <div className="ref-presets ctc-line-presets" role="group" aria-label="Bonus rate">
                  {BONUS_RATES.map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={Math.abs(switches.bonusRate - b) < 0.001}
                      onClick={() => setBonusRate(b)}
                    >
                      {pct(b)}
                    </button>
                  ))}
                </div>
              )}
            </ChargeRow>
          ))}
        </ul>

        <h3 className="ctc-h3">From the worker&apos;s pay</h3>
        <ul className="ctc-charges is-worker">
          {r.worker.filter(levied).map((c) => (
            <ChargeRow key={c.id} label={c.id === "pt" ? "Professional tax" : EMPLOYER_LABELS[c.id]} note={workerNote(c)} charge={c} onFlip={c.id === "pt" ? () => flip("pt") : undefined} />
          ))}
        </ul>
        {state.slug === "central" ? (
          <p className="ctc-none">Professional tax, the welfare fund and paid holidays follow the state the work is in, and are not included.</p>
        ) : (
          absent.length > 0 && <p className="ctc-none">No {absent.join(", no ")} in {state.name}.</p>
        )}
      </div>

      <div className="ctc-result" aria-live="polite">
        <p className="ctc-result-where">
          {state.skills.find((k) => k.id === skill)?.label}
          {state.zones.length > 1 ? `, ${state.zones.find((z) => z.id === zone)?.name}` : ""}, {state.place}
        </p>
        <dl className="ref-result">
          <div>
            <dt>Pay</dt>
            <dd>{inr(r.gross)}</dd>
          </div>
          <div>
            <dt>On top</dt>
            <dd>{inr(r.onTop)}</dd>
          </div>
          <div>
            <dt>Cost a month</dt>
            <dd>{rupees(r.month)}</dd>
          </div>
          <div>
            <dt>Cost a year</dt>
            <dd>{rupees(r.year)}</dd>
          </div>
          <div className="is-total">
            <dt>
              A day, per worker
              <small>the month ÷ {COST_DAYS_A_MONTH} working days</small>
            </dt>
            <dd>{inr(Math.round(r.day))}</dd>
          </div>
        </dl>
        <p className="ctc-takehome">
          Take-home <strong>{rupees(r.takeHome)}</strong> a month
        </p>
        <p className="ctc-crew">
          We supply crews at a rate per manday, with these dues paid by us.{" "}
          <Link href="/contact">Request a crew →</Link>
        </p>
        <p className="ref-calc-note">
          Minimum wage from the table &ldquo;{state.table.title}&rdquo;, in force from {state.table.from}. <Link href={state.path}>Every rate in {state.place} →</Link>
        </p>
      </div>
    </div>
  );
}

function ChargeRow({ label, note, charge, onFlip, children }: { label: string; note?: string; charge: Charge; onFlip?: () => void; children?: React.ReactNode }) {
  const id = useId();
  const off = !charge.on || !charge.due;
  return (
    <li className={off ? "is-off" : undefined}>
      <div className="ctc-charge">
        {onFlip ? (
          <input type="checkbox" role="switch" className="ctc-switch" id={id} checked={charge.on && charge.due} disabled={!charge.due} onChange={onFlip} />
        ) : (
          <span className="ctc-switch-gap" aria-hidden="true" />
        )}
        <label htmlFor={onFlip ? id : undefined} className="ctc-charge-name">
          {label}
          {note && <small>{note}</small>}
        </label>
        <span className="ctc-charge-amount">{charge.due ? inr(charge.amount) : "—"}</span>
      </div>
      {children}
    </li>
  );
}
