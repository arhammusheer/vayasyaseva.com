import { JobOpeningClosedPage, JobOpeningPage, jobOpeningClosedMetadata, jobOpeningMetadata } from "@/components/pages/job-opening";
import { localeOfParams } from "@/lib/i18n";
import { openingsFeed } from "@/lib/openings";
import { CODE_PATTERN, lookupOpening } from "@vspl/contracts/openings";

/**
 * A real opening (docs/job-postings.md). Its URL is
 * /{locale}/jobs/open/<slug>-<code>; the proxy (src/proxy.ts) rewrites an
 * open code here as ?code=, a wrong slug to its one URL (308), a closed code
 * to the closed page (410) and an unknown one to the jobs 404. Here, not in
 * an [opening] segment: the [locale] layout's dynamicParams = false would
 * 404 every opening posted after the build. Rendered per request from the
 * feed, which stays cached under its tag until Windmill revalidates it.
 * Reached directly (no rewrite), the path is the jobs 404.
 */
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ code?: string | string[] }> };

async function resolve(searchParams: Props["searchParams"]) {
  const raw = (await searchParams).code;
  const code = typeof raw === "string" && CODE_PATTERN.test(raw) ? raw : null;
  const feed = await openingsFeed();
  return { feed, hit: code ? lookupOpening(feed, code) : ({ state: "unknown" } as const) };
}

export async function generateMetadata({ params, searchParams }: Props) {
  const locale = localeOfParams(await params);
  const { hit } = await resolve(searchParams);
  return hit.state === "open" ? jobOpeningMetadata(hit.opening, locale) : jobOpeningClosedMetadata(locale);
}

export default async function JobOpeningRoute({ params, searchParams }: Props) {
  const locale = localeOfParams(await params);
  const { feed, hit } = await resolve(searchParams);
  // The proxy's copy of the feed may be a minute behind: a code closed since shows the closed page (noindex).
  if (hit.state !== "open") return <JobOpeningClosedPage closed={hit.state === "closed" ? hit.closed : null} locale={locale} feed={feed} />;
  return <JobOpeningPage opening={hit.opening} locale={locale} feed={feed} />;
}
