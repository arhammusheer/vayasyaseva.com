import { JobOpeningClosedPage, jobOpeningClosedMetadata } from "@/components/pages/job-opening";
import { localeOfParams } from "@/lib/i18n";
import { openingsFeedOrEmpty } from "@/lib/openings";
import { CODE_PATTERN, lookupOpening } from "@vspl/contracts/openings";

/**
 * A closed opening's page. The proxy rewrites a closed opening's URL here
 * (?code=) with status 410, so the URL answers Gone, in the reader's
 * language, with what is open near it (docs/job-postings.md). The folder
 * is %5Fclosed because a plain _closed folder is private to Next.js.
 */
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ code?: string | string[] }> };

export async function generateMetadata({ params }: Props) {
  return jobOpeningClosedMetadata(localeOfParams(await params));
}

export default async function JobOpeningClosedRoute({ params, searchParams }: Props) {
  const locale = localeOfParams(await params);
  const raw = (await searchParams).code;
  const feed = await openingsFeedOrEmpty();
  const hit = typeof raw === "string" && CODE_PATTERN.test(raw) ? lookupOpening(feed, raw) : ({ state: "unknown" } as const);
  return <JobOpeningClosedPage closed={hit.state === "closed" ? hit.closed : null} locale={locale} feed={feed} />;
}
