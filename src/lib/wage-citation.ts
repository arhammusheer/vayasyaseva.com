import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { WAGE_HUB_PUBLISHED, WAGE_STATE_PUBLISHED, WAGE_VDA_PUBLISHED } from "@/content/registry/pages";
import { WAGE_HUB_PATH, WAGE_VDA_PATH, wageStatePath } from "@/content/registry/identifiers";
import { wageUi } from "@/content/pages/minimum-wages";
import { formatDate, headlineTable, inPhrase, sourceById, type Skill, type WageSource, type WageState, type WageTable } from "@/content/wages";
import { localePath } from "@/lib/i18n";

/**
 * How a wage page asks to be cited, from the same data the page shows: the
 * title, the canonical URL, the day it was first published (src/content/
 * registry/pages.ts) and the day its figures were last updated
 * (`checked.on`, the date in the line under the H1). One source for the
 * visible "Cite:" line, the head tags (Highwire Press and Dublin Core, read
 * by Google Scholar, Zotero and reference managers) and the JSON-LD
 * creditText. English only, like the pages.
 */
export type Citation = {
  title: string;
  /** Absolute canonical URL of the page. */
  url: string;
  /** ISO date first published; absent for a page never published. */
  published?: string;
  /** ISO date the figures were last updated. */
  updated: string;
  /** "Vayasya Seva, Minimum wages in Uttarakhand, updated 19 November 2026, https://..." */
  text: string;
  /** The notifications the figures come from: the instrument that fixes each table's rates. */
  sources: WageSource[];
  /** The places the figures cover. */
  coverage: string[];
};

const BASE_URL = "https://www.vayasyaseva.com";
const absolute = (path: string) => `${BASE_URL}${localePath(path, "en-IN")}`;
const creditText = (title: string, updated: string, url: string) => `${siteConfig.companyName}, ${title}, ${wageUi.cite.updated(formatDate(updated))}, ${url}`;

/** The instrument behind each of a state's tables, once each. */
const tableSources = (state: WageState) => [...new Set(state.tables.map((t) => t.sources[0]))].map((id) => sourceById(state, id));

/**
 * The anchor of one skill's row in a state page's rate table
 * ("factories-and-industries-unskilled"), so a citation can link the exact
 * figure; the table itself is #<table id>. Never change one once published.
 */
export const rateRowId = (table: Pick<WageTable, "id">, skill: Skill) => `${table.id}-${skill}`;

/** The machine-readable copies of a state's current rates (src/app/[locale]/(reference)/minimum-wages/[state]/rates.*). */
export const wageDownloads = (state: WageState) => {
  const page = absolute(wageStatePath(state.state));
  return { json: `${page}/rates.json`, csv: `${page}/rates.csv` };
};

/**
 * The files beside the hub: every published jurisdiction's rates in one file
 * (rates.json, rates.csv) and the revisions as a feed (changes.json, and
 * changes.xml in Atom). src/app/[locale]/(reference)/minimum-wages/*.
 */
export const wageHubDownloads = () => {
  const hub = absolute(WAGE_HUB_PATH);
  return { json: `${hub}/rates.json`, csv: `${hub}/rates.csv`, changes: `${hub}/changes.json`, atom: `${hub}/changes.xml` };
};

export function wageStateCitation(state: WageState): Citation {
  // "Minimum wages in the central sphere": the name as it reads in a sentence.
  const title = wageUi.cite.stateTitle(inPhrase(state));
  const url = absolute(wageStatePath(state.state));
  return {
    title,
    url,
    published: WAGE_STATE_PUBLISHED[state.state],
    updated: state.checked.on,
    text: creditText(title, state.checked.on, url),
    sources: tableSources(state),
    coverage: [state.name],
  };
}

/** The oldest check across the states, as in the hub's and the tracker's "Updated" stamp: true for every state listed. */
const oldestCheck = (states: readonly WageState[]) => states.map((s) => s.checked.on).sort()[0];

/** A page across the listed states (the VDA tracker, the hub): each state's headline notification. */
function statesCitation(title: string, path: string, published: string, states: readonly WageState[]): Citation {
  const url = absolute(path);
  const updated = oldestCheck(states);
  return {
    title,
    url,
    published,
    updated,
    text: creditText(title, updated, url),
    sources: states.map((s) => sourceById(s, headlineTable(s).sources[0])),
    coverage: states.map((s) => s.name),
  };
}

export const wageVdaCitation = (states: readonly WageState[]) => statesCitation(wageUi.cite.vdaTitle, WAGE_VDA_PATH, WAGE_VDA_PUBLISHED, states);
export const wageHubCitation = (states: readonly WageState[]) => statesCitation(wageUi.cite.hubTitle, WAGE_HUB_PATH, WAGE_HUB_PUBLISHED, states);

/** DC.source: the instrument's title, number and date. Numbers that carry their own "No." (Delhi's "F.No.", Telangana's "G.O.Ms. No.") keep it. */
const sourceLabel = (s: WageSource) => `${s.title}, ${/\bNo\./i.test(s.number) ? s.number : `No. ${s.number}`}, ${formatDate(s.date)}`;
/** Highwire Press dates are YYYY/MM/DD (Google Scholar's inclusion guidelines). */
const slashed = (iso: string) => iso.replaceAll("-", "/");

/** Highwire Press (citation_*) and Dublin Core (DC.*) meta tags, for generateMetadata's `other`. */
export function citationMeta(c: Citation): NonNullable<Metadata["other"]> {
  const org = siteConfig.companyName;
  return {
    citation_title: c.title,
    // An organisation as author: Google Scholar accepts it in citation_author.
    citation_author: org,
    citation_publisher: org,
    ...(c.published && { citation_publication_date: slashed(c.published), citation_online_date: slashed(c.published) }),
    citation_date: slashed(c.updated),
    citation_language: "en",
    citation_public_url: c.url,
    "DC.title": c.title,
    "DC.creator": org,
    "DC.publisher": org,
    "DC.date": c.updated,
    "DC.type": "Dataset",
    "DC.identifier": c.url,
    "DC.language": "en-IN",
    "DC.source": c.sources.map(sourceLabel),
    "DC.coverage": c.coverage,
  };
}
