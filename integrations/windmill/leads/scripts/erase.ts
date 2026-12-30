/**
 * f/leads/erase: hourly, and by hand. Erases one queued enquiry erasure
 * request (by case ID or phone) from Twenty CRM and the lead inbox. See
 * leads/lib/erase.ts and OPERATIONS.md.
 */
import { config } from "../../talent/lib/config.ts";
import { withDatabase } from "../../talent/lib/db.ts";
import { twentyFromConfig } from "../../talent/lib/twenty.ts";
import { phoneAgent } from "../lib/call-recordings.ts";
import { runLeadErasure } from "../lib/erase.ts";

export async function main() {
  const crm = await twentyFromConfig();
  const agent = phoneAgent(await config("call_webhook_secret"));
  return withDatabase("leads_pg_url", (query) => runLeadErasure({ query, crm, agent }));
}
