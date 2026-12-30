/**
 * f/leads/sync_crm: every minute, and started by intake for a new lead.
 * First the lead's emails (the shared inbox's and the buyer's copy, through
 * Resend; leads/lib/lead-mail.ts), then Twenty CRM: the inbox's due leads
 * (company, contact, crew request, enquiry), each step found before it is
 * created. Then the calls the phone assistant answered (leads/lib/run-calls.ts),
 * after the leads, so a call finds the crew request it became, and their
 * recordings (leads/lib/call-recordings.ts), after the calls. All with
 * backoff and a cap. See leads/lib/run-leads.ts.
 */
import { config } from "../../talent/lib/config.ts";
import { withDatabase } from "../../talent/lib/db.ts";
import { twentyFilesFromConfig, twentyFromConfig } from "../../talent/lib/twenty.ts";
import { notifyConfig } from "../../notify/lib/config.ts";
import { leadMailer, runLeadMail, type LeadMailResult } from "../lib/lead-mail.ts";
import { phoneAgent, runCallRecordings } from "../lib/call-recordings.ts";
import { runCallsSync } from "../lib/run-calls.ts";
import { runLeadsSync } from "../lib/run-leads.ts";
import { tryEmit } from "../../notify/lib/emit.ts";

export async function main(lead_id?: string | null) {
  const leadId = lead_id || null;
  return withDatabase("leads_pg_url", async (query) => {
    // The emails first, so a slow or failing Twenty never holds them up.
    let mail: LeadMailResult | { error: string };
    try {
      mail = await runLeadMail(
        {
          query,
          // The hub's Resend key (verified for notify.vayasyaseva.com).
          send: leadMailer(await notifyConfig("resend_api_key").catch(() => "")),
          staffFrom: await config("lead_staff_email_from"),
          buyerFrom: await config("lead_buyer_email_from"),
          inbox: await config("lead_inbox_email"),
          notify: tryEmit,
        },
        { leadId },
      );
    } catch (err) {
      mail = { error: err instanceof Error ? err.name : "error" };
      console.error("lead emails not run:", mail.error);
    }
    const crm = await twentyFromConfig();
    const leads = await runLeadsSync({ query, crm, notify: tryEmit }, { leadId });
    // A run for one new lead, or one Twenty has slowed down, leaves the calls to the next minute.
    const calls = leadId || leads.skipped || leads.rateLimited ? null : await runCallsSync({ query, crm });
    const recordings = calls && !calls.skipped
      ? await runCallRecordings({ crm, files: await twentyFilesFromConfig(), agent: phoneAgent(await config("call_webhook_secret")) })
      : null;
    if (recordings?.error) console.error("recordings:", recordings.error);
    return { ...leads, mail, calls, recordings };
  });
}
