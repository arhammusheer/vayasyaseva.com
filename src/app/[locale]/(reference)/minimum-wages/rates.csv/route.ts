import { locales } from "@/lib/i18n";
import { wageHubCitation } from "@/lib/wage-citation";
import { allWageCsv, publishedWageStates, wageDataResponse } from "@/lib/wage-feeds";

/** Every published jurisdiction's current rates as CSV: the same records as rates.json, one row per rate. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: locales["en-IN"].segment }];
}

export function GET() {
  const states = publishedWageStates();
  return wageDataResponse(allWageCsv(states), "csv", wageHubCitation(states).url, "minimum-wages.csv");
}
