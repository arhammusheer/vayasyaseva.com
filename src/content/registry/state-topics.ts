import { linkable } from "./index";
import { HOLIDAYS_PATH, LWF_PATH, PT_PATH, SE_PATH, WAGE_HUB_PATH } from "./identifiers";

/**
 * The topics with a page per state, and how those pages link to each other:
 * a state's other topics, and the same topic in nearby states. Used by the
 * pages' end (primitives.tsx TopicEnd, the wage pages) and the footer's
 * state column. Every path is `${base}/${slug}`; only published pages show.
 */
export const STATE_TOPICS = [
  { base: WAGE_HUB_PATH, label: "Minimum wages", nearby: "Minimum wages in nearby states" },
  { base: HOLIDAYS_PATH, label: "Holidays", nearby: "Holiday list of nearby states" },
  { base: PT_PATH, label: "Professional Tax", nearby: "Professional Tax in nearby states" },
  { base: LWF_PATH, label: "Labour Welfare Fund", nearby: "Labour Welfare Fund in nearby states" },
  { base: SE_PATH, label: "Shops and Establishments", nearby: "Shops and Establishments in nearby states" },
] as const;

/**
 * The states a reader with units in one state is likely to need next:
 * mostly the ones that border it, closest first. Every state has at least
 * three, so a small state's page is never reached from its hub alone.
 */
export const NEARBY_STATES: Readonly<Record<string, readonly string[]>> = {
  "andhra-pradesh": ["telangana", "tamil-nadu", "karnataka", "odisha", "puducherry"],
  assam: ["meghalaya", "nagaland", "manipur", "mizoram", "tripura", "sikkim", "west-bengal"],
  bihar: ["jharkhand", "uttar-pradesh", "west-bengal", "sikkim"],
  chandigarh: ["punjab", "haryana", "himachal-pradesh"],
  delhi: ["haryana", "uttar-pradesh", "rajasthan", "uttarakhand", "chandigarh"],
  goa: ["maharashtra", "karnataka", "kerala"],
  gujarat: ["maharashtra", "rajasthan", "madhya-pradesh", "goa"],
  haryana: ["delhi", "punjab", "chandigarh", "uttar-pradesh", "rajasthan", "himachal-pradesh", "jammu-and-kashmir"],
  "himachal-pradesh": ["punjab", "haryana", "uttarakhand", "chandigarh", "jammu-and-kashmir"],
  "jammu-and-kashmir": ["punjab", "himachal-pradesh", "chandigarh"],
  jharkhand: ["bihar", "west-bengal", "odisha", "uttar-pradesh"],
  karnataka: ["tamil-nadu", "andhra-pradesh", "telangana", "maharashtra", "kerala", "goa"],
  kerala: ["tamil-nadu", "karnataka", "puducherry", "goa"],
  "madhya-pradesh": ["maharashtra", "uttar-pradesh", "rajasthan", "gujarat"],
  maharashtra: ["gujarat", "karnataka", "telangana", "madhya-pradesh", "goa"],
  manipur: ["assam", "nagaland", "mizoram", "meghalaya"],
  meghalaya: ["assam", "nagaland", "tripura", "sikkim", "manipur"],
  mizoram: ["assam", "tripura", "manipur"],
  nagaland: ["assam", "manipur", "meghalaya"],
  odisha: ["west-bengal", "jharkhand", "andhra-pradesh", "bihar"],
  puducherry: ["tamil-nadu", "kerala", "andhra-pradesh"],
  punjab: ["haryana", "chandigarh", "himachal-pradesh", "jammu-and-kashmir", "rajasthan"],
  rajasthan: ["gujarat", "haryana", "madhya-pradesh", "uttar-pradesh", "delhi", "punjab"],
  sikkim: ["west-bengal", "assam", "bihar", "meghalaya"],
  "tamil-nadu": ["karnataka", "kerala", "andhra-pradesh", "puducherry"],
  telangana: ["andhra-pradesh", "karnataka", "maharashtra", "tamil-nadu"],
  tripura: ["assam", "mizoram", "meghalaya", "west-bengal"],
  "uttar-pradesh": ["uttarakhand", "delhi", "haryana", "bihar", "madhya-pradesh", "rajasthan"],
  uttarakhand: ["uttar-pradesh", "himachal-pradesh", "haryana", "delhi"],
  "west-bengal": ["odisha", "jharkhand", "bihar", "sikkim", "assam", "tripura"],
};

export const stateName = (slug: string) =>
  slug === "central" ? "Central government" : slug.split("-").map((w) => (w === "and" ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

/** The topic and state a neutral path is about; undefined for a hub, a tool or a page about no state. */
export function stateOfPath(path: string) {
  const topic = STATE_TOPICS.find((t) => path.startsWith(`${t.base}/`));
  const slug = topic && path.slice(topic.base.length + 1);
  return topic && slug && (slug === "central" || Object.hasOwn(NEARBY_STATES, slug)) ? { topic, slug } : undefined;
}

/** A state's published pages, but for the one at `path`. */
export const stateTopicLinks = (slug: string, path?: string) =>
  STATE_TOPICS.map((t) => ({ href: `${t.base}/${slug}`, label: t.label })).filter((l) => l.href !== path && linkable(l.href, "en-IN"));

/** The same topic in the nearby states with a published page. */
export function nearbyStateLinks(path: string) {
  const at = stateOfPath(path);
  const links = (at ? (NEARBY_STATES[at.slug] ?? []) : []).map((slug) => ({ href: `${at!.topic.base}/${slug}`, name: stateName(slug) })).filter((l) => linkable(l.href, "en-IN"));
  return at && links.length ? { label: at.topic.nearby, topic: at.topic.label, links } : undefined;
}
