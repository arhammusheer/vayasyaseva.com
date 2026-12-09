"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { useVisitorContext } from "@/context/use-context";
import { REGION_ALIASES } from "@/markets/data";
import { track } from "@/lib/measurement/gateway";
import { COST_DAYS_A_MONTH, defaultSwitches, workerCost, type Charge, type ChargeId, type CostSwitches, type PayKind, type PayLine } from "@/content/worker-cost";
import type { CostState } from "@/content/worker-cost-states";

/**
 * /ctc-calculator, laid out as a worksheet and a receipt (owner's pick of
 * four mockups, 10 Dec 2026, mockups/ctc/option-a.html): the inputs on the
 * left as quiet rows, and on the right a receipt that lists the pay and each
 * due kept, ending in the cost a day. On phones the receipt follows the
 * inputs and a bar pinned to the bottom keeps the day's cost in view.
 * Amounts show in whole rupees; the arithmetic keeps paise
 * (src/content/worker-cost.ts). The server HTML shows the first state; on
 * load it moves to ?state= (the wage pages' link) or the visitor's own
 * state, until the reader changes something.
 */

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
/** A due of a few paise a month reads "under ₹1", not "₹0". */
const due = (n: number) => (n > 0 && n < 0.5 ? "under ₹1" : rupees(n));
const grouped = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const toNumber = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;
const r10 = (n: number) => Math.round(n / 10) * 10;

type Suggestion = {
  id: string;
  label: string;
  kind: PayKind;
  overtime?: boolean;
  /** Typical amounts on these wages (basic + VDA a month); the first is where a new line starts. */
  presets: (wages: number) => { label?: string; amount: number }[];
};

const share = (wages: number, pct: number) => ({ label: `${pct}%`, amount: r10((wages * pct) / 100) });
const flat = (...amounts: number[]) => () => amounts.map((amount) => ({ amount }));
/** Overtime at twice the hourly rate; 0 hours keeps the line without a cost (owner, 10 Dec 2026). */
const overtime = (wages: number, hours: number) => ({ label: `${hours} hours`, amount: r10((wages / COST_DAYS_A_MONTH / 8) * 2 * hours) });

const SUGGESTIONS: Suggestion[] = [
  { id: "hra", label: "HRA", kind: "excluded", presets: (w) => [share(w, 5), share(w, 10), share(w, 20)] },
  { id: "conveyance", label: "Conveyance", kind: "excluded", presets: flat(500, 1000, 1600) },
  { id: "special", label: "Special allowance", kind: "wages", presets: (w) => [share(w, 5), share(w, 10), { amount: 1000 }] },
  { id: "attendance", label: "Attendance allowance", kind: "wages", presets: flat(300, 500, 1000) },
  { id: "night", label: "Night shift allowance", kind: "wages", presets: flat(300, 600, 1000) },
  { id: "washing", label: "Washing or uniform", kind: "excluded", presets: flat(200, 300, 500) },
  { id: "overtime", label: "Overtime", kind: "excluded", overtime: true, presets: (w) => [0, 8, 16, 24].map((h) => overtime(w, h)) },
];

const KIND: Record<PayKind, string> = { wages: "Counts as wages", excluded: "Left out of wages" };

type Line = PayLine & { fixed?: boolean; suggestion?: string };

function Money({ label, value, onChange, labelledBy, onFocus }: { label: string; value: number; onChange: (n: number) => void; labelledBy?: string; onFocus?: () => void }) {
  // The reader's own text while they type; the grouped value otherwise, so a preset or a new state shows at once.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <label className="ctc-money">
      <span aria-hidden="true">₹</span>
      <input
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={draft ?? grouped(value)}
        onFocus={(e) => {
          setDraft(String(value));
          e.target.select();
          onFocus?.();
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          onChange(toNumber(e.target.value));
        }}
        onBlur={() => setDraft(null)}
      />
    </label>
  );
}

const LABELS: Record<ChargeId, string> = {
  epf: "EPF",
  esic: "ESIC",
  bonus: "Bonus",
  leave: "Leave with wages",
  holidays: "Paid holidays",
  gratuity: "Gratuity",
  lwf: "Welfare fund",
  pt: "Professional tax",
};
/** "gratuity", but "EPF". */
const inSentence = (id: ChargeId) => (LABELS[id] === LABELS[id].toUpperCase() ? LABELS[id] : LABELS[id].toLowerCase());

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
  // The added line whose typical amounts are showing: the one just added, or the one being edited.
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const seq = useRef(0);
  const touched = useRef(false);

  const switches: CostSwitches = { ...defaultSwitches(state.rules), ...flipped };
  const vdaLabel = state.table.vdaLabel.length <= 24 ? state.table.vdaLabel : "VDA";
  const lines: Line[] = [
    { id: "basic", label: "Basic", amount: own.basic ?? rate.basic, kind: "wages", fixed: true },
    ...(rate.vda > 0 || own.vda !== undefined ? [{ id: "vda", label: vdaLabel, amount: own.vda ?? rate.vda, kind: "wages" as const, fixed: true }] : []),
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
    setExtras((ls) => [...ls, { id: lineId, label: s?.label ?? "", amount, kind: s?.kind ?? "wages", overtime: s?.overtime, suggestion: s?.id }]);
    setOpen(lineId);
    setAdding(false);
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

  // A charge the state does not levy at all is named once under the list, not shown as an empty row.
  const levied = (c: Charge) => (c.id === "pt" ? Boolean(state.rules.pt) : c.id === "lwf" ? Boolean(state.rules.lwf) : c.id === "holidays" ? Boolean(state.rules.holidays) : true);
  const absent = [!state.rules.pt && "professional tax", !state.rules.lwf && "regular welfare fund contribution", !state.rules.holidays && "holidays law of its own"].filter(Boolean) as string[];
  const kept = r.employer.filter((c) => levied(c) && c.on && c.due);
  const left = r.employer.filter((c) => levied(c) && c.due && !c.on);
  const where = [state.skills.find((k) => k.id === skill)?.label, state.name].join(", ");
  const zoneName = state.zones.length > 1 ? state.zones.find((z) => z.id === zone)?.name : undefined;

  // Phones: the bar at the bottom carries the day's cost while the inputs are
  // on screen, and leaves when the receipt itself is, or the calculator is past.
  const rootRef = useRef<HTMLDivElement>(null);
  const receiptRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState({ calculator: false, receipt: false, passed: false });
  useEffect(() => {
    const root = rootRef.current;
    const receipt = receiptRef.current;
    if (!root || !receipt || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) =>
        setInView((v) => {
          const next = { ...v };
          for (const e of entries) {
            if (e.target !== receipt) next.calculator = e.isIntersecting;
            else {
              next.receipt = e.isIntersecting;
              // Scrolled past the receipt: the reader has the answer; the rules follow.
              next.passed = !e.isIntersecting && e.boundingClientRect.top < 0;
            }
          }
          return next;
        }),
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(root);
    io.observe(receipt);
    return () => io.disconnect();
  }, []);
  const docked = inView.calculator && !inView.receipt && !inView.passed;

  return (
    <div className="ctc" ref={rootRef}>
      <div className="ctc-ledger">
        <section className="ctc-block" aria-labelledby={`${id}-whose`}>
          <h2 id={`${id}-whose`}>Whose minimum wage</h2>
          <div className="ctc-pickers">
            <div>
              <label htmlFor={`${id}-state`}>State</label>
              <select id={`${id}-state`} value={state.slug} onChange={(e) => pick({ slug: e.target.value, zone, skill })}>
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
                <select id={`${id}-zone`} value={zone} onChange={(e) => pick({ slug: state.slug, zone: e.target.value, skill })}>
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
              <select id={`${id}-skill`} value={skill} onChange={(e) => pick({ slug: state.slug, zone, skill: e.target.value })}>
                {state.skills.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="ctc-mw">
            Minimum wage <strong>{rupees(rate.monthly)}</strong> a month, in force from {state.table.from}.
          </p>
        </section>

        <section className="ctc-block" aria-labelledby={`${id}-pay`}>
          <h2 id={`${id}-pay`}>Pay a month</h2>
          <ul className="ctc-pay">
            {lines.map((l) => {
              const suggestion = SUGGESTIONS.find((s) => s.id === l.suggestion);
              const notified = l.id === "basic" ? rate.basic : rate.vda;
              const edited = l.fixed && Math.abs(l.amount - notified) > 0.004;
              return (
                <li key={l.id}>
                  <div className="ctc-pay-row">
                    <div className="ctc-pay-name">
                      {l.fixed || suggestion ? (
                        <span id={`${id}-${l.id}`}>{l.label}</span>
                      ) : (
                        <input className="ctc-name" aria-label="Name of this pay" placeholder="Name of the payment" value={l.label} onChange={(e) => setLine(l.id, { label: e.target.value })} onFocus={() => setOpen(l.id)} />
                      )}
                      {edited ? (
                        <small>
                          Minimum wage {rupees(notified)} ·{" "}
                          <button type="button" className="ctc-link" onClick={() => setOwn((o) => ({ ...o, [l.id]: undefined }))}>
                            Reset
                          </button>
                        </small>
                      ) : (
                        suggestion && <small>{KIND[l.kind]}</small>
                      )}
                    </div>
                    <Money
                      label={l.label || "Amount"}
                      labelledBy={l.fixed || suggestion ? `${id}-${l.id}` : undefined}
                      value={l.amount}
                      onChange={(n) => setLine(l.id, { amount: n })}
                      onFocus={() => setOpen(l.fixed ? null : l.id)}
                    />
                    {l.fixed ? (
                      <span aria-hidden="true" />
                    ) : (
                      <button type="button" className="ctc-remove" aria-label={`Remove ${l.label || "this pay"}`} onClick={() => remove(l.id)}>
                        ×
                      </button>
                    )}
                  </div>
                  {open === l.id && suggestion && (
                    <div className="ctc-choices" role="group" aria-label={`Typical ${l.label}`}>
                      {suggestion.presets(wagesBase).map((p) => (
                        <button key={p.label ?? p.amount} type="button" aria-pressed={l.amount === p.amount} onClick={() => setLine(l.id, { amount: p.amount })}>
                          {p.label && <span>{p.label}</span>} {rupees(p.amount)}
                        </button>
                      ))}
                    </div>
                  )}
                  {open === l.id && !l.fixed && !suggestion && (
                    <div className="ctc-choices" role="group" aria-label={`How ${l.label || "this pay"} counts`}>
                      {(["wages", "excluded"] as const).map((k) => (
                        <button key={k} type="button" aria-pressed={l.kind === k} onClick={() => setLine(l.id, { kind: k })}>
                          {KIND[k]}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="ctc-adder">
            <button type="button" className="ctc-add" aria-expanded={adding} aria-controls={`${id}-add`} onClick={() => setAdding((a) => !a)}>
              <span aria-hidden="true">+</span> Add pay
            </button>
            {adding && (
              <ul id={`${id}-add`} className="ctc-add-list" aria-label="Pay to add">
                {notAdded.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => add(s)}>
                      {s.label} <small>{KIND[s.kind]}</small>
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={() => add()}>
                    Other <small>Name it yourself</small>
                  </button>
                </li>
              </ul>
            )}
          </div>
          <dl className="ctc-sums">
            <div>
              <dt>Pay</dt>
              <dd>{rupees(r.gross)}</dd>
            </div>
            <div>
              <dt>Wages for EPF, ESIC and bonus</dt>
              <dd>{rupees(r.wages)}</dd>
            </div>
          </dl>
          {r.addedBack > 0 && <p className="ctc-note">{rupees(r.addedBack)} of allowances count as wages: the allowances left out may not be more than half of pay.</p>}
          {r.belowMinimum && (
            <p className="ctc-note is-warn">
              Wages are below {state.name}&apos;s minimum of {rupees(rate.monthly)}. Allowances left out of wages do not make up the difference.
            </p>
          )}
        </section>

        <section className="ctc-block" aria-labelledby={`${id}-top`}>
          <h2 id={`${id}-top`}>You pay on top</h2>
          <ul className="ctc-dues">
            {r.employer.filter(levied).map((c) => (
              <ChargeRow key={c.id} label={LABELS[c.id]} note={employerNote(c)} charge={c} onFlip={() => flip(c.id as keyof CostSwitches)} offWord="not added">
                {c.id === "bonus" && c.on && c.due && (
                  <div className="ctc-choices" role="group" aria-label="Bonus rate">
                    {BONUS_RATES.map((b) => (
                      <button key={b} type="button" aria-pressed={Math.abs(switches.bonusRate - b) < 0.001} onClick={() => setBonusRate(b)}>
                        {pct(b)}
                      </button>
                    ))}
                  </div>
                )}
              </ChargeRow>
            ))}
          </ul>
          {state.slug === "central" ? (
            <p className="ctc-none">Professional tax, the welfare fund and paid holidays follow the state the work is in, and are not included.</p>
          ) : (
            absent.length > 0 && <p className="ctc-none">No {absent.join(", no ")} in {state.name}.</p>
          )}
        </section>

        <details className="ctc-worker">
          <summary>
            <span>From the worker&apos;s pay</span>
            <span>
              Take-home <b>{rupees(r.takeHome)}</b>
            </span>
          </summary>
          <ul className="ctc-dues">
            {r.worker.filter(levied).map((c) => (
              <ChargeRow key={c.id} label={LABELS[c.id]} note={workerNote(c)} charge={c} onFlip={c.id === "pt" ? () => flip("pt") : undefined} offWord="not taken" />
            ))}
          </ul>
        </details>
      </div>

      <aside className="ctc-side" aria-label="What this worker costs">
        <div className="ctc-receipt" ref={receiptRef} aria-live="polite">
          <p className="ctc-receipt-where">
            <strong>{where}</strong>
            {zoneName && <span>{zoneName}</span>}
          </p>
          <div className="ctc-bar" aria-hidden="true">
            <span className="is-pay" style={{ flexGrow: r.gross }} />
            {kept.map((c) => (
              <span key={c.id} className={`is-${c.id}`} style={{ flexGrow: c.amount }} />
            ))}
          </div>
          <dl className="ctc-receipt-lines">
            <div>
              <dt>
                <i className="is-pay" aria-hidden="true" />
                Pay
              </dt>
              <dd>{rupees(r.gross)}</dd>
            </div>
            {kept.map((c) => (
              <div key={c.id}>
                <dt>
                  <i className={`is-${c.id}`} aria-hidden="true" />
                  {LABELS[c.id]}
                </dt>
                <dd>{due(c.amount)}</dd>
              </div>
            ))}
          </dl>
          {left.length > 0 && <p className="ctc-receipt-left">Not added: {left.map((c) => inSentence(c.id)).join(", ")}</p>}
          <div className="ctc-receipt-month">
            <span>Cost a month</span>
            <strong>{rupees(r.month)}</strong>
            <small>{rupees(r.year)} a year</small>
          </div>
          <p className="ctc-day">
            <strong>{rupees(r.day)}</strong>
            <span>a day, per worker</span>
          </p>
          <p className="ctc-day-note">The month over {COST_DAYS_A_MONTH} working days.</p>
          <div className="ctc-crew">
            <p>We supply crews at a rate per manday, with these dues paid by us.</p>
            <Link href="/contact" className="ctc-crew-button">
              Request a crew <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="ctc-side-note">
          Take-home <strong>{rupees(r.takeHome)}</strong> a month, after the worker&apos;s own share.
        </p>
        <p className="ctc-side-note">
          Minimum wage from the table &ldquo;{state.table.title}&rdquo;, in force from {state.table.from}. <Link href={state.path}>Every rate in {state.place}</Link>
        </p>
      </aside>

      <div className="ctc-dock" data-hidden={!docked || undefined} aria-hidden="true">
        <p>
          <strong>{rupees(r.day)}</strong> a day
          <small>{rupees(r.month)} a month</small>
        </p>
        <button type="button" tabIndex={-1} onClick={() => receiptRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
          Breakup ↓
        </button>
      </div>
    </div>
  );
}

function ChargeRow({ label, note, charge, onFlip, offWord, children }: { label: string; note?: string; charge: Charge; onFlip?: () => void; offWord: string; children?: React.ReactNode }) {
  const id = useId();
  const counted = charge.on && charge.due;
  return (
    <li className={counted ? undefined : "is-off"}>
      <div className="ctc-due">
        {onFlip && charge.due ? <input type="checkbox" className="ctc-check" id={id} checked={charge.on} onChange={onFlip} /> : <span aria-hidden="true" />}
        <label htmlFor={onFlip && charge.due ? id : undefined}>
          {label}
          {note && <small>{note}</small>}
        </label>
        <span className="ctc-due-amount">
          {charge.due ? due(charge.amount) : "Not due"}
          {charge.due && !charge.on && <small>{offWord}</small>}
        </span>
      </div>
      {children}
    </li>
  );
}
