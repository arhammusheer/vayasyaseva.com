/**
 * Phone calls on their way to Twenty, with the database and Twenty injected
 * for the tests.
 *
 *   saveCall      call_intake: the call, before the route answers 202
 *   runCallsSync  f/leads/sync_crm, after the leads: due calls into Twenty
 *                 (recordCall, found before it is created), with backoff and
 *                 a cap. Under the leads' lock, so erasure never runs in between
 */
import { recordCall, type PhoneCall } from "./call.ts";
import { messageFor } from "./call-messages.ts";
import { leadBackoffSeconds } from "./run-leads.ts";
import { CALLS_CLAIM, CALLS_FINISH, CALLS_RECOVER_STUCK, CALL_MESSAGE_PLAN, CALL_SAVE, LEADS_SYNC_LOCK } from "./sql.ts";
import type { Twenty } from "../../talent/lib/twenty.ts";
import type { Query } from "../../talent/lib/db.ts";

/** The WhatsApp message they agreed to is planned here, and sent by f/leads/call_whatsapp. */
export async function saveCall(query: Query, call: PhoneCall): Promise<{ created: boolean }> {
  const created = (await query(CALL_SAVE, [call.callId, JSON.stringify(call)])).length > 0;
  // Also for a call sent again: the first time may have stopped between the two.
  const message = messageFor(call);
  if (message) await query(CALL_MESSAGE_PLAN, [call.callId, message.kind, message.phone, message.locale, JSON.stringify(message.values)]);
  return { created };
}

/** A call takes about five of the 100 requests a minute Twenty allows, shared with the other syncs. */
export const CALLS_BATCH = 5;

/** The call is in Twenty at once; its crew request may come a little later. Tries at 1, 2, 4 and 8 minutes, then it stays unlinked. */
export const LINK_TRIES = 5;

export interface CallsSyncResult {
  skipped?: "another sync is running";
  recovered: number;
  done: number;
  retried: number;
  dead: number;
}

export async function runCallsSync(deps: { query: Query; crm: Twenty; log?: (message: string) => void }): Promise<CallsSyncResult> {
  const log = deps.log ?? ((m: string) => console.error(m));
  const result: CallsSyncResult = { recovered: 0, done: 0, retried: 0, dead: 0 };
  const [lock] = await deps.query<{ locked: boolean }>(LEADS_SYNC_LOCK);
  if (!lock?.locked) return { ...result, skipped: "another sync is running" };
  result.recovered = (await deps.query(CALLS_RECOVER_STUCK)).length;
  for (let n = 0; n < CALLS_BATCH; n++) {
    const [claim] = await deps.query<{ id: string; attempts: number; payload: PhoneCall }>(CALLS_CLAIM);
    if (!claim) break;
    let error: string | null = null;
    let retry = false;
    try {
      const { linked } = await recordCall(deps.crm, claim.payload);
      retry = !linked && claim.attempts < LINK_TRIES;
      if (!linked) error = "In Twenty, without its crew request, which is not there";
    } catch (err) {
      retry = true;
      error = (err instanceof Error ? err.message : "unknown error").slice(0, 500);
      // The call ID, not the person: the job log is read by staff.
      log(`call ${claim.payload.callId} not in Twenty yet: ${error}`);
    }
    const [finished] = await deps.query<{ status: string }>(CALLS_FINISH, [claim.id, retry ? "retry" : "done", error, leadBackoffSeconds(claim.attempts)]);
    if (finished?.status === "done") result.done++;
    else if (finished?.status === "dead") result.dead++;
    else result.retried++;
    if (error && /HTTP 429/.test(error)) break;
  }
  return result;
}
