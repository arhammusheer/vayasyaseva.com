import { siteConfig } from "@/content/site";
import { SKILLS, wageRecords, type WageState } from "@/content/wages";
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
    note: "Minimum wages in rupees a month and a day, entered by hand from the state's own notifications. dailyBasis: stated (in the notification), derived (monthly / 26 by the state's rule) or none (daily is null). Each record names the notification and links the original and, where we keep one, our archived copy.",
    csv: wageDownloads(state).csv,
    records,
  };
}

const csvCell = (v: string | number | null) => {
  if (v === null) return "";
  const text = String(v);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** The records as CSV (RFC 4180): a header row, then one row per rate. */
export function wageCsv(state: WageState) {
  const { records } = wageDownload(state);
  const keys = Object.keys(records[0]) as (keyof (typeof records)[number])[];
  return [keys.join(","), ...records.map((r) => keys.map((k) => csvCell(r[k])).join(","))].join("\r\n") + "\r\n";
}
