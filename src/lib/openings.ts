import {
  OPENINGS_FEED_URL,
  OPENINGS_TAG,
  indiaDate,
  openingPath,
  parseFeed,
  validThroughIso,
  type Opening,
  type OpeningPay,
  type OpeningsFeed,
} from "@vspl/contracts/openings";
import { EDUCATION_CATEGORY, EXPERIENCE_MONTHS, openingCopy, type OpeningCopy } from "@/content/pages/job-openings";
import { siteConfig } from "@/content/site";
import { pageEntry } from "@/content/registry";
import { jobsLinkLabel, marketName } from "@/markets/labels";
import { isIndexable, jobsLocale, localePath, locales, type JobsLocale, type Locale } from "@/lib/i18n";

/**
 * Job openings on the site (docs/job-postings.md). The feed lives on our CDN,
 * written by Windmill f/jobs/publish; every page that reads it carries the
 * OPENINGS_TAG cache tag, which the signed POST /api/jobs/openings expires
 * the moment an opening goes up, changes or comes down. The hour's
 * revalidate is only a backstop.
 */
const BASE_URL = "https://www.vayasyaseva.com";
const REVALIDATE_SECONDS = 3600;
/** The feed's URL: the CDN, or OPENINGS_FEED_URL (a local file server) to try pages without publishing. */
export const openingsFeedUrl = () => process.env.OPENINGS_FEED_URL || OPENINGS_FEED_URL;

/**
 * The feed, for an opening's own page: a fetch that fails throws, so a
 * regeneration keeps the page it had rather than answering "closed". A feed
 * not written yet (404 before the first opening) is empty.
 */
export async function openingsFeed(): Promise<OpeningsFeed> {
  const res = await fetch(openingsFeedUrl(), { next: { tags: [OPENINGS_TAG], revalidate: REVALIDATE_SECONDS }, signal: AbortSignal.timeout(8000) });
  if (res.status === 404 || res.status === 403) return { version: 1, generatedAt: new Date(0).toISOString(), openings: [], closed: [] };
  if (!res.ok) throw new Error(`openings feed: HTTP ${res.status}`);
  const feed = parseFeed(await res.json());
  if (!feed) throw new Error("openings feed: not a version 1 feed");
  return feed;
}

/** The feed for lists on other pages (hubs, the sitemap): empty when it cannot be read. */
export async function openingsFeedOrEmpty(): Promise<OpeningsFeed> {
  try {
    return await openingsFeed();
  } catch {
    return { version: 1, generatedAt: new Date(0).toISOString(), openings: [], closed: [] };
  }
}

/** The jobs languages an opening is published (indexed) in: those of its cluster's jobs hub, else English, Hindi and Hinglish. */
export function openingLocales(o: Pick<Opening, "cluster">): JobsLocale[] {
  const hub = `/jobs/${o.cluster}`;
  const fromHub = pageEntry(hub) ? (Object.keys(locales) as Locale[]).filter((l) => l !== "te-IN" && isIndexable(hub, l)) : [];
  return (fromHub.length ? fromHub : ["en-IN", "hi-IN", "hi-Latn-IN"]) as JobsLocale[];
}

export const openingUrl = (o: Pick<Opening, "slug" | "code">, locale: Locale) => `${BASE_URL}${localePath(openingPath(o), locale)}`;

/**
 * The page a link from a page in `locale` should open: this language when
 * the opening is published in it, else the nearest that is (Punjabi readers
 * Hinglish, Kannada readers English, as nearestLocalePath does), so links
 * never lead to a noindex version.
 */
export function openingHref(o: Pick<Opening, "slug" | "code" | "cluster">, locale: Locale): string {
  const published = openingLocales(o) as Locale[];
  const near: Partial<Record<Locale, Locale>> = { "pa-IN": "hi-Latn-IN", "kn-IN": "en-IN", "te-IN": "en-IN" };
  const target = published.includes(locale) ? locale : near[locale] && published.includes(near[locale]!) ? near[locale]! : published[0];
  return localePath(openingPath(o), target);
}

/** The cluster's jobs hub path, when it has one. */
export function clusterHubPath(cluster: string): string | null {
  const path = `/jobs/${cluster}`;
  return pageEntry(path)?.kind === "jobs-city" ? path : null;
}

/** The place as the page says it: the locality staff wrote, which already names the town. */
export const placeOf = (o: Pick<Opening, "locality">) => o.locality;

const escapeRe = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * The opening's address for Google's job search: the town as
 * addressLocality, the rest of the place staff wrote ("SIDCUL Haridwar") as
 * streetAddress, the PIN when staff gave one. The town is the market's when
 * the place names it; otherwise (a state-wide market, or a place outside
 * the market's town) the place itself, without the state. Never the
 * client's site address: the place is what workers are told.
 */
export function jobAddress(o: Pick<Opening, "locality" | "region" | "postalCode" | "cluster">) {
  const place = o.locality.replace(new RegExp(`[,\\s]*${escapeRe(o.region)}\\s*$`, "i"), "").trim() || o.locality;
  const town = marketName(o.cluster, "en-IN");
  const named = Boolean(town) && new RegExp(`(^|[^\\p{L}])${escapeRe(town!)}($|[^\\p{L}])`, "iu").test(place);
  const locality = named ? town! : place;
  return {
    "@type": "PostalAddress",
    ...(place.toLowerCase() !== locality.toLowerCase() ? { streetAddress: place } : {}),
    addressLocality: locality,
    addressRegion: o.region,
    ...(o.postalCode ? { postalCode: o.postalCode } : {}),
    addressCountry: "IN",
  };
}

/** The title on a page in this language: staff's own in English, the role's name elsewhere. */
export const titleIn = (o: Pick<Opening, "title" | "role">, locale: JobsLocale) => (locale === "en-IN" ? o.title : openingCopy[locale].roleTitle[o.role]);

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "₹600+ a day, including the employer's PF and ESI": the figure always with its basis. */
/** The pay in two parts for a job row: the figure (bold) and what it counts. */
export function payParts(pay: OpeningPay, t: OpeningCopy): { figure: string; basis: string } {
  const figure = pay.to ? `${rupees(pay.from)}–${rupees(pay.to)}` : `${rupees(pay.from)}+`;
  return { figure: `${figure} ${t.per[pay.per]}`, basis: t.basis[pay.basis] };
}

export function payText(pay: OpeningPay, t: OpeningCopy): string {
  const figure = pay.to ? `${rupees(pay.from)}–${rupees(pay.to)}` : `${rupees(pay.from)}+`;
  return `${figure} ${t.per[pay.per]}, ${t.basis[pay.basis]}`;
}

export function dateText(day: string, t: OpeningCopy): string {
  return new Intl.DateTimeFormat(t.dateLocale, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
}

/** The facts the page lists, in order, each a label and a value. The JSON-LD description says the same. */
export function openingFacts(o: Opening, locale: JobsLocale, now: Date = new Date()): { label: string; value: string }[] {
  const t = openingCopy[locale];
  const facts: { label: string; value: string }[] = [];
  if (o.pay) facts.push({ label: t.facts.pay, value: payText(o.pay, t) });
  if (o.shift || o.hoursPerDay) facts.push({ label: t.facts.shift, value: [o.shift && t.shift[o.shift], o.hoursPerDay && t.hours(o.hoursPerDay)].filter(Boolean).join(", ") });
  facts.push({ label: t.facts.workType, value: t.workType[o.employmentType] });
  if (o.startDate) facts.push({ label: t.facts.start, value: o.startDate <= indiaDate(now) ? t.startNow : dateText(o.startDate, t) });
  if (o.openings) facts.push({ label: t.facts.openings, value: t.people(o.openings) });
  facts.push({ label: t.facts.education, value: o.education ? t.education[o.education] : t.noEducation });
  facts.push({ label: t.facts.experience, value: t.experience[o.experience ?? "fresher"] });
  if (o.stayAndFood) facts.push({ label: t.facts.stay, value: t.stay[o.stayAndFood] });
  if (o.gender) facts.push({ label: t.facts.gender, value: t.gender[o.gender] });
  facts.push({ label: t.facts.applyBy, value: dateText(o.validThrough, t) });
  return facts;
}

/** Staff's details in this language, else in English (a Hindi reader still sees what was written). */
export function detailsIn(o: Opening, locale: JobsLocale): string | null {
  if (locale === "en-IN") return o.details["en-IN"] ?? null;
  if (locale === "hi-Latn-IN") return o.details["hi-Latn-IN"] ?? o.details["hi-IN"] ?? o.details["en-IN"] ?? null;
  if (locale === "hi-IN") return o.details["hi-IN"] ?? o.details["hi-Latn-IN"] ?? o.details["en-IN"] ?? null;
  return o.details["en-IN"] ?? o.details["hi-IN"] ?? null;
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The JobPosting (Google's job search): what the page shows, on the page's
 * language. hiringOrganization is Vayasya Seva, the employer of record; the
 * client is never named. baseSalary only for in-hand or gross figures: a
 * figure that counts the employer's PF and ESI is not the worker's salary.
 */
export function jobPostingSchema(o: Opening, locale: Locale, duties: string[], now: Date = new Date()) {
  const jl = jobsLocale(locale);
  const t = openingCopy[jl];
  const title = titleIn(o, jl);
  const facts = openingFacts(o, jl, now);
  const details = detailsIn(o, jl);
  const description = [
    `<p>${escapeHtml(t.lede({ title, place: placeOf(o), openings: o.openings }))}</p>`,
    `<ul>${facts.map((f) => `<li>${escapeHtml(f.label)}: ${escapeHtml(f.value)}</li>`).join("")}</ul>`,
    duties.length ? `<p>${escapeHtml(t.workHeading)}</p><ul>${duties.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>` : "",
    details ? `<p>${escapeHtml(details).replace(/\n+/g, "<br>")}</p>` : "",
    `<p>${escapeHtml(t.employer)}</p>`,
  ].join("");
  const salary = o.pay && o.pay.basis !== "with-employer-pf-esi"
    ? {
        baseSalary: {
          "@type": "MonetaryAmount",
          currency: "INR",
          value: {
            "@type": "QuantitativeValue",
            unitText: o.pay.per === "day" ? "DAY" : "MONTH",
            ...(o.pay.to ? { minValue: o.pay.from, maxValue: o.pay.to } : { value: o.pay.from }),
          },
        },
      }
    : {};
  const education = o.education && EDUCATION_CATEGORY[o.education];
  const months = o.experience && EXPERIENCE_MONTHS[o.experience];
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    identifier: { "@type": "PropertyValue", name: siteConfig.companyName, value: `VS-O-${o.code.toUpperCase()}` },
    datePosted: o.datePosted,
    validThrough: validThroughIso(o.validThrough),
    employmentType: o.employmentType === "temporary" ? ["TEMPORARY", "FULL_TIME"] : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.companyName,
      legalName: siteConfig.legalName,
      sameAs: BASE_URL,
      logo: `${BASE_URL}/brand/downloads/vayasya-seva-mark.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: jobAddress(o),
    },
    ...salary,
    ...(o.openings ? { totalJobOpenings: o.openings } : {}),
    ...(o.startDate ? { jobStartDate: o.startDate } : {}),
    ...(education
      ? { educationRequirements: { "@type": "EducationalOccupationalCredential", credentialCategory: education } }
      : { educationRequirements: "no requirements" }),
    ...(months ? { experienceRequirements: { "@type": "OccupationalExperienceRequirements", monthsOfExperience: months } } : { experienceRequirements: "no requirements" }),
    directApply: true,
    inLanguage: locales[locale].hreflang,
    url: openingUrl(o, locale),
  };
}

/** The link to a cluster's jobs hub ("Jobs in Haridwar"), or undefined for a cluster without one. */
export const hubLinkLabel = (cluster: string, locale: Locale) => (clusterHubPath(cluster) ? jobsLinkLabel(cluster, locale) : undefined);
