// Which reference pages need a person (1 Dec 2026): Professional Tax, Labour
// Welfare Fund and holiday pages each carry the date they were checked against
// their documents. The compliance monitor alerts on a new notification it can
// see; this is the backstop for one it cannot. Used by content:check (C15, a
// warning) and by the monitor (a weekly digest email through the hub).
import { importTs } from "./register-ts.mjs";

/** A page unchecked for longer than this needs its documents re-read. */
export const REFERENCE_RECHECK_DAYS = 180;

/** Every reference page and the date it was checked, from the content modules. */
export async function referencePages() {
  const { ptStates } = await importTs("src/content/pt/index.ts");
  const { karnatakaPtTopic, professionalTaxTopic } = await importTs("src/content/topics/professional-tax.ts");
  const { lwfStates } = await importTs("src/content/lwf/index.ts");
  const { holidayStates, HOLIDAY_YEAR } = await importTs("src/content/holidays/index.ts");
  const { seStates } = await importTs("src/content/se/index.ts");
  const { seTopic } = await importTs("src/content/topics/shops-and-establishments.ts");
  return {
    year: HOLIDAY_YEAR,
    pages: [
      ...Object.values(ptStates).map((d) => ({ path: `/professional-tax/${d.slug}`, name: `Professional Tax in ${d.name}`, checked: d.checked })),
      { path: "/professional-tax/karnataka", name: "Professional Tax in Karnataka", checked: karnatakaPtTopic.checked },
      { path: "/professional-tax", name: "Professional Tax by state", checked: professionalTaxTopic.checked },
      ...Object.values(lwfStates).map((d) => ({ path: `/labour-welfare-fund/${d.slug}`, name: `Labour Welfare Fund in ${d.name}`, checked: d.checked ?? "2026-10-18" })),
      ...Object.values(seStates).map((d) => ({ path: `/shops-and-establishments/${d.slug}`, name: `Shops and Establishments in ${d.name}`, checked: d.checked })),
      { path: "/shops-and-establishments", name: "Shops and Establishments by state", checked: seTopic.checked },
      ...Object.values(holidayStates).map((d) => ({ path: `/holidays/${d.slug}`, name: `Holidays in ${d.name}`, checked: d.checked, holidayList: Boolean(d.lists?.[HOLIDAY_YEAR]) })),
    ],
  };
}

/**
 * What is due on `today` (ISO date): pages unchecked for REFERENCE_RECHECK_DAYS,
 * holiday pages still without the year's list once the year has begun, and
 * from October the move to next year's lists.
 */
export function referenceDue({ year, pages }, today) {
  const age = (iso) => Math.floor((Date.parse(today) - Date.parse(iso)) / 864e5);
  const due = [];
  for (const p of pages) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.checked ?? "")) due.push({ path: p.path, kind: "no-date", text: `${p.name}: no checked date` });
    else if (age(p.checked) > REFERENCE_RECHECK_DAYS) due.push({ path: p.path, kind: "stale", text: `${p.name}: last checked ${p.checked}, more than ${REFERENCE_RECHECK_DAYS} days ago; re-read its documents and update \`checked\`` });
    if (p.holidayList === false && today >= `${year}-01-01`) due.push({ path: p.path, kind: "no-list", text: `${p.name}: no ${year} list yet and ${year} has begun; check the government's notifications` });
  }
  if (today >= `${year}-10-01`) due.push({ path: "/holidays", kind: "next-year", text: `Holidays: governments start notifying their ${year + 1} lists from October; add ${year + 1} to HOLIDAY_YEARS in src/content/holidays/types.ts and lead with it` });
  return due;
}

/**
 * compliance.recheck_due: the week's reference pages to re-check, as one
 * digest email (the hub's default rule); null when nothing is due. The
 * dedupeKey is the day, so a retried run sends it once.
 */
export function recheckEvent(due, today) {
  if (!due.length) return null;
  return {
    source: "compliance",
    type: "compliance.recheck_due",
    severity: "info",
    dedupeKey: `compliance:recheck:${today}`,
    title: `Reference pages to re-check: ${due.length}`,
    summary: `${due.length} Professional Tax, Labour Welfare Fund or holiday ${due.length === 1 ? "page needs" : "pages need"} a person this week.`,
    body: ["The monitor watches for new notifications; these need a person anyway.", "", ...due.map((d) => `- ${d.text} (https://www.vayasyaseva.com/en-in${d.path})`)].join("\n"),
  };
}
