/**
 * The WhatsApp message after a phone call: what a caller who said yes on the
 * call is sent, from the Business number (+91 78958 50598, Fast2SMS).
 *
 *   summary  wants workers: what was noted, a request for the company's GST
 *            certificate and the site's address, the page about that work and
 *            the page about the company
 *   jobs     looking for a job: the jobs page for their place, else their work
 *
 * Both are meant to be filed by Meta as Utility: the answer to the caller's
 * own call, with no offer in it (crew-templates.ts has what Meta refused).
 * Submitted by `whatsapp-templates.mts --create --only=call`; the approved
 * Fast2SMS message ids go in CALL_TEMPLATES. A message with no id is not sent.
 */
import { variableValue } from "../../talent/lib/crew-templates.ts";
import type { PhoneCall } from "./call.ts";

export const CALL_MESSAGE_KINDS = ["summary", "jobs"] as const;
export type CallMessageKind = (typeof CALL_MESSAGE_KINDS)[number];

export const CALL_LOCALES = ["en-IN", "hi-IN", "kn-IN", "te-IN"] as const;
export type CallLocale = (typeof CALL_LOCALES)[number];

const SITE = "https://www.vayasyaseva.com";

export interface CallTemplate {
  kind: CallMessageKind;
  locale: CallLocale;
  /** Meta's template name, the same in every language. */
  name: string;
  language: "en" | "hi" | "kn" | "te";
  text: string;
  /** One example value per variable, for Meta's review. */
  example: string[];
}

// summary: {{1}} work, {{2}} place, {{3}} company, {{4}} the page about the work. jobs: {{1}} the jobs page.
const WORDS: Record<CallLocale, Record<CallMessageKind, string> & { later: string }> = {
  "en-IN": {
    summary:
      "Thank you for calling Vayasya Seva. This is what we noted on the call:\n\nWork: {{1}}\nPlace: {{2}}\nCompany: {{3}}\n\n" +
      "Our team will call you soon. If anything is not right, please tell us here.\n\n" +
      "To help us prepare, could you please send your company's GST certificate and the site's address here?\n\n" +
      `About this work: {{4}}\nOur company details: ${SITE}/en-in/about\n\nThis number takes messages only, not calls.`,
    jobs:
      "You called Vayasya Seva about a job. You can see the work and apply on this page:\n{{1}}\n\n" +
      "If you have a question, please ask it here. You can send a voice note too.\n\n" +
      "Vayasya Seva never charges a fee. If anyone asks you for money, please tell us here.\n\nThis number takes messages only, not calls.",
    later: "we will ask you on the call",
  },
  "hi-IN": {
    summary:
      "Vayasya Seva को कॉल करने के लिए धन्यवाद। कॉल पर हमने यह नोट किया है:\n\nकाम: {{1}}\nजगह: {{2}}\nकंपनी: {{3}}\n\n" +
      "हमारी टीम आपको जल्दी कॉल करेगी। कुछ ठीक न हो तो कृपया यहीं बता दीजिए।\n\n" +
      "हम तैयारी कर सकें, इसके लिए क्या आप अपनी कंपनी का GST certificate और काम की जगह का पता यहीं भेज सकते हैं?\n\n" +
      `इस काम के बारे में: {{4}}\nहमारी कंपनी की जानकारी: ${SITE}/en-in/about\n\nइस नंबर पर सिर्फ़ मैसेज आते हैं, कॉल नहीं।`,
    jobs:
      "आपने नौकरी के लिए Vayasya Seva को कॉल किया था। इस पेज पर आप काम देखकर आवेदन कर सकते हैं:\n{{1}}\n\n" +
      "कोई सवाल हो तो कृपया यहीं पूछिए। आप वॉइस नोट भी भेज सकते हैं।\n\n" +
      "Vayasya Seva कोई फ़ीस नहीं लेती। कोई पैसे माँगे तो कृपया हमें यहीं बताइए।\n\nइस नंबर पर सिर्फ़ मैसेज आते हैं, कॉल नहीं।",
    later: "कॉल पर पूछ लेंगे",
  },
  "kn-IN": {
    summary:
      "Vayasya Seva ಗೆ ಕರೆ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ಕರೆಯಲ್ಲಿ ನಾವು ಬರೆದುಕೊಂಡದ್ದು:\n\nಕೆಲಸ: {{1}}\nಸ್ಥಳ: {{2}}\nಕಂಪನಿ: {{3}}\n\n" +
      "ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಬೇಗ ಕರೆ ಮಾಡುತ್ತದೆ. ಏನಾದರೂ ಸರಿಯಿಲ್ಲದಿದ್ದರೆ ದಯವಿಟ್ಟು ಇಲ್ಲೇ ತಿಳಿಸಿ.\n\n" +
      "ನಾವು ಸಿದ್ಧತೆ ಮಾಡಿಕೊಳ್ಳಲು, ನಿಮ್ಮ ಕಂಪನಿಯ GST certificate ಮತ್ತು ಕೆಲಸದ ಸ್ಥಳದ ವಿಳಾಸವನ್ನು ದಯವಿಟ್ಟು ಇಲ್ಲಿ ಕಳುಹಿಸುತ್ತೀರಾ?\n\n" +
      `ಈ ಕೆಲಸದ ಬಗ್ಗೆ: {{4}}\nನಮ್ಮ ಕಂಪನಿಯ ವಿವರ: ${SITE}/en-in/about\n\nಈ ನಂಬರ್ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಕರೆಗಳನ್ನು ಅಲ್ಲ.`,
    jobs:
      "ನೀವು ಕೆಲಸಕ್ಕಾಗಿ Vayasya Seva ಗೆ ಕರೆ ಮಾಡಿದ್ದಿರಿ. ಈ ಪುಟದಲ್ಲಿ ಕೆಲಸಗಳನ್ನು ನೋಡಿ ಅರ್ಜಿ ಹಾಕಬಹುದು:\n{{1}}\n\n" +
      "ಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ದಯವಿಟ್ಟು ಇಲ್ಲೇ ಕೇಳಿ. ನೀವು ವಾಯ್ಸ್ ನೋಟ್ ಕೂಡ ಕಳುಹಿಸಬಹುದು.\n\n" +
      "Vayasya Seva ಯಾವುದೇ ಶುಲ್ಕ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ಯಾರಾದರೂ ಹಣ ಕೇಳಿದರೆ ದಯವಿಟ್ಟು ನಮಗೆ ಇಲ್ಲೇ ತಿಳಿಸಿ.\n\nಈ ನಂಬರ್ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಕರೆಗಳನ್ನು ಅಲ್ಲ.",
    later: "ಕರೆಯಲ್ಲಿ ಕೇಳುತ್ತೇವೆ",
  },
  "te-IN": {
    summary:
      "Vayasya Seva కు కాల్ చేసినందుకు ధన్యవాదాలు. కాల్‌లో మేము రాసుకున్నది:\n\nపని: {{1}}\nస్థలం: {{2}}\nకంపెనీ: {{3}}\n\n" +
      "మా టీమ్ మీకు త్వరగా కాల్ చేస్తుంది. ఏదైనా సరిగ్గా లేకపోతే దయచేసి ఇక్కడే చెప్పండి.\n\n" +
      "మేము సిద్ధం కావడానికి, మీ కంపెనీ GST certificate మరియు పని జరిగే చోటు చిరునామా దయచేసి ఇక్కడ పంపగలరా?\n\n" +
      `ఈ పని గురించి: {{4}}\nమా కంపెనీ వివరాలు: ${SITE}/en-in/about\n\nఈ నంబర్‌కు మెసేజ్‌లు మాత్రమే వస్తాయి, కాల్స్ కాదు.`,
    jobs:
      "మీరు ఉద్యోగం కోసం Vayasya Seva కు కాల్ చేశారు. ఈ పేజీలో పనులు చూసి దరఖాస్తు చేయవచ్చు:\n{{1}}\n\n" +
      "ఏదైనా ప్రశ్న ఉంటే దయచేసి ఇక్కడే అడగండి. మీరు వాయిస్ నోట్ కూడా పంపవచ్చు.\n\n" +
      "Vayasya Seva ఎలాంటి ఫీజు తీసుకోదు. ఎవరైనా డబ్బు అడిగితే దయచేసి మాకు ఇక్కడే చెప్పండి.\n\nఈ నంబర్‌కు మెసేజ్‌లు మాత్రమే వస్తాయి, కాల్స్ కాదు.",
    later: "కాల్‌లో అడుగుతాము",
  },
};

const NAMES: Record<CallMessageKind, string> = { summary: "vspl_call_summary", jobs: "vspl_call_jobs_page" };

export const CALL_TEMPLATE_TEXT: CallTemplate[] = CALL_LOCALES.flatMap((locale) =>
  CALL_MESSAGE_KINDS.map((kind) => ({
    kind,
    locale,
    name: NAMES[kind],
    language: locale.slice(0, 2) as CallTemplate["language"],
    text: WORDS[locale][kind],
    example: kind === "summary"
      ? ["10 loaders and 5 packers", "Haridwar", "Example Plastics", `${SITE}/en-in/services/loading-unloading-labour`]
      : [locale === "hi-IN" ? `${SITE}/hi-in/jobs/haridwar` : locale === "kn-IN" ? `${SITE}/kn-in/jobs/bengaluru` : `${SITE}/en-in/jobs/haridwar`],
  })),
);

/**
 * Fast2SMS message ids of the approved templates (30 Dec 2026). Kannada and
 * Telugu wait for a native speaker to read them: until their ids are here, the
 * phone agent must not offer WhatsApp in those languages (WHATSAPP_AFTER_CALL).
 */
export const CALL_TEMPLATES: Record<CallMessageKind, Partial<Record<CallLocale, number>>> = {
  summary: { "en-IN": 59103, "hi-IN": 59105 },
  jobs: { "en-IN": 59104, "hi-IN": 59106 },
};

export function callTemplate(kind: CallMessageKind, locale: CallLocale): CallTemplate {
  return CALL_TEMPLATE_TEXT.find((t) => t.kind === kind && t.locale === locale)!;
}

export const renderCallMessage = (kind: CallMessageKind, locale: CallLocale, values: string[]) =>
  callTemplate(kind, locale).text.replace(/\{\{(\d+)\}\}/g, (_m, n: string) => values[Number(n) - 1] ?? "");

/** The language of the call; anything else gets Hindi, as the assistant does. */
export function callLocale(language: string): CallLocale {
  return ({ English: "en-IN", Kannada: "kn-IN", Telugu: "te-IN" } as Record<string, CallLocale>)[language] ?? "hi-IN";
}

// --- the page that fits ---------------------------------------------------------------

/** The site's places, by what the assistant notes as the city. The first match wins, so a city comes before its State. */
const PLACES: [string, RegExp][] = [
  ["haridwar", /haridwar|sidcul|roorkee|bhagwanpur|bahadrabad/i],
  ["dehradun", /dehradun|selaqui/i],
  ["bengaluru", /bengaluru|bangalore|peenya|whitefield|bommasandra|jigani|hoskote|nelamangala|dabaspet|bidadi|devanahalli|doddaballapur/i],
  ["hyderabad", /hyderabad|secunderabad|patancheru|medchal|jeedimetla|cherlapally|shamshabad/i],
  ["visakhapatnam", /visakhapatnam|vishakhapatnam|vizag|gajuwaka|atchutapuram|parawada|duvvada/i],
  ["kapurthala", /kapurthala/i],
  ["jalandhar", /jalandhar|phagwara|goraya/i],
  ["delhi-ncr", /delhi|noida|gurugram|gurgaon|manesar|faridabad|ghaziabad/i],
  ["uttarakhand", /uttarakhand|rudrapur|pantnagar|kashipur/i],
  ["punjab", /punjab|ludhiana|amritsar|mohali/i],
  ["andhra-pradesh", /andhra|vijayawada|guntur|tirupati/i],
  ["telangana", /telangana|warangal/i],
];

/** /jobs/<role>, by what they said they do. The narrower work first. */
const ROLES: [string, RegExp][] = [
  ["data-entry-operator", /data entry|computer|typing/i],
  ["forklift-operator", /forklift/i],
  ["electrician", /electric/i],
  ["welder", /weld/i],
  ["fitter", /fitter/i],
  ["iti-trades", /\biti\b|technician|mechanic/i],
  ["machine-operator", /machine|operator/i],
  ["housekeeping", /housekeep|clean|sweep/i],
  ["packing", /pack/i],
  ["warehouse", /warehouse|load|godown|picker/i],
  ["factory-helper", /helper|factory|labou?r|production/i],
];

const SERVICES: [string, RegExp][] = [
  ["housekeeping", /housekeep|clean|sweep/i],
  ["facility-management", /pantry|garden|facility|office boy/i],
  ["loading-unloading-labour", /load/i],
  ["factory-labour", /helper|pack|factory|machine|operator|production|labou?r|fitter|weld|electric|technician|forklift|warehouse/i],
];
const HOUSEKEEPING_PLACES = ["delhi-ncr", "bengaluru", "hyderabad", "dehradun"];
/** Places with a page under /locations but none under /jobs, and the other way round. */
const NO_JOBS_PAGE = ["delhi-ncr"];
const LOCATION_PLACES = ["haridwar", "dehradun", "bengaluru", "hyderabad", "visakhapatnam", "jalandhar", "delhi-ncr", "uttarakhand"];

const match = (pairs: [string, RegExp][], text: string) => pairs.find(([, words]) => words.test(text))?.[0] ?? null;

/** The jobs page for the place they want work in, else for the work they do, else all jobs; in their language where the site has it. */
export function jobsPage(city: string, work: string, locale: CallLocale): string {
  const place = match(PLACES, city);
  const slug = place && !NO_JOBS_PAGE.includes(place) ? place : match(ROLES, work);
  // The site has every jobs page in Hindi, two in Kannada and none in Telugu.
  const segment = locale === "hi-IN" ? "hi-in" : locale === "kn-IN" && (!slug || slug === "bengaluru") ? "kn-in" : "en-in";
  return `${SITE}/${segment}/jobs${slug ? `/${slug}` : ""}`;
}

/** The page about the work they need, else about their place, else all services. These are in English. */
export function workPage(requirement: string, city: string): string {
  const place = match(PLACES, city);
  const service = match(SERVICES, requirement);
  if (service === "housekeeping" && place && HOUSEKEEPING_PLACES.includes(place)) return `${SITE}/en-in/services/housekeeping/${place}`;
  if (service) return `${SITE}/en-in/services/${service}`;
  return place && LOCATION_PLACES.includes(place) ? `${SITE}/en-in/locations/${place}` : `${SITE}/en-in/services`;
}

// --- what a call gets -------------------------------------------------------------------

export interface CallMessage {
  kind: CallMessageKind;
  phone: string;
  locale: CallLocale;
  values: string[];
}

/** The message for a call, or null: they did not say yes, the number cannot have WhatsApp, or it is another kind of call. */
export function messageFor(call: PhoneCall): CallMessage | null {
  if (call.whatsapp !== "yes" || !/^\+91[6-9]\d{9}$/.test(call.phone)) return null;
  const locale = callLocale(call.language);
  const later = WORDS[locale].later;
  const said = (text: string) => variableValue(text || later);
  if (call.kind === "wants workers") {
    return { kind: "summary", phone: call.phone, locale, values: [said(call.requirement), said(call.city), said(call.company), workPage(call.requirement, call.city)] };
  }
  if (call.kind === "job seeker") return { kind: "jobs", phone: call.phone, locale, values: [jobsPage(call.city, call.requirement, locale)] };
  return null;
}
