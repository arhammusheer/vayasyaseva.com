"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import Link from "@/components/i18n/link";
import { useVisitorContext } from "@/context/use-context";
import { REGION_ALIASES } from "@/markets/data";
import { track } from "@/lib/measurement/gateway";
import { EPF_CEILING, BONUS_CALCULATION_CEILING } from "@/content/contributions";
import {
  SCHEMES,
  defaultSettings,
  lawCounts,
  minimumPay,
  payAmounts,
  workerCost,
  type Basis,
  type Charge,
  type ChargeId,
  type CostSettings,
  type ExtraLine,
  type Nature,
  type PayComponent,
  type Scheme,
  type WorkerCost,
} from "@/content/worker-cost";
import type { CostState } from "@/content/worker-cost-states";
import { AddPicker, Amount, CountsFor, SCHEME_LABELS, rupees, type PickOption } from "./ctc-parts";

/**
 * /ctc-calculator, laid out as a worksheet and a receipt (owner's pick of
 * four mockups, 10 Dec 2026, mockups/ctc/option-a.html): the inputs on the
 * left as quiet rows, and on the right a receipt that lists the pay and each
 * due kept, ending in the cost a day. On phones the receipt follows the
 * inputs and a bar pinned to the bottom keeps the day's cost in view.
 *
 * The configurator (owner, 14 Dec 2026): each pay component is worked out
 * its own way (a month, a day, a share of basic or basic + DA, hours of
 * overtime) and carries ticks for what it counts for, set where the labour
 * codes put them; each due opens to its own options; the employer's other
 * costs and the worker's other deductions can be added. Amounts show in
 * whole rupees; the arithmetic keeps paise (src/content/worker-cost.ts).
 * The server HTML shows the first state; on load it moves to ?state= (the
 * wage pages' link) or the visitor's own state, until the reader changes
 * something.
 */

/** A day's due of a few paise a month reads "under ₹1", not "₹0". */
const due = (n: number) => (n > 0 && n < 0.5 ? "under ₹1" : rupees(n));
const two = (n: number) => Math.round(n * 100) / 100;
const listed = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

type Catalogue = { id: string; label: string; nature: Nature; basis: Basis; value: number; group: string };

const WAGES = "Counted as wages";
const LEFT_OUT = "Left out of wages";
/** Pay components and where each starts: the old presets' first amounts (10 Dec 2026). */
const PAY_CATALOGUE: Catalogue[] = [
  { id: "special", label: "Special allowance", nature: "wages", basis: "basicDa", value: 5, group: WAGES },
  { id: "attendance", label: "Attendance allowance", nature: "wages", basis: "month", value: 300, group: WAGES },
  { id: "night", label: "Night shift allowance", nature: "wages", basis: "month", value: 300, group: WAGES },
  { id: "incentive", label: "Production incentive", nature: "wages", basis: "month", value: 0, group: WAGES },
  { id: "skill", label: "Skill allowance", nature: "wages", basis: "month", value: 0, group: WAGES },
  { id: "hra", label: "HRA", nature: "excluded", basis: "basicDa", value: 5, group: LEFT_OUT },
  { id: "conveyance", label: "Conveyance", nature: "excluded", basis: "month", value: 500, group: LEFT_OUT },
  { id: "washing", label: "Washing or uniform allowance", nature: "excluded", basis: "month", value: 200, group: LEFT_OUT },
  { id: "overtime", label: "Overtime", nature: "overtime", basis: "otHours", value: 0, group: LEFT_OUT },
];

const COST_CATALOGUE: (PickOption & { per: ExtraLine["per"] })[] = [
  { id: "ec", label: "Employees' compensation insurance", hint: "For workers outside ESIC", per: "year", group: "Insurance" },
  { id: "gmc", label: "Group medical insurance", hint: "A year", per: "year", group: "Insurance" },
  { id: "gpa", label: "Personal accident insurance", hint: "A year", per: "year", group: "Insurance" },
  { id: "uniform", label: "Uniform and safety shoes", hint: "A year", per: "year", group: "At work" },
  { id: "canteen", label: "Canteen", hint: "A month", per: "month", group: "At work" },
  { id: "transport", label: "Transport", hint: "A month", per: "month", group: "At work" },
  { id: "medical", label: "Medical check-ups", hint: "A year", per: "year", group: "At work" },
];
const DEDUCTION_CATALOGUE: (PickOption & { per: ExtraLine["per"] })[] = [
  { id: "canteen", label: "Canteen", hint: "A month", per: "month" },
  { id: "advance", label: "Advance recovery", hint: "A month", per: "month" },
  { id: "room", label: "Room or hostel", hint: "A month", per: "month" },
];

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
const DAY_CHOICES = [22, 24, 25, 26, 27, 30];

const noSubscribe = () => () => {};
const askedState = () => new URLSearchParams(window.location.search).get("state");
/** The result's form while the owner compares them (14 Dec 2026): ?result=annexure or ?result=both. */
const askedResult = () => new URLSearchParams(window.location.search).get("result");

type Choice = { slug: string; zone: string; skill: string };
type Own = Partial<Pick<PayComponent, "basis" | "value">>;

export function WorkerCostCalculator({ states }: { states: CostState[] }) {
  const id = useId();
  const ctx = useVisitorContext();
  // Until the reader picks: the wage page's ?state=, else the visitor's own state, else the first. The server renders the first.
  const asked = useSyncExternalStore(noSubscribe, askedState, () => null);
  const resultForm = useSyncExternalStore(noSubscribe, askedResult, () => null);
  const visitorRaw = ctx?.region.state?.replace(/^IN-/, "");
  const visitor = visitorRaw && (REGION_ALIASES[visitorRaw] ?? visitorRaw);
  const start = states.find((s) => s.slug === asked) ?? states.find((s) => s.region === visitor) ?? states[0];
  const [choice, setChoice] = useState<Choice | null>(null);
  const state = states.find((s) => s.slug === choice?.slug) ?? start;
  const zone = choice && state.zones.some((z) => z.id === choice.zone) ? choice.zone : state.zones[0].id;
  const skill = choice && state.skills.some((k) => k.id === choice.skill) ? choice.skill : state.skills[0].id;
  const rate = state.rates.find((r) => r.zone === zone && r.skill === skill) ?? state.rates.find((r) => r.zone === zone) ?? state.rates[0];

  // The reader's own numbers: basic and DA (until the next pick), added components, settings, costs and deductions.
  const [own, setOwn] = useState<{ basic?: Own; vda?: Own }>({});
  const [extras, setExtras] = useState<PayComponent[]>([]);
  const [flipped, setFlipped] = useState<Partial<CostSettings>>({});
  const [costs, setCosts] = useState<ExtraLine[]>([]);
  const [deductions, setDeductions] = useState<ExtraLine[]>([]);
  const [openOptions, setOpenOptions] = useState<ChargeId | null>(null);
  const seq = useRef(0);
  const touched = useRef(false);
  const focusNext = useRef<string | null>(null);
  const valueRefs = useRef(new Map<string, HTMLInputElement>());
  useEffect(() => {
    // A component just added: its amount field takes the focus.
    if (!focusNext.current) return;
    valueRefs.current.get(focusNext.current)?.focus();
    focusNext.current = null;
  });

  /* eslint-disable react-hooks/set-state-in-effect -- temporary demo fill; the server HTML has none, so it waits for the client. */
  useEffect(() => {
    // While the owner compares the result's forms (14 Dec 2026): ?demo=1 fills one example. Goes with ?result=.
    if (new URLSearchParams(window.location.search).get("demo") !== "1") return;
    setExtras([
      { id: "hra-1", label: "HRA", basis: "basicDa", value: 10, nature: "excluded", counts: lawCounts("excluded") },
      { id: "attendance-2", label: "Attendance allowance", basis: "day", value: 20, nature: "wages", counts: lawCounts("wages") },
      { id: "overtime-3", label: "Overtime", basis: "otHours", value: 8, nature: "overtime", counts: lawCounts("overtime") },
    ]);
    setCosts([{ id: "costs-uniform-4", label: "Uniform and safety shoes", amount: 1800, per: "year" }]);
    setFlipped({ gratuity: true });
    seq.current = 4;
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  /** Each amount field by its line, so a line just added can take the focus. */
  const register = (lineId: string, el: HTMLInputElement | null) => {
    if (el) valueRefs.current.set(lineId, el);
    else valueRefs.current.delete(lineId);
  };

  const settings: CostSettings = { ...defaultSettings(state.rules), ...flipped };
  const days = settings.days;
  const daLabel = state.table.vdaLabel.length <= 24 ? state.table.vdaLabel : "VDA";
  const daShort = daLabel.length <= 4 ? daLabel : "DA";
  const [basicLine, vdaLine] = minimumPay(rate.basic, rate.vda, "Basic", daLabel);
  const pay: PayComponent[] = [
    { ...basicLine, ...own.basic },
    ...(rate.vda > 0 || own.vda !== undefined ? [{ ...vdaLine, ...own.vda }] : []),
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

  const r = workerCost(pay, rate.monthly, state.rules, settings, { costs, deductions });
  const amountOf = (lineId: string) => r.lines.find((l) => l.id === lineId)?.amount ?? 0;
  const addedIds = new Set(extras.map((l) => l.id.replace(/-\d+$/, "")));

  const setComponent = (lineId: string, patch: Partial<PayComponent>) => {
    used("pay");
    if (lineId === "basic" || lineId === "vda") setOwn((o) => ({ ...o, [lineId]: { ...o[lineId], ...patch } }));
    else setExtras((ls) => ls.map((l) => (l.id === lineId ? { ...l, ...patch } : l)));
  };
  /** A new basis keeps the amount: ₹1,300 a month becomes 10% of a ₹13,000 basic + DA. */
  const setBasis = (c: PayComponent, basis: Basis) => {
    const { basic, da } = payAmounts(pay, days);
    const per: Record<Basis, number> = { month: 1, day: days, basic: basic / 100, basicDa: (basic + da) / 100, otHours: ((basic + da) / days / 8) * 2 };
    const amount = amountOf(c.id);
    setComponent(c.id, { basis, value: per[basis] > 0 ? two(amount / per[basis]) : 0 });
  };
  const addComponent = ({ option, name }: { option?: PickOption; name: string }) => {
    used("pay");
    seq.current += 1;
    const known = PAY_CATALOGUE.find((c) => c.id === option?.id);
    // Pay of the reader's own: the codes count anything not on their list of exclusions as wages.
    const nature: Nature = known?.nature ?? "wages";
    const lineId = `${known?.id ?? "own"}-${seq.current}`;
    setExtras((ls) => [...ls, { id: lineId, label: known?.label ?? name, basis: known?.basis ?? "month", value: known?.value ?? 0, nature, counts: lawCounts(nature) }]);
    focusNext.current = lineId;
  };
  const removeComponent = (lineId: string) => {
    used("pay");
    setExtras((ls) => ls.filter((l) => l.id !== lineId));
  };
  const set = <K extends keyof CostSettings>(k: K, v: CostSettings[K]) => {
    used("charge");
    setFlipped((f) => ({ ...f, [k]: v }));
  };
  const flip = (k: keyof CostSettings) => set(k, !settings[k] as never);

  const addLine = (list: "costs" | "deductions", { option, name }: { option?: PickOption; name: string }) => {
    used("charge");
    seq.current += 1;
    const catalogue = list === "costs" ? COST_CATALOGUE : DEDUCTION_CATALOGUE;
    const known = catalogue.find((c) => c.id === option?.id);
    const lineId = `${list}-${known?.id ?? "own"}-${seq.current}`;
    (list === "costs" ? setCosts : setDeductions)((ls) => [...ls, { id: lineId, label: known?.label ?? name, amount: 0, per: known?.per ?? "month" }]);
    focusNext.current = lineId;
  };
  const setLine = (list: "costs" | "deductions", lineId: string, patch: Partial<ExtraLine>) => {
    used("charge");
    (list === "costs" ? setCosts : setDeductions)((ls) => ls.map((l) => (l.id === lineId ? { ...l, ...patch } : l)));
  };
  const removeLine = (list: "costs" | "deductions", lineId: string) => (list === "costs" ? setCosts : setDeductions)((ls) => ls.filter((l) => l.id !== lineId));

  const lawLeaveDays = two((days * 12) / 20);
  const employerNote = (c: Charge): string | undefined => {
    if (!c.due) return c.why;
    switch (c.id) {
      case "epf":
        return settings.epfOn === "full" && r.bases.epf.wages > EPF_CEILING ? "12% of all PF wages, EDLI and admin" : r.epfCapped ? `12% + 1% on the ₹${EPF_CEILING.toLocaleString("en-IN")} ceiling` : "12%, with EDLI and admin 0.5% each";
      case "esic":
        return "3.25% of ESIC wages";
      case "bonus": {
        const on = settings.bonusOn === "full" ? "of bonus wages" : `on ₹${BONUS_CALCULATION_CEILING.toLocaleString("en-IN")} or the minimum wage`;
        return `${pct(settings.bonusRate)} ${on}, ${settings.bonusPaid === "month" ? "paid with each month's pay" : "a twelfth set aside a month"}`;
      }
      case "leave":
        return settings.leaveDays === undefined ? `${lawLeaveDays} days a year: one for every 20 worked` : `${two(r.leaveDays)} days a year`;
      case "holidays":
        return settings.holidayDays === undefined ? state.notes.holidays : `${two(r.holidayDays)} days a year`;
      case "gratuity":
        return "15 days' wages a year, due after five years";
      case "lwf":
        return state.notes.lwf;
    }
  };
  const workerNote = (c: Charge): string | undefined => {
    if (!c.due) return c.why;
    if (c.id === "esic" && c.amount === 0) return c.why;
    return { epf: "12% of PF wages", esic: "0.75% of ESIC wages", pt: state.notes.pt, lwf: "The worker's share" }[c.id as "epf" | "esic" | "pt" | "lwf"];
  };

  // A charge the state does not levy at all is named once under the list, not shown as an empty row.
  const levied = (c: Charge) => (c.id === "pt" ? Boolean(state.rules.pt) : c.id === "lwf" ? Boolean(state.rules.lwf) : c.id === "holidays" ? Boolean(state.rules.holidays) : true);
  const absent = [!state.rules.pt && "professional tax", !state.rules.lwf && "regular welfare fund contribution", !state.rules.holidays && "holidays law of its own"].filter(Boolean) as string[];
  const kept = r.employer.filter((c) => levied(c) && c.on && c.due);
  const left = r.employer.filter((c) => levied(c) && c.due && !c.on);
  const where = [state.skills.find((k) => k.id === skill)?.label, state.name].join(", ");
  const zoneName = state.zones.length > 1 ? state.zones.find((z) => z.id === zone)?.name : undefined;

  // The wages each due is worked out on, schemes with the same wages on one line.
  const baseGroups: { schemes: Scheme[]; wages: number; addedBack: number }[] = [];
  for (const k of SCHEMES.filter((s) => s !== "leave")) {
    const b = r.bases[k];
    const same = baseGroups.find((g) => Math.abs(g.wages - b.wages) < 0.005 && Math.abs(g.addedBack - b.addedBack) < 0.005);
    if (same) same.schemes.push(k);
    else baseGroups.push({ schemes: [k], wages: b.wages, addedBack: b.addedBack });
  }
  const anyLeftOut = SCHEMES.some((k) => k !== "leave" && r.bases[k].counted < r.gross - 0.004);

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

  const basisLabels: Record<Basis, string> = { month: "₹ a month", day: "₹ a day", basic: "% of basic", basicDa: `% of basic + ${daShort}`, otHours: "hours of OT" };
  const how = (c: PayComponent): React.ReactNode => {
    const fixed = c.id === "basic" || c.id === "vda";
    if (fixed) {
      const notified = c.id === "basic" ? rate.basic : rate.vda;
      const edited = c.basis !== "month" || Math.abs(c.value - notified) > 0.004;
      if (!edited) return "Notified minimum wage";
      return (
        <>
          Minimum wage {rupees(notified)} ·{" "}
          <button type="button" className="ctc-link" onClick={() => setOwn((o) => ({ ...o, [c.id]: undefined }))}>
            Reset
          </button>
        </>
      );
    }
    switch (c.basis) {
      case "day":
        return `${rupees(c.value)} × ${days} days`;
      case "basic":
        return `${two(c.value)}% of ${rupees(r.basic)}`;
      case "basicDa":
        return `${two(c.value)}% of ${rupees(r.basic + r.da)}`;
      case "otHours":
        return `${two(c.value)} hours at twice ₹${two((r.basic + r.da) / days / 8)} an hour`;
      default:
        return undefined;
    }
  };

  const receipt = (
    <div className="ctc-receipt" ref={resultForm === "annexure" ? undefined : receiptRef} aria-live="polite">
      <p className="ctc-receipt-where">
        <strong>{where}</strong>
        {zoneName && <span>{zoneName}</span>}
      </p>
      <div className="ctc-bar" aria-hidden="true">
        <span className="is-pay" style={{ flexGrow: r.gross }} />
        {kept.map((c) => (
          <span key={c.id} className={`is-${c.id}`} style={{ flexGrow: c.amount }} />
        ))}
        {r.costs.map((c) => (
          <span key={c.id} className="is-extra" style={{ flexGrow: c.month }} />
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
        {r.costs.map((c) => (
          <div key={c.id}>
            <dt>
              <i className="is-extra" aria-hidden="true" />
              {c.label || "Other cost"}
            </dt>
            <dd>{due(c.month)}</dd>
          </div>
        ))}
      </dl>
      {left.length > 0 && <p className="ctc-receipt-left">Not added: {left.map((c) => inSentence(c.id)).join(", ")}</p>}
      <div className="ctc-receipt-month">
        <span>Cost a month</span>
        <strong>{rupees(r.month)}</strong>
        <small>{rupees(r.year)} a year</small>
      </div>
      <DayAndCrew r={r} />
    </div>
  );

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
          <div className="ctc-block-head">
            <h2 id={`${id}-pay`}>Pay a month</h2>
            <label className="ctc-days">
              <span>Days paid</span>
              <select value={days} onChange={(e) => set("days", Number(e.target.value))}>
                {DAY_CHOICES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <ul className="ctc-comps">
            {pay.map((c) => {
              const fixed = c.id === "basic" || c.id === "vda";
              const known = PAY_CATALOGUE.some((k) => c.id.startsWith(`${k.id}-`));
              const nameId = `${id}-${c.id}`;
              const explained = how(c);
              const bases: Basis[] = fixed ? ["month", "day"] : ["month", "day", "basic", "basicDa", "otHours"];
              return (
                <li key={c.id} className="ctc-comp">
                  <div className="ctc-comp-main">
                    <div className="ctc-comp-name">
                      {fixed || known ? (
                        <span id={nameId}>{c.label}</span>
                      ) : (
                        <input id={nameId} className="ctc-name" aria-label="Name of this pay" placeholder="Name of the payment" value={c.label} onChange={(e) => setComponent(c.id, { label: e.target.value })} />
                      )}
                      {explained && <small>{explained}</small>}
                    </div>
                    <div className="ctc-qty">
                      <Amount
                        label={`${c.label || "Pay"}, ${basisLabels[c.basis]}`}
                        prefix={c.basis === "month" || c.basis === "day" ? "₹" : ""}
                        value={c.value}
                        onChange={(n) => setComponent(c.id, { value: n })}
                        inputRef={(el) => register(c.id, el)}
                      />
                      <select aria-label={`How ${c.label || "this pay"} is worked out`} value={c.basis} onChange={(e) => setBasis(c, e.target.value as Basis)}>
                        {bases.map((b) => (
                          <option key={b} value={b}>
                            {basisLabels[b]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <output className="ctc-comp-amount" aria-label={`${c.label || "This pay"} a month`}>
                      {c.basis === "month" ? "" : rupees(amountOf(c.id))}
                    </output>
                    {fixed ? (
                      <span aria-hidden="true" />
                    ) : (
                      <button type="button" className="ctc-remove" aria-label={`Remove ${c.label || "this pay"}`} onClick={() => removeComponent(c.id)}>
                        ×
                      </button>
                    )}
                  </div>
                  {fixed ? <p className="ctc-counts-all">Counts for every due</p> : <CountsFor name={c.label} counts={c.counts} nature={c.nature} onChange={(counts) => setComponent(c.id, { counts })} />}
                </li>
              );
            })}
          </ul>
          <AddPicker
            button="Add a pay component"
            placeholder="Find one, or type a name"
            ownHint="Counted as wages"
            options={PAY_CATALOGUE.filter((c) => !addedIds.has(c.id)).map((c) => ({ id: c.id, label: c.label, group: c.group, hint: `${c.basis === "basicDa" ? `${c.value}% of basic + ${daShort}` : c.basis === "otHours" ? "Hours at double rate" : c.value ? `₹${c.value} a month` : "₹ a month"}` }))}
            onPick={addComponent}
          />
          <dl className="ctc-sums">
            <div>
              <dt>Pay</dt>
              <dd>{rupees(r.gross)}</dd>
            </div>
            {baseGroups.map((g) => (
              <div key={g.schemes.join()}>
                <dt>Wages for {listed(g.schemes.map((k) => (k === "bonus" || k === "gratuity" ? SCHEME_LABELS[k].toLowerCase() : SCHEME_LABELS[k])))}</dt>
                <dd>{rupees(g.wages)}</dd>
              </div>
            ))}
            <div>
              <dt>A day&apos;s pay for leave and holidays</dt>
              <dd>{rupees(r.dayPay)}</dd>
            </div>
          </dl>
          {baseGroups
            .filter((g) => g.addedBack > 0)
            .map((g) => (
              <p key={g.schemes.join()} className="ctc-note">
                {rupees(g.addedBack)} of what {listed(g.schemes.map((k) => (k === "bonus" || k === "gratuity" ? SCHEME_LABELS[k].toLowerCase() : SCHEME_LABELS[k])))} leave{g.schemes.length === 1 ? "s" : ""} out counts as wages: what is left out may not be more than half of pay.
              </p>
            ))}
          {anyLeftOut && (
            <label className="ctc-rule">
              <input type="checkbox" className="ctc-check" checked={settings.halfRule} onChange={() => flip("halfRule")} />
              <span>
                Hold each due to the half-of-pay rule
                <small>The labour codes: pay left out of wages counts as wages past half of all pay.</small>
              </span>
            </label>
          )}
          {r.belowMinimum && (
            <p className="ctc-note is-warn">
              Wages are below {state.name}&apos;s minimum of {rupees(rate.monthly)}. Allowances left out of wages do not make up the difference.
            </p>
          )}
        </section>

        <section className="ctc-block" aria-labelledby={`${id}-top`}>
          <h2 id={`${id}-top`}>You pay on top</h2>
          <ul className="ctc-dues">
            {r.employer.filter(levied).map((c) => {
              const hasOptions = c.id === "epf" || c.id === "bonus" || c.id === "leave" || c.id === "holidays";
              const isOpen = openOptions === c.id && c.on && c.due;
              return (
                <ChargeRow
                  key={c.id}
                  label={LABELS[c.id]}
                  note={employerNote(c)}
                  charge={c}
                  onFlip={() => flip(c.id as keyof CostSettings)}
                  offWord="not added"
                  options={hasOptions && c.on && c.due ? { open: isOpen, toggle: () => setOpenOptions(isOpen ? null : c.id), controls: `${id}-opt-${c.id}` } : undefined}
                >
                  {isOpen && (
                    <div className="ctc-opts" id={`${id}-opt-${c.id}`}>
                      {c.id === "epf" && (
                        <Choices
                          label="Worked out on"
                          value={settings.epfOn}
                          onChange={(v) => set("epfOn", v)}
                          options={[
                            ["ceiling", `Wages up to ₹${EPF_CEILING.toLocaleString("en-IN")}`],
                            ["full", "All PF wages"],
                          ]}
                        />
                      )}
                      {c.id === "bonus" && (
                        <>
                          <Choices label="Rate" value={String(settings.bonusRate)} onChange={(v) => set("bonusRate", Number(v))} options={BONUS_RATES.map((b) => [String(b), pct(b)])} />
                          <Choices
                            label="Worked out on"
                            value={settings.bonusOn}
                            onChange={(v) => set("bonusOn", v)}
                            options={[
                              ["code", `₹${BONUS_CALCULATION_CEILING.toLocaleString("en-IN")} or the minimum wage`],
                              ["full", "All bonus wages"],
                            ]}
                          />
                          <Choices
                            label="Paid"
                            value={settings.bonusPaid}
                            onChange={(v) => set("bonusPaid", v)}
                            options={[
                              ["year", "Once a year"],
                              ["month", "With each month's pay"],
                            ]}
                          />
                        </>
                      )}
                      {c.id === "leave" && <DaysField label="Days a year" value={r.leaveDays} law={lawLeaveDays} lawLabel="One for every 20 worked" onChange={(v) => set("leaveDays", v)} />}
                      {c.id === "holidays" && <DaysField label="Days a year" value={r.holidayDays} law={state.rules.holidays} lawLabel="The state's count" onChange={(v) => set("holidayDays", v)} />}
                    </div>
                  )}
                </ChargeRow>
              );
            })}
          </ul>
          {costs.length > 0 && (
            <ul className="ctc-extras" aria-label="Other costs">
              {costs.map((l) => (
                <ExtraRow key={l.id} line={l} onChange={(p) => setLine("costs", l.id, p)} onRemove={() => removeLine("costs", l.id)} register={register} />
              ))}
            </ul>
          )}
          <AddPicker button="Add a cost" placeholder="Insurance, uniform, canteen…" ownHint="A cost of your own" options={COST_CATALOGUE.filter((o) => !costs.some((l) => l.id.startsWith(`costs-${o.id}-`)))} onPick={(c) => addLine("costs", c)} />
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
              In-hand <b>{rupees(r.inHand)}</b>
            </span>
          </summary>
          <ul className="ctc-dues">
            {r.worker.filter(levied).map((c) => (
              <ChargeRow key={c.id} label={LABELS[c.id]} note={workerNote(c)} charge={c} onFlip={c.id === "pt" ? () => flip("pt") : undefined} offWord="not taken" />
            ))}
          </ul>
          {deductions.length > 0 && (
            <ul className="ctc-extras" aria-label="Other deductions">
              {deductions.map((l) => (
                <ExtraRow key={l.id} line={l} onChange={(p) => setLine("deductions", l.id, p)} onRemove={() => removeLine("deductions", l.id)} register={register} />
              ))}
            </ul>
          )}
          <AddPicker button="Add a deduction" placeholder="Canteen, advance…" ownHint="A deduction of your own" options={DEDUCTION_CATALOGUE.filter((o) => !deductions.some((l) => l.id.startsWith(`deductions-${o.id}-`)))} onPick={(c) => addLine("deductions", c)} />
          {r.bonusWithPay > 0 && <p className="ctc-none">In-hand includes the bonus of {rupees(r.bonusWithPay)} paid with each month&apos;s pay.</p>}
        </details>
      </div>

      <aside className="ctc-side" aria-label="What this worker costs">
        {resultForm === "annexure" ? (
          <div ref={receiptRef}>
            <Annexure r={r} where={where} zoneName={zoneName} labels={LABELS} levied={levied} />
          </div>
        ) : (
          receipt
        )}
        <p className="ctc-side-note">
          In-hand <strong>{rupees(r.inHand)}</strong> a month, after the worker&apos;s own share.
        </p>
        <p className="ctc-side-note">
          Minimum wage from the table &ldquo;{state.table.title}&rdquo;, in force from {state.table.from}. <Link href={state.path}>Every rate in {state.place}</Link>
        </p>
      </aside>

      {resultForm === "both" && (
        <div className="ctc-annexure-wide">
          <Annexure r={r} where={where} zoneName={zoneName} labels={LABELS} levied={levied} wide />
        </div>
      )}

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

function DayAndCrew({ r }: { r: WorkerCost }) {
  return (
    <>
      <p className="ctc-day">
        <strong>{rupees(r.day)}</strong>
        <span>a day, per worker</span>
      </p>
      <p className="ctc-day-note">The month over {r.days} days paid.</p>
      <div className="ctc-crew">
        <p>We supply manpower at a rate per manday, with these dues paid by us.</p>
        <Link href="/contact" className="ctc-crew-button">
          Request manpower <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

/**
 * The CTC annexure, as HR sets out a salary structure: earnings (A), the
 * employer's contributions (B), provisions (C) and other costs (D), CTC,
 * then the worker's deductions and in-hand; a month and a year.
 */
function Annexure({ r, where, zoneName, labels, levied, wide }: { r: WorkerCost; where: string; zoneName?: string; labels: Record<ChargeId, string>; levied: (c: Charge) => boolean; wide?: boolean }) {
  const [copied, setCopied] = useState(false);
  const counted = (c: Charge) => levied(c) && c.on && c.due;
  const contributions = r.employer.filter((c) => counted(c) && (c.id === "epf" || c.id === "esic" || c.id === "lwf"));
  const provisions = r.employer.filter((c) => counted(c) && (c.id === "bonus" || c.id === "gratuity" || c.id === "leave" || c.id === "holidays"));
  const deductions = r.worker.filter(counted);
  const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const B = total(contributions.map((c) => c.amount));
  const C = total(provisions.map((c) => c.amount));
  const D = total(r.costs.map((c) => c.month));
  const employerLabel = (c: Charge) => (c.id === "epf" ? "EPF, with EDLI and admin" : c.id === "lwf" ? "Welfare fund" : labels[c.id]);
  const workerLabel = (c: Charge) => (c.id === "lwf" ? "Welfare fund" : labels[c.id]);

  type Row = { label: string; month: number; kind?: "head" | "sub" | "total" | "grand" };
  const rows: Row[] = [
    { label: "Earnings", month: 0, kind: "head" },
    ...r.lines.map((l) => ({ label: l.label || "Other pay", month: l.amount })),
    { label: "Gross pay (A)", month: r.gross, kind: "sub" },
    ...(contributions.length ? [{ label: "Employer's contributions", month: 0, kind: "head" as const }, ...contributions.map((c) => ({ label: employerLabel(c), month: c.amount })), { label: "Total (B)", month: B, kind: "sub" as const }] : []),
    ...(provisions.length ? [{ label: "Provisions", month: 0, kind: "head" as const }, ...provisions.map((c) => ({ label: labels[c.id], month: c.amount })), { label: "Total (C)", month: C, kind: "sub" as const }] : []),
    ...(r.costs.length ? [{ label: "Other costs", month: 0, kind: "head" as const }, ...r.costs.map((c) => ({ label: c.label || "Other cost", month: c.month })), { label: "Total (D)", month: D, kind: "sub" as const }] : []),
    { label: `CTC (A${B ? " + B" : ""}${C ? " + C" : ""}${D ? " + D" : ""})`, month: r.month, kind: "grand" },
    { label: "Deductions", month: 0, kind: "head" },
    ...deductions.map((c) => ({ label: workerLabel(c), month: c.amount })),
    ...r.deductions.map((c) => ({ label: c.label || "Other deduction", month: c.month })),
    ...(r.bonusWithPay > 0 ? [{ label: "Add: bonus paid monthly", month: r.bonusWithPay }] : []),
    { label: "In-hand", month: r.inHand, kind: "total" },
  ];
  const copy = async () => {
    const tsv = [["", "A month", "A year"], ...rows.map((row) => (row.kind === "head" ? [row.label] : [row.label, String(Math.round(row.month)), String(Math.round(row.month * 12))]))].map((cells) => cells.join("\t")).join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className={`ctc-annexure${wide ? " is-wide" : ""}`}>
      <div className="ctc-annexure-head">
        <p className="ctc-receipt-where">
          <strong>{wide ? "CTC breakup" : where}</strong>
          <span>{wide ? where : zoneName}</span>
        </p>
        <button type="button" className="ctc-copy" onClick={copy}>
          {copied ? "Copied" : "Copy for Excel"}
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Component</span>
            </th>
            <th scope="col">A month</th>
            <th scope="col">A year</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) =>
            row.kind === "head" ? (
              <tr key={i} className="is-head">
                <th scope="colgroup" colSpan={3}>
                  {row.label}
                </th>
              </tr>
            ) : (
              <tr key={i} className={row.kind ? `is-${row.kind}` : undefined}>
                <th scope="row">{row.label}</th>
                <td>{due(row.month)}</td>
                <td>{rupees(row.month * 12)}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
      {!wide && <DayAndCrew r={r} />}
    </div>
  );
}

function Choices<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="ctc-opt">
      <span className="ctc-opt-label">{label}</span>
      <div className="ctc-choices" role="group" aria-label={label}>
        {options.map(([v, text]) => (
          <button key={v} type="button" aria-pressed={Math.abs(Number(v) - Number(value)) < 0.001 || v === value} onClick={() => onChange(v)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

function DaysField({ label, value, law, lawLabel, onChange }: { label: string; value: number; law?: number; lawLabel: string; onChange: (v: number | undefined) => void }) {
  const id = useId();
  const atLaw = law !== undefined && Math.abs(value - law) < 0.005;
  return (
    <div className="ctc-opt">
      <span className="ctc-opt-label" id={id}>
        {label}
      </span>
      <div className="ctc-opt-days">
        <Amount label={label} labelledBy={id} prefix="" value={two(value)} onChange={(n) => onChange(n)} />
        {law !== undefined &&
          (atLaw ? (
            <small>{lawLabel}</small>
          ) : (
            <button type="button" className="ctc-link" onClick={() => onChange(undefined)}>
              {lawLabel}: {two(law)}
            </button>
          ))}
      </div>
    </div>
  );
}

function ExtraRow({ line, onChange, onRemove, register }: { line: ExtraLine; onChange: (p: Partial<ExtraLine>) => void; onRemove: () => void; register: (lineId: string, el: HTMLInputElement | null) => void }) {
  return (
    <li className="ctc-extra">
      {/-own-\d+$/.test(line.id) ? <input className="ctc-name" aria-label="Name" placeholder="Name" value={line.label} onChange={(e) => onChange({ label: e.target.value })} /> : <span className="ctc-extra-name">{line.label}</span>}
      <div className="ctc-qty">
        <Amount
          label={`${line.label || "Amount"}, ${line.per === "year" ? "a year" : "a month"}`}
          value={line.amount}
          onChange={(n) => onChange({ amount: n })}
          inputRef={(el) => register(line.id, el)}
        />
        <select aria-label={`${line.label || "This line"}: a month or a year`} value={line.per} onChange={(e) => onChange({ per: e.target.value as ExtraLine["per"] })}>
          <option value="month">a month</option>
          <option value="year">a year</option>
        </select>
      </div>
      <button type="button" className="ctc-remove" aria-label={`Remove ${line.label || "this line"}`} onClick={onRemove}>
        ×
      </button>
    </li>
  );
}

function ChargeRow({
  label,
  note,
  charge,
  onFlip,
  offWord,
  options,
  children,
}: {
  label: string;
  note?: string;
  charge: Charge;
  onFlip?: () => void;
  offWord: string;
  options?: { open: boolean; toggle: () => void; controls: string };
  children?: React.ReactNode;
}) {
  const id = useId();
  const counted = charge.on && charge.due;
  return (
    <li className={counted ? undefined : "is-off"}>
      <div className="ctc-due">
        {onFlip && charge.due ? <input type="checkbox" className="ctc-check" id={id} checked={charge.on} onChange={onFlip} /> : <span aria-hidden="true" />}
        <div className="ctc-due-text">
          <label htmlFor={onFlip && charge.due ? id : undefined}>{label}</label>
          {(note || options) && (
            <small>
              {note}
              {options && (
                <>
                  {note && " · "}
                  <button type="button" className="ctc-link" aria-expanded={options.open} aria-controls={options.controls} onClick={options.toggle}>
                    {options.open ? "Done" : "Change"}
                  </button>
                </>
              )}
            </small>
          )}
        </div>
        <span className="ctc-due-amount">
          {charge.due ? due(charge.amount) : "Not due"}
          {charge.due && !charge.on && <small>{offWord}</small>}
        </span>
      </div>
      {children}
    </li>
  );
}
