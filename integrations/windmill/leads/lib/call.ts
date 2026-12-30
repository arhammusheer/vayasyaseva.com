/**
 * A call to the company number, answered by the phone assistant, as a Twenty
 * phone call record: who called, what for, and both sides of the talk. The
 * assistant sends one when the call is over (f/leads/call_intake). The call
 * ID makes it replay-safe.
 */
import { phoneDigits, phoneValue } from "../../talent/lib/crm.ts";
import { eq, type Twenty } from "../../talent/lib/twenty.ts";

/** What a call was about: the assistant's words, then Twenty's option (value, label, colour; integrations/twenty/setup.mts). */
export const CALL_KINDS = {
  "wants workers": ["WANTS_WORKERS", "Wants workers", "green"],
  injury: ["INJURY", "Injury", "red"],
  "client complaint": ["CLIENT_COMPLAINT", "Client complaint", "orange"],
  "our worker's problem": ["WORKER_PROBLEM", "Our worker's problem", "yellow"],
  "contractor offering workers": ["CONTRACTOR", "Contractor offering workers", "blue"],
  "network service": ["NETWORK_SERVICE", "Vayasya Network service", "turquoise"],
  "job seeker": ["JOB_SEEKER", "Looking for a job", "sky"],
  "sales call": ["SALES_CALL", "Sales call", "gray"],
  "wrong number": ["WRONG_NUMBER", "Wrong number", "gray"],
  "not clear": ["NOT_CLEAR", "Not clear", "purple"],
  "said nothing": ["SAID_NOTHING", "Said nothing", "gray"],
  "hung up at the menu": ["HUNG_UP_AT_MENU", "Hung up at the menu", "gray"],
} as const satisfies Record<string, readonly [value: string, label: string, color: string]>;

export const CALL_LANGUAGES = ["Hindi", "English", "Kannada", "Telugu", "Other"] as const;

export interface PhoneCall {
  callId: string;
  startedAt: string;
  seconds: number;
  /** +<country><number>, or "" when hidden. */
  phone: string;
  callBackNumber: string;
  kind: string;
  language: string;
  name: string;
  company: string;
  requirement: string;
  city: string;
  /** The crew request filed from the call, or "". */
  caseId: string;
  /** Asked on the call whether we may write on WhatsApp: "yes", "no", or "" when not asked or not answered. */
  whatsapp: string;
  technicalProblem: boolean;
  transcript: string;
}

/** What became of the WhatsApp message after the call (run-call-messages.ts): Twenty's options. */
export const CALL_WHATSAPP = {
  SAID_NO: ["Said no", "gray"],
  NOT_SENT: ["Not sent", "orange"],
  SENT: ["Sent", "sky"],
  DELIVERED: ["Delivered", "blue"],
  READ: ["Read", "turquoise"],
  REPLIED: ["Replied", "green"],
  FAILED: ["Failed", "red"],
} as const;
export type CallWhatsApp = keyof typeof CALL_WHATSAPP;

/** The longest each text may be. The transcript's is above what the assistant sends (50,000). */
const TEXTS = {
  callId: 200, startedAt: 40, phone: 16, callBackNumber: 16, kind: 60, language: 40, name: 300, company: 300, requirement: 2000, city: 300, caseId: 60, whatsapp: 3, transcript: 60_000,
} as const;

export function checkCall(body: unknown): { ok: true; call: PhoneCall } | { ok: false; errors: string[] } {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return { ok: false, errors: ["not an object"] };
  const given = body as Record<string, unknown>;
  const errors: string[] = [];
  const text = {} as Record<keyof typeof TEXTS, string>;
  for (const [field, longest] of Object.entries(TEXTS) as [keyof typeof TEXTS, number][]) {
    const value = given[field];
    if (typeof value !== "string" || value.length > longest) errors.push(field);
    // Postgres refuses a NUL in jsonb.
    else text[field] = value.replaceAll("\u0000", "").trim();
  }
  if (!errors.includes("callId") && !text.callId) errors.push("callId");
  if (!errors.includes("startedAt") && Number.isNaN(Date.parse(text.startedAt))) errors.push("startedAt");
  for (const field of ["phone", "callBackNumber"] as const) if (!errors.includes(field) && !/^(\+\d{8,15})?$/.test(text[field])) errors.push(field);
  if (!errors.includes("whatsapp") && !["", "yes", "no"].includes(text.whatsapp)) errors.push("whatsapp");
  const { seconds, technicalProblem } = given;
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0 || seconds > 86_400) errors.push("seconds");
  if (typeof technicalProblem !== "boolean") errors.push("technicalProblem");
  if (errors.length) return { ok: false, errors };
  return {
    ok: true,
    call: { ...text, startedAt: new Date(text.startedAt).toISOString(), seconds: Math.round(seconds as number), technicalProblem: technicalProblem as boolean },
  };
}

/** Twenty's option for a kind. One this version does not know is "Not clear". */
const kindOf = (kind: string) => (Object.hasOwn(CALL_KINDS, kind) ? CALL_KINDS[kind as keyof typeof CALL_KINDS] : CALL_KINDS["not clear"]);

function languageOf(language: string): string | null {
  if (!language || language === "not noted") return null;
  return ((CALL_LANGUAGES as readonly string[]).includes(language) ? language : "Other").toUpperCase();
}

/** Twenty works out the country itself from a number with its + code. */
const callPhone = (phone: string) => (/^\+91\d{10}$/.test(phone) ? phoneValue(phone) : { primaryPhoneNumber: phone });

export function callName(call: PhoneCall): string {
  const who = call.company || call.name || call.phone || "Hidden number";
  const [, label] = kindOf(call.kind);
  return `${who} · ${call.kind === "wants workers" && call.requirement ? call.requirement : label}`.slice(0, 200);
}

export interface CallResult {
  phoneCallId: string;
  /** False: the call became a crew request that is not in Twenty yet. */
  linked: boolean;
}

/**
 * Writes the call, once per call ID, and links it to its crew request and to
 * the person on that number. Replaying it adds the links that were missing.
 * It never makes a person: the crew request does that when there is one.
 */
export async function recordCall(crm: Twenty, call: PhoneCall): Promise<CallResult> {
  const [opportunity] = call.caseId ? await crm.find("opportunities", eq("caseId", call.caseId)) : [];
  let personId = typeof opportunity?.pointOfContactId === "string" ? opportunity.pointOfContactId : null;
  for (const phone of [call.phone, call.callBackNumber]) {
    if (!personId && phone) personId = (await crm.find("people", eq("phones.primaryPhoneNumber", phoneDigits(phone))))[0]?.id ?? null;
  }
  const links = { ...(opportunity ? { opportunityId: opportunity.id } : {}), ...(personId ? { personId } : {}) };
  const linked = !call.caseId || Boolean(opportunity);

  const [existing] = await crm.find("phoneCalls", eq("callId", call.callId));
  if (existing) {
    const missing = Object.fromEntries(Object.entries(links).filter(([field]) => !existing[field]));
    if (Object.keys(missing).length) await crm.update("phoneCalls", existing.id, missing);
    return { phoneCallId: existing.id, linked };
  }
  const created = await crm.create("phoneCalls", "PhoneCall", {
    name: callName(call),
    startedAt: call.startedAt,
    kind: kindOf(call.kind)[0],
    ...(call.phone ? { phone: callPhone(call.phone) } : {}),
    ...(call.callBackNumber && call.callBackNumber !== call.phone ? { callBackPhone: callPhone(call.callBackNumber) } : {}),
    callerName: call.name,
    callerCompany: call.company,
    requirement: call.requirement,
    city: call.city,
    language: languageOf(call.language),
    seconds: call.seconds,
    transcript: call.transcript,
    technicalProblem: call.technicalProblem,
    ...(call.whatsapp === "no" ? { whatsapp: "SAID_NO" satisfies CallWhatsApp } : {}),
    caseId: call.caseId,
    callId: call.callId,
    ...links,
  });
  return { phoneCallId: created.id, linked };
}
