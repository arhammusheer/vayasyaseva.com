/**
 * f/leads/call_whatsapp: the WhatsApp message a caller agreed to on the phone
 * (leads/lib/run-call-messages.ts), its delivery, and what they write back.
 * It messages callers, so its schedule is turned on only with
 * `pnpm windmill:deploy --enable-call-whatsapp`. Until the variable
 * call_whatsapp_to is "everyone", only the staff test numbers
 * (crew_test_phones) are sent anything.
 */
import { config } from "../../talent/lib/config.ts";
import { withDatabase } from "../../talent/lib/db.ts";
import { parseTestPhones } from "../../talent/lib/run-crew.ts";
import { twentyFromConfig } from "../../talent/lib/twenty.ts";
import { lookupWhatsAppReport, sendWhatsAppTemplate } from "../../talent/lib/whatsapp-ack.ts";
import { tryEmit } from "../../notify/lib/emit.ts";
import { runCallMessages } from "../lib/run-call-messages.ts";

export async function main() {
  const apiKey = await config("fast2sms_api_key");
  const crm = await twentyFromConfig().catch(() => null);
  const everyone = (await config("call_whatsapp_to").catch(() => "")).trim() === "everyone";
  const onlyPhones = everyone ? null : parseTestPhones(await config("crew_test_phones").catch(() => ""));
  const result = await withDatabase("leads_pg_url", (query) =>
    runCallMessages({
      query,
      crm,
      sendWhatsApp: (message, templateId) => sendWhatsAppTemplate(message, templateId, apiKey),
      lookupWhatsApp: (id) => lookupWhatsAppReport(id, apiKey),
      notify: tryEmit,
      onlyPhones,
    }),
  );
  if (result.errors.length) console.error(`call WhatsApp: ${result.errors.length} error(s): ${result.errors.join(" | ")}`);
  return result;
}
