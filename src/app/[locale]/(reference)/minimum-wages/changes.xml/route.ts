import { locales } from "@/lib/i18n";
import { wageHubCitation } from "@/lib/wage-citation";
import { publishedWageStates, wageChangesAtom, wageDataResponse } from "@/lib/wage-feeds";

/** The revisions as an Atom feed, linked from the hub's head (rel="alternate"). */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: locales["en-IN"].segment }];
}

export function GET() {
  const states = publishedWageStates();
  return wageDataResponse(wageChangesAtom(states), "atom", wageHubCitation(states).url);
}
