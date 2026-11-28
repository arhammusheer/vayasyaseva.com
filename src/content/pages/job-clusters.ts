import type { FaqItem } from "../types";
import { jobsLocale } from "@/lib/i18n";
import type { JobsLocale, Locale } from "@/lib/i18n";
import type { ClusterId } from "@/content/registry/identifiers";
import type { PayBasis } from "@/content/pay";
import { AGE_FAQ } from "./job-hubs";

/**
 * Jobs hubs for one market, under /jobs/<cluster> (PLAN §5.3): Haridwar and
 * Kapurthala with open work; Bengaluru, Dehradun, Jalandhar, Visakhapatnam,
 * Uttarakhand (outside Haridwar and Dehradun), Punjab (outside Jalandhar and
 * Kapurthala), Andhra Pradesh (outside Visakhapatnam), Hyderabad and Telangana (outside Hyderabad) as worker lists (no openings named, no estates, no
 * "vacancy" in the title, PLAN §5.3 "hubs where no roles are open now"). A
 * cluster gets one only once it is in src/content/registry/clusters.ts and
 * its page is in pages.ts.
 *
 * The page is a landing for "haridwar job vacancy" and the one form page
 * every Apply link opens: the lede names the areas, then the form, what
 * happens after you apply and three questions (role links live on /jobs). "Who pays me?" is the only payroll line on the jobs
 * side. Job-page voice (PLAN §6.2): short sentences, words a class-10 reader
 * knows. Claims discipline: no promised call, no guarantee of work, no
 * employer names, no part-time. The one pay figure is a market's `pay`:
 * the state's unskilled minimum wage with the employer's PF and ESI, as a
 * day's floor ("₹600+ a day" in Punjab, the figure Kapurthala's ads carry
 * since 24 Oct 2026; "₹580+ a day" in Uttarakhand since 29 Nov 2026),
 * broken down from the wage dataset (src/content/pay.ts). Only states whose
 * minimum wage is one rate for the whole state and the work these hubs
 * offer get one; no wage above the minimum is promised. hi-IN and
 * hi-Latn-IN are drafts pending native review.
 */
export interface JobClusterCopy {
  slug: Extract<ClusterId, "haridwar" | "bengaluru" | "jalandhar" | "kapurthala" | "uttarakhand" | "punjab" | "dehradun" | "visakhapatnam" | "andhra-pradesh" | "hyderabad" | "telangana">;
  /** Short name for breadcrumbs. */
  name: string;
  metaTitle: string;
  description: string;
  /** The share image's label only: the page itself has no eyebrow. */
  eyebrow: string;
  heading: string;
  /** Where the work is: the area names. */
  lede: string;
  /** What happens after you apply, as a three-step strip. */
  after: { label: string; steps: [string, string, string] };
  faqTitle: string;
  faqs: FaqItem[];
  /** The day's pay at the state minimum wage, where the dataset supports one figure for the market. Shown under the lede only where present. */
  pay?: ClusterPay;
}

/**
 * The pay line and its breakdown. `basis` names the minimum wage the
 * figures are worked out from (src/content/pay.ts); the copy only words them.
 */
export interface ClusterPay {
  basis: PayBasis;
  /** The big figure: "₹600+ a day". */
  figure: string;
  /** Directly under it: "including PF + ESI". */
  includes: string;
  how: {
    summary: string;
    /** The wage line, given the monthly minimum as printed ("₹13,486"). */
    wage: (monthly: string) => string;
    employerPf: string;
    employerEsic: string;
    total: string;
    workerShare: string;
    takeHome: string;
    note: string;
  };
}

type PayLocale = "en-IN" | "hi-IN" | "hi-Latn-IN" | "pa-IN";

/**
 * The words around the figures, per language. `floor` is the headline
 * figure without its unit ("₹600+"), which the unit test checks against the
 * breakdown; `wage` names the minimum wage the breakdown starts from.
 */
const PAY_WORDS: Record<PayLocale, (floor: string, wage: ClusterPay["how"]["wage"]) => Omit<ClusterPay, "basis">> = {
  "en-IN": (floor, wage) => ({
    figure: `${floor} a day`,
    includes: "including PF + ESI",
    how: {
      summary: `How ${floor} is made up`,
      wage,
      employerPf: "PF paid by the employer, with EDLI and admin",
      employerEsic: "ESI paid by the employer",
      total: "Total a day",
      workerShare: "Your own PF (12%) and ESI (0.75%), cut from the wage",
      takeHome: "In hand a day, at the minimum wage",
      note: "The client company pays at least this. Your offer letter gives the exact wage.",
    },
  }),
  "hi-IN": (floor, wage) => ({
    figure: `${floor} रोज़ाना`,
    includes: "PF + ESI मिलाकर",
    how: {
      summary: `${floor} कैसे बनता है`,
      wage,
      employerPf: "एम्प्लॉयर का PF, EDLI और एडमिन के साथ",
      employerEsic: "एम्प्लॉयर का ESI",
      total: "कुल रोज़ाना",
      workerShare: "आपका अपना PF (12%) और ESI (0.75%), मज़दूरी से कटते हैं",
      takeHome: "न्यूनतम मज़दूरी पर हाथ में रोज़ाना",
      note: "क्लाइंट कंपनी कम से कम इतना देती है। पक्की रकम आपके ऑफ़र लेटर में लिखी होगी।",
    },
  }),
  "hi-Latn-IN": (floor, wage) => ({
    figure: `${floor} rozana`,
    includes: "PF + ESI milakar",
    how: {
      summary: `${floor} kaise banta hai`,
      wage,
      employerPf: "Employer ka PF, EDLI aur admin ke saath",
      employerEsic: "Employer ka ESI",
      total: "Kul rozana",
      workerShare: "Aapka apna PF (12%) aur ESI (0.75%), wage se katta hai",
      takeHome: "Minimum wage par haath mein rozana",
      note: "Client company kam se kam itna deti hai. Sahi wage aapke offer letter mein hogi.",
    },
  }),
  "pa-IN": (floor, wage) => ({
    figure: `${floor} ਰੋਜ਼ਾਨਾ`,
    includes: "PF + ESI ਸਮੇਤ",
    how: {
      summary: `${floor} ਕਿਵੇਂ ਬਣਦਾ ਹੈ`,
      wage,
      employerPf: "ਐਂਪਲਾਇਰ ਦਾ PF, EDLI ਅਤੇ ਐਡਮਿਨ ਸਮੇਤ",
      employerEsic: "ਐਂਪਲਾਇਰ ਦਾ ESI",
      total: "ਕੁੱਲ ਰੋਜ਼ਾਨਾ",
      workerShare: "ਤੁਹਾਡਾ ਆਪਣਾ PF (12%) ਅਤੇ ESI (0.75%), ਜੋ ਤਨਖ਼ਾਹ ਵਿੱਚੋਂ ਕੱਟੇ ਜਾਂਦੇ ਹਨ",
      takeHome: "ਘੱਟੋ-ਘੱਟ ਤਨਖ਼ਾਹ 'ਤੇ ਰੋਜ਼ ਹੱਥ ਵਿੱਚ",
      note: "ਕਲਾਇੰਟ ਕੰਪਨੀ ਘੱਟੋ-ਘੱਟ ਇੰਨਾ ਦਿੰਦੀ ਹੈ। ਤੁਹਾਡੀ ਤਨਖ਼ਾਹ ਕਿੰਨੀ ਹੋਵੇਗੀ, ਇਹ ਆਫ਼ਰ ਲੈਟਰ ਵਿੱਚ ਲਿਖਿਆ ਹੋਵੇਗਾ।",
    },
  }),
};

/**
 * Punjab's markets (Kapurthala, Jalandhar, the rest of Punjab): the Punjab
 * unskilled minimum, one rate for the whole state, the figure Kapurthala's
 * ads carry. ₹519 + ₹67 + ₹17 = ₹603 a day at the 1 May 2026 rate.
 */
const PUNJAB_UNSKILLED: PayBasis = { state: "punjab", skill: "unskilled" };
const PUNJAB_PAY: Record<PayLocale, ClusterPay> = {
  "en-IN": { basis: PUNJAB_UNSKILLED, ...PAY_WORDS["en-IN"]("₹600+", (m) => `Punjab minimum wage, unskilled (${m} a month ÷ 26 days)`) },
  "hi-IN": { basis: PUNJAB_UNSKILLED, ...PAY_WORDS["hi-IN"]("₹600+", (m) => `पंजाब की न्यूनतम मज़दूरी, अकुशल (${m} महीना ÷ 26 दिन)`) },
  "hi-Latn-IN": { basis: PUNJAB_UNSKILLED, ...PAY_WORDS["hi-Latn-IN"]("₹600+", (m) => `Punjab ki minimum wage, unskilled (${m} mahina ÷ 26 din)`) },
  "pa-IN": { basis: PUNJAB_UNSKILLED, ...PAY_WORDS["pa-IN"]("₹600+", (m) => `ਪੰਜਾਬ ਦੀ ਘੱਟੋ-ਘੱਟ ਤਨਖ਼ਾਹ, ਅਨਸਕਿੱਲਡ (${m} ਮਹੀਨਾ ÷ 26 ਦਿਨ)`) },
};

/**
 * Uttarakhand's markets (Haridwar, Dehradun, the rest of the state): the
 * unskilled rate of the factories table (notification 289 plus VDA, one rate
 * for the whole state, from 1 Oct 2026). ₹505 + ₹66 + ₹16 = ₹587 a day.
 * "₹580+" also holds on the state's lower schedules a factory or warehouse
 * worker may fall under (shops, Ayurvedic pharmacies: about ₹582).
 */
const UTTARAKHAND_UNSKILLED: PayBasis = { state: "uttarakhand", skill: "unskilled" };
const UTTARAKHAND_PAY: Record<Exclude<PayLocale, "pa-IN">, ClusterPay> = {
  "en-IN": { basis: UTTARAKHAND_UNSKILLED, ...PAY_WORDS["en-IN"]("₹580+", (m) => `Uttarakhand minimum wage for factories, unskilled (${m} a month ÷ 26 days)`) },
  "hi-IN": { basis: UTTARAKHAND_UNSKILLED, ...PAY_WORDS["hi-IN"]("₹580+", (m) => `उत्तराखंड में फ़ैक्टरियों की न्यूनतम मज़दूरी, अकुशल (${m} महीना ÷ 26 दिन)`) },
  "hi-Latn-IN": { basis: UTTARAKHAND_UNSKILLED, ...PAY_WORDS["hi-Latn-IN"]("₹580+", (m) => `Uttarakhand mein factory ki minimum wage, unskilled (${m} mahina ÷ 26 din)`) },
};

export const jobClusters: Record<JobsLocale, JobClusterCopy[]> = {
  "en-IN": [
    {
      slug: "haridwar",
      name: "Haridwar",
      metaTitle: "Haridwar and Roorkee Job Vacancy: SIDCUL Factory Jobs",
      description:
        "Haridwar job vacancy in SIDCUL and Roorkee. No fee. Full 8-hour shifts. Factory, packing, warehouse and housekeeping work. Apply online, a few short questions.",
      eyebrow: "JOBS · HARIDWAR",
      heading: "Factory and warehouse jobs in Haridwar and Roorkee.",
      lede: "Work in SIDCUL, Bahadrabad, Bhagwanpur and Roorkee.",
      pay: UTTARAKHAND_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call if the work fits", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        {
          question: "What documents do I need?",
          answer:
            "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.",
          category: "operations",
        },
        AGE_FAQ["en-IN"],
        {
          question: "Who pays me?",
          answer: "We do, with EPF and ESIC where they apply.",
          category: "operations",
        },
      ],
    },
    {
      slug: "bengaluru",
      name: "Bengaluru",
      metaTitle: "Bangalore Job Vacancy: Factory Jobs for Freshers",
      description:
        "Factory, warehouse and housekeeping work in Bengaluru (Bangalore). Join our worker list: no fee, full 8-hour shifts. We call when a site needs your work.",
      eyebrow: "JOBS · BENGALURU",
      heading: "Factory and warehouse work in Bengaluru.",
      lede: "We're building a list of workers in Bengaluru. When a site there needs people, we call you.",
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        {
          question: "Are there openings now?",
          answer: "Not every week. You join our list, and we call when a site in Bengaluru needs your kind of work.",
          category: "operations",
        },
        {
          question: "What documents do I need?",
          answer:
            "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.",
          category: "operations",
        },
        AGE_FAQ["en-IN"],
        {
          question: "Who pays me?",
          answer: "We do, with EPF and ESIC where they apply.",
          category: "operations",
        },
      ],
    },
    {
      // A worker list since 20 Oct 2026, when Kapurthala (and Phagwara, in
      // Kapurthala district) got its own hub with the open packing work.
      // "jalandhar job" ~5,400 a month locally (Keyword Planner, 18 Oct 2026).
      slug: "jalandhar",
      name: "Jalandhar",
      metaTitle: "Jalandhar Job Vacancy: Factory, Packing, Warehouse",
      description:
        "Factory, packing and warehouse work in Jalandhar, its focal points, Kartarpur, Goraya and Phillaur. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · JALANDHAR",
      heading: "Factory and warehouse work in Jalandhar.",
      lede: "We're building a list of workers in Jalandhar, Kartarpur, Goraya and Phillaur. When a site there needs people, we call you.",
      pay: PUNJAB_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Packing work in Kapurthala, yes. In Jalandhar, not every week: you join our list, and we call when a site there needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // Open work: the lede's "now" is the Kapurthala packing requirement of
      // October 2026. Change it to plain area names once that is filled.
      // Its own market since 20 Oct 2026: Kapurthala district, Phagwara included.
      slug: "kapurthala",
      name: "Kapurthala",
      metaTitle: "Kapurthala Job Vacancy: Packing, Factory Jobs, Phagwara",
      description:
        "Job vacancy in Kapurthala and Phagwara. No fee. Full 8-hour shifts. Packing, factory and warehouse work. Apply online, a few short questions.",
      eyebrow: "JOBS · KAPURTHALA",
      heading: "Packing and factory jobs in Kapurthala and Phagwara.",
      lede: "Packing work in Kapurthala now. Factory and warehouse work across Phagwara and Sultanpur Lodhi.",
      pay: PUNJAB_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call if the work fits", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        {
          question: "What documents do I need?",
          answer:
            "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.",
          category: "operations",
        },
        AGE_FAQ["en-IN"],
        {
          question: "Who pays me?",
          answer: "We do, with EPF and ESIC where they apply.",
          category: "operations",
        },
      ],
    },
    {
      slug: "uttarakhand",
      name: "Uttarakhand",
      // Outside Haridwar and Dehradun since 18 Oct 2026: titled for the rest
      // of the state's searches (Haldwani, Rudrapur, Kashipur job).
      metaTitle: "Rudrapur and Kashipur Jobs: Factory Vacancy List",
      description:
        "Factory and warehouse work in Rudrapur, Kashipur, Sitarganj, Haldwani and across Uttarakhand. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · UTTARAKHAND",
      heading: "Factory and warehouse work in Rudrapur, Kashipur and across Uttarakhand.",
      lede: "We're building a list of workers across Uttarakhand. When a site near you needs people, we call you.",
      pay: UTTARAKHAND_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site near you needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // A worker list: no open requirement in Dehradun yet, so no "vacancy"
      // in the title (PLAN §5.3). "dehradun job" ~12,100 a month locally.
      slug: "dehradun",
      name: "Dehradun",
      metaTitle: "Dehradun Jobs for Freshers: Selaqui Factory Vacancy",
      description:
        "Factory, packing and warehouse work in Dehradun, Selaqui and Rishikesh. Join our worker list: no fee, full 8-hour shifts. We call when a site needs you.",
      eyebrow: "JOBS · DEHRADUN",
      heading: "Factory and warehouse work in Dehradun.",
      lede: "We're building a list of workers in Dehradun, Selaqui, Vikasnagar and Rishikesh. When a site there needs people, we call you.",
      pay: UTTARAKHAND_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site in Dehradun or Selaqui needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // Worker list. The Kapurthala line in the first answer is the October
      // 2026 packing requirement: drop it once that is filled.
      slug: "punjab",
      name: "Punjab",
      metaTitle: "Job Vacancy in Punjab: Factory Work, Join Our List",
      description:
        "Factory, packing and warehouse work across Punjab. Join our worker list: no fee, full 8-hour shifts. We call when a site near you needs your work.",
      eyebrow: "JOBS · PUNJAB",
      heading: "Factory and packing work across Punjab.",
      lede: "We're building a list of workers across Punjab. When a site near you needs people, we call you.",
      pay: PUNJAB_PAY["en-IN"],
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "In Kapurthala, yes: packing work. Elsewhere, not every week. You join our list, and we call when a site near you needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // A worker list (owner direction, 22 Oct 2026): no open requirement in
      // Visakhapatnam yet, so no "vacancy" in the title (PLAN §5.3). Job
      // seekers there search in English and say "Vizag" as often as not.
      slug: "visakhapatnam",
      name: "Visakhapatnam",
      metaTitle: "Jobs in Vizag (Visakhapatnam): Factory, Pharma Vacancy",
      description:
        "Factory, pharma, packing and warehouse work in Vizag: Gajuwaka, Duvvada, Parawada and Atchutapuram. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · VISAKHAPATNAM",
      heading: "Factory and warehouse work in Visakhapatnam.",
      lede: "We're building a list of workers in Visakhapatnam, Gajuwaka, Parawada and Atchutapuram. When a site there needs people, we call you.",
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site in Vizag or Anakapalli needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // Andhra Pradesh outside Visakhapatnam (owner direction, 22 Oct 2026): a worker list.
      slug: "andhra-pradesh",
      name: "Andhra Pradesh",
      metaTitle: "Factory Jobs in Andhra Pradesh: Join Our Worker List",
      description:
        "Factory, packing and warehouse work in Vijayawada, Guntur, Kakinada, Nellore and across Andhra Pradesh. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · ANDHRA PRADESH",
      heading: "Factory and warehouse work across Andhra Pradesh.",
      lede: "We're building a list of workers across Andhra Pradesh. When a site near you needs people, we call you.",
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site near you needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // Hyderabad (owner direction, 27 Oct 2026): a worker list, like Visakhapatnam's.
      slug: "hyderabad",
      name: "Hyderabad",
      metaTitle: "Jobs in Hyderabad for Freshers: Factory, Pharma Vacancy",
      description:
        "Factory, pharma, packing and warehouse work in Hyderabad: Patancheru, Jeedimetla, Uppal and Shamshabad. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · HYDERABAD",
      heading: "Factory and warehouse work in Hyderabad.",
      lede: "We're building a list of workers in Hyderabad, Patancheru, Jeedimetla, Uppal and Shamshabad. When a site there needs people, we call you.",
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site in or around Hyderabad needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
    {
      // Telangana outside Hyderabad (owner direction, 27 Oct 2026): a worker list.
      slug: "telangana",
      name: "Telangana",
      metaTitle: "Factory Jobs in Telangana: Join Our Worker List",
      description:
        "Factory, packing and warehouse work in Warangal, Karimnagar, Nalgonda, Mahabubnagar and across Telangana. Join our worker list: no fee, full 8-hour shifts.",
      eyebrow: "JOBS · TELANGANA",
      heading: "Factory and warehouse work across Telangana.",
      lede: "We're building a list of workers across Telangana. When a site near you needs people, we call you.",
      after: { label: "After you apply", steps: ["WhatsApp or SMS", "We call when a site needs you", "You decide"] },
      faqTitle: "Questions.",
      faqs: [
        { question: "Are there openings now?", answer: "Not every week. You join our list, and we call when a site near you needs your kind of work.", category: "operations" },
        { question: "What documents do I need?", answer: "Your 10th or 12th marksheet. Your ITI certificate, if you have one. The ID the site asks for at joining. We tell you what to bring before you join. Don't send Aadhaar or bank papers in the form.", category: "operations" },
        AGE_FAQ["en-IN"],
        { question: "Who pays me?", answer: "We do, with EPF and ESIC where they apply.", category: "operations" },
      ],
    },
  ],
  "hi-IN": [
    {
      slug: "haridwar",
      name: "हरिद्वार",
      metaTitle: "हरिद्वार जॉब वैकेंसी: सिडकुल फ़ैक्टरी और वेयरहाउस का काम",
      description:
        "सिडकुल हरिद्वार और रुड़की में फ़ैक्टरी, वेयरहाउस की वैकेंसी। कोई फ़ीस नहीं। पूरी 8 घंटे की शिफ्ट। कुछ आसान सवाल, ऑनलाइन अप्लाई।",
      eyebrow: "नौकरी · हरिद्वार",
      heading: "हरिद्वार और रुड़की में फ़ैक्टरी और वेयरहाउस की नौकरी।",
      lede: "सिडकुल, बहादराबाद, भगवानपुर और रुड़की में काम।",
      pay: UTTARAKHAND_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "आपके लायक काम हुआ तो हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        {
          question: "कौन-से कागज़ चाहिए?",
          answer:
            "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।",
          category: "operations",
        },
        AGE_FAQ["hi-IN"],
        {
          question: "सैलरी कौन देता है?",
          answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।",
          category: "operations",
        },
      ],
    },
    {
      slug: "bengaluru",
      name: "बेंगलुरु",
      metaTitle: "बेंगलुरु (बैंगलोर) में फ़ैक्टरी का काम: हमारी लिस्ट में नाम लिखवाएँ",
      description:
        "बेंगलुरु (बैंगलोर) में फ़ैक्टरी, वेयरहाउस और हाउसकीपिंग का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट। किसी साइट पर लोग चाहिए होंगे तो हम कॉल करेंगे।",
      eyebrow: "नौकरी · बेंगलुरु",
      heading: "बेंगलुरु में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम बेंगलुरु में वर्करों की लिस्ट बना रहे हैं। वहाँ किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        {
          question: "क्या अभी जगह खाली है?",
          answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और बेंगलुरु की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।",
          category: "operations",
        },
        {
          question: "कौन-से कागज़ चाहिए?",
          answer:
            "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।",
          category: "operations",
        },
        AGE_FAQ["hi-IN"],
        {
          question: "सैलरी कौन देता है?",
          answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।",
          category: "operations",
        },
      ],
    },
    {
      slug: "jalandhar",
      name: "जालंधर",
      metaTitle: "जालंधर में नौकरी: फ़ैक्टरी, पैकिंग और वेयरहाउस का काम",
      description:
        "जालंधर (फ़ोकल पॉइंट समेत), करतारपुर, गुराया और फिल्लौर में फ़ैक्टरी, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · जालंधर",
      heading: "जालंधर में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम जालंधर, करतारपुर, गुराया और फिल्लौर में वर्करों की लिस्ट बना रहे हैं। वहाँ किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      pay: PUNJAB_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "कपूरथला में हाँ, पैकिंग का काम है। जालंधर में हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और वहाँ की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "kapurthala",
      name: "कपूरथला",
      metaTitle: "कपूरथला जॉब वैकेंसी: पैकिंग और फ़ैक्टरी का काम, फगवाड़ा",
      description:
        "कपूरथला और फगवाड़ा में नौकरी की वैकेंसी। कोई फ़ीस नहीं। पूरी 8 घंटे की शिफ्ट। पैकिंग, फ़ैक्टरी और वेयरहाउस का काम। कुछ आसान सवाल, ऑनलाइन अप्लाई।",
      eyebrow: "नौकरी · कपूरथला",
      heading: "कपूरथला और फगवाड़ा में पैकिंग और फ़ैक्टरी की नौकरी।",
      lede: "कपूरथला में अभी पैकिंग का काम है। फगवाड़ा और सुल्तानपुर लोधी में फ़ैक्टरी और वेयरहाउस का काम।",
      pay: PUNJAB_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "आपके लायक काम हुआ तो हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        {
          question: "कौन-से कागज़ चाहिए?",
          answer:
            "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।",
          category: "operations",
        },
        AGE_FAQ["hi-IN"],
        {
          question: "सैलरी कौन देता है?",
          answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।",
          category: "operations",
        },
      ],
    },
    {
      slug: "uttarakhand",
      name: "उत्तराखंड",
      metaTitle: "रुद्रपुर, काशीपुर, हल्द्वानी में फ़ैक्टरी का काम: लिस्ट में नाम लिखवाएँ",
      description:
        "रुद्रपुर, काशीपुर, सितारगंज, हल्द्वानी और पूरे उत्तराखंड में फ़ैक्टरी और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · उत्तराखंड",
      heading: "रुद्रपुर, काशीपुर और पूरे उत्तराखंड में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम पूरे उत्तराखंड में वर्करों की लिस्ट बना रहे हैं। आपके आस-पास किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      pay: UTTARAKHAND_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और आपके आस-पास की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "dehradun",
      name: "देहरादून",
      metaTitle: "देहरादून में नौकरी: सेलाकुई में फ़ैक्टरी और वेयरहाउस का काम",
      description:
        "देहरादून, सेलाकुई और ऋषिकेश में फ़ैक्टरी, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट। लोग चाहिए होंगे तो हम कॉल करेंगे।",
      eyebrow: "नौकरी · देहरादून",
      heading: "देहरादून में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम देहरादून, सेलाकुई, विकासनगर और ऋषिकेश में वर्करों की लिस्ट बना रहे हैं। वहाँ किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      pay: UTTARAKHAND_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और देहरादून या सेलाकुई की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "punjab",
      name: "पंजाब",
      metaTitle: "पंजाब में फ़ैक्टरी का काम: हमारी लिस्ट में नाम लिखवाएँ",
      description:
        "पूरे पंजाब में फ़ैक्टरी, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट। किसी साइट पर लोग चाहिए होंगे तो हम कॉल करेंगे।",
      eyebrow: "नौकरी · पंजाब",
      heading: "पूरे पंजाब में फ़ैक्टरी और पैकिंग का काम।",
      lede: "हम पूरे पंजाब में वर्करों की लिस्ट बना रहे हैं। आपके आस-पास किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      pay: PUNJAB_PAY["hi-IN"],
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "कपूरथला में हाँ, पैकिंग का काम है। बाकी इलाकों में हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और आपके आस-पास की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "visakhapatnam",
      name: "विशाखापत्तनम",
      metaTitle: "विशाखापत्तनम (वाइज़ैग) में नौकरी: फ़ैक्टरी और फ़ार्मा का काम",
      description:
        "वाइज़ैग के गाजुवाका, दुव्वाडा, परवाड़ा और अच्युतापुरम में फ़ैक्टरी, फ़ार्मा, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · विशाखापत्तनम",
      heading: "विशाखापत्तनम में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम विशाखापत्तनम, गाजुवाका, परवाड़ा और अच्युतापुरम में वर्करों की लिस्ट बना रहे हैं। वहाँ किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और वाइज़ैग या अनकापल्ली की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "andhra-pradesh",
      name: "आंध्र प्रदेश",
      metaTitle: "आंध्र प्रदेश में फ़ैक्टरी का काम: हमारी लिस्ट में नाम लिखवाएँ",
      description:
        "विजयवाड़ा, गुंटूर, काकीनाडा, नेल्लोर और पूरे आंध्र प्रदेश में फ़ैक्टरी, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · आंध्र प्रदेश",
      heading: "पूरे आंध्र प्रदेश में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम पूरे आंध्र प्रदेश में वर्करों की लिस्ट बना रहे हैं। आपके आस-पास किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और आपके आस-पास की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "hyderabad",
      name: "हैदराबाद",
      metaTitle: "हैदराबाद में नौकरी: फ़ैक्टरी, फ़ार्मा और वेयरहाउस का काम",
      description:
        "हैदराबाद के पटनचेरु, जीडीमेटला, उप्पल और शमशाबाद में फ़ैक्टरी, फ़ार्मा, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · हैदराबाद",
      heading: "हैदराबाद में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम हैदराबाद, पटनचेरु, जीडीमेटला, उप्पल और शमशाबाद में वर्करों की लिस्ट बना रहे हैं। वहाँ किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और हैदराबाद या उसके आसपास की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
    {
      slug: "telangana",
      name: "तेलंगाना",
      metaTitle: "तेलंगाना में फ़ैक्टरी का काम: हमारी लिस्ट में नाम लिखवाएँ",
      description:
        "वरंगल, करीमनगर, नलगोंडा, महबूबनगर और पूरे तेलंगाना में फ़ैक्टरी, पैकिंग और वेयरहाउस का काम। हमारी लिस्ट में नाम लिखवाएँ: कोई फ़ीस नहीं, पूरी 8 घंटे की शिफ्ट।",
      eyebrow: "नौकरी · तेलंगाना",
      heading: "पूरे तेलंगाना में फ़ैक्टरी और वेयरहाउस का काम।",
      lede: "हम पूरे तेलंगाना में वर्करों की लिस्ट बना रहे हैं। आपके आस-पास किसी साइट को लोग चाहिए होंगे तो हम आपको कॉल करेंगे।",
      after: { label: "अप्लाई करने के बाद", steps: ["WhatsApp या SMS", "साइट को ज़रूरत होने पर हम कॉल करते हैं", "फ़ैसला आपका"] },
      faqTitle: "सवाल।",
      faqs: [
        { question: "क्या अभी जगह खाली है?", answer: "हर हफ़्ते जगह नहीं निकलती। आप हमारी लिस्ट में नाम लिखवाएँ, और आपके आस-पास की किसी साइट को आपके जैसे काम के लिए लोग चाहिए होंगे तो हम कॉल करेंगे।", category: "operations" },
        { question: "कौन-से कागज़ चाहिए?", answer: "10वीं या 12वीं की मार्कशीट, और आईटीआई किया है तो उसका सर्टिफ़िकेट। जॉइनिंग पर साइट जो आईडी माँगे, वह भी। क्या लाना है, जॉइन से पहले हम बताते हैं। फ़ॉर्म में आधार या बैंक के कागज़ न भेजें।", category: "operations" },
        AGE_FAQ["hi-IN"],
        { question: "सैलरी कौन देता है?", answer: "सैलरी हम देते हैं, और जहाँ लागू हो वहाँ EPF और ESIC भी।", category: "operations" },
      ],
    },
  ],
  "hi-Latn-IN": [
    {
      slug: "haridwar",
      name: "Haridwar",
      metaTitle: "Haridwar, Roorkee Job Vacancy: SIDCUL Factory ka Kaam",
      description:
        "Haridwar job vacancy SIDCUL aur Roorkee mein. Koi fee nahi. Poori 8 ghante ki shift. Factory, packing, warehouse aur housekeeping. Online apply karein.",
      eyebrow: "Jobs · Haridwar",
      heading: "Haridwar aur Roorkee mein factory aur warehouse ki job.",
      lede: "SIDCUL, Bahadrabad, Bhagwanpur aur Roorkee mein kaam.",
      pay: UTTARAKHAND_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Kaam aapke hisaab ka hua to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        {
          question: "Kaunse documents chahiye?",
          answer:
            "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.",
          category: "operations",
        },
        AGE_FAQ["hi-Latn-IN"],
        {
          question: "Salary kaun deta hai?",
          answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.",
          category: "operations",
        },
      ],
    },
    {
      slug: "bengaluru",
      name: "Bengaluru",
      metaTitle: "Bangalore Job Vacancy: Freshers ke liye Factory Job",
      description:
        "Bengaluru (Bangalore) mein factory, warehouse, housekeeping ka kaam. Worker list mein judein: koi fee nahi, 8 ghante ki shift. Zaroorat par hum call karenge.",
      eyebrow: "Jobs · Bengaluru",
      heading: "Bengaluru mein factory aur warehouse ka kaam.",
      lede: "Hum Bengaluru mein workers ki list bana rahe hain. Wahan kisi site ko log chahiye honge to hum aapko call karenge.",
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        {
          question: "Kya abhi jagah khaali hai?",
          answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab Bengaluru ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.",
          category: "operations",
        },
        {
          question: "Kaunse documents chahiye?",
          answer:
            "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.",
          category: "operations",
        },
        AGE_FAQ["hi-Latn-IN"],
        {
          question: "Salary kaun deta hai?",
          answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.",
          category: "operations",
        },
      ],
    },
    {
      slug: "jalandhar",
      name: "Jalandhar",
      metaTitle: "Jalandhar Job Vacancy: Factory aur Packing ka Kaam",
      description:
        "Jalandhar, Kartarpur, Goraya aur Phillaur mein factory, packing aur warehouse ka kaam. Worker list mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Jalandhar",
      heading: "Jalandhar mein factory aur warehouse ka kaam.",
      lede: "Hum Jalandhar, Kartarpur, Goraya aur Phillaur mein workers ki list bana rahe hain. Wahan kisi site ko log chahiye honge to hum aapko call karenge.",
      pay: PUNJAB_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Kapurthala mein haan, packing ka kaam hai. Jalandhar mein har hafte nahi. Aap hamari list mein jud jaate hain, aur jab wahan ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "kapurthala",
      name: "Kapurthala",
      metaTitle: "Kapurthala Job Vacancy: Packing ka Kaam, Phagwara",
      description:
        "Kapurthala aur Phagwara mein job vacancy. Koi fee nahi. Poori 8 ghante ki shift. Packing, factory aur warehouse ka kaam. Online apply karein.",
      eyebrow: "Jobs · Kapurthala",
      heading: "Kapurthala aur Phagwara mein packing aur factory ki job.",
      lede: "Kapurthala mein abhi packing ka kaam hai. Phagwara aur Sultanpur Lodhi mein factory aur warehouse ka kaam.",
      pay: PUNJAB_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Kaam aapke hisaab ka hua to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        {
          question: "Kaunse documents chahiye?",
          answer:
            "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.",
          category: "operations",
        },
        AGE_FAQ["hi-Latn-IN"],
        {
          question: "Salary kaun deta hai?",
          answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.",
          category: "operations",
        },
      ],
    },
    {
      slug: "uttarakhand",
      name: "Uttarakhand",
      metaTitle: "Rudrapur, Kashipur Job Vacancy: List mein Judein",
      description:
        "Rudrapur, Kashipur, Sitarganj, Haldwani aur poore Uttarakhand mein factory aur warehouse ka kaam. Worker list mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Uttarakhand",
      heading: "Rudrapur, Kashipur aur poore Uttarakhand mein factory aur warehouse ka kaam.",
      lede: "Hum poore Uttarakhand mein workers ki list bana rahe hain. Aapke aas-paas kisi site ko log chahiye honge to hum aapko call karenge.",
      pay: UTTARAKHAND_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab aapke aas-paas ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "dehradun",
      name: "Dehradun",
      metaTitle: "Dehradun Job Vacancy: Selaqui Factory ka Kaam",
      description:
        "Dehradun, Selaqui, Rishikesh mein factory, packing aur warehouse ka kaam. Worker list mein judein: koi fee nahi, 8 ghante ki shift. Zaroorat par call karenge.",
      eyebrow: "Jobs · Dehradun",
      heading: "Dehradun mein factory aur warehouse ka kaam.",
      lede: "Hum Dehradun, Selaqui, Vikasnagar aur Rishikesh mein workers ki list bana rahe hain. Wahan kisi site ko log chahiye honge to hum aapko call karenge.",
      pay: UTTARAKHAND_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab Dehradun ya Selaqui ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "punjab",
      name: "Punjab",
      metaTitle: "Punjab Job Vacancy: Factory Worker List mein Judein",
      description:
        "Poore Punjab mein factory, packing aur warehouse ka kaam. Worker list mein judein: koi fee nahi, 8 ghante ki shift. Zaroorat par hum call karenge.",
      eyebrow: "Jobs · Punjab",
      heading: "Poore Punjab mein factory aur packing ka kaam.",
      lede: "Hum poore Punjab mein workers ki list bana rahe hain. Aapke aas-paas kisi site ko log chahiye honge to hum aapko call karenge.",
      pay: PUNJAB_PAY["hi-Latn-IN"],
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Kapurthala mein haan, packing ka kaam hai. Baaki jagah har hafte nahi. Aap hamari list mein jud jaate hain, aur jab aapke aas-paas ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "visakhapatnam",
      name: "Visakhapatnam",
      metaTitle: "Vizag Job Vacancy: Factory aur Pharma ka Kaam",
      description:
        "Vizag ke Gajuwaka, Duvvada, Parawada aur Atchutapuram mein factory, pharma, packing aur warehouse ka kaam. List mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Visakhapatnam",
      heading: "Visakhapatnam mein factory aur warehouse ka kaam.",
      lede: "Hum Visakhapatnam, Gajuwaka, Parawada aur Atchutapuram mein workers ki list bana rahe hain. Wahan kisi site ko log chahiye honge to hum aapko call karenge.",
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab Vizag ya Anakapalli ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "andhra-pradesh",
      name: "Andhra Pradesh",
      metaTitle: "Andhra Pradesh Factory Job: Worker List mein Judein",
      description:
        "Vijayawada, Guntur, Kakinada, Nellore aur poore Andhra Pradesh mein factory, packing, warehouse ka kaam. List mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Andhra Pradesh",
      heading: "Poore Andhra Pradesh mein factory aur warehouse ka kaam.",
      lede: "Hum poore Andhra Pradesh mein workers ki list bana rahe hain. Aapke aas-paas kisi site ko log chahiye honge to hum aapko call karenge.",
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab aapke aas-paas ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "hyderabad",
      name: "Hyderabad",
      metaTitle: "Hyderabad Job Vacancy: Factory aur Pharma ka Kaam",
      description:
        "Hyderabad ke Patancheru, Jeedimetla, Uppal aur Shamshabad mein factory, pharma, packing, warehouse ka kaam. List mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Hyderabad",
      heading: "Hyderabad mein factory aur warehouse ka kaam.",
      lede: "Hum Hyderabad, Patancheru, Jeedimetla, Uppal aur Shamshabad mein workers ki list bana rahe hain. Wahan kisi site ko log chahiye honge to hum aapko call karenge.",
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab Hyderabad ya uske aas-paas ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
    {
      slug: "telangana",
      name: "Telangana",
      metaTitle: "Telangana Factory Job: Worker List mein Judein",
      description:
        "Warangal, Karimnagar, Nalgonda, Mahabubnagar aur poore Telangana mein factory, packing, warehouse ka kaam. List mein judein: koi fee nahi, 8 ghante ki shift.",
      eyebrow: "Jobs · Telangana",
      heading: "Poore Telangana mein factory aur warehouse ka kaam.",
      lede: "Hum poore Telangana mein workers ki list bana rahe hain. Aapke aas-paas kisi site ko log chahiye honge to hum aapko call karenge.",
      after: { label: "Apply ke baad", steps: ["WhatsApp ya SMS", "Site ko zaroorat hui to hum call karte hain", "Faisla aapka"] },
      faqTitle: "Sawaal.",
      faqs: [
        { question: "Kya abhi jagah khaali hai?", answer: "Har hafte nahi. Aap hamari list mein jud jaate hain, aur jab aapke aas-paas ki kisi site ko aapke jaise kaam ke liye log chahiye hon, hum call karte hain.", category: "operations" },
        { question: "Kaunse documents chahiye?", answer: "10th ya 12th ki marksheet. ITI certificate, agar hai. Joining par site jo ID maange. Kya lana hai, join se pehle hum batate hain. Form mein Aadhaar ya bank ke kaagaz na bhejein.", category: "operations" },
        AGE_FAQ["hi-Latn-IN"],
        { question: "Salary kaun deta hai?", answer: "Hum dete hain. Jahan laagu ho, EPF aur ESIC bhi.", category: "operations" },
      ],
    },
  ],
  // Punjabi: the Punjab hubs only (draft pending native review).
  "pa-IN": [
    {
      slug: "jalandhar",
      name: "ਜਲੰਧਰ",
      metaTitle: "ਜਲੰਧਰ ਵਿੱਚ ਨੌਕਰੀ: ਫ਼ੈਕਟਰੀ, ਪੈਕਿੰਗ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ",
      description:
        "ਜਲੰਧਰ, ਇਸਦੇ ਫ਼ੋਕਲ ਪੁਆਇੰਟ, ਕਰਤਾਰਪੁਰ, ਗੁਰਾਇਆ ਅਤੇ ਫਿਲੌਰ ਵਿੱਚ ਫ਼ੈਕਟਰੀ, ਪੈਕਿੰਗ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ। ਸਾਡੀ ਵਰਕਰ ਲਿਸਟ ਵਿੱਚ ਨਾਮ ਲਿਖਵਾਓ: ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ, ਪੂਰੀ 8 ਘੰਟੇ ਦੀ ਸ਼ਿਫ਼ਟ।",
      eyebrow: "ਨੌਕਰੀ · ਜਲੰਧਰ",
      heading: "ਜਲੰਧਰ ਵਿੱਚ ਫ਼ੈਕਟਰੀ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ।",
      lede: "ਅਸੀਂ ਜਲੰਧਰ, ਕਰਤਾਰਪੁਰ, ਗੁਰਾਇਆ ਅਤੇ ਫਿਲੌਰ ਵਿੱਚ ਵਰਕਰਾਂ ਦੀ ਲਿਸਟ ਬਣਾ ਰਹੇ ਹਾਂ। ਉੱਥੇ ਕਿਸੇ ਸਾਈਟ ਨੂੰ ਲੋਕ ਚਾਹੀਦੇ ਹੋਣਗੇ ਤਾਂ ਅਸੀਂ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰਾਂਗੇ।",
      pay: PUNJAB_PAY["pa-IN"],
      after: { label: "ਅਪਲਾਈ ਕਰਨ ਤੋਂ ਬਾਅਦ", steps: ["WhatsApp ਜਾਂ SMS", "ਸਾਈਟ ਨੂੰ ਲੋੜ ਹੋਣ 'ਤੇ ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ", "ਫ਼ੈਸਲਾ ਤੁਹਾਡਾ"] },
      faqTitle: "ਸਵਾਲ।",
      faqs: [
        { question: "ਕੀ ਹੁਣ ਕੋਈ ਵੈਕੈਂਸੀ ਹੈ?", answer: "ਕਪੂਰਥਲਾ ਵਿੱਚ ਹਾਂ: ਪੈਕਿੰਗ ਦਾ ਕੰਮ। ਜਲੰਧਰ ਵਿੱਚ ਹਰ ਹਫ਼ਤੇ ਨਹੀਂ ਹੁੰਦੀ: ਤੁਸੀਂ ਸਾਡੀ ਲਿਸਟ ਵਿੱਚ ਨਾਮ ਲਿਖਵਾ ਦਿਓ, ਅਤੇ ਜਦੋਂ ਉੱਥੇ ਕਿਸੇ ਸਾਈਟ 'ਤੇ ਤੁਹਾਡੇ ਵਾਲਾ ਕੰਮ ਨਿਕਲਦਾ ਹੈ, ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ।", category: "operations" },
        { question: "ਕਿਹੜੇ ਕਾਗਜ਼ ਚਾਹੀਦੇ ਹਨ?", answer: "10ਵੀਂ ਜਾਂ 12ਵੀਂ ਦੀ ਮਾਰਕਸ਼ੀਟ। ਆਈਟੀਆਈ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ, ਜੇ ਹੈ ਤਾਂ। ਜੁਆਇਨਿੰਗ ਵੇਲੇ ਸਾਈਟ ਵਾਲੇ ਜਿਹੜੀ ਆਈਡੀ ਮੰਗਣ। ਕੀ ਲੈ ਕੇ ਆਉਣਾ ਹੈ, ਇਹ ਅਸੀਂ ਜੁਆਇਨ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦੱਸ ਦਿੰਦੇ ਹਾਂ। ਫ਼ਾਰਮ ਵਿੱਚ ਆਧਾਰ ਜਾਂ ਬੈਂਕ ਦੇ ਕਾਗਜ਼ ਨਾ ਭੇਜੋ।", category: "operations" },
        AGE_FAQ["pa-IN"],
        { question: "ਤਨਖ਼ਾਹ ਕੌਣ ਦਿੰਦਾ ਹੈ?", answer: "ਅਸੀਂ ਦਿੰਦੇ ਹਾਂ, ਅਤੇ ਜਿੱਥੇ ਬਣਦਾ ਹੈ ਉੱਥੇ EPF ਅਤੇ ESIC ਵੀ।", category: "operations" },
      ],
    },
    {
      slug: "kapurthala",
      name: "ਕਪੂਰਥਲਾ",
      metaTitle: "ਕਪੂਰਥਲਾ ਜੌਬ ਵੈਕੈਂਸੀ: ਪੈਕਿੰਗ ਅਤੇ ਫ਼ੈਕਟਰੀ ਦਾ ਕੰਮ, ਫਗਵਾੜਾ",
      description:
        "ਕਪੂਰਥਲਾ ਅਤੇ ਫਗਵਾੜਾ ਵਿੱਚ ਨੌਕਰੀ ਦੀ ਵੈਕੈਂਸੀ। ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ। ਪੂਰੀ 8 ਘੰਟੇ ਦੀ ਸ਼ਿਫ਼ਟ। ਪੈਕਿੰਗ, ਫ਼ੈਕਟਰੀ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ। ਕੁਝ ਸੌਖੇ ਸਵਾਲ, ਆਨਲਾਈਨ ਅਪਲਾਈ।",
      eyebrow: "ਨੌਕਰੀ · ਕਪੂਰਥਲਾ",
      heading: "ਕਪੂਰਥਲਾ ਅਤੇ ਫਗਵਾੜਾ ਵਿੱਚ ਪੈਕਿੰਗ ਅਤੇ ਫ਼ੈਕਟਰੀ ਦੀ ਨੌਕਰੀ।",
      lede: "ਕਪੂਰਥਲਾ ਵਿੱਚ ਹੁਣ ਪੈਕਿੰਗ ਦਾ ਕੰਮ ਹੈ। ਫਗਵਾੜਾ ਅਤੇ ਸੁਲਤਾਨਪੁਰ ਲੋਧੀ ਵਿੱਚ ਫ਼ੈਕਟਰੀ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ।",
      pay: PUNJAB_PAY["pa-IN"],
      after: { label: "ਅਪਲਾਈ ਕਰਨ ਤੋਂ ਬਾਅਦ", steps: ["WhatsApp ਜਾਂ SMS", "ਕੰਮ ਲਾਇਕ ਹੋਇਆ ਤਾਂ ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ", "ਫ਼ੈਸਲਾ ਤੁਹਾਡਾ"] },
      faqTitle: "ਸਵਾਲ।",
      faqs: [
        {
          question: "ਕਿਹੜੇ ਕਾਗਜ਼ ਚਾਹੀਦੇ ਹਨ?",
          answer:
            "10ਵੀਂ ਜਾਂ 12ਵੀਂ ਦੀ ਮਾਰਕਸ਼ੀਟ। ਆਈਟੀਆਈ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ, ਜੇ ਹੈ ਤਾਂ। ਜੁਆਇਨਿੰਗ ਵੇਲੇ ਸਾਈਟ ਵਾਲੇ ਜਿਹੜੀ ਆਈਡੀ ਮੰਗਣ। ਕੀ ਲੈ ਕੇ ਆਉਣਾ ਹੈ, ਇਹ ਅਸੀਂ ਜੁਆਇਨ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦੱਸ ਦਿੰਦੇ ਹਾਂ। ਫ਼ਾਰਮ ਵਿੱਚ ਆਧਾਰ ਜਾਂ ਬੈਂਕ ਦੇ ਕਾਗਜ਼ ਨਾ ਭੇਜੋ।",
          category: "operations",
        },
        AGE_FAQ["pa-IN"],
        {
          question: "ਤਨਖ਼ਾਹ ਕੌਣ ਦਿੰਦਾ ਹੈ?",
          answer: "ਅਸੀਂ ਦਿੰਦੇ ਹਾਂ, ਅਤੇ ਜਿੱਥੇ ਬਣਦਾ ਹੈ ਉੱਥੇ EPF ਅਤੇ ESIC ਵੀ।",
          category: "operations",
        },
      ],
    },
    {
      slug: "punjab",
      name: "ਪੰਜਾਬ",
      metaTitle: "ਪੰਜਾਬ ਵਿੱਚ ਫ਼ੈਕਟਰੀ ਦਾ ਕੰਮ: ਵਰਕਰ ਲਿਸਟ ਵਿੱਚ ਨਾਮ ਲਿਖਵਾਓ",
      description:
        "ਪੂਰੇ ਪੰਜਾਬ ਵਿੱਚ ਫ਼ੈਕਟਰੀ, ਪੈਕਿੰਗ ਅਤੇ ਵੇਅਰਹਾਊਸ ਦਾ ਕੰਮ। ਸਾਡੀ ਵਰਕਰ ਲਿਸਟ ਵਿੱਚ ਨਾਮ ਲਿਖਵਾਓ: ਕੋਈ ਫ਼ੀਸ ਨਹੀਂ, ਪੂਰੀ 8 ਘੰਟੇ ਦੀ ਸ਼ਿਫ਼ਟ। ਤੁਹਾਡੇ ਨੇੜੇ ਕਿਸੇ ਸਾਈਟ ਨੂੰ ਲੋੜ ਹੋਣ 'ਤੇ ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ।",
      eyebrow: "ਨੌਕਰੀ · ਪੰਜਾਬ",
      heading: "ਪੂਰੇ ਪੰਜਾਬ ਵਿੱਚ ਫ਼ੈਕਟਰੀ ਅਤੇ ਪੈਕਿੰਗ ਦਾ ਕੰਮ।",
      lede: "ਅਸੀਂ ਪੂਰੇ ਪੰਜਾਬ ਵਿੱਚ ਵਰਕਰਾਂ ਦੀ ਲਿਸਟ ਬਣਾ ਰਹੇ ਹਾਂ। ਤੁਹਾਡੇ ਨੇੜੇ ਕਿਸੇ ਸਾਈਟ ਨੂੰ ਲੋਕ ਚਾਹੀਦੇ ਹੋਣਗੇ ਤਾਂ ਅਸੀਂ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰਾਂਗੇ।",
      pay: PUNJAB_PAY["pa-IN"],
      after: { label: "ਅਪਲਾਈ ਕਰਨ ਤੋਂ ਬਾਅਦ", steps: ["WhatsApp ਜਾਂ SMS", "ਸਾਈਟ ਨੂੰ ਲੋੜ ਹੋਣ 'ਤੇ ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ", "ਫ਼ੈਸਲਾ ਤੁਹਾਡਾ"] },
      faqTitle: "ਸਵਾਲ।",
      faqs: [
        { question: "ਕੀ ਹੁਣ ਕੋਈ ਵੈਕੈਂਸੀ ਹੈ?", answer: "ਕਪੂਰਥਲਾ ਵਿੱਚ ਹਾਂ: ਪੈਕਿੰਗ ਦਾ ਕੰਮ। ਬਾਕੀ ਥਾਵਾਂ 'ਤੇ ਹਰ ਹਫ਼ਤੇ ਨਹੀਂ ਹੁੰਦੀ। ਤੁਸੀਂ ਸਾਡੀ ਲਿਸਟ ਵਿੱਚ ਨਾਮ ਲਿਖਵਾ ਦਿਓ, ਅਤੇ ਜਦੋਂ ਤੁਹਾਡੇ ਨੇੜੇ ਕਿਸੇ ਸਾਈਟ 'ਤੇ ਤੁਹਾਡੇ ਵਾਲਾ ਕੰਮ ਨਿਕਲਦਾ ਹੈ, ਅਸੀਂ ਕਾਲ ਕਰਦੇ ਹਾਂ।", category: "operations" },
        { question: "ਕਿਹੜੇ ਕਾਗਜ਼ ਚਾਹੀਦੇ ਹਨ?", answer: "10ਵੀਂ ਜਾਂ 12ਵੀਂ ਦੀ ਮਾਰਕਸ਼ੀਟ। ਆਈਟੀਆਈ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ, ਜੇ ਹੈ ਤਾਂ। ਜੁਆਇਨਿੰਗ ਵੇਲੇ ਸਾਈਟ ਵਾਲੇ ਜਿਹੜੀ ਆਈਡੀ ਮੰਗਣ। ਕੀ ਲੈ ਕੇ ਆਉਣਾ ਹੈ, ਇਹ ਅਸੀਂ ਜੁਆਇਨ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦੱਸ ਦਿੰਦੇ ਹਾਂ। ਫ਼ਾਰਮ ਵਿੱਚ ਆਧਾਰ ਜਾਂ ਬੈਂਕ ਦੇ ਕਾਗਜ਼ ਨਾ ਭੇਜੋ।", category: "operations" },
        AGE_FAQ["pa-IN"],
        { question: "ਤਨਖ਼ਾਹ ਕੌਣ ਦਿੰਦਾ ਹੈ?", answer: "ਅਸੀਂ ਦਿੰਦੇ ਹਾਂ, ਅਤੇ ਜਿੱਥੇ ਬਣਦਾ ਹੈ ਉੱਥੇ EPF ਅਤੇ ESIC ਵੀ।", category: "operations" },
      ],
    },
  ],
  // Kannada: the Bengaluru worker list only (draft pending native review).
  "kn-IN": [
    {
      slug: "bengaluru",
      name: "ಬೆಂಗಳೂರು",
      metaTitle: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಫ್ಯಾಕ್ಟರಿ ಕೆಲಸ: ನಮ್ಮ ಪಟ್ಟಿಗೆ ಸೇರಿ",
      description:
        "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಫ್ಯಾಕ್ಟರಿ, ವೇರ್‌ಹೌಸ್ ಮತ್ತು ಹೌಸ್‌ಕೀಪಿಂಗ್ ಕೆಲಸ. ನಮ್ಮ ಪಟ್ಟಿಗೆ ಸೇರಿ: ಯಾವುದೇ ಫೀಸ್ ಇಲ್ಲ, ಪೂರ್ತಿ 8 ಗಂಟೆಯ ಶಿಫ್ಟ್. ಕೆಲಸ ಇದ್ದಾಗ ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.",
      eyebrow: "ಉದ್ಯೋಗಗಳು · ಬೆಂಗಳೂರು",
      heading: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಫ್ಯಾಕ್ಟರಿ ಮತ್ತು ವೇರ್‌ಹೌಸ್ ಕೆಲಸ.",
      lede: "ನಾವು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಕೆಲಸಗಾರರ ಪಟ್ಟಿ ಮಾಡುತ್ತಿದ್ದೇವೆ. ಇಲ್ಲಿನ ಯಾವುದಾದರೂ ಕಂಪನಿಗೆ ಜನ ಬೇಕಾದಾಗ, ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.",
      after: { label: "ಅರ್ಜಿ ಹಾಕಿದ ಮೇಲೆ", steps: ["VAYSPL ನಿಂದ WhatsApp ಅಥವಾ SMS", "ಕಂಪನಿಗೆ ನೀವು ಬೇಕಾದಾಗ ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ", "ತೀರ್ಮಾನ ನಿಮ್ಮದು"] },
      faqTitle: "ಪ್ರಶ್ನೆಗಳು.",
      faqs: [
        { question: "ಈಗ ಕೆಲಸ ಖಾಲಿ ಇದೆಯೇ?", answer: "ಪ್ರತಿ ವಾರ ಇರುವುದಿಲ್ಲ. ನೀವು ನಮ್ಮ ಪಟ್ಟಿಗೆ ಸೇರುತ್ತೀರಿ, ಮತ್ತು ಬೆಂಗಳೂರಿನ ಯಾವುದಾದರೂ ಕಂಪನಿಗೆ ನೀವು ಮಾಡುವಂಥ ಕೆಲಸ ಬೇಕಾದಾಗ ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.", category: "operations" },
        {
          question: "ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?",
          answer: "ನಿಮ್ಮ SSLC ಅಥವಾ PUC ಮಾರ್ಕ್ಸ್ ಕಾರ್ಡ್. ITI ಸರ್ಟಿಫಿಕೇಟ್ ಇದ್ದರೆ ಅದು. ಸೇರುವಾಗ ಕಂಪನಿ ಕೇಳುವ ID. ಏನು ತರಬೇಕು ಎಂದು ಸೇರುವ ಮೊದಲು ನಾವು ಹೇಳುತ್ತೇವೆ. ಫಾರ್ಮ್‌ನಲ್ಲಿ ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ದಾಖಲೆಗಳನ್ನು ಕಳುಹಿಸಬೇಡಿ.",
          category: "operations",
        },
        AGE_FAQ["kn-IN"],
        { question: "ಸಂಬಳ ಯಾರು ಕೊಡುತ್ತಾರೆ?", answer: "ನಾವೇ ಕೊಡುತ್ತೇವೆ. ಅನ್ವಯವಾದರೆ EPF ಮತ್ತು ESIC ಕೂಡ ಇರುತ್ತದೆ.", category: "operations" },
      ],
    },
  ],
};

export function getJobCluster(slug: string, locale: Locale) {
  return jobClusters[jobsLocale(locale)].find((c) => c.slug === slug);
}
