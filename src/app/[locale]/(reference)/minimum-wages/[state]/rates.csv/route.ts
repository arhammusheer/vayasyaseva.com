import { builtLocales } from "@/content/registry";
import { WAGE_STATE_SLUGS, wageStatePath } from "@/content/registry/identifiers";
import { getWageState } from "@/content/wages";
import { locales } from "@/lib/i18n";
import { wageStateCitation } from "@/lib/wage-citation";
import { wageCsv } from "@/lib/wage-download";

/** A state's current rates as CSV: the same records as rates.json, one row per rate. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return WAGE_STATE_SLUGS.flatMap((state) => builtLocales(wageStatePath(state)).map((l) => ({ locale: locales[l].segment, state })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string; state: string }> }) {
  const state = getWageState((await params).state);
  if (!state) return new Response("Not found", { status: 404 });
  return new Response(wageCsv(state), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="minimum-wages-${state.state}.csv"`,
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      Link: `<${wageStateCitation(state).url}>; rel="cite-as"`,
    },
  });
}
