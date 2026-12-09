import { linkable } from "@/content/registry";
import { WAGE_HUB_PATH, WAGE_METHOD_PATH, LWF_PATH, HOLIDAYS_PATH, SE_PATH, RESOURCES_PATH, guidePath, jobsHubPath, type ClusterId } from "@/content/registry/identifiers";
import { JOBS_AREA_LABEL, orderedJobMarkets } from "@/context/surfaces";
import { localePath, nearestLocalePath, type Locale } from "@/lib/i18n";
import type { JobGroupId } from "@/content/pages/jobs";

/**
 * Links shared by the header and footer (one place for each label). Kept
 * small and free of page content, since the header ships to the browser.
 * Hindi and Hinglish labels are drafts for native review.
 */

export type NavLink = { href: string; label: string; lang?: string };

/**
 * The business pages in the business bar and menu. Resources is a door to
 * another section, with Jobs at the bar's right (owner, 10 Dec 2026).
 */
export const BUSINESS_LINKS: NavLink[] = [
  { href: "/services", label: "Services" },
  // The area slot: the decided market's buyer page replaces it (header.tsx).
  { href: "/locations", label: "Locations" },
  { href: "/compliance", label: "Compliance" },
  { href: "/about", label: "About" },
];
/** The business section's door from the reference and other headers, in an HR reader's words. */
export const MANPOWER_DOOR: NavLink = { href: "/", label: "Manpower supply" };
/** The reference section's door from the business header. */
export const RESOURCES_DOOR: NavLink = { href: RESOURCES_PATH, label: "Resources" };

export const SETU_LOGIN = "https://setu.vayasyaseva.com";

/**
 * The jobs door when no market is decided: /jobs, which lists every market
 * (no market is the default, owner direction 17 Oct 2026), in `locale`.
 * Never the neutral URL: that is the language picker, outside the site's
 * root layout, so the client router could not enter it (a full reload, and
 * sometimes a click that did nothing). On English pages, pass the reader's
 * saved language (useJobsLocale, components/i18n/jobs-link.tsx).
 * A decided market's door is jobsAreaHref instead.
 */
export const jobsDoorHref = (locale: Locale) => nearestLocalePath("/jobs", locale);

/** "Looking for work? Jobs": the business menu and footer line. */
export const WORK_DOOR: Record<Locale, { lead: string; label: string }> = {
  "en-IN": { lead: "Looking for work?", label: "Jobs" },
  "hi-IN": { lead: "काम चाहिए?", label: "नौकरी" },
  "hi-Latn-IN": { lead: "Kaam chahiye?", label: "Jobs" },
  "pa-IN": { lead: "ਕੰਮ ਚਾਹੀਦਾ ਹੈ?", label: "ਨੌਕਰੀਆਂ" },
  "kn-IN": { lead: "ಕೆಲಸ ಬೇಕೇ?", label: "ಉದ್ಯೋಗಗಳು" },
  "te-IN": { lead: "పని కావాలా?", label: "జాబ్స్" },
};

/**
 * Reference pages, listed once published, in one order for the bar, the
 * menu and the footer (owner, 10 Dec 2026). `long` is the footer's label
 * where the menu's would be unclear out of context. `group`: the menu's and
 * the bar's "More" groups, the same as the Resources page's (a topic with a
 * page per state, one law for every state, a tool).
 */
type ReferenceGroup = "state" | "same" | "tool";
const REFERENCE: (NavLink & { long?: string; short?: string; bar?: "main" | "more"; group?: ReferenceGroup })[] = [
  // One link per topic (owner, 18 Oct 2026: the footer had grown to 13).
  // State pages and the VDA tracker are one click away on their hub, their one home.
  // The index first: the bar's Resources, the footer column's "All resources".
  { href: RESOURCES_PATH, label: "Resources", long: "All resources", bar: "main" },
  // By state, most read and searched first (Umami and Keyword Planner, 10 Dec 2026):
  // the four with the most demand in the bar, the rest under "More".
  { href: WAGE_HUB_PATH, label: "Minimum wages", bar: "main", group: "state" },
  { href: HOLIDAYS_PATH, label: "Holidays", long: "Holiday lists and factory holidays", bar: "main", group: "state" },
  { href: "/professional-tax", label: "Professional Tax", bar: "main", group: "state" },
  { href: SE_PATH, label: "Shops and Establishments", short: "Shop Act", long: "Shops and Establishments by state", bar: "main", group: "state" },
  { href: LWF_PATH, label: "Labour Welfare Fund", bar: "more", group: "state" },
  { href: "/epf", label: "EPF", long: "EPF for employers", bar: "more", group: "same" },
  { href: "/esic", label: "ESIC", long: "ESIC for employers", bar: "more", group: "same" },
  { href: "/bonus", label: "Bonus", long: "Statutory bonus", bar: "more", group: "same" },
  { href: "/gratuity", label: "Gratuity", long: "Gratuity", bar: "more", group: "same" },
  { href: "/ctc-calculator", label: "CTC calculator", long: "What a worker costs", bar: "more", group: "tool" },
  { href: guidePath("new-labour-codes"), label: "Labour codes guide" },
  { href: WAGE_METHOD_PATH, label: "How we check", long: "How we check minimum wages" },
];
export const referenceLinks = (long = false): NavLink[] =>
  REFERENCE.filter((l) => linkable(l.href, "en-IN")).map((l) => ({ href: l.href, label: long ? (l.long ?? l.label) : l.label }));

const GROUP_LABELS: Record<ReferenceGroup, string> = { state: "By state", same: "Same in every state", tool: "Tools" };
export type NavGroup = { label: string; links: NavLink[] };
const grouped = (rows: typeof REFERENCE): NavGroup[] =>
  (Object.keys(GROUP_LABELS) as ReferenceGroup[])
    .map((g) => ({ label: GROUP_LABELS[g], links: rows.filter((l) => l.group === g).map((l) => ({ href: l.href, label: l.label })) }))
    .filter((g) => g.links.length > 0);

/**
 * The reference header's bar. Every topic hub stays one click from any
 * reference page (owner, 18 Oct 2026), but nine in a row was too many
 * (owner, 10 Dec 2026): the index and the four by-state topics with the
 * most demand in the bar, the rest under "More" in labelled groups.
 */
export const referenceBarLinks = (): { main: NavLink[]; more: NavGroup[] } => {
  const shown = REFERENCE.filter((l) => l.bar && linkable(l.href, "en-IN"));
  return {
    main: shown.filter((l) => l.bar === "main").map((l) => ({ href: l.href, label: l.short ?? l.label })),
    more: grouped(shown.filter((l) => l.bar === "more")),
  };
};

/** The reference menu: every topic in its group, in the bar's order. */
export const referenceMenuGroups = (): NavGroup[] => grouped(REFERENCE.filter((l) => linkable(l.href, "en-IN")));

/** The jobs header, menu and footer, in the page's language. */
export const JOBS_NAV: Record<
  Locale,
  {
    business: string; enquiries: string; apply: string; menu: string; sections: string; more: string; openMenu: string; language: string;
    logo: string; haridwar: string; details: string; privacy: string; terms: string; english: string;
    /** The jobs menu: the open jobs on /jobs, the places list and the qualification hubs. */
    openNow: string; places: string; forWhom: string;
  }
> = {
  "en-IN": {
    business: "For businesses", enquiries: "Business enquiries", apply: "Apply", menu: "Jobs", sections: "Site sections", more: "More",
    openMenu: "Open navigation", language: "Language", logo: "Vayasya Seva jobs",
    haridwar: "Jobs in Haridwar", details: "Your details", privacy: "Privacy", terms: "Terms", english: "",
    openNow: "Open jobs now", places: "Places", forWhom: "Jobs for",
  },
  "hi-IN": {
    business: "कंपनियों के लिए", enquiries: "पूछताछ", apply: "अप्लाई करें", menu: "नौकरी", sections: "साइट के हिस्से", more: "और",
    openMenu: "मेन्यू खोलें", language: "भाषा", logo: "Vayasya Seva नौकरी",
    haridwar: "हरिद्वार में नौकरी", details: "आपकी जानकारी", privacy: "गोपनीयता", terms: "नियम", english: " (अंग्रेज़ी में)",
    openNow: "अभी की नौकरियाँ", places: "जगह", forWhom: "किसके लिए",
  },
  "hi-Latn-IN": {
    business: "Companies ke liye", enquiries: "Enquiry", apply: "Apply karein", menu: "Jobs", sections: "Site ke hisse", more: "Aur",
    openMenu: "Menu kholein", language: "Bhasha", logo: "Vayasya Seva jobs",
    haridwar: "Haridwar mein job", details: "Aapki jaankari", privacy: "Privacy", terms: "Terms", english: " (English)",
    openNow: "Abhi ki naukriyan", places: "Jagah", forWhom: "Kiske liye",
  },
  "pa-IN": {
    business: "ਕੰਪਨੀਆਂ ਲਈ", enquiries: "ਪੁੱਛਗਿੱਛ", apply: "ਅਪਲਾਈ ਕਰੋ", menu: "ਨੌਕਰੀਆਂ", sections: "ਸਾਈਟ ਦੇ ਹਿੱਸੇ", more: "ਹੋਰ",
    openMenu: "ਮੀਨੂ ਖੋਲ੍ਹੋ", language: "ਭਾਸ਼ਾ", logo: "Vayasya Seva ਨੌਕਰੀਆਂ",
    haridwar: "ਹਰਿਦੁਆਰ ਵਿੱਚ ਨੌਕਰੀ", details: "ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ", privacy: "ਪ੍ਰਾਈਵੇਸੀ", terms: "ਨਿਯਮ", english: " (English)",
    openNow: "ਹੁਣ ਦੀਆਂ ਨੌਕਰੀਆਂ", places: "ਥਾਂ", forWhom: "ਕਿਸ ਲਈ",
  },
  "kn-IN": {
    business: "ಕಂಪನಿಗಳಿಗೆ", enquiries: "ಬಿಸಿನೆಸ್ ಎನ್‌ಕ್ವೈರಿ", apply: "ಅರ್ಜಿ ಹಾಕಿ", menu: "ಉದ್ಯೋಗಗಳು", sections: "ಸೈಟ್‌ನ ವಿಭಾಗಗಳು", more: "ಇನ್ನಷ್ಟು",
    openMenu: "ಮೆನು ತೆರೆಯಿರಿ", language: "ಭಾಷೆ", logo: "Vayasya Seva ಉದ್ಯೋಗಗಳು",
    haridwar: "ಹರಿದ್ವಾರದಲ್ಲಿ ಉದ್ಯೋಗ", details: "ನಿಮ್ಮ ಮಾಹಿತಿ", privacy: "ಗೌಪ್ಯತೆ", terms: "ನಿಯಮಗಳು", english: " (English)",
    openNow: "ಈಗ ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳು", places: "ಸ್ಥಳಗಳು", forWhom: "ಯಾರಿಗೆ",
  },
  "te-IN": {
    business: "కంపెనీల కోసం", enquiries: "ఎంక్వైరీలు", apply: "దరఖాస్తు చేయండి", menu: "ఉద్యోగాలు", sections: "సైట్ విభాగాలు", more: "మరిన్ని",
    openMenu: "మెనూ తెరవండి", language: "భాష", logo: "Vayasya Seva ఉద్యోగాలు",
    haridwar: "హరిద్వార్‌లో ఉద్యోగాలు", details: "మీ వివరాలు", privacy: "గోప్యత", terms: "నిబంధనలు", english: " (English)",
    openNow: "ఇప్పుడు ఉన్న ఉద్యోగాలు", places: "ప్రాంతాలు", forWhom: "ఎవరికి",
  },
};

/**
 * The four work groups on /jobs (each a #id on that page, listing the roles
 * in JOB_GROUP_ROLES). The jobs menu leaves them out (owner, 1 Dec 2026: the
 * place decides, work only orders); the qualification hubs stay in it.
 */
export const JOB_GROUPS: Record<Locale, { id: JobGroupId; label: string }[]> = {
  "en-IN": [
    { id: "helper", label: "Helper, packing and warehouse" },
    { id: "machine", label: "Machine and forklift" },
    { id: "iti", label: "ITI trades" },
    { id: "office", label: "Office and data entry" },
  ],
  "hi-IN": [
    { id: "helper", label: "हेल्पर, पैकिंग और वेयरहाउस" },
    { id: "machine", label: "मशीन और फ़ोर्कलिफ़्ट" },
    { id: "iti", label: "आईटीआई ट्रेड" },
    { id: "office", label: "ऑफ़िस और डेटा एंट्री" },
  ],
  "hi-Latn-IN": [
    { id: "helper", label: "Helper, packing aur warehouse" },
    { id: "machine", label: "Machine aur forklift" },
    { id: "iti", label: "ITI trade" },
    { id: "office", label: "Office aur data entry" },
  ],
  "pa-IN": [
    { id: "helper", label: "ਹੈਲਪਰ, ਪੈਕਿੰਗ ਅਤੇ ਵੇਅਰਹਾਊਸ" },
    { id: "machine", label: "ਮਸ਼ੀਨ ਅਤੇ ਫ਼ੋਰਕਲਿਫ਼ਟ" },
    { id: "iti", label: "ਆਈਟੀਆਈ ਟ੍ਰੇਡ" },
    { id: "office", label: "ਦਫ਼ਤਰ ਅਤੇ ਡਾਟਾ ਐਂਟਰੀ" },
  ],
  "kn-IN": [
    { id: "helper", label: "ಹೆಲ್ಪರ್, ಪ್ಯಾಕಿಂಗ್ ಮತ್ತು ವೇರ್‌ಹೌಸ್" },
    { id: "machine", label: "ಮೆಷಿನ್ ಮತ್ತು ಫೋರ್ಕ್‌ಲಿಫ್ಟ್" },
    { id: "iti", label: "ITI ಟ್ರೇಡ್‌ಗಳು" },
    { id: "office", label: "ಆಫೀಸ್ ಮತ್ತು ಡೇಟಾ ಎಂಟ್ರಿ" },
  ],
  "te-IN": [
    { id: "helper", label: "హెల్పర్, ప్యాకింగ్ మరియు వేర్‌హౌస్" },
    { id: "machine", label: "మెషిన్ మరియు ఫోర్క్‌లిఫ్ట్" },
    { id: "iti", label: "ITI ట్రేడ్‌లు" },
    { id: "office", label: "ఆఫీస్ మరియు డేటా ఎంట్రీ" },
  ],
};

/** The group links; seo:check fails if a group's #id is missing from /jobs. */
export const jobGroupLinks = (locale: Locale): NavLink[] =>
  JOB_GROUPS[locale].map((g) => ({ href: `${nearestLocalePath("/jobs", locale)}#${g.id}`, label: g.label }));

export const JOB_HUB_LINKS: Record<Locale, { slug: string; label: string }[]> = {
  "en-IN": [
    { slug: "freshers", label: "Freshers" },
    { slug: "10th-pass", label: "10th pass" },
    { slug: "12th-pass", label: "12th pass" },
  ],
  "hi-IN": [
    { slug: "freshers", label: "फ़्रेशर" },
    { slug: "10th-pass", label: "10वीं पास" },
    { slug: "12th-pass", label: "12वीं पास" },
  ],
  "hi-Latn-IN": [
    { slug: "freshers", label: "Fresher" },
    { slug: "10th-pass", label: "10th pass" },
    { slug: "12th-pass", label: "12th pass" },
  ],
  "pa-IN": [
    { slug: "freshers", label: "ਫ਼ਰੈਸ਼ਰ" },
    { slug: "10th-pass", label: "10ਵੀਂ ਪਾਸ" },
    { slug: "12th-pass", label: "12ਵੀਂ ਪਾਸ" },
  ],
  "kn-IN": [
    { slug: "freshers", label: "ಫ್ರೆಷರ್ಸ್" },
    { slug: "10th-pass", label: "SSLC (10ನೇ) ಪಾಸ್" },
    { slug: "12th-pass", label: "PUC (12ನೇ) ಪಾಸ್" },
  ],
  "te-IN": [
    { slug: "freshers", label: "ఫ్రెషర్స్" },
    { slug: "10th-pass", label: "10వ తరగతి పాస్" },
    { slug: "12th-pass", label: "ఇంటర్ / 12వ తరగతి పాస్" },
  ],
};

/** The jobs footer's links: every market's hub (MARKET_ORDER), the qualification hubs and the applicant notice once published. */
export function jobsFooterLinks(locale: Locale): NavLink[] {
  const t = JOBS_NAV[locale];
  return [
    ...orderedJobMarkets().map((id) => ({ href: nearestLocalePath(jobsHubPath(id as Exclude<ClusterId, "other">), locale), label: JOBS_AREA_LABEL[locale][id] ?? id })),
    ...JOB_HUB_LINKS[locale].map((h) => ({ href: nearestLocalePath(`/jobs/${h.slug}`, locale), label: h.label })),
    ...(linkable("/jobs/privacy", locale) ? [{ href: localePath("/jobs/privacy", locale), label: t.details }] : []),
  ];
}
