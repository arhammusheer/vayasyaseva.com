/**
 * The talent database's records as Twenty CRM records (the model is
 * integrations/twenty/setup.mts; option values are UPPER_SNAKE there). Pure
 * mapping, plus the person upsert and the erasure, against an injected
 * Twenty client so the tests can drive every path.
 */
import { eq, type Twenty, type TwentyRecord } from "./twenty.ts";
import { QUICK_ANSWERS, homeLabel } from "../../../../packages/contracts/src/rules.ts";
import { codeOfPagePath, openingReference } from "../../../../packages/contracts/src/openings.ts";

/** One submission joined with its people row, SMS acknowledgement and sync state (SYNC_CANDIDATES). */
export interface SyncCandidate {
  id: string;
  ref: string;
  source: string;
  channel: string | null;
  locale: string;
  phone: string;
  consent_version: string;
  consented_at: string | Date;
  text: string | null;
  role: string | null;
  cluster: string | null;
  answers: Record<string, unknown> | null;
  page_path: string | null;
  applicant_name: string | null;
  created_at: string | Date;
  person_name: string | null;
  person_clusters: string[] | null;
  person_roles: string[] | null;
  home_area: string | null;
  person_locale: string | null;
  person_status: string | null;
  last_applied_at: string | Date | null;
  last_contact_at: string | Date | null;
  last_confirmed_at: string | Date | null;
  ack_status: string | null;
  request_id: string | null;
  ack_error: string | null;
  accepted_at: string | Date | null;
  ack_updated_at: string | Date | null;
  /** Handset delivery (delivery.ts): delivered, failed, pending, or null before any report. */
  delivery_status: string | null;
  delivery_detail: string | null;
  delivered_at: string | Date | null;
  /** The WhatsApp acknowledgement (whatsapp-ack.ts): the send, and its report. */
  wa_status: string | null;
  wa_request_id: string | null;
  wa_error: string | null;
  wa_sent_at: string | Date | null;
  wa_delivery: string | null;
  wa_detail: string | null;
  wa_delivered_at: string | Date | null;
  wa_updated_at: string | Date | null;
  person_id: string | null;
  application_id: string | null;
  synced_ack_status: string | null;
  synced: boolean;
}

const CLUSTER_VALUES = new Set(["HARIDWAR", "UTTARAKHAND", "DELHI_NCR", "BENGALURU", "JALANDHAR", "SAHARANPUR", "OTHER", "PUNJAB", "DEHRADUN", "KAPURTHALA", "VISAKHAPATNAM", "ANDHRA_PRADESH", "HYDERABAD", "TELANGANA"]);
const ROLE_VALUES = new Set([
  "FACTORY_HELPER", "PACKING", "MACHINE_OPERATOR", "WAREHOUSE", "FORKLIFT_OPERATOR", "DATA_ENTRY_OPERATOR",
  "HOUSEKEEPING", "ITI_TRADES", "ELECTRICIAN", "WELDER", "FITTER", "ANY",
]);

/** "delhi-ncr" -> "DELHI_NCR": the slugs of the site and the database as Twenty option values. */
export const optionValue = (slug: string) => slug.trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_");

export function clusterValue(slug: string | null | undefined): string | null {
  if (!slug) return null;
  const v = optionValue(slug);
  return CLUSTER_VALUES.has(v) ? v : null;
}

export function roleValue(slug: string | null | undefined): string | null {
  if (!slug) return null;
  const v = optionValue(slug);
  return ROLE_VALUES.has(v) ? v : null;
}

const unique = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => Boolean(v)))];

/** Languages: the BCP 47 tags of new submissions and the legacy short forms. */
export function languageValue(locale: string | null | undefined): string | null {
  switch (locale) {
    case "en":
    case "en-IN":
      return "EN";
    case "hi":
    case "hi-IN":
      return "HI";
    case "hinglish":
    case "hi-Latn-IN":
      return "HI_LATN";
    case "pa-IN":
      return "PA";
    case "kn-IN":
      return "KN";
    default:
      return null;
  }
}

export function sourceValue(c: Pick<SyncCandidate, "source" | "channel">): string {
  if (c.channel === "agent") return "AGENT";
  if (c.source === "web" || c.source.startsWith("web_")) return "WEBSITE";
  if (c.source === "whatsapp") return "WHATSAPP";
  if (c.source === "phone") return "PHONE";
  return "OTHER";
}

/** "+91XXXXXXXXXX" -> the 10 digits Twenty keeps as primaryPhoneNumber (+91 is its calling code). */
export function phoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

const iso = (value: string | Date | null | undefined) => (value ? new Date(value).toISOString() : null);

/** The roles a person said they do: their people row, the role page, and the quick form's work answers. */
export function workRoles(c: SyncCandidate): string[] {
  const work = Array.isArray(c.answers?.work) ? (c.answers.work as string[]) : [];
  return unique([...(c.person_roles ?? []), c.role, ...work].map(roleValue));
}

export function clusters(c: SyncCandidate): string[] {
  return unique([...(c.person_clusters ?? []), c.cluster].map(clusterValue));
}

/**
 * people.home_area as staff read it: the place the person lives ("Kolkata,
 * West Bengal"), else the area answer's label, from the quick form's ids.
 * Older rows hold an area id; anything else is shown as stored.
 */
export function homeAreaText(id: string): string {
  const area: Record<string, string> = QUICK_ANSWERS.area;
  return homeLabel(id) ?? (Object.hasOwn(area, id) ? area[id] : id);
}

/** The worker fields, merged into what Twenty already has (lists union; staff's status kept). */
export function personFields(c: SyncCandidate, existing: TwentyRecord | null): Record<string, unknown> {
  const has = (field: string) => existing && existing[field] !== null && existing[field] !== undefined && existing[field] !== "";
  const existingList = (field: string) => (Array.isArray(existing?.[field]) ? (existing![field] as string[]) : []);
  const name = c.person_name ?? c.applicant_name;
  const lastContact = [c.last_contact_at, c.last_confirmed_at].filter(Boolean).map((d) => new Date(d!).getTime());
  const fields: Record<string, unknown> = {
    clusters: unique([...existingList("clusters"), ...clusters(c)]),
    workRoles: unique([...existingList("workRoles"), ...workRoles(c)]),
    lastAppliedAt: iso(c.last_applied_at ?? c.created_at),
    lastContactAt: lastContact.length ? new Date(Math.max(...lastContact)).toISOString() : iso(c.created_at),
    consentVersion: c.consent_version,
    consentedAt: iso(c.consented_at),
  };
  const language = languageValue(c.person_locale ?? c.locale);
  if (language) fields.language = language;
  if (c.home_area) fields.homeArea = homeAreaText(c.home_area);
  if (!has("personType")) fields.personType = "WORKER";
  // A do-not-contact request always wins; otherwise staff's status (callable, placed...) stays.
  if (c.person_status === "do-not-contact") fields.workerStatus = "DO_NOT_CONTACT";
  else if (!has("workerStatus")) fields.workerStatus = "NEW";
  const currentName = existing?.name as { firstName?: string; lastName?: string } | undefined;
  if (name && !currentName?.firstName && !currentName?.lastName) fields.name = { firstName: name, lastName: "" };
  if (!existing) {
    fields.phones = phoneValue(c.phone);
    if (!fields.name) fields.name = { firstName: `Applicant ${c.ref}`, lastName: "" };
  }
  return fields;
}

/**
 * The quick form's answers (src/lib/talent-intake/rules.ts QUICK_ANSWERS) as
 * Twenty select options: answer id -> [option value, label]. Append-only, as
 * the answer ids are; integrations/twenty/setup.mts builds the fields from it.
 */
export const ANSWER_OPTIONS = {
  experience: {
    fresher: ["FRESHER", "Fresher"],
    "under-1": ["UNDER_1_YEAR", "Under 1 year"],
    "1-3": ["YEARS_1_TO_3", "1 to 3 years"],
    "3-plus": ["YEARS_3_PLUS", "3+ years"],
  },
  education: {
    "below-10th": ["BELOW_CLASS_10", "Below 10th"],
    "10th": ["CLASS_10", "10th pass"],
    "12th": ["CLASS_12", "12th pass"],
    "iti-diploma": ["ITI_DIPLOMA", "ITI / diploma"],
    graduate: ["GRADUATE", "Graduate"],
  },
  start: { now: ["NOW", "Immediately"], week: ["WITHIN_WEEK", "Within a week"], month: ["WITHIN_MONTH", "Within a month"] },
  shift: { day: ["DAY", "Day"], night: ["NIGHT", "Night"], rotating: ["ROTATING", "Rotating / any"] },
  area: {
    "sidcul-bahadrabad": ["SIDCUL_BAHADRABAD", "SIDCUL / Bahadrabad"],
    "haridwar-jwalapur": ["HARIDWAR_JWALAPUR", "Haridwar city / Jwalapur"],
    "roorkee-bhagwanpur": ["ROORKEE_BHAGWANPUR", "Roorkee / Bhagwanpur"],
    laksar: ["LAKSAR", "Laksar"],
    outside: ["OUTSIDE_HARIDWAR", "Outside Haridwar"],
    "bengaluru:north": ["BENGALURU_NORTH", "Bengaluru North / Peenya"],
    "bengaluru:south": ["BENGALURU_SOUTH", "Bengaluru South / Electronic City"],
    "bengaluru:east": ["BENGALURU_EAST", "Bengaluru East / Whitefield"],
    "bengaluru:west": ["BENGALURU_WEST", "Bengaluru West / Kengeri"],
    "bengaluru:outside": ["OUTSIDE_BENGALURU", "Outside Bengaluru"],
    "jalandhar:kapurthala": ["KAPURTHALA", "Kapurthala / Phagwara (Jalandhar form)"],
    "jalandhar:city": ["JALANDHAR_CITY", "Jalandhar city"],
    "jalandhar:phagwara-goraya": ["PHAGWARA_GORAYA", "Phagwara / Goraya"],
    "jalandhar:outside": ["OUTSIDE_JALANDHAR", "Outside Jalandhar"],
    "jalandhar:goraya-phillaur": ["GORAYA_PHILLAUR", "Goraya / Phillaur"],
    "uttarakhand:haridwar": ["UK_HARIDWAR_ROORKEE", "Haridwar / Roorkee (Uttarakhand form)"],
    "uttarakhand:dehradun-selaqui": ["DEHRADUN_SELAQUI", "Dehradun / Selaqui"],
    "uttarakhand:udham-singh-nagar": ["UDHAM_SINGH_NAGAR", "Rudrapur / Kashipur / Sitarganj"],
    "uttarakhand:other": ["ELSEWHERE_UTTARAKHAND", "Elsewhere in Uttarakhand"],
    "uttarakhand:outside": ["OUTSIDE_UTTARAKHAND", "Outside Uttarakhand"],
    "punjab:jalandhar-kapurthala": ["PB_JALANDHAR_KAPURTHALA", "Jalandhar / Kapurthala (Punjab form)"],
    "punjab:ludhiana": ["LUDHIANA", "Ludhiana"],
    "punjab:mohali": ["MOHALI_KHARAR", "Mohali / Kharar"],
    "punjab:amritsar": ["AMRITSAR", "Amritsar"],
    "punjab:other": ["ELSEWHERE_PUNJAB", "Elsewhere in Punjab"],
    "punjab:outside": ["OUTSIDE_PUNJAB", "Outside Punjab"],
    "punjab:jalandhar": ["PB_JALANDHAR", "Jalandhar (Punjab form)"],
    "punjab:kapurthala": ["PB_KAPURTHALA", "Kapurthala / Phagwara (Punjab form)"],
    "market:haridwar": ["MARKET_HARIDWAR", "Haridwar / Roorkee (market)"],
    "market:uttarakhand": ["MARKET_UTTARAKHAND", "Elsewhere in Uttarakhand (market)"],
    "market:jalandhar": ["MARKET_JALANDHAR", "Jalandhar (market)"],
    "market:punjab": ["MARKET_PUNJAB", "Elsewhere in Punjab (market)"],
    "market:bengaluru": ["MARKET_BENGALURU", "Bengaluru (market)"],
    "market:other": ["MARKET_OTHER", "Somewhere else"],
    "haridwar:rest-of-uttarakhand": ["HW_REST_OF_UTTARAKHAND", "Elsewhere in Uttarakhand (Haridwar form)"],
    "jalandhar:rest-of-punjab": ["JL_REST_OF_PUNJAB", "Elsewhere in Punjab (Jalandhar form)"],
    "dehradun:selaqui-sahaspur": ["DD_SELAQUI_SAHASPUR", "Selaqui / Sahaspur"],
    "dehradun:city": ["DEHRADUN_CITY", "Dehradun city"],
    "dehradun:rishikesh-doiwala": ["RISHIKESH_DOIWALA", "Rishikesh / Doiwala"],
    "dehradun:vikasnagar": ["VIKASNAGAR_HERBERTPUR", "Vikasnagar / Herbertpur"],
    "dehradun:outside": ["OUTSIDE_DEHRADUN", "Outside Dehradun"],
    "kapurthala:city": ["KAPURTHALA_CITY", "Kapurthala city"],
    "kapurthala:phagwara": ["PHAGWARA", "Phagwara"],
    "kapurthala:sultanpur-lodhi": ["SULTANPUR_LODHI_BHOLATH", "Sultanpur Lodhi / Bholath"],
    "kapurthala:outside": ["OUTSIDE_KAPURTHALA", "Outside Kapurthala"],
    "kapurthala:jalandhar": ["KP_JALANDHAR", "Jalandhar (Kapurthala form)"],
    "market:dehradun": ["MARKET_DEHRADUN", "Dehradun / Selaqui (market)"],
    "market:kapurthala": ["MARKET_KAPURTHALA", "Kapurthala / Phagwara (market)"],
    "dehradun:rest-of-uttarakhand": ["DD_REST_OF_UTTARAKHAND", "Elsewhere in Uttarakhand (Dehradun form)"],
    "kapurthala:rest-of-punjab": ["KP_REST_OF_PUNJAB", "Elsewhere in Punjab (Kapurthala form)"],
    "visakhapatnam:city": ["VISAKHAPATNAM_CITY", "Visakhapatnam city"],
    "visakhapatnam:gajuwaka": ["GAJUWAKA_DUVVADA", "Gajuwaka / Steel Plant / Duvvada"],
    "visakhapatnam:pendurthi": ["PENDURTHI_SABBAVARAM", "Pendurthi / Sabbavaram"],
    "visakhapatnam:anakapalli": ["ANAKAPALLI_PARAWADA", "Anakapalli / Parawada / Atchutapuram"],
    "visakhapatnam:outside": ["OUTSIDE_VISAKHAPATNAM", "Outside Visakhapatnam"],
    "andhra-pradesh:visakhapatnam": ["AP_VISAKHAPATNAM", "Visakhapatnam / Anakapalli (Andhra Pradesh form)"],
    "andhra-pradesh:vijayawada-guntur": ["VIJAYAWADA_GUNTUR", "Vijayawada / Guntur"],
    "andhra-pradesh:kakinada-rajahmundry": ["KAKINADA_RAJAHMUNDRY", "Kakinada / Rajahmundry"],
    "andhra-pradesh:nellore-tirupati": ["NELLORE_TIRUPATI", "Nellore / Tirupati / Sri City"],
    "andhra-pradesh:other": ["ELSEWHERE_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh"],
    "andhra-pradesh:outside": ["OUTSIDE_ANDHRA_PRADESH", "Outside Andhra Pradesh"],
    "market:visakhapatnam": ["MARKET_VISAKHAPATNAM", "Visakhapatnam (market)"],
    "market:andhra-pradesh": ["MARKET_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh (market)"],
    "visakhapatnam:rest-of-andhra-pradesh": ["VP_REST_OF_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh (Visakhapatnam form)"],
    "hyderabad:city": ["HYDERABAD_CITY", "Hyderabad / Secunderabad city"],
    "hyderabad:patancheru": ["PATANCHERU_PASHAMYLARAM", "Patancheru / Pashamylaram / Bollaram"],
    "hyderabad:jeedimetla-medchal": ["JEEDIMETLA_MEDCHAL", "Jeedimetla / Kukatpally / Medchal"],
    "hyderabad:uppal-cherlapally": ["UPPAL_CHERLAPALLY", "Uppal / Cherlapally / Nacharam"],
    "hyderabad:shamshabad-kothur": ["SHAMSHABAD_KOTHUR", "Shamshabad / Kothur / Shadnagar"],
    "hyderabad:outside": ["OUTSIDE_HYDERABAD", "Outside Hyderabad"],
    "telangana:hyderabad": ["TS_HYDERABAD", "Hyderabad / Secunderabad (Telangana form)"],
    "telangana:warangal": ["WARANGAL_HANAMKONDA", "Warangal / Hanamkonda"],
    "telangana:karimnagar-ramagundam": ["KARIMNAGAR_RAMAGUNDAM", "Karimnagar / Ramagundam"],
    "telangana:nalgonda-suryapet": ["NALGONDA_SURYAPET", "Nalgonda / Suryapet"],
    "telangana:mahabubnagar-jadcherla": ["MAHABUBNAGAR_JADCHERLA", "Mahabubnagar / Jadcherla"],
    "telangana:other": ["ELSEWHERE_TELANGANA", "Elsewhere in Telangana"],
    "telangana:outside": ["OUTSIDE_TELANGANA", "Outside Telangana"],
    "market:hyderabad": ["MARKET_HYDERABAD", "Hyderabad (market)"],
    "market:telangana": ["MARKET_TELANGANA", "Elsewhere in Telangana (market)"],
    "hyderabad:rest-of-telangana": ["HY_REST_OF_TELANGANA", "Elsewhere in Telangana (Hyderabad form)"],
  },
} as const satisfies Record<string, Record<string, readonly [string, string]>>;

/** Labels of the skill answers (rules.ts QUICK_ANSWERS), summarised into one Skills line. */
const SKILL_LABELS: Record<string, Record<string, string>> = {
  iti: { "iti-pass": "ITI passed", "iti-pursuing": "ITI studying / apprentice", "no-iti": "Experience, no ITI" },
  trade: { electrician: "Electrician", welder: "Welder", fitter: "Fitter", machinist: "Machinist / turner", "other-trade": "Other trade" },
  machines: {
    "packing-machine": "Packing machines", moulding: "Injection moulding", press: "Press / sheet metal", "cnc-vmc": "CNC / VMC",
    "other-machine": "Other machines",
  },
  forklift: { "licence-experience": "Forklift licence and experience", "experience-only": "Forklift experience, no licence", "want-to-learn": "Wants to learn forklift" },
  computer: { typing: "Typing", excel: "Excel", tally: "Tally", "sap-erp": "SAP / ERP" },
};

const answerList = (answers: Record<string, unknown> | null | undefined, question: string): string[] => {
  const v = answers?.[question];
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
};

function answerOption(answers: Record<string, unknown> | null | undefined, question: keyof typeof ANSWER_OPTIONS): string | null {
  const options = ANSWER_OPTIONS[question] as Record<string, readonly [string, string]>;
  const id = answerList(answers, question).find((a) => Object.hasOwn(options, a));
  return id ? options[id][0] : null;
}

/** The screening answers as the application's own fields, so staff can sort, filter and group by them. */
export function screeningFields(answers: Record<string, unknown> | null | undefined): Record<string, unknown> {
  const shifts = ANSWER_OPTIONS.shift as Record<string, readonly [string, string]>;
  const skills = Object.entries(SKILL_LABELS).flatMap(([q, labels]) => answerList(answers, q).map((a) => labels[a]).filter(Boolean));
  return {
    experience: answerOption(answers, "experience"),
    education: answerOption(answers, "education"),
    canStart: answerOption(answers, "start"),
    area: answerOption(answers, "area"),
    shifts: unique(answerList(answers, "shift").map((a) => shifts[a]?.[0] ?? null)),
    workWanted: unique(answerList(answers, "work").map(roleValue)),
    skills: skills.join(" · "),
  };
}

/** Twenty's PHONES value for an Indian mobile. */
export const phoneValue = (phone: string) => ({ primaryPhoneNumber: phoneDigits(phone), primaryPhoneCountryCode: "IN", primaryPhoneCallingCode: "+91" });

export function applicationFields(c: SyncCandidate, personId: string): Record<string, unknown> {
  return {
    ...screeningFields(c.answers),
    phone: phoneValue(c.phone),
    name: c.ref,
    source: sourceValue(c),
    jobRole: roleValue(c.role),
    cluster: clusterValue(c.cluster),
    message: c.text ?? "",
    answers: c.answers ?? null,
    submittedAt: iso(c.created_at),
    consentVersion: c.consent_version,
    pagePath: c.page_path ?? "",
    talentSubmissionId: c.id,
    personId,
  };
}

/** The approved DLT acknowledgement (Fast2SMS message 227115, integrations/windmill README). */
export const ACK_TEMPLATE = "Job application received (DLT 1677100000000394062)";
export const ackText = (ref: string) => `Vayasya Seva received your job application. Ref ${ref}. We will contact you on this number about work.`;

/** The Communication's Delivery: the handset report once Fast2SMS has one, else the send's outcome. */
export function deliveryStatus(ackStatus: string | null, delivery: string | null = null): string {
  if (ackStatus === "accepted" && delivery === "delivered") return "DELIVERED";
  if (ackStatus === "accepted" && delivery === "failed") return "FAILED";
  switch (ackStatus) {
    case "accepted":
      return "SENT";
    case "failed":
      return "FAILED";
    case "unknown":
      return "UNKNOWN";
    default:
      return "QUEUED";
  }
}

/**
 * What crm_sync remembers writing ("accepted", "accepted:delivered",
 * "skipped:accepted:read"…): the set fields joined by ":", as SYNC_CANDIDATES
 * builds it (concat_ws skips nulls), so older rows keep their state.
 */
export const ackSyncState = (c: Pick<SyncCandidate, "ack_status" | "delivery_status" | "wa_status" | "wa_delivery">) =>
  [c.ack_status, c.delivery_status, c.wa_status, c.wa_delivery].filter(Boolean).join(":") || null;

/** The SMS has a Communication once it has been sent, or tried: not while WhatsApp goes first, nor when WhatsApp made it unneeded. */
export const smsWasSent = (c: Pick<SyncCandidate, "ack_status">) => !!c.ack_status && c.ack_status !== "pending" && c.ack_status !== "skipped";
export const whatsAppWasSent = (c: Pick<SyncCandidate, "wa_status">) => !!c.wa_status && c.wa_status !== "skipped";

/** The approved WhatsApp template (whatsapp-ack.ts WA_TEMPLATES), in English. */
export const WA_ACK_TEMPLATE = "vspl_application_received (WhatsApp, Utility)";
export const waAckText = (ref: string) =>
  `Vayasya Seva received your job application.\nReference: ${ref}\n\nIf the work fits, our team will contact you.\nReply here if you have a question. You can send a voice note too.\n\nThis number takes messages only, not calls.`;

/** The WhatsApp Communication's Delivery: read, delivered, failed from the report, else the send's outcome. */
export function whatsAppDeliveryStatus(waStatus: string | null, delivery: string | null): string {
  if (waStatus === "accepted" && delivery === "read") return "READ";
  if (waStatus === "accepted" && delivery === "delivered") return "DELIVERED";
  if (waStatus === "accepted" && delivery === "failed") return "FAILED";
  if (waStatus === "accepted") return "SENT";
  if (waStatus === "failed") return "FAILED";
  if (waStatus === "unknown") return "UNKNOWN";
  return "QUEUED";
}

export const waAckKey = (submissionId: string) => `wa-ack:${submissionId}`;

export function waAckFields(c: SyncCandidate, personId: string, applicationId: string): Record<string, unknown> {
  return {
    name: `WhatsApp · application received · ${c.ref}`,
    channel: "WHATSAPP",
    direction: "OUTBOUND",
    deliveryStatus: whatsAppDeliveryStatus(c.wa_status, c.wa_delivery),
    template: WA_ACK_TEMPLATE,
    body: waAckText(c.ref),
    provider: "Fast2SMS",
    providerId: c.wa_request_id ?? "",
    statusAt: iso(c.wa_delivered_at ?? c.wa_sent_at ?? c.wa_updated_at),
    error: c.wa_delivery === "failed" || c.wa_delivery === "pending" ? (c.wa_detail ?? "") : (c.wa_error ?? ""),
    externalKey: waAckKey(c.id),
    personId,
    applicationId,
  };
}

export const ackKey = (submissionId: string) => `sms-ack:${submissionId}`;

export function ackFields(c: SyncCandidate, personId: string, applicationId: string): Record<string, unknown> {
  return {
    name: `SMS · application received · ${c.ref}`,
    channel: "SMS",
    direction: "OUTBOUND",
    deliveryStatus: deliveryStatus(c.ack_status, c.delivery_status),
    template: ACK_TEMPLATE,
    body: ackText(c.ref),
    provider: "Fast2SMS",
    providerId: c.request_id ?? "",
    statusAt: iso(c.delivered_at ?? c.accepted_at ?? c.ack_updated_at),
    error: c.delivery_status === "failed" ? (c.delivery_detail ?? "") : (c.ack_error ?? ""),
    externalKey: ackKey(c.id),
    personId,
    applicationId,
  };
}

/** Finds the person by phone and creates or updates them. Returns their id. */
export async function upsertPerson(crm: Twenty, c: SyncCandidate): Promise<string> {
  // The worker record when the number also has a separate client contact (recordLead).
  const people = await crm.find("people", eq("phones.primaryPhoneNumber", phoneDigits(c.phone)));
  const existing = people.find((p) => p.personType !== "CLIENT_CONTACT") ?? people[0];
  const fields = personFields(c, existing ?? null);
  if (existing) {
    await crm.update("people", existing.id, fields);
    return existing.id;
  }
  return (await crm.create("people", "Person", fields)).id;
}

/** The application for this submission: the existing one (an earlier run stopped after creating it), else a new one. */
export async function ensureApplication(crm: Twenty, c: SyncCandidate, personId: string): Promise<string> {
  const [existing] = await crm.find("applications", eq("talentSubmissionId", c.id));
  if (existing) return existing.id;
  const jobPostingId = await postingOfPage(crm, c.page_path);
  return (await crm.create("applications", "Application", { ...applicationFields(c, personId), ...(jobPostingId ? { jobPostingId } : {}) })).id;
}

/**
 * The Job posting an application was sent from, by its page (/jobs/open/<slug>-<code>,
 * docs/job-postings.md), or null. Never stops the sync: a posting deleted since, or a
 * Twenty without the object yet, leaves the application unlinked.
 */
export async function postingOfPage(crm: Twenty, pagePath: string | null | undefined): Promise<string | null> {
  const code = codeOfPagePath(pagePath);
  if (!code) return null;
  try {
    const [posting] = await crm.find("jobPostings", eq("code", openingReference(code)));
    return posting?.id ?? null;
  } catch {
    return null;
  }
}

/** The acknowledgement's Communications: the WhatsApp message and the SMS, each once it was sent. */
export async function upsertAcknowledgement(crm: Twenty, c: SyncCandidate, personId: string, applicationId: string): Promise<void> {
  const records: [string, Record<string, unknown>][] = [];
  if (whatsAppWasSent(c)) records.push([waAckKey(c.id), waAckFields(c, personId, applicationId)]);
  if (smsWasSent(c)) records.push([ackKey(c.id), ackFields(c, personId, applicationId)]);
  for (const [key, fields] of records) {
    const [existing] = await crm.find("communications", eq("externalKey", key));
    if (existing) await crm.update("communications", existing.id, fields);
    else await crm.create("communications", "Communication", fields);
  }
}

/** The worker side of a person, emptied when a client contact's applicant data is erased. */
const WORKER_FIELDS_CLEARED = {
  personType: "CLIENT_CONTACT",
  workerStatus: null,
  clusters: [],
  workRoles: [],
  homeArea: "",
  language: null,
  consentVersion: "",
  consentedAt: null,
  lastAppliedAt: null,
  lastContactAt: null,
} as const;

/** What a kept client contact is called once the applicant name it carried is erased. */
const CLIENT_NAME_CLEARED = { firstName: "Client contact", lastName: "" } as const;

/**
 * Live and trashed records: Twenty's API leaves trashed ones out unless the
 * filter names deletedAt. Erasure looks with this, since deleting a record in
 * Twenty's UI only moves it to the trash, data and all.
 */
export async function findAll(crm: Twenty, plural: string, filter: string): Promise<TwentyRecord[]> {
  const live = await crm.find(plural, filter);
  const trashed = await crm.find(plural, `and(${filter},deletedAt[is]:NOT_NULL)`);
  return [...new Map([...live, ...trashed].map((r) => [r.id, r])).values()];
}

/** Hard-deletes a record's attachments (and so their files), the trashed ones too; returns how many. */
export async function removeAttachments(crm: Twenty, field: string, id: string): Promise<number> {
  let removed = 0;
  for (const a of await findAll(crm, "attachments", eq(field, id))) if (await crm.remove("attachments", a.id)) removed++;
  return removed;
}

/**
 * Removes the phone calls (leads/lib/call.ts) from a number or of a case ID,
 * trashed ones too; returns how many. `keepCrewRequests` leaves those that
 * became a crew request: they are the client's, not the applicant's.
 */
export async function removePhoneCalls(crm: Twenty, by: { phone?: string | null; caseId?: string | null }, keepCrewRequests = false): Promise<number> {
  const filters = [
    ...(by.phone ? ["phone", "callBackPhone"].map((field) => eq(`${field}.primaryPhoneNumber`, phoneDigits(by.phone!))) : []),
    ...(by.caseId ? [eq("caseId", by.caseId)] : []),
  ];
  let removed = 0;
  for (const filter of filters) {
    for (const call of await findAll(crm, "phoneCalls", filter)) {
      if (keepCrewRequests && (call.opportunityId || call.caseId)) continue;
      await removeAttachments(crm, "targetPhoneCallId", call.id); // Its recording.
      if (await crm.remove("phoneCalls", call.id)) removed++;
    }
  }
  return removed;
}

export interface ErasedCrm {
  /** People who had applicant data erased. */
  people: number;
  /** Attachments (applicants' files) deleted. */
  files: number;
}

/**
 * Erasure (privacy notice §10): the applicant data Twenty holds for a phone
 * number, its applications (their attachments, trashed ones too, then their
 * communications) first: deleting an application only unlinks its
 * attachments, so their files would stay. A person who is also a client
 * contact (a lead's point of contact, or typed so by the leads intake) keeps
 * the person and the enquiry history, which leads retention covers; only the
 * worker side goes. Anyone else is removed, with their own attachments.
 * Records in Twenty's trash count as well, and a trashed person is removed
 * outright (staff deleted them; a trashed record may not take an update).
 * Nothing to remove is success.
 */
export async function erasePerson(crm: Twenty, phone: string): Promise<ErasedCrm> {
  const people = await findAll(crm, "people", eq("phones.primaryPhoneNumber", phoneDigits(phone)));
  let files = 0;
  await removePhoneCalls(crm, { phone }, true);
  for (const person of people) {
    for (const app of await findAll(crm, "applications", eq("personId", person.id))) {
      files += await removeAttachments(crm, "targetApplicationId", app.id);
      for (const comm of await findAll(crm, "communications", eq("applicationId", app.id))) await crm.remove("communications", comm.id);
      await crm.remove("applications", app.id);
    }
    // Crew offers (run-crew.ts): the worker on crew requests.
    for (const member of await findAll(crm, "crewMembers", eq("personId", person.id))) await crm.remove("crewMembers", member.id);
    const clientContact = !person.deletedAt &&
      (person.personType === "CLIENT_CONTACT" || (await crm.find("opportunities", eq("pointOfContactId", person.id))).length > 0);
    for (const comm of await findAll(crm, "communications", eq("personId", person.id))) {
      // Crew messages are the worker's, even on a crew request: they go too.
      if (typeof comm.externalKey === "string" && comm.externalKey.startsWith("crew")) {
        await crm.remove("communications", comm.id);
        continue;
      }
      if (!clientContact || !comm.opportunityId) await crm.remove("communications", comm.id);
    }
    if (clientContact) {
      // A name from an application goes too: a record still typed worker was
      // merged before leads got their own contact, and the placeholder names
      // the application.
      const name = person.name as { firstName?: string } | undefined;
      const fromApplication = person.personType !== "CLIENT_CONTACT" || /^Applicant VS-J-/.test(name?.firstName ?? "");
      await crm.update("people", person.id, fromApplication ? { ...WORKER_FIELDS_CLEARED, name: CLIENT_NAME_CLEARED } : WORKER_FIELDS_CLEARED);
    }
    else {
      files += await removeAttachments(crm, "targetPersonId", person.id);
      await crm.remove("people", person.id);
    }
  }
  return { people: people.length, files };
}
