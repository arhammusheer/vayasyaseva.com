/**
 * Job openings: real vacancies published from Twenty CRM (docs/job-postings.md).
 *
 * Windmill f/jobs/publish reads the Job posting records, writes the public
 * fields of the open ones (and a short list of recently closed ones) to
 * OPENINGS_FEED_URL on our CDN, and asks the site to revalidate. The site
 * renders /{locale}/jobs/open/<slug>-<code> from that feed. This file is the
 * shape both sides agree on; the site and the Windmill build share it, so it
 * imports nothing but the intake rules.
 *
 * Public data only: no client name, no site address beyond the locality and
 * pincode, no contact numbers. The employer is Vayasya Seva.
 */
import { INTAKE_CLUSTERS, JOB_ROLE_SLUGS, QUICK_ANSWERS, type IntakeCluster, type JobRole } from "./rules.ts";

export const OPENINGS_FEED_KEY = "jobs/openings.v1.json";
export const OPENINGS_FEED_URL = `https://cdn.vayasyaseva.com/${OPENINGS_FEED_KEY}`;
/** The fetch cache tag every page that reads the feed carries; the revalidate route expires it. */
export const OPENINGS_TAG = "openings";
/** Where an opening's page lives, without the locale segment. */
export const OPENINGS_PATH = "/jobs/open";
/** A closed opening's URL answers 410 this long after it closed, then 404. */
export const CLOSED_KEEP_DAYS = 180;

export const PAY_PER = ["day", "month"] as const;
export type PayPer = (typeof PAY_PER)[number];
/**
 * What the pay figure counts. "with-employer-pf-esi" adds the employer's PF
 * and ESI on top of the gross (the way "₹600+ a day incl. PF + ESI" was
 * written): shown with that basis, but never sent to Google as the salary.
 */
export const PAY_BASIS = ["in-hand", "gross", "with-employer-pf-esi"] as const;
export type PayBasis = (typeof PAY_BASIS)[number];
export const SHIFTS = ["day", "night", "rotating"] as const;
export type Shift = (typeof SHIFTS)[number];
export const GENDERS = ["women", "men"] as const;
export type Gender = (typeof GENDERS)[number];
export const STAY_AND_FOOD = ["room", "food", "room-and-food"] as const;
export type StayAndFood = (typeof STAY_AND_FOOD)[number];
export const EMPLOYMENT_TYPES = ["full-time", "temporary"] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];
export type Education = keyof typeof QUICK_ANSWERS.education;
export type Experience = keyof typeof QUICK_ANSWERS.experience;
export const EDUCATION_LEVELS = Object.keys(QUICK_ANSWERS.education) as Education[];
export const EXPERIENCE_LEVELS = Object.keys(QUICK_ANSWERS.experience) as Experience[];
/** Languages staff may write extra details in; every other line of the page is translated by the site. */
export const DETAIL_LOCALES = ["en-IN", "hi-IN", "hi-Latn-IN"] as const;
export type DetailLocale = (typeof DETAIL_LOCALES)[number];

export interface OpeningPay {
  /** Rupees, a whole number. */
  from: number;
  /** Rupees, or null for "from" pay. */
  to: number | null;
  per: PayPer;
  basis: PayBasis;
}

export interface Opening {
  /** Six lower-case letters and digits: the URL's id and, as VS-O-XXXXXX, the record's reference. */
  code: string;
  /** Words before the code in the URL, fixed when the opening is first published. */
  slug: string;
  role: JobRole;
  cluster: IntakeCluster;
  /** The job title in English, as staff wrote it ("Packing helper"). */
  title: string;
  /** Town or industrial area, as workers know it ("SIDCUL, Haridwar"). */
  locality: string;
  /** Six digits, or null. */
  postalCode: string | null;
  /** The state, in English ("Uttarakhand"). */
  region: string;
  openings: number | null;
  pay: OpeningPay | null;
  shift: Shift | null;
  hoursPerDay: number | null;
  education: Education | null;
  experience: Experience | null;
  gender: Gender | null;
  stayAndFood: StayAndFood | null;
  employmentType: EmploymentType;
  /** YYYY-MM-DD or null. */
  startDate: string | null;
  /** ISO time it was first published. */
  datePosted: string;
  /** YYYY-MM-DD: open until the end of that day, India time. */
  validThrough: string;
  /** ISO time of the last change to what the page shows. */
  updatedAt: string;
  /** Staff's own words, per language, each optional. */
  details: Partial<Record<DetailLocale, string>>;
}

export interface ClosedOpening {
  code: string;
  slug: string;
  role: JobRole;
  cluster: IntakeCluster;
  /** ISO time it was taken down. */
  closedAt: string;
}

export interface OpeningsFeed {
  version: 1;
  generatedAt: string;
  openings: Opening[];
  closed: ClosedOpening[];
}

export const emptyFeed = (): OpeningsFeed => ({ version: 1, generatedAt: new Date(0).toISOString(), openings: [], closed: [] });

// --- codes, slugs and paths ----------------------------------------------------------

/** No 0/o, 1/l/i: a code read out on a call is not mistaken. */
export const CODE_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
export const CODE_PATTERN = /^[2-9a-hjkmnp-z]{6}$/;
/** A code from six random bytes. */
export function codeFromBytes(bytes: ArrayLike<number>): string {
  let out = "";
  for (let i = 0; i < 6; i++) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return out;
}
/** VS-O-7K2M9Q: the reference staff see in Twenty. */
export const openingReference = (code: string) => `VS-O-${code.toUpperCase()}`;

/** Lower-case ASCII words joined by hyphens, at most 60 characters, cut at a word. */
export function slugify(text: string): string {
  const words = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  let slug = "";
  for (const w of words) {
    const next = slug ? `${slug}-${w}` : w;
    if (next.length > 60) break;
    slug = next;
  }
  return slug || "job";
}

export const openingSegment = (o: { slug: string; code: string }) => `${o.slug}-${o.code}`;
export const openingPath = (o: { slug: string; code: string }) => `${OPENINGS_PATH}/${openingSegment(o)}`;

/** The code at the end of an opening's URL segment ("packing-helper-haridwar-7k2m9q"), or null. */
export function codeOfSegment(segment: string): string | null {
  const m = /^(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?([a-z0-9]{6})$/.exec(segment);
  return m && CODE_PATTERN.test(m[1]) ? m[1] : null;
}

/** The opening an application was sent from, by its page path (/jobs/open/<slug>-<code>), or null. */
export function codeOfPagePath(pagePath: string | null | undefined): string | null {
  if (!pagePath?.startsWith(`${OPENINGS_PATH}/`)) return null;
  const rest = pagePath.slice(OPENINGS_PATH.length + 1);
  return rest.includes("/") ? null : codeOfSegment(rest);
}

// --- time ------------------------------------------------------------------------------

const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** The last moment an opening is open: the end of validThrough's day in India (UTC+05:30). */
export const closesAt = (validThrough: string) => new Date(`${validThrough}T23:59:59.999+05:30`);
export const isPastValidThrough = (validThrough: string, now: Date = new Date()) => now.getTime() > closesAt(validThrough).getTime();
/** Today's date in India, YYYY-MM-DD. */
export const indiaDate = (at: Date = new Date()) => new Date(at.getTime() + 330 * 60_000).toISOString().slice(0, 10);
/** validThrough as Google reads it: the end of that day, with the India offset. */
export const validThroughIso = (validThrough: string) => `${validThrough}T23:59:59+05:30`;

// --- reading the feed ------------------------------------------------------------------

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === "string" && (list as readonly string[]).includes(v);
const strOrNull = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const numOrNull = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.round(v) : null);
const dateOrNull = (v: unknown) => (typeof v === "string" && DATE.test(v) ? v : null);
const isoOrNull = (v: unknown) => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? v : null);

function parsePay(v: unknown): OpeningPay | null {
  if (!isObj(v)) return null;
  const from = numOrNull(v.from);
  if (!from || !oneOf(PAY_PER, v.per) || !oneOf(PAY_BASIS, v.basis)) return null;
  const to = numOrNull(v.to);
  return { from, to: to && to > from ? to : null, per: v.per, basis: v.basis };
}

/** One opening, or null when anything it cannot be shown without is missing or malformed. */
export function parseOpening(v: unknown): Opening | null {
  if (!isObj(v)) return null;
  const { code, slug, role, cluster } = v;
  if (typeof code !== "string" || !CODE_PATTERN.test(code)) return null;
  if (typeof slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  if (!oneOf(JOB_ROLE_SLUGS, role) || !oneOf(INTAKE_CLUSTERS, cluster)) return null;
  const title = strOrNull(v.title, 80);
  const locality = strOrNull(v.locality, 80);
  const region = strOrNull(v.region, 40);
  const validThrough = dateOrNull(v.validThrough);
  const datePosted = isoOrNull(v.datePosted);
  if (!title || !locality || !region || !validThrough || !datePosted) return null;
  const details: Partial<Record<DetailLocale, string>> = {};
  if (isObj(v.details)) {
    for (const l of DETAIL_LOCALES) {
      const text = strOrNull(v.details[l], 2000);
      if (text) details[l] = text;
    }
  }
  const postalCode = typeof v.postalCode === "string" && /^\d{6}$/.test(v.postalCode) ? v.postalCode : null;
  return {
    code,
    slug,
    role,
    cluster,
    title,
    locality,
    postalCode,
    region,
    openings: numOrNull(v.openings),
    pay: parsePay(v.pay),
    shift: oneOf(SHIFTS, v.shift) ? v.shift : null,
    hoursPerDay: numOrNull(v.hoursPerDay),
    education: oneOf(EDUCATION_LEVELS, v.education) ? v.education : null,
    experience: oneOf(EXPERIENCE_LEVELS, v.experience) ? v.experience : null,
    gender: oneOf(GENDERS, v.gender) ? v.gender : null,
    stayAndFood: oneOf(STAY_AND_FOOD, v.stayAndFood) ? v.stayAndFood : null,
    employmentType: oneOf(EMPLOYMENT_TYPES, v.employmentType) ? v.employmentType : "full-time",
    startDate: dateOrNull(v.startDate),
    datePosted,
    validThrough,
    updatedAt: isoOrNull(v.updatedAt) ?? datePosted,
    details,
  };
}

function parseClosed(v: unknown): ClosedOpening | null {
  if (!isObj(v)) return null;
  const { code, slug, role, cluster, closedAt } = v;
  if (typeof code !== "string" || !CODE_PATTERN.test(code)) return null;
  if (typeof slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  if (!oneOf(JOB_ROLE_SLUGS, role) || !oneOf(INTAKE_CLUSTERS, cluster) || !isoOrNull(closedAt)) return null;
  return { code, slug, role, cluster, closedAt: closedAt as string };
}

/** The feed as published, with malformed entries dropped; null when it is not a version 1 feed at all. */
export function parseFeed(json: unknown): OpeningsFeed | null {
  if (!isObj(json) || json.version !== 1 || !Array.isArray(json.openings) || !Array.isArray(json.closed)) return null;
  return {
    version: 1,
    generatedAt: isoOrNull(json.generatedAt) ?? new Date(0).toISOString(),
    openings: json.openings.map(parseOpening).filter((o): o is Opening => o !== null),
    closed: json.closed.map(parseClosed).filter((o): o is ClosedOpening => o !== null),
  };
}

/** What a code stands for in the feed right now (an opening past its validThrough counts as closed). */
export function lookupOpening(
  feed: OpeningsFeed,
  code: string,
  now: Date = new Date(),
): { state: "open"; opening: Opening } | { state: "closed"; closed: ClosedOpening } | { state: "unknown" } {
  const opening = feed.openings.find((o) => o.code === code);
  if (opening && !isPastValidThrough(opening.validThrough, now)) return { state: "open", opening };
  if (opening) return { state: "closed", closed: { code, slug: opening.slug, role: opening.role, cluster: opening.cluster, closedAt: closesAt(opening.validThrough).toISOString() } };
  const closed = feed.closed.find((c) => c.code === code);
  if (closed && now.getTime() - Date.parse(closed.closedAt) <= CLOSED_KEEP_DAYS * 864e5) return { state: "closed", closed };
  return { state: "unknown" };
}

/** Openings still open now, newest first. */
export const openNow = (feed: OpeningsFeed, now: Date = new Date()) =>
  feed.openings.filter((o) => !isPastValidThrough(o.validThrough, now)).sort((a, b) => b.datePosted.localeCompare(a.datePosted));
