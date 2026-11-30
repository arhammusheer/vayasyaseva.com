/**
 * A Twenty Job posting record (integrations/twenty/setup.mts, jobPosting) as
 * the public opening the website shows (packages/contracts/src/openings.ts),
 * or the list of what staff must fix first. Empty fields fall back to the
 * crew request's, since Twenty's form cannot prefill them.
 *
 * Only public words leave here: no client name (the crew request's company,
 * site, enquiry and contacts are never read), no phone number in staff's
 * details.
 */
import { ANSWER_OPTIONS } from "../../talent/lib/crm.ts";
import {
  DETAIL_LOCALES,
  indiaDate,
  isPastValidThrough,
  slugify,
  type DetailLocale,
  type Education,
  type EmploymentType,
  type Experience,
  type Gender,
  type Opening,
  type OpeningPay,
  type PayBasis,
  type Shift,
  type StayAndFood,
} from "../../../../packages/contracts/src/openings.ts";
import { INTAKE_CLUSTERS, JOB_ROLE_SLUGS, JOB_ROLES, normaliseIndianMobile, type IntakeCluster, type JobRole } from "../../../../packages/contracts/src/rules.ts";

export type Rec = { id: string; [field: string]: unknown };

/** Twenty's select value (UPPER_SNAKE) as the site's slug (lower-kebab). */
const slugOf = (v: unknown) => (typeof v === "string" && v ? v.toLowerCase().replace(/_/g, "-") : null);
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const date = (v: unknown) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : null);

/** The state each cluster's sites are in, for the address (addressRegion). */
export const CLUSTER_REGION: Record<IntakeCluster, string | null> = {
  haridwar: "Uttarakhand",
  uttarakhand: "Uttarakhand",
  dehradun: "Uttarakhand",
  "delhi-ncr": "Delhi NCR",
  bengaluru: "Karnataka",
  jalandhar: "Punjab",
  kapurthala: "Punjab",
  punjab: "Punjab",
  saharanpur: "Uttar Pradesh",
  visakhapatnam: "Andhra Pradesh",
  "andhra-pradesh": "Andhra Pradesh",
  hyderabad: "Telangana",
  telangana: "Telangana",
  other: null,
};

const PAY_BASIS: Record<string, PayBasis> = { IN_HAND: "in-hand", GROSS: "gross", WITH_EMPLOYER_PF_ESI: "with-employer-pf-esi" };
const STAY: Record<string, StayAndFood> = { ROOM: "room", FOOD: "food", ROOM_AND_FOOD: "room-and-food" };
/** Twenty value → the quick form's answer id (ANSWER_OPTIONS in the CRM sync). */
const answerIdOf = (question: "education" | "experience", value: unknown): string | null => {
  const hit = Object.entries(ANSWER_OPTIONS[question] as Record<string, readonly [string, string]>).find(([, [v]]) => v === value);
  return hit ? hit[0] : null;
};

/** Phone numbers and links do not belong in a posting's text: workers apply through the form. */
const PHONE_IN_TEXT = /(?:\+?91[\s-]*)?[6-9](?:[\s-]*\d){9}/;
const LINK_IN_TEXT = /https?:\/\/|www\.|wa\.me/i;

/** The days an opening stays up when staff give no Apply by date. */
export const DEFAULT_OPEN_DAYS = 30;
/** Google wants accurate dates; a posting may stay up at most this long. */
export const MAX_OPEN_DAYS = 90;
/** A day's or a month's pay outside these bounds is a typing mistake, not a wage. */
const PAY_BOUNDS = { day: [200, 5000], month: [5000, 150_000] } as const;

export interface PostingState {
  code: string;
  slug: string | null;
  /** When it first went up, if it has. */
  datePosted: string | null;
}

export type Built = { ok: true; opening: Opening; applyBy: string; defaults: string[] } | { ok: false; problems: string[] };

/**
 * The opening, from the posting and its crew request. `defaults` lists the
 * fields filled from the crew request or by rule, for the publish note.
 */
export function buildOpening(posting: Rec, crewRequest: Rec | null, state: PostingState, now: Date): Built {
  const problems: string[] = [];
  const defaults: string[] = [];
  const fromCrew = <T>(own: T | null, crew: T | null, label: string): T | null => {
    if (own !== null) return own;
    if (crew !== null) defaults.push(label);
    return crew;
  };

  if (!crewRequest) problems.push("Link it to its crew request.");

  const role = slugOf(posting.jobRole);
  if (!role || !(JOB_ROLE_SLUGS as readonly string[]).includes(role)) problems.push("Pick the Role.");

  const clusterSlug = fromCrew(slugOf(posting.cluster), slugOf(crewRequest?.cluster), "cluster");
  const cluster = clusterSlug && (INTAKE_CLUSTERS as readonly string[]).includes(clusterSlug) ? (clusterSlug as IntakeCluster) : null;
  const region = cluster ? CLUSTER_REGION[cluster] : null;
  if (!cluster) problems.push("Pick the Cluster (here or on the crew request).");
  else if (!region) problems.push("Pick a Cluster other than Other: the page needs the state.");

  const locality = fromCrew(text(posting.locality) || null, text(crewRequest?.offerPlace) || null, "place");
  if (!locality) problems.push("Fill in Place (for workers): the town or industrial area, never the client's name.");

  const pincode = text(posting.pincode).replace(/\s/g, "");
  if (pincode && !/^\d{6}$/.test(pincode)) problems.push("Pincode must be six digits, or empty.");

  const title = text(posting.name) || (role && (JOB_ROLE_SLUGS as readonly string[]).includes(role) ? roleTitle(role as JobRole) : "");
  if (!text(posting.name) && title) defaults.push("title");
  if (title.length > 80) problems.push("Keep the job title under 80 characters.");
  if (/[!*]|₹|\d{3,}/.test(title)) problems.push("The job title is the work only: no pay, codes, ! or *.");

  const openingsOwn = num(posting.openings);
  const openings = fromCrew(openingsOwn !== null && openingsOwn > 0 ? Math.round(openingsOwn) : null, num(crewRequest?.crewSize), "openings");

  // Pay: none, or a figure with what it is per and what it counts.
  let pay: OpeningPay | null = null;
  const payFrom = num(posting.payFrom);
  const payTo = num(posting.payTo);
  const per = posting.payPer === "DAY" ? "day" : posting.payPer === "MONTH" ? "month" : null;
  const basis = typeof posting.payBasis === "string" ? PAY_BASIS[posting.payBasis] : undefined;
  if (payFrom !== null || payTo !== null) {
    if (payFrom === null || payFrom <= 0) problems.push("Fill in Pay from, or clear Pay up to.");
    if (!per) problems.push("Pick Pay per (day or month).");
    if (!basis) problems.push("Pick Pay basis: in hand, gross, or including employer's PF and ESI.");
    if (payFrom !== null && per) {
      const [lo, hi] = PAY_BOUNDS[per];
      if (payFrom < lo || payFrom > hi) problems.push(`Pay from ₹${payFrom} a ${per} looks wrong: check it.`);
    }
    if (payTo !== null && payFrom !== null && payTo < payFrom) problems.push("Pay up to is less than Pay from.");
    if (payFrom !== null && payFrom > 0 && per && basis) pay = { from: Math.round(payFrom), to: payTo && payTo > payFrom ? Math.round(payTo) : null, per, basis };
  }

  const shift = (slugOf(posting.shift) as Shift | null) ?? null;
  const hours = num(posting.hoursPerDay);
  if (hours !== null && (hours < 4 || hours > 12)) problems.push("Hours a day must be between 4 and 12.");

  const education = answerIdOf("education", posting.education) as Education | null;
  const experience = answerIdOf("experience", posting.experience) as Experience | null;
  const gender = posting.gender === "WOMEN" ? "women" : posting.gender === "MEN" ? "men" : null;
  const stayOwn = typeof posting.stayAndFood === "string" ? (STAY[posting.stayAndFood] ?? null) : null;
  const stayAndFood = fromCrew(stayOwn, typeof crewRequest?.stayAndFood === "string" ? (STAY[crewRequest.stayAndFood] ?? null) : null, "stay and food");
  const employmentType: EmploymentType = posting.employmentType === "TEMPORARY" ? "temporary" : "full-time";

  const startDate = fromCrew(date(posting.startDate), date(crewRequest?.startDate), "start");

  // Apply by: staff's date, else 30 days from when it first went up (or today).
  const postedDay = indiaDate(state.datePosted ? new Date(state.datePosted) : now);
  let applyBy = date(posting.applyBy);
  if (!applyBy) {
    applyBy = addDays(postedDay, DEFAULT_OPEN_DAYS);
    defaults.push("apply by");
  }
  if (applyBy > addDays(postedDay, MAX_OPEN_DAYS)) problems.push(`Apply by is more than ${MAX_OPEN_DAYS} days after it went up: post it again when the work is still there.`);

  const details: Partial<Record<DetailLocale, string>> = {};
  const detailFields: Record<DetailLocale, string> = { "en-IN": "detailsEn", "hi-IN": "detailsHi", "hi-Latn-IN": "detailsHiLatn" };
  for (const locale of DETAIL_LOCALES) {
    const words = text(posting[detailFields[locale]]);
    if (!words) continue;
    if (words.length > 1500) problems.push(`Shorten Details (${locale}) to 1,500 characters.`);
    if (PHONE_IN_TEXT.test(words) || words.split(/\s+/).some((w) => normaliseIndianMobile(w))) problems.push(`Take the phone number out of Details (${locale}): workers apply through the page.`);
    if (LINK_IN_TEXT.test(words)) problems.push(`Take the link out of Details (${locale}).`);
    details[locale] = words.slice(0, 1500);
  }

  if (problems.length || !role || !cluster || !region || !locality) return { ok: false, problems };

  const updatedAt = typeof posting.updatedAt === "string" ? posting.updatedAt : now.toISOString();
  return {
    ok: true,
    applyBy,
    defaults,
    opening: {
      code: state.code,
      slug: state.slug ?? slugify(`${title} ${locality}`),
      role: role as JobRole,
      cluster,
      title,
      locality,
      postalCode: pincode || null,
      region,
      openings,
      pay,
      shift,
      hoursPerDay: hours,
      education,
      experience,
      gender: gender as Gender | null,
      stayAndFood,
      employmentType,
      startDate,
      datePosted: state.datePosted ?? now.toISOString(),
      validThrough: applyBy,
      updatedAt,
      details,
    },
  };
}

export const isExpired = (applyBy: string, now: Date) => isPastValidThrough(applyBy, now);

/** "Packing" → "Packing helper": a title for a role when staff leave the name empty. */
export function roleTitle(role: JobRole): string {
  const titles: Partial<Record<JobRole, string>> = {
    "factory-helper": "Factory helper",
    packing: "Packing helper",
    warehouse: "Warehouse helper",
    "data-entry-operator": "Data entry operator",
    housekeeping: "Housekeeping staff",
    "iti-trades": "ITI technician",
  };
  return titles[role] ?? JOB_ROLES[role];
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}

/** What the page shows, minus bookkeeping: a change here means Google must be told again. */
export function contentHash(o: Opening): string {
  return stableStringify({ ...o, updatedAt: null });
}

export function stableStringify(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(",")}]`;
  if (v && typeof v === "object") {
    return `{${Object.keys(v as object)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableStringify((v as Record<string, unknown>)[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(v ?? null);
}
