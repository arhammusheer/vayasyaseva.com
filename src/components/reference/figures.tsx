import { haryanaLwf } from "@/content/contributions";
import { hoursLabel, seDaySegments } from "@/content/se/logic";
import type { SeWorkingDay } from "@/content/se/types";

/**
 * Each reference page's signature figure: how that scheme works, drawn to
 * scale. Server-rendered and complete at rest; the numbers come from
 * src/content/contributions.ts or the cited documents.
 */

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

/** EPF: 25% of PF wages, split by who pays and where it goes. Widths are the percentages. */
export function EpfSplit() {
  const parts = [
    { key: "worker", pct: 12, label: "12%", who: "Worker", where: "to the worker's EPF account" },
    { key: "epf", pct: 3.67, label: "3.67%", who: "Employer", where: "to the worker's EPF account" },
    { key: "eps", pct: 8.33, label: "8.33%", who: "Employer", where: "to the pension fund (EPS)" },
    { key: "edli", pct: 0.5, label: "0.5%", who: "Employer", where: "EDLI insurance" },
    { key: "admin", pct: 0.5, label: "0.5%", who: "Employer", where: "admin charges" },
  ];
  return (
    <figure className="ref-figure">
      <div className="epf-split" role="img" aria-label="Of 25% of PF wages: the worker pays 12% to EPF; the employer pays 3.67% to EPF, 8.33% to the pension fund, 0.5% for EDLI and 0.5% admin charges.">
        {parts.map((p) => (
          <span key={p.key} className={`is-${p.key}`} style={{ flexGrow: p.pct, flexBasis: 0 }}>
            {p.pct >= 3 ? p.label : ""}
          </span>
        ))}
      </div>
      <div className="epf-brace" aria-hidden="true" style={{ gridTemplateColumns: "12fr 13fr" }}>
        <div>Worker: 12%</div>
        <div style={{ marginLeft: 4 }}>Employer: 13%</div>
      </div>
      <div className="epf-legend">
        {parts.map((p) => (
          <div key={p.key} className={`is-${p.key}`}>
            <i aria-hidden="true" />
            <strong>{p.label}</strong>
            <span>
              {p.who}, {p.where}
            </span>
          </div>
        ))}
      </div>
      <figcaption>Of PF wages up to ₹25,000 a month. A worker outside the pension scheme has the employer&apos;s whole 12% in EPF.</figcaption>
    </figure>
  );
}

const PERIOD_MONTHS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

/** ESIC: a worker raised above ₹21,000 in July stays covered to 30 September, then leaves. */
export function EsicPeriods() {
  const state = (i: number) => (i < 3 ? "is-on" : i < 6 ? "is-gold" : "");
  const wage = (i: number) => (i < 3 ? "₹19,500" : "₹22,000");
  return (
    <figure className="ref-figure">
      <div className="ref-months" role="img" aria-label="A worker on ₹19,500 from April to June is covered. Raised to ₹22,000 in July, they stay covered until 30 September, the end of the contribution period, and are not covered from October.">
        {PERIOD_MONTHS.map((m, i) => (
          <div key={m}>
            {/* Labelled where the wage changes (April, July); twelve labels collide on a phone. */}
            <span className="val">{i === 0 || i === 3 ? wage(i) : "\u00a0"}</span>
            <div className={`bar ${state(i)}`} style={{ height: 72 }} />
            <span className="mon">{m}</span>
          </div>
        ))}
      </div>
      <div className="ref-periods">
        <div>
          <strong>1 April to 30 September</strong>
          <span>Covered for the whole period: wages were within ₹21,000 when it began.</span>
        </div>
        <div>
          <strong>1 October to 31 March</strong>
          <span>Not covered: wages were above ₹21,000 when it began.</span>
        </div>
      </div>
      <div className="ref-legend">
        <span><i style={{ background: "var(--neutral-800)" }} />Within the limit, covered</span>
        <span><i style={{ background: "var(--gold-500)" }} />Above it, still covered to the period&apos;s end</span>
        <span><i style={{ background: "var(--neutral-300)" }} />Not covered</span>
      </div>
      <figcaption>One worker&apos;s year. Coverage is decided at the start of each contribution period, so an increment does not end it mid-period.</figcaption>
    </figure>
  );
}

const FY_MONTHS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

/** Karnataka PT: ₹200 a month and ₹300 in February, ₹2,500 a year, the Constitution's limit. */
export function KarnatakaPtYear() {
  return (
    <figure className="ref-figure">
      <div className="ref-months" style={{ alignItems: "end" }} role="img" aria-label="₹200 in each month from April to January and in March, ₹300 in February: ₹2,500 in the year.">
        {FY_MONTHS.map((m) => {
          const feb = m === "Feb";
          return (
            <div key={m}>
              <span className="val">{feb ? "₹300" : "₹200"}</span>
              <div className={`bar ${feb ? "is-gold" : "is-on"}`} style={{ height: feb ? 96 : 64 }} />
              <span className="mon">{m}</span>
            </div>
          );
        })}
      </div>
      <div className="ref-split-amount">
        <div>
          <strong>11 × ₹200</strong>
          <span>April to January, and March</span>
        </div>
        <span className="op" aria-hidden="true">+</span>
        <div>
          <strong>₹300</strong>
          <span>February</span>
        </div>
        <span className="op" aria-hidden="true">=</span>
        <div className="is-gold">
          <strong>₹2,500</strong>
          <span>the most Article 276(2) allows a year</span>
        </div>
      </div>
      <figcaption>For a worker earning ₹25,000 or more every month of the financial year. In a month below ₹25,000, nothing is due.</figcaption>
    </figure>
  );
}

/**
 * Steps on a ruled track: when, then what, then one line. Read across on wide
 * screens, down on phones; the gold step is the one done most often.
 */
export function DatedSteps({ steps, keyStep, label }: { steps: { when: string; what: string; detail: string }[]; keyStep?: number; label: string }) {
  return (
    <ol className="ref-steps" aria-label={label}>
      {steps.map((st, i) => (
        <li key={st.what} className={i === keyStep ? "is-key" : undefined}>
          <span className="n" aria-hidden="true">
            {i + 1}
          </span>
          <p className="when">{st.when}</p>
          <p className="what">{st.what}</p>
          <p className="detail">{st.detail}</p>
        </li>
      ))}
    </ol>
  );
}

/** Haryana LWF: the worker's 0.2% rises to the ₹35 cap at ₹17,500; the employer pays twice. */
export function HaryanaCurve({ minimumWage }: { minimumWage: number }) {
  const W = 720, H = 300, L = 48, R = 24, T = 16, B = 40;
  const maxWage = 30000, maxY = 80;
  const x = (w: number) => L + (w / maxWage) * (W - L - R);
  const y = (v: number) => T + (1 - v / maxY) * (H - T - B);
  const cap = 17500;
  const at = haryanaLwf(minimumWage);
  const worker = `M${x(0)},${y(0)} L${x(cap)},${y(35)} L${x(maxWage)},${y(35)}`;
  const employer = `M${x(0)},${y(0)} L${x(cap)},${y(70)} L${x(maxWage)},${y(70)}`;
  return (
    <figure className="ref-figure ref-curve">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Each month the worker pays 0.2% of wages, rising to the ₹35 cap at ₹17,500; the employer pays twice, up to ₹70. On the minimum wage of ${inr(minimumWage)} the worker pays ${inr(at.worker)}.`}>
        <g className="grid">
          {[0, 20, 40, 60, 80].map((v) => (
            <line key={v} x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
          ))}
        </g>
        {[0, 20, 40, 60, 80].map((v) => (
          <text key={v} x={L - 10} y={y(v) + 4} textAnchor="end">₹{v}</text>
        ))}
        {[0, 10000, 17500, 20000, 30000].map((w) => (
          <text key={w} x={x(w)} y={H - 14} textAnchor="middle" className={w === cap ? "label-strong" : w === 10000 || w === 20000 ? "tick-minor" : undefined}>
            {w === 0 ? "₹0" : `₹${w.toLocaleString("en-IN")}`}
          </text>
        ))}
        <line className="axis-line" x1={L} x2={W - R} y1={y(0)} y2={y(0)} />
        <line className="cap-line" x1={x(cap)} x2={x(cap)} y1={y(80)} y2={y(0)} />
        <path className="curve-employer" d={employer} />
        <path className="curve" d={worker} />
        <text x={x(maxWage) - 4} y={y(70) - 10} textAnchor="end" className="label-strong">Employer, up to ₹70</text>
        <text x={x(maxWage) - 4} y={y(35) - 10} textAnchor="end" className="label-strong">Worker, up to ₹35</text>
        <circle className="mark" cx={x(minimumWage)} cy={y(at.worker)} r={6} />
        <text x={x(minimumWage) + 12} y={y(at.worker) + 24} textAnchor="start">
          Minimum wage {inr(minimumWage)}: {inr(at.worker)}
        </text>
      </svg>
      <figcaption>Each month, by monthly wage. Above ₹17,500 the shares stop rising. The cap is indexed to the consumer price index every 1 January: ₹34 in 2025, ₹35 from 2026.</figcaption>
    </figure>
  );
}

/** Delhi LWF: the two half-years, when workers are counted and when the money is due. */
export function DelhiHalves() {
  const halves = [
    { name: "January to June", count: "30 June", pay: "before 15 July" },
    { name: "July to December", count: "31 December", pay: "before 15 January" },
  ];
  return (
    <figure className="ref-figure">
      <div className="ref-halves">
        {halves.map((h) => (
          <div key={h.name}>
            <h3>{h.name}</h3>
            <ol>
              <li>
                <b>{h.count}</b>
                <span>Count every worker on the register</span>
              </li>
              <li>
                <b>{h.pay.replace("before ", "By ")}</b>
                <span>Deposit both shares, {h.pay}</span>
              </li>
            </ol>
          </div>
        ))}
      </div>
      <div className="ref-split-amount is-wide">
        <div>
          <strong>₹0.75</strong>
          <span>from each worker</span>
        </div>
        <span className="op" aria-hidden="true">+</span>
        <div className="is-gold">
          <strong>₹2.25</strong>
          <span>from you, the employer</span>
        </div>
        <span className="op" aria-hidden="true">+</span>
        <div>
          <strong>₹1.50</strong>
          <span>from the Government of Delhi</span>
        </div>
      </div>
      <figcaption>Fixed amounts for each worker, each half-year, whatever the wage. You deposit the first two; the government pays its own.</figcaption>
    </figure>
  );
}

/** Statutory bonus: earned over the accounting year, paid within the eight months after it. */
export function BonusCalendar() {
  const earn = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  const pay = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  return (
    <figure className="ref-figure">
      <div className="bonus-cal" role="img" aria-label="Bonus is earned on wages from April to March, and paid within the next eight months, from April to the end of November.">
        <div className="bonus-cal-row" style={{ gridTemplateColumns: `repeat(${earn.length + pay.length}, minmax(0, 1fr))` }}>
          {earn.map((m, i) => (
            <div key={`e${i}`} className="is-earn">
              <span className="mon">
                {m[0]}
                <span className="mon-rest">{m.slice(1)}</span>
              </span>
            </div>
          ))}
          {pay.map((m, i) => (
            <div key={`p${i}`} className={i === pay.length - 1 ? "is-pay is-due" : "is-pay"}>
              <span className="mon">
                {m[0]}
                <span className="mon-rest">{m.slice(1)}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="bonus-cal-spans" style={{ gridTemplateColumns: "12fr 8fr" }}>
          <div>
            <strong>Earned</strong>
            <span>on wages for the accounting year, April to March</span>
          </div>
          <div>
            <strong>Paid by 30 November</strong>
            <span>within eight months of the year&apos;s end</span>
          </div>
        </div>
      </div>
      <figcaption>The bonus for the year that ended on 31 March 2026 is due by 30 November 2026. A Diwali bonus paid in October can be counted towards it.</figcaption>
    </figure>
  );
}

/**
 * Gratuity: what a worker on the given wage has earned by each year of
 * service. Fixed-term workers can take it from year one; regular workers
 * only from year five, the bars before that drawn empty.
 */
export function GratuityStairs({ wage, label }: { wage: number; label: string }) {
  const years = Array.from({ length: 10 }, (_, i) => i + 1);
  const amount = (y: number) => Math.round((wage / 26) * 15 * y * 100) / 100;
  const max = amount(10);
  return (
    <figure className="ref-figure">
      <div className="grat-stairs" role="img" aria-label={`Gratuity on ${inr(wage)} a month by years of service, from ${inr(amount(1))} after one year to ${inr(max)} after ten. Fixed-term workers can receive it from year one; regular workers from year five.`}>
        {years.map((y) => (
          <div key={y} className={y < 5 ? "is-fixed" : "is-all"}>
            <span className="val">{inr(Math.round(amount(y)))}</span>
            <div className="bar" style={{ height: `${Math.max((amount(y) / max) * 180, 6)}px` }} />
            <span className="yr">{y}</span>
          </div>
        ))}
      </div>
      <div className="grat-spans" style={{ gridTemplateColumns: "4fr 6fr" }}>
        <div>
          <strong>Years 1 to 4</strong>
          <span>fixed-term workers only, and on death or disablement</span>
        </div>
        <div>
          <strong>From year 5</strong>
          <span>every worker, on any exit</span>
        </div>
      </div>
      <figcaption>Years of service, on {label} of {inr(wage)} a month. Each year adds the same 15 days&apos; wages; a part year over six months counts as a full year. The ceiling of ₹20 lakh is far above these amounts.</figcaption>
    </figure>
  );
}

/** A salary band's label: "Up to ₹15,000", "₹15,001 to ₹20,000", "Above ₹20,000". */
export function ptBandLabel(slab: { from: number; to?: number }, isFirst: boolean) {
  if (isFirst && slab.from <= 1 && slab.to !== undefined) return `Up to ${inr(slab.to)}`;
  if (slab.to === undefined) return `${inr(slab.from)} or more`;
  return `${inr(slab.from)} to ${inr(slab.to)}`;
}

/** A half-year band as monthly pay, "₹3,500 to ₹5,000 a month": people know their month, not their half-year (22 Dec 2026). */
const ptMonthLabel = (slab: { from: number; to?: number }, isFirst: boolean) =>
  `${ptBandLabel({ from: Math.round(slab.from / 6), to: slab.to === undefined ? undefined : Math.round(slab.to / 6) }, isFirst)} a month`;

const PT_CAPTION = {
  monthly: "Monthly salary slab, and the PT deducted per month.",
  annual: "Yearly salary slab, and the PT for the year.",
  "half-yearly": "Half-yearly income slab, and the PT for the half-year.",
} as const;

const PT_UNIT = { monthly: "a month", annual: "a year", "half-yearly": "a half-year" } as const;

/**
 * Professional tax: the state's bands as a ladder, one row per salary band
 * with the tax beside it, drawn to scale (one ladder per gender where the
 * Schedule splits them). Server-rendered from the state's own slabs.
 */
export function PtLadder({
  name,
  frame,
  slabs,
  february,
  note,
  places,
}: {
  name: string;
  frame: "monthly" | "annual" | "half-yearly";
  slabs: { from: number; to?: number; tax: number; gender?: "men" | "women" }[];
  february?: { month: string; tax: number; whenTax: number };
  note?: string;
  /** Local bodies with their own rates, drawn after the state's bands (Tamil Nadu: Chennai). */
  places?: { rest: string; own: { name: string; slabs: { from: number; to?: number; tax: number }[] }[] };
}) {
  const groups = places
    ? [{ label: places.rest, rows: slabs }, ...places.own.map((p) => ({ label: p.name, rows: p.slabs }))]
    : slabs.some((s) => s.gender)
    ? (["men", "women"] as const).map((g) => ({ label: g === "men" ? "Men" : "Women", rows: slabs.filter((s) => s.gender === g) }))
    : [{ label: "", rows: slabs }];
  const max = Math.max(...groups.flatMap((g) => g.rows).map((s) => s.tax), 1);
  const unit = PT_UNIT[frame];
  const summary = groups
    .map((g) => `${g.label ? `${g.label}: ` : ""}${g.rows.map((s, i) => `${ptBandLabel(s, i === 0)}, ${s.tax ? inr(s.tax) : "nothing"}`).join("; ")}`)
    .join(". ");
  return (
    <figure className="ref-figure">
      {groups.map((g) => (
        <div key={g.label || "all"} className="pt-ladder-group">
          {g.label && <p className="pt-ladder-title">{g.label}</p>}
          <div className="pt-ladder" role="img" aria-label={`Professional tax in ${name} by salary ${unit}: ${summary}.`}>
            {g.rows.map((s, i) => (
              <div key={`${s.from}-${s.to ?? "up"}`} className={s.tax === 0 ? "is-nil" : s.tax === max ? "is-top" : undefined}>
                <span className="band">
                  {ptBandLabel(s, i === 0)}
                  {frame === "half-yearly" && <span className="band-month">{ptMonthLabel(s, i === 0)}</span>}
                </span>
                <span className="track" aria-hidden="true">
                  <span className="bar" style={{ width: `${Math.max((s.tax / max) * 100, s.tax ? 4 : 0)}%` }} />
                </span>
                <span className="tax">{s.tax ? inr(s.tax) : "Nil"}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <figcaption>
        {PT_CAPTION[frame]}
        {february ? ` On the ${inr(february.whenTax)} band, ${february.month} is ${inr(february.tax)}, which brings the year to ${inr(february.whenTax * 11 + february.tax)}.` : ""}
        {note ? ` ${note}` : ""}
      </figcaption>
    </figure>
  );
}

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * The year's public holidays by month, drawn to scale: one column a month,
 * its height the number of public holidays in it. Restricted and bank-only
 * days are left out of the count.
 */
export function HolidayYear({ name, year, dates }: { name: string; year: number; dates: string[] }) {
  const counts = MONTH_SHORT.map((_, m) => dates.filter((d) => Number(d.slice(5, 7)) === m + 1).length);
  const max = Math.max(...counts, 1);
  const busiest = counts.indexOf(max);
  return (
    <figure className="ref-figure">
      <div className="ref-months" style={{ alignItems: "end" }} role="img" aria-label={`Public holidays in ${name} in ${year} by month: ${MONTH_SHORT.map((m, i) => `${m} ${counts[i]}`).join(", ")}; ${dates.length} in all.`}>
        {MONTH_SHORT.map((m, i) => (
          <div key={m}>
            <span className="val">{counts[i] || ""}</span>
            <div className={`bar ${i === busiest ? "is-gold" : counts[i] ? "is-on" : ""}`} style={{ height: counts[i] ? (counts[i] / max) * 96 : 2 }} />
            <span className="mon">{m}</span>
          </div>
        ))}
      </div>
      <figcaption>
        {dates.length} public holidays in {year}. {MONTH_LONG[busiest]} has the most, {max}.
      </figcaption>
    </figure>
  );
}

/**
 * The factory year's holidays as the Act builds them: the fixed national
 * days, then the festival days the employer or the Inspector chooses.
 */
export function HolidayMix({ national, festival, compulsory }: { national: number; festival: number; compulsory: string[] }) {
  return (
    <figure className="ref-figure">
      <div className="ref-split-amount">
        <div>
          <strong>{national}</strong>
          <span>{compulsory.length ? compulsory.join(", ") : "national holidays"}</span>
        </div>
        {festival > 0 && (
          <>
            <span className="op" aria-hidden="true">+</span>
            <div>
              <strong>{festival}</strong>
              <span>festival holidays, chosen each year</span>
            </div>
          </>
        )}
        <span className="op" aria-hidden="true">=</span>
        <div className="is-gold">
          <strong>{national + festival}</strong>
          <span>paid holidays a year</span>
        </div>
      </div>
    </figure>
  );
}

/**
 * A fixed-amount Labour Welfare Fund's year: the deposit for one worker
 * (worker and employer together) in each month it falls due, January to
 * December.
 */
const EACH_PERIOD = { month: "per month", "half-year": "per half-year", year: "per year" } as const;

export function LwfYear({
  name,
  period,
  dueMonths,
  worker,
  employer,
  aboveMinimum,
}: {
  name: string;
  period: "month" | "half-year" | "year";
  dueMonths: number[];
  worker: number;
  employer: number;
  /** Where the employer's share has a floor (Madhya Pradesh): the headcount up to which the floor applies. */
  aboveMinimum?: number;
}) {
  const share = worker + employer;
  const due = new Set(dueMonths);
  const year = share * { month: 12, "half-year": 2, year: 1 }[period];
  // Punjab and Chandigarh work the shares out monthly but deposit twice a year: the bars are the deposits (22 Dec 2026).
  const deposit = year / due.size;
  // A yearly amount with two due dates and no split in the rules (Odisha): mark the dates, name no amount on either.
  const unsplit = period === "year" && due.size > 1;
  const label = (m: number) => (due.has(m) && !unsplit ? inr(deposit) : "");
  const perWorker = aboveMinimum ? `per employee (units above ${aboveMinimum} employees)` : "per employee";
  const caption = unsplit
    ? `${inr(year)} per year ${perWorker}. The Rules give two due dates but not the amount for each.`
    : due.size === 1
      ? `${inr(year)} per year ${perWorker}.`
      : `${inr(year)} per year ${perWorker}, in two deposits of ${inr(deposit)}.`;
  return (
    <figure className="ref-figure">
      <div className="ref-months" style={{ alignItems: "end" }} role="img" aria-label={`Labour Welfare Fund in ${name}: ${inr(year)} in the year ${perWorker}, due in ${MONTH_LONG.filter((_, i) => due.has(i + 1)).join(" and ")}.`}>
        {MONTH_SHORT.map((m, i) => (
          <div key={m}>
            <span className="val">{label(i + 1)}</span>
            <div className={`bar ${due.has(i + 1) ? "is-gold" : ""}`} style={{ height: due.has(i + 1) ? 64 : 2 }} />
            <span className="mon">{m}</span>
          </div>
        ))}
      </div>
      <div className="ref-split-amount">
        <div>
          <strong>{inr(worker)}</strong>
          <span>employee contribution</span>
        </div>
        <span className="op" aria-hidden="true">+</span>
        <div>
          <strong>{inr(employer)}</strong>
          <span>employer contribution</span>
        </div>
        <span className="op" aria-hidden="true">=</span>
        <div className="is-gold">
          <strong>{inr(share)}</strong>
          <span>
            {EACH_PERIOD[period]}, {perWorker}
          </span>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/**
 * Shops and Establishments (/shops-and-establishments/<state>): the longest
 * ordinary day the Act allows, drawn to scale on an hour axis: work in
 * stretches no longer than the Act allows before a rest, the rest interval,
 * and what is left of the spread-over. The week, overtime and weekly
 * holiday sit underneath.
 */
export function SeWorkingDayFigure({ name, day }: { name: string; day: SeWorkingDay }) {
  const { segments, span } = seDaySegments(day);
  const pct = (h: number) => `${(h / span) * 100}%`;
  const ticks = Array.from({ length: Math.floor(span) + 1 }, (_, i) => i);
  const label = (s: (typeof segments)[number]) => (s.kind === "work" ? `${hoursLabel(s.hours)} work` : s.kind === "rest" ? `${hoursLabel(s.hours)} rest` : "spread-over");
  const summary = `${segments.map(label).join(", ")}${day.spreadOverHours ? `, within ${hoursLabel(day.spreadOverHours)} from start to finish` : ""}`;
  return (
    <figure className="ref-figure">
      <div className="se-day" role="img" aria-label={`The longest ordinary working day in ${name}: ${summary}. ${day.weeklyHours} hours a week.`}>
        {segments.map((s) => (
          <span key={`${s.kind}-${s.from}`} className={`is-${s.kind}`} style={{ left: pct(s.from), width: pct(s.hours) }}>
            {s.kind !== "spread" && s.hours / span >= 0.08 && <b>{hoursLabel(s.hours)}</b>}
          </span>
        ))}
      </div>
      <div className="se-day-axis ref-axis" aria-hidden="true">
        {ticks.map((t) => (
          <span key={t} style={{ left: pct(t) }}>
            {t === 0 ? "Start" : `${t}h`}
          </span>
        ))}
      </div>
      <dl className="se-day-facts">
        <div>
          <dt>A week</dt>
          <dd>{day.weeklyHours} hours</dd>
        </div>
        <div>
          <dt>Overtime</dt>
          <dd>
            {day.overtime}
            {day.overtimeCap ? <span>Up to {day.overtimeCap}</span> : null}
          </dd>
        </div>
        <div>
          <dt>Weekly holiday</dt>
          <dd>{day.weeklyHoliday}</dd>
        </div>
      </dl>
      <figcaption>
        Gold is working time, dark the rest interval
        {day.spreadOverHours ? `, and the pale end what is left of the ${hoursLabel(day.spreadOverHours)} the day may spread over from start to finish` : ""}. For adult workers.
      </figcaption>
    </figure>
  );
}

/**
 * Shops and Establishments hub: the smallest headcount at which each state
 * asks a business to register, as a bar to scale ("Any size" at zero).
 */
export function SeThresholds({ rows }: { rows: { name: string; from: number }[] }) {
  const max = Math.max(...rows.map((r) => r.from), 10);
  const label = (n: number) => (n <= 1 ? "Any size" : `${n} or more`);
  return (
    <figure className="ref-figure">
      <div className="pt-ladder se-thresholds" role="img" aria-label={`Registration starts at: ${rows.map((r) => `${r.name}, ${label(r.from)}`).join("; ")}.`}>
        {rows.map((r) => (
          <div key={r.name} className={r.from <= 1 ? "is-top" : undefined}>
            <span className="band">{r.name}</span>
            <span className="track" aria-hidden="true">
              <span className="bar" style={{ width: `${Math.max((r.from / max) * 100, 2)}%` }} />
            </span>
            <span className="tax">{label(r.from)}</span>
          </div>
        ))}
      </div>
      <figcaption>Workers employed at the shop or office, as each Act counts them. Below the line, some states ask for an intimation instead, or nothing; the state&apos;s page has the bands.</figcaption>
    </figure>
  );
}
