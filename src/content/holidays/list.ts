import type { HolidayEntry, HolidayList, HolidayStateDetail, HolidayYear } from "./types";
import { formatDate } from "@/content/wages";

/**
 * Everything the holiday pages say about a list, worked out from the list
 * itself (22 Dec 2026): the count, the days on a Sunday, the date it was
 * notified. The count in a title, a share card or the hub cannot then differ
 * from the rows under it (content:check C16 checks the written titles).
 */

const isSunday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay() === 0;
const nextDay = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

/** The holidays for the whole state: not a district's or a group's, not the banks' or the courts', not one already off. */
const statewide = (list: HolidayList) => list.holidays.filter((h) => h.kind === "public" && !h.only && !h.undeclared);

/** How many holidays the list has, as the government numbers them (`count`), else its statewide rows. */
export const holidayCount = (list: HolidayList) => list.count?.n ?? statewide(list).length;

/** The statewide holidays that fall on a Sunday. */
export const sundayHolidays = (list: HolidayList) => statewide(list).filter((h) => isSunday(h.date));

export const restrictedHolidays = (list: HolidayList) => list.holidays.filter((h) => h.kind === "restricted");
export const restrictedCount = (list: HolidayList) => list.restrictedCount ?? restrictedHolidays(list).length;

/** The notification itself: our copy where we host one, since a government may replace its file. */
export function holidayNotification(d: HolidayStateDetail, list: HolidayList) {
  const source = d.sources.find((s) => s.id === list.sourceId);
  if (!source) throw new Error(`${d.slug}: no source ${list.sourceId}`);
  return { href: source.copy ?? source.url, date: source.date };
}

/** What the government calls it: "G.O." in the south, "O.M." at the Centre, else a notification. */
const paper = (list: HolidayList) => (/G\.O\./.test(list.notified) ? "government order (G.O.)" : /Government Order/.test(list.notified) ? "Government Order" : /O\.M\./.test(list.notified) ? "DoPT office memorandum (O.M.)" : "government notification");

const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const say = (n: number) => WORDS[n] ?? String(n);

const possessive = (d: HolidayStateDetail) => (d.slug === "central" ? "Central government offices in Delhi and New Delhi have" : `${d.name} has`);

/** ", including 1 April, which is for banks only", after the count and the year. */
const countNote = (list: HolidayList) => (list.count ? `${/^in each/.test(list.count.note) ? "" : ","} ${list.count.note}` : "");

/** The page's opening answer: the count, the notification, the Sundays, the restricted ones. */
export function holidayLede(d: HolidayStateDetail, list: HolidayList, year: number) {
  const sundays = new Set(sundayHolidays(list).map((h) => h.date)).size;
  const extra = restrictedCount(list);
  return [
    `${possessive(d)} ${holidayCount(list)} ${d.terms.main} holidays in ${year}${countNote(list)}, as per the ${paper(list)} dated ${formatDate(holidayNotification(d, list).date)}.`,
    sundays > 0 && `${say(sundays)} ${sundays === 1 ? "date falls" : "dates fall"} on a Sunday.`,
    extra > 0 && `The list also has ${extra} ${d.terms.extra} holidays.`,
  ]
    .filter(Boolean)
    .join(" ");
}

/** The hub's cell and the share card: "24 holidays, notified 21 December 2026". */
export function holidayStatus(d: HolidayStateDetail, year: HolidayYear) {
  const list = d.lists[year];
  if (!list) return d.hub.list ?? "Not notified yet";
  return `${holidayCount(list)} holidays, notified ${formatDate(holidayNotification(d, list).date)}`;
}

/** The questions people type about the list, answered from it; then the state's own on factories, shops and pay. */
export function holidayFaqs(d: HolidayStateDetail, year: HolidayYear) {
  const list = d.lists[year];
  if (!list) return d.faqs;
  const central = d.slug === "central";
  const government = central ? "central government" : `${d.name} government`;
  const inState = central ? "" : ` in ${d.name}`;
  const sundays = sundayHolidays(list);
  return [
    {
      question: `How many ${d.terms.main} holidays are there${central ? " for the central government" : inState} in ${year}?`,
      answer: `${holidayCount(list)} ${d.terms.main} holidays${countNote(list)}.${sundays.length ? ` Falling on a Sunday: ${sundays.map((h) => h.name).join(", ")}.` : ""}${restrictedCount(list) ? ` The list also has ${restrictedCount(list)} ${d.terms.extra} holidays, which employees can choose from.` : ""}`,
    },
    {
      question: `Has the ${government} holiday list ${year} notification been released?`,
      answer: `Yes. ${list.notified}. You can open the notification PDF from the link at the top of this page.`,
    },
    ...(d.bank ? [{ question: `What are the bank holidays${inState} in ${year}?`, answer: d.bank }] : []),
    {
      question: central ? "Do private companies have to follow the central government holiday list?" : `Do private companies${inState} have to follow the government holiday list?`,
      answer: central
        ? "No. The list is for central government offices. Private companies, factories and shops follow the Holidays Act and the Shops Act of their state, which usually give 26 January, 15 August, 2 October and a few festival holidays."
        : `No. The list is for ${d.name} government offices. Private employers follow the state's law. ${d.applies.map((a) => `${a.who}: ${a.days.charAt(0).toLowerCase()}${a.days.slice(1)}.`).join(" ")}`,
    },
    ...d.faqs,
  ];
}

export type HolidayRow = { from: string; to: string; names: string[]; note?: string; sunday: boolean; minor: boolean };

/**
 * The list as rows: holidays on one date share a row, and three or more days
 * running under one name are one row ("23 to 31 Dec, Christmas").
 */
export function holidayRows(entries: HolidayEntry[]): HolidayRow[] {
  const order = { public: 0, restricted: 1, bank: 2, court: 3 } as const;
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date) || Number(Boolean(a.only)) - Number(Boolean(b.only)) || order[a.kind] - order[b.kind]);
  const rows: (HolidayRow & { key: string })[] = [];
  for (const h of sorted) {
    const note = h.only ? `${h.only} only` : (h.note ?? (h.kind === "bank" ? "Banks only" : h.kind === "court" ? "Courts only" : undefined));
    const key = `${h.kind}|${note ?? ""}`;
    const same = rows.find((r) => r.from === h.date && r.key === key);
    if (same) same.names.push(h.name);
    else rows.push({ key, from: h.date, to: h.to ?? h.date, names: [h.name], note, sunday: isSunday(h.date), minor: Boolean(h.only) || Boolean(h.undeclared) || h.kind === "bank" || h.kind === "court" });
  }
  const out: (HolidayRow & { key: string })[] = [];
  for (let i = 0; i < rows.length; ) {
    let j = i;
    while (rows[j + 1] && rows[j + 1].key === rows[i].key && rows[j + 1].names.join() === rows[i].names.join() && rows[j + 1].from === nextDay(rows[j].to)) j++;
    if (j - i >= 2) out.push({ ...rows[i], to: rows[j].to, sunday: false });
    else out.push(...rows.slice(i, j + 1));
    i = j + 1;
  }
  return out;
}

/** The notification's own remarks, one point each. */
export const holidayNotes = (list: HolidayList) => (list.restrictedNote ? list.restrictedNote.split(/(?<=[a-z0-9)])\. (?=[A-Z])/).map((s) => (/[.]$/.test(s) ? s : `${s}.`)) : []);
