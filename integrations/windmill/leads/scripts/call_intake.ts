/**
 * f/leads/call_intake: every call the phone assistant answered, sent once it
 * is over, through the HTTP route `webhook/vspl-call`. Checks the shared
 * secret, validates (leads/lib/call.ts), saves the call and answers 202; then
 * starts f/leads/sync_crm, which files it in Twenty's Phone calls. The
 * assistant keeps the call in a file until it gets the 202.
 *
 * As in intake.ts, the secret never reaches the job's args and an error never
 * reaches the answer.
 */
import * as wmill from "windmill-client";
import { config } from "../../talent/lib/config.ts";
import { withDatabase } from "../../talent/lib/db.ts";
import { respond } from "../../talent/lib/response.ts";
import { secretMatches } from "../../talent/lib/secret.ts";
import { checkCall } from "../lib/call.ts";
import { saveCall } from "../lib/run-calls.ts";

export const SECRET_HEADER = "x-vspl-call-secret";

interface HttpEvent {
  headers?: Record<string, string>;
  body?: unknown;
}

export async function preprocessor(event: HttpEvent) {
  const headers = Object.fromEntries(Object.entries(event.headers ?? {}).map(([k, v]) => [k.toLowerCase(), v]));
  const authorized = secretMatches(headers[SECRET_HEADER], await config("call_webhook_secret"));
  return { authorized, body: authorized ? (event.body ?? null) : null };
}

export async function main(authorized: boolean, body: unknown) {
  if (!authorized) return respond(403, { ok: false, error: "Forbidden" });
  const checked = checkCall(body);
  if (!checked.ok) return respond(400, { ok: false, error: `Invalid call: ${checked.errors.join(", ")}` });
  try {
    const { created } = await withDatabase("leads_pg_url", (query) => saveCall(query, checked.call));
    // Into Twenty now; the every-minute sync covers a failure here.
    if (created) await wmill.runScriptByPathAsync("f/leads/sync_crm", {}).catch(() => {});
    return respond(202, { ok: true, created });
  } catch (err) {
    console.error("call intake failed:", checked.call.callId, err instanceof Error ? `${err.name}: ${err.message}` : "unknown error");
    return respond(500, { ok: false, error: "Internal error" });
  }
}
