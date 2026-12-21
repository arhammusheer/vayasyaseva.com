import { linkable } from "@/content/registry";
import { wageStatePath } from "@/content/registry/identifiers";
import { siteConfig } from "@/content/site";
import { wageUi } from "@/content/pages/minimum-wages";
import { SKILLS, formatDate, isCentralSphere, sourceById, wageStates, type WageSource, type WageState, type WageTable } from "@/content/wages";
import { wageDownloads, wageHubCitation, wageHubDownloads, wageStateCitation } from "@/lib/wage-citation";
import { RECORD_NOTE, dayNote, includedNote, recordsCsv, wageDownload } from "@/lib/wage-download";

/**
 * The wage data across jurisdictions, beside the hub: every published
 * jurisdiction's current rates in one file (rates.json, rates.csv), and its
 * revisions, newest first (changes.json, changes.xml in Atom). Built from
 * the datasets in src/content/wages alone, so the files change only with a
 * deploy that changes a dataset or the registry.
 */

/** The jurisdictions the hub lists: published in English, in hub order. */
export const publishedWageStates = (states: readonly WageState[] = wageStates) => states.filter((s) => linkable(wageStatePath(s.state), "en-IN"));

// ── All jurisdictions ───────────────────────────────────────────────────────

/** Every published jurisdiction's records, each as in its own rates.json, with the hub's citation for the whole. */
export function allWageDownload(states = publishedWageStates(), now = new Date()) {
  const citation = wageHubCitation(states);
  const urls = wageHubDownloads();
  const checks = states.map((s) => s.checked.on).sort();
  const sources = states.some(isCentralSphere) ? "each state's own notifications and the Centre's notifications and VDA orders" : "each state's own notifications";
  return {
    name: citation.title,
    url: citation.url,
    cite: citation.text,
    publisher: siteConfig.companyName,
    generated: now.toISOString().replace(/\.\d{3}Z$/, "Z"),
    updated: citation.updated,
    checked: { earliest: checks[0], latest: checks.at(-1)! },
    currency: "INR",
    note: `Minimum wages in rupees a month and a day for every jurisdiction listed, entered by hand from ${sources}. Each record is as in the jurisdiction's own file, with its own cite and checkedOn; updated is the oldest check, so it holds for every record. ${RECORD_NOTE}${dayNote(states)}${includedNote(states)}`,
    csv: urls.csv,
    changes: urls.changes,
    feed: urls.atom,
    jurisdictions: states.map((s) => ({
      slug: s.state,
      name: s.name,
      url: wageStateCitation(s).url,
      json: wageDownloads(s).json,
      csv: wageDownloads(s).csv,
      checkedOn: s.checked.on,
      nextRevisionExpected: s.nextRevision.expected,
      ...(s.nextRevision.missed && { missedRevisions: s.nextRevision.missed }),
      records: s.tables.reduce((n, t) => n + t.rates.length, 0),
    })),
    records: states.flatMap((s) => wageDownload(s).records),
  };
}

export const allWageCsv = (states = publishedWageStates()) => recordsCsv(allWageDownload(states).records);

// ── Changes ─────────────────────────────────────────────────────────────────

/**
 * The instrument behind a table's current rates: its first source (the one
 * the page cites under the table), unless that one already fixed an earlier
 * period or predates it, as a basic-rate notification does under a newer
 * VDA order (Uttarakhand). Then the table's newest source, leaving out
 * corrigenda.
 */
function currentInstrument(state: WageState, table: WageTable): WageSource {
  const first = sourceById(state, table.sources[0]);
  const earlier = state.history.filter((h) => h.table === table.id);
  const previousStart = earlier.map((h) => h.effectiveFrom).sort().at(-1);
  if (!earlier.some((h) => h.source === first.id) && !(previousStart && first.date < previousStart)) return first;
  return table.sources
    .map((id) => sourceById(state, id))
    .filter((s) => s.kind !== "corrigendum")
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

/** An allowance order: its title begins with a dearness allowance, the cost of living index (Andhra Pradesh) or a special allowance (Gujarat's name for its VDA). */
const ALLOWANCE_ORDER = /^(?:variable dearness allowance|dearness allowance|VDA\b|DA\b|cost of living|special allowance)/i;
const SUMMARY = { vda: "VDA revised", rates: "Rates revised" } as const;

type ChangeRate = { employment: string; zone: string | null; skill: string; basic?: number; vda?: number; ratesPer?: "day"; monthly: number; daily: number | null };
type Period = { table: WageTable; effectiveFrom: string; effectiveTo: string | null; source: WageSource; note?: string; rates: ChangeRate[] };

function periodsOf(state: WageState): Period[] {
  const current = state.tables.map((table) => ({
    table,
    effectiveFrom: table.effectiveFrom,
    effectiveTo: null,
    source: currentInstrument(state, table),
    rates: table.rates.map((r) => ({
      employment: table.title,
      zone: table.zones.find((z) => z.id === r.zone)?.name ?? r.zone,
      skill: SKILLS[r.skill],
      basic: r.basic,
      vda: r.vda,
      ...(table.basis === "day" && { ratesPer: "day" as const }),
      monthly: r.monthly,
      daily: r.daily,
    })),
  }));
  const earlier = state.history.map((h) => {
    const table = state.tables.find((t) => t.id === h.table)!;
    const zones = h.zones ?? table.zones;
    return {
      table,
      effectiveFrom: h.effectiveFrom,
      effectiveTo: h.effectiveTo,
      source: sourceById(state, h.source),
      note: h.note,
      rates: h.rates.map((r) => ({
        employment: table.title,
        // A rate with no zone in a table of one zone is that zone's; in a zoned table it applied statewide (null).
        zone: r.zone ? (zones.find((z) => z.id === r.zone)?.name ?? r.zone) : zones.length === 1 ? zones[0].name : null,
        skill: SKILLS[r.skill],
        ...(table.basis === "day" && { ratesPer: "day" as const }),
        monthly: r.monthly,
        daily: r.daily ?? null,
      })),
    };
  });
  return [...current, ...earlier];
}

/** "No. 289/(1)/...", keeping a number's own "No." (Delhi's "F.No.", Telangana's "G.O.Ms. No."). */
const numbered = (n: string) => (/\bNo\./i.test(n) ? n : `No. ${n}`);

/**
 * One revision: the periods of a jurisdiction that start on the same day
 * under the same instrument (the central sphere's six tables on one VDA
 * order), with the figures for that period.
 */
export function wageChanges(states = publishedWageStates()) {
  const entries = states.flatMap((state, order) => {
    const page = wageStateCitation(state).url;
    const groups = new Map<string, Period[]>();
    for (const p of periodsOf(state)) {
      const key = `${p.effectiveFrom}/${p.source.id}`;
      groups.set(key, [...(groups.get(key) ?? []), p]);
    }
    return [...groups.entries()].map(([key, periods]) => {
      const [{ source, effectiveFrom, effectiveTo }] = periods;
      const change = ALLOWANCE_ORDER.test(source.title) ? ("vda" as const) : ("rates" as const);
      const employments = [...new Set(periods.map((p) => p.table.title))];
      // Name the employments when the revision covers only some of the page's tables.
      const which = employments.length < state.tables.length ? ` (${employments.join("; ")})` : "";
      const notes = [...new Set(periods.flatMap((p) => (p.note ? [p.note] : [])))];
      return {
        order,
        entry: {
          id: `tag:vayasyaseva.com,2026:minimum-wages/${state.state}/${key}`,
          jurisdiction: state.state,
          name: state.name,
          title: `${state.name}: ${SUMMARY[change]} from ${formatDate(effectiveFrom)}${which}`,
          change,
          summary: SUMMARY[change],
          effectiveFrom,
          effectiveTo,
          employments,
          notificationKind: source.kind,
          notificationTitle: source.title,
          notificationNumber: source.number,
          notificationDate: source.date,
          authority: source.authority,
          sourceUrl: source.url,
          archiveUrl: source.copy ?? null,
          pageUrl: page,
          ...(notes.length && { note: notes.join(" ") }),
          rates: periods.flatMap((p) => p.rates),
        },
      };
    });
  });
  // Newest first: by the day the rates took effect, then the instrument's date, then hub order.
  return entries
    .sort((a, b) => b.entry.effectiveFrom.localeCompare(a.entry.effectiveFrom) || b.entry.notificationDate.localeCompare(a.entry.notificationDate) || a.order - b.order || a.entry.id.localeCompare(b.entry.id))
    .map((e) => e.entry);
}
export type WageChange = ReturnType<typeof wageChanges>[number];

/** The latest day in the feed: the newest instrument or the latest check, whichever is later. */
const feedUpdated = (states: readonly WageState[], entries: readonly WageChange[]) => [...states.map((s) => s.checked.on), ...entries.map((e) => e.notificationDate)].sort().at(-1)!;

const FEED_TITLE = "Minimum wages by state: revisions";

export function wageChangesJson(states = publishedWageStates()) {
  const urls = wageHubDownloads();
  const citation = wageHubCitation(states);
  const entries = wageChanges(states);
  return {
    name: FEED_TITLE,
    url: urls.changes,
    feed: urls.atom,
    hub: citation.url,
    cite: citation.text,
    publisher: siteConfig.companyName,
    updated: feedUpdated(states, entries),
    note: "One entry per revision of the published rates, newest first, from each page's current tables and the earlier periods it records. change: vda where the instrument is an allowance order (its title begins with a dearness allowance, the cost of living index or a special allowance), else rates. effectiveTo is null for the rates in force. rates: the figures for that period; earlier periods carry monthly and daily only, and a null zone in a zoned table means one rate for the whole state.",
    entries,
  };
}

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** A day in India as an Atom date. */
const atomDate = (iso: string) => `${iso}T00:00:00+05:30`;

/** The revisions as an Atom feed (RFC 4287). */
export function wageChangesAtom(states = publishedWageStates()) {
  const urls = wageHubDownloads();
  const citation = wageHubCitation(states);
  const entries = wageChanges(states);
  const entryXml = (e: WageChange) => {
    const period = e.effectiveTo ? `In force from ${formatDate(e.effectiveFrom)} to ${formatDate(e.effectiveTo)}.` : `In force from ${formatDate(e.effectiveFrom)}.`;
    const summary = `${wageUi.sourceKind(e.notificationKind)} ${numbered(e.notificationNumber)}, ${formatDate(e.notificationDate)}, ${e.authority}. ${period}${e.note ? ` ${e.note}` : ""}`;
    return [
      "  <entry>",
      `    <id>${xml(e.id)}</id>`,
      `    <title>${xml(e.title)}</title>`,
      `    <published>${atomDate(e.notificationDate)}</published>`,
      `    <updated>${atomDate(e.notificationDate)}</updated>`,
      `    <link rel="alternate" type="text/html" href="${xml(e.pageUrl)}"/>`,
      `    <link rel="via" href="${xml(e.sourceUrl)}" title="${xml(e.notificationTitle)}"/>`,
      ...(e.archiveUrl ? [`    <link rel="related" href="${xml(e.archiveUrl)}" title="Archived copy"/>`] : []),
      `    <category term="${e.change}" label="${e.summary}"/>`,
      `    <category term="${e.jurisdiction}" label="${xml(e.name)}"/>`,
      `    <summary type="text">${xml(summary)}</summary>`,
      "  </entry>",
    ].join("\n");
  };
  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en-IN">',
    `  <id>${xml(urls.atom)}</id>`,
    `  <title>${xml(FEED_TITLE)}</title>`,
    `  <subtitle>Each revision of the published minimum wage rates, with the notification it comes from.</subtitle>`,
    `  <updated>${atomDate(feedUpdated(states, entries))}</updated>`,
    `  <link rel="self" type="application/atom+xml" href="${xml(urls.atom)}"/>`,
    `  <link rel="alternate" type="text/html" href="${xml(citation.url)}"/>`,
    `  <link rel="alternate" type="application/json" href="${xml(urls.changes)}"/>`,
    `  <author><name>${xml(siteConfig.companyName)}</name><uri>https://www.vayasyaseva.com</uri></author>`,
    `  <rights>Cite as: ${xml(citation.text)}</rights>`,
    ...entries.map(entryXml),
    "</feed>",
    "",
  ].join("\n");
}

// ── Responses ───────────────────────────────────────────────────────────────

/** Every wage data file: cached at the edge and refreshed in the background; a deploy replaces it. */
const CACHE = "public, s-maxage=3600, stale-while-revalidate=86400";

export const DATA_TYPES = { json: "application/json; charset=utf-8", csv: "text/csv; charset=utf-8", atom: "application/atom+xml; charset=utf-8" } as const;

/** A wage data file with its type, cache and the page to cite (Link: rel="cite-as"). */
export function wageDataResponse(body: string, type: keyof typeof DATA_TYPES, cite: string, filename?: string) {
  return new Response(body, {
    headers: {
      "Content-Type": DATA_TYPES[type],
      ...(filename && { "Content-Disposition": `inline; filename="${filename}"` }),
      "Cache-Control": CACHE,
      Link: `<${cite}>; rel="cite-as"`,
    },
  });
}
