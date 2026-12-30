/**
 * f/leads/call_whatsapp, step by step (every minute, once turned on): the
 * WhatsApp message a caller agreed to on the phone. call_intake plans it
 * (call-messages.ts); one run:
 *
 *   1. send      each waiting message, once. More than two hours after the
 *                call it is not sent. No quiet hours: it answers a call the
 *                person has just made
 *   2. reports   whether it was delivered and read
 *   3. replies   what they wrote back, as a Communication on their crew
 *                request, with one notification to the team per message
 *   4. CRM       WhatsApp on the phone call, and the message as a
 *                Communication when the call has a person or a crew request
 *
 * Holds the lead sync's lock, so erasure never runs in between. A 429 from
 * Twenty ends the run's Twenty work; the next run goes on.
 */
import type { Notify } from "../../notify/lib/emit.ts";
import { TWENTY_APP_URL } from "../../talent/lib/notify-application.ts";
import { crewDeliveryStatus } from "../../talent/lib/crew.ts";
import { upsertCommunication } from "../../talent/lib/run-crew.ts";
import { eq, type Twenty, type TwentyRecord } from "../../talent/lib/twenty.ts";
import { classifyWhatsApp, type WhatsAppReport, type WhatsAppResponse } from "../../talent/lib/whatsapp-ack.ts";
import type { Query } from "../../talent/lib/db.ts";
import { CALL_TEMPLATES, callTemplate, renderCallMessage, type CallLocale, type CallMessageKind } from "./call-messages.ts";
import type { CallWhatsApp } from "./call.ts";
import {
  CALL_MESSAGE_CLAIM,
  CALL_MESSAGE_CRM_DONE,
  CALL_MESSAGE_SENT,
  CALL_MESSAGES_CLEAR,
  CALL_MESSAGES_CRM_DUE,
  CALL_MESSAGES_FORGET,
  CALL_MESSAGES_RECOVER,
  CALL_MESSAGES_TOO_LATE,
  CALL_REPLIES_DUE,
  CALL_REPLY_DONE,
  CALL_REPLY_FAILED,
  CALL_REPORT_CHECKED,
  CALL_REPORT_SAVE,
  CALL_REPORTS_DUE,
  LEADS_SYNC_LOCK,
  LEADS_SYNC_UNLOCK,
} from "./sql.ts";

const SENDS_PER_RUN = 10;
const REPORTS_PER_RUN = 20;
const REPLIES_PER_RUN = 10;
const CRM_PER_RUN = 10;

export interface CallMessagesDeps {
  query: Query;
  /** Null when Twenty is not reachable: messages still go, and Twenty catches up later. */
  crm: Twenty | null;
  sendWhatsApp: (message: { phone: string; values: string[]; udf1: string }, templateId: number) => Promise<WhatsAppResponse>;
  lookupWhatsApp: (requestId: string) => Promise<WhatsAppReport | null>;
  notify: Notify;
  templates?: typeof CALL_TEMPLATES;
  /** While testing: only these numbers (+91XXXXXXXXXX) are sent anything. Null: every caller who agreed. */
  onlyPhones?: ReadonlySet<string> | null;
}

export interface CallMessagesResult {
  skipped?: "another sync is running";
  sent: number;
  notSent: number;
  reports: number;
  replies: number;
  crm: number;
  limited: boolean;
  errors: string[];
}

const isRateLimit = (err: unknown) => err instanceof Error && /HTTP 429|too many requests/i.test(err.message);
const message = (err: unknown) => (err instanceof Error ? err.message : String(err)).slice(0, 300);
const iso = (v: string | Date | null) => (v ? new Date(v).toISOString() : null);
const LABEL: Record<CallMessageKind, string> = { summary: "summary of the call", jobs: "jobs page" };

export async function runCallMessages(deps: CallMessagesDeps): Promise<CallMessagesResult> {
  const result: CallMessagesResult = { sent: 0, notSent: 0, reports: 0, replies: 0, crm: 0, limited: false, errors: [] };
  const [lock] = await deps.query<{ locked: boolean }>(LEADS_SYNC_LOCK);
  if (!lock?.locked) return { ...result, skipped: "another sync is running" };
  try {
    await deps.query(CALL_MESSAGES_RECOVER);
    await deps.query(CALL_MESSAGES_TOO_LATE);
    await send(deps, result);
    await lookupReports(deps, result);
    if (!deps.crm) {
      result.errors.push("Twenty is not reachable");
      return result;
    }
    try {
      await applyReplies(deps, deps.crm, result);
      await syncCrm(deps, deps.crm, result);
    } catch (err) {
      if (!isRateLimit(err)) throw err;
      result.limited = true;
    }
    await deps.query(CALL_MESSAGES_CLEAR);
    await deps.query(CALL_MESSAGES_FORGET);
    return result;
  } finally {
    await deps.query(LEADS_SYNC_UNLOCK);
  }
}

async function send(deps: CallMessagesDeps, result: CallMessagesResult) {
  const templates = deps.templates ?? CALL_TEMPLATES;
  for (let n = 0; n < SENDS_PER_RUN; n++) {
    const [m] = await deps.query<{ id: string; kind: CallMessageKind; phone: string; locale: CallLocale; variables: string[] }>(CALL_MESSAGE_CLAIM);
    if (!m) return;
    const template = templates[m.kind][m.locale] ?? null;
    const why = deps.onlyPhones && !deps.onlyPhones.has(m.phone) ? "Not a test number, and only those are sent for now"
      : template === null ? `No approved WhatsApp template for ${m.kind} in ${m.locale}` : null;
    if (why || template === null) {
      await deps.query(CALL_MESSAGE_SENT, [m.id, "skipped", null, why, template]);
      result.notSent++;
      continue;
    }
    const outcome = classifyWhatsApp(await deps.sendWhatsApp({ phone: m.phone, values: m.variables, udf1: m.id }, template));
    const error = outcome.status === "unknown" ? "Send outcome uncertain: it may or may not have gone" : outcome.error;
    await deps.query(CALL_MESSAGE_SENT, [m.id, outcome.status, outcome.requestId, error, template]);
    result.sent++;
  }
}

async function lookupReports(deps: CallMessagesDeps, result: CallMessagesResult) {
  for (const r of await deps.query<{ id: string; request_id: string }>(CALL_REPORTS_DUE, [REPORTS_PER_RUN])) {
    const report = await deps.lookupWhatsApp(r.request_id);
    await (report ? deps.query(CALL_REPORT_SAVE, [r.id, report.outcome, report.detail]) : deps.query(CALL_REPORT_CHECKED, [r.id]));
    result.reports++;
  }
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
/** The person and crew request the phone call is linked to, for its Communications. Null when it has neither. */
function linksOf(call: TwentyRecord | undefined) {
  const personId = text(call?.personId) || null;
  const opportunityId = text(call?.opportunityId) || null;
  return personId || opportunityId ? { personId, opportunityId } : null;
}

async function applyReplies(deps: CallMessagesDeps, crm: Twenty, result: CallMessagesResult) {
  const rows = await deps.query<{ key: string; message_type: string | null; body: string | null; received_at: string | Date; message_id: string; call_id: string; kind: CallMessageKind; phone: string }>(
    CALL_REPLIES_DUE, [REPLIES_PER_RUN]);
  for (const r of rows) {
    try {
      const [call] = await crm.find("phoneCalls", eq("callId", r.call_id));
      const type = r.message_type ?? "message";
      const isFile = !["text", "button", "interactive", "message", "reaction"].includes(type);
      const links = linksOf(call);
      if (links) {
        await upsertCommunication(crm, {
          name: "WhatsApp · reply after a phone call",
          channel: "WHATSAPP",
          direction: "INBOUND",
          body: [isFile ? `Sent a file (${type}). It is in the WhatsApp Business app.` : "", r.body ?? ""].filter(Boolean).join("\n") || `(${type} without text)`,
          provider: "Fast2SMS",
          statusAt: iso(r.received_at),
          externalKey: `call-reply:${r.key}`,
          ...links,
        });
      }
      // Job seekers' questions are answered in the app, like every other applicant's.
      if (r.kind === "summary") {
        await deps.notify({
          source: "leads",
          type: "call.whatsapp_reply",
          severity: "info",
          dedupeKey: `call-reply:${r.message_id}`,
          title: `WhatsApp reply: ${text(call?.callerCompany) || "a caller"}`,
          summary: isFile ? "Sent a file · open WhatsApp Business to see it" : "Wrote back after the call · open WhatsApp Business to answer",
          ...(call ? { link: { label: "Open in Twenty", url: `${TWENTY_APP_URL}/object/phoneCall/${encodeURIComponent(call.id)}` } } : {}),
          pii: { name: text(call?.callerName) || undefined, phone: r.phone },
        });
      }
      await deps.query(CALL_REPLY_DONE, [r.key]);
      result.replies++;
    } catch (err) {
      if (isRateLimit(err)) throw err;
      result.errors.push(`reply: ${message(err)}`);
      await deps.query(CALL_REPLY_FAILED, [r.key, message(err)]);
    }
  }
}

interface CrmRow {
  id: string;
  call_id: string;
  kind: CallMessageKind;
  locale: CallLocale;
  variables: string[] | null;
  status: string;
  request_id: string | null;
  error: string | null;
  delivery: string | null;
  delivery_detail: string | null;
  sent_at: string | Date | null;
  updated_at: string | Date;
  state: CallWhatsApp;
}

async function syncCrm(deps: CallMessagesDeps, crm: Twenty, result: CallMessagesResult) {
  for (const r of await deps.query<CrmRow>(CALL_MESSAGES_CRM_DUE, [CRM_PER_RUN])) {
    try {
      const [call] = await crm.find("phoneCalls", eq("callId", r.call_id));
      const links = linksOf(call);
      if (links && r.status !== "skipped") {
        const template = callTemplate(r.kind, r.locale);
        await upsertCommunication(crm, {
          name: `WhatsApp · ${LABEL[r.kind]}`,
          channel: "WHATSAPP",
          direction: "OUTBOUND",
          deliveryStatus: crewDeliveryStatus(r.status, r.delivery),
          template: `${template.name} (${template.language}, WhatsApp)`,
          ...(r.variables ? { body: renderCallMessage(r.kind, r.locale, r.variables) } : {}),
          provider: "Fast2SMS",
          providerId: r.request_id ?? "",
          statusAt: iso(r.sent_at ?? r.updated_at),
          error: r.delivery === "failed" ? (r.delivery_detail ?? "") : (r.error ?? ""),
          externalKey: `call-message:${r.id}`,
          ...links,
        });
      }
      // A call deleted in Twenty has nothing to show it on.
      if (call && call.whatsapp !== r.state) await crm.update("phoneCalls", call.id, { whatsapp: r.state });
      await deps.query(CALL_MESSAGE_CRM_DONE, [r.id, r.state]);
      result.crm++;
    } catch (err) {
      if (isRateLimit(err)) throw err;
      result.errors.push(`crm: ${message(err)}`);
    }
  }
}
