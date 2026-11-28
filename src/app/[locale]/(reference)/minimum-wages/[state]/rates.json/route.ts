import { builtLocales } from "@/content/registry";
import { WAGE_STATE_SLUGS, wageStatePath } from "@/content/registry/identifiers";
import { getWageState } from "@/content/wages";
import { locales } from "@/lib/i18n";
import { wageStateCitation } from "@/lib/wage-citation";
import { wageDownload } from "@/lib/wage-download";

/**
 * A state's current rates as JSON, beside its page and in the same languages
 * (English only). From the dataset alone, so it changes with each deploy
 * that changes the state's file. The Dataset JSON-LD lists it as a download.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return WAGE_STATE_SLUGS.flatMap((state) => builtLocales(wageStatePath(state)).map((l) => ({ locale: locales[l].segment, state })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string; state: string }> }) {
  const state = getWageState((await params).state);
  if (!state) return new Response("Not found", { status: 404 });
  return Response.json(wageDownload(state), {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      Link: `<${wageStateCitation(state).url}>; rel="cite-as"`,
    },
  });
}
