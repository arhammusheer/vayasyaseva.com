import { siteConfig } from "@/content/site";
import { MONTH_RULES, SKILLS, inPhrase, isCentralSphere, wageRecords, type WageState } from "@/content/wages";
import { rateRowId, wageDownloads, wageStateCitation } from "@/lib/wage-citation";

/**
 * A state's current rates as data, from the same dataset as its page: one
 * record per rate in each table, with the notification it comes from, the
 * original and our archived copy, the date the figures were last updated,
 * a link to the row on the page and the preferred citation. Served as JSON
 * and CSV beside the page (rates.json, rates.csv) and listed as the
 * Dataset's distribution in its JSON-LD.
 */
export function wageDownload(state: WageState) {
  const citation = wageStateCitation(state);
  const records = wageRecords(state).map((r) => ({
    state: state.name,
    employment: r.employment,
    zone: r.zone,
    skill: SKILLS[r.skill],
    basic: r.basic,
    vda: r.vda,
    // Day rates (the central sphere): basic and VDA are per day as the orders print them, and monthly is derived (daily × 26).
    ...(r.ratesPer === "day" && { ratesPer: "day" as const, monthlyBasis: "derived" as const }),
    monthly: r.monthly,
    daily: r.daily,
    /** stated: in the notification; derived: monthly / 26 by the state's rule; none: the notification sets no daily rate. */
    dailyBasis: r.dailyBasis,
    effectiveFrom: r.effectiveFrom,
    notificationNumber: r.notificationNumber,
    notificationDate: r.notificationDate,
    authority: r.authority,
    sourceUrl: r.sourceUrl,
    archiveUrl: r.archiveUrl,
    checkedOn: r.checkedOn,
    nextRevisionExpected: r.nextRevisionExpected,
    link: `${citation.url}#${rateRowId({ id: r.table }, r.skill)}`,
    cite: citation.text,
  }));
  return {
    name: citation.title,
    url: citation.url,
    cite: citation.text,
    publisher: siteConfig.companyName,
    updated: citation.updated,
    currency: "INR",
    note: `Minimum wages in rupees a month and a day, entered by hand from ${isCentralSphere(state) ? "the Centre's notifications and VDA orders" : "the state's own notifications"}. ${RECORD_NOTE}${dayNote([state])}${includedNote([state])}`,
    csv: wageDownloads(state).csv,
    records,
  };
}

/** How to read a record: the same in every file. */
export const RECORD_NOTE = "dailyBasis: stated (in the notification), derived (monthly / 26 by the state's rule) or none (daily is null). Each record names the notification and links the original and, where we keep one, our archived copy.";

const andList = (parts: readonly string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0]);

/**
 * Added to the note where the rates are per day (the central sphere,
 * Gujarat), naming the rule each jurisdiction derives its month by; empty
 * where none of the states has a day-rate table.
 */
export function dayNote(states: readonly WageState[]) {
  const byDay = states.filter((s) => s.tables.some((t) => t.basis === "day"));
  if (!byDay.length) return "";
  if (byDay.length === 1) {
    const [s] = byDay;
    return ` ratesPer day: the ${isCentralSphere(s) ? "orders" : "notifications"} fix day rates, so basic, vda and daily are per day as printed, and monthly is derived as daily × 26 under ${MONTH_RULES[s.state]} (monthlyBasis derived).`;
  }
  return ` ratesPer day: where the instruments fix day rates (${andList(byDay.map(inPhrase))}), basic, vda and daily are per day as printed, and monthly is derived as daily × 26 under ${andList(byDay.map((s) => MONTH_RULES[s.state]!))} (monthlyBasis derived).`;
}

/** Added to the note where a state prints basic and VDA as one figure (West Bengal), so a vda of 0 is not read as "none". */
export function includedNote(states: readonly WageState[]) {
  const names = states.filter((s) => s.tables.some((t) => t.vdaIncluded)).map(inPhrase);
  return names.length ? ` vda 0 in ${andList(names)}: the instrument prints basic and VDA as one figure, given here as basic.` : "";
}

const csvCell = (v: string | number | null | undefined) => {
  if (v === null || v === undefined) return "";
  const text = String(v);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/**
 * Every column the records use, in record order. Day-rate records (the
 * central sphere) carry ratesPer and monthlyBasis after vda; a file mixing
 * them with monthly records keeps those columns in that place.
 */
function columnsOf(records: readonly object[]) {
  const columns: string[] = [];
  for (const record of records) {
    let at = -1;
    for (const key of Object.keys(record)) {
      const i = columns.indexOf(key);
      if (i === -1) columns.splice(++at, 0, key);
      else at = i;
    }
  }
  return columns;
}

/** Records as CSV (RFC 4180): a header row, then one row per rate. */
export function recordsCsv(records: readonly object[]) {
  const keys = columnsOf(records);
  const rows = records.map((r) => keys.map((k) => csvCell((r as Record<string, string | number | null | undefined>)[k])).join(","));
  return [keys.join(","), ...rows].join("\r\n") + "\r\n";
}

/** A state's records as CSV. */
export const wageCsv = (state: WageState) => recordsCsv(wageDownload(state).records);
