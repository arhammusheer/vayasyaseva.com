import { locales } from "@/lib/i18n";
import { wageHubCitation } from "@/lib/wage-citation";
import { allWageDownload, publishedWageStates, wageDataResponse } from "@/lib/wage-feeds";

/**
 * Every published jurisdiction's current rates in one file, beside the hub
 * (English only): each record as in the jurisdiction's own rates.json, with
 * a list of the jurisdictions and their files. From the datasets alone.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: locales["en-IN"].segment }];
}

export function GET() {
  const states = publishedWageStates();
  return wageDataResponse(JSON.stringify(allWageDownload(states)), "json", wageHubCitation(states).url);
}
