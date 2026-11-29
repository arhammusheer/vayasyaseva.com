import { locales } from "@/lib/i18n";
import { wageHubCitation } from "@/lib/wage-citation";
import { publishedWageStates, wageChangesJson, wageDataResponse } from "@/lib/wage-feeds";

/** Each revision of the published rates, newest first, from the datasets' current tables and history. changes.xml is the same as Atom. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: locales["en-IN"].segment }];
}

export function GET() {
  const states = publishedWageStates();
  return wageDataResponse(JSON.stringify(wageChangesJson(states)), "json", wageHubCitation(states).url);
}
