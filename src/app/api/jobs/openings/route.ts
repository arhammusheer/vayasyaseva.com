import { revalidateTag } from "next/cache";
import { checkSignature } from "@vspl/contracts/signing";
import { OPENINGS_TAG, parseFeed } from "@vspl/contracts/openings";
import { openingLocales, openingUrl, openingsFeedUrl } from "@/lib/openings";

/**
 * POST /api/jobs/openings: Windmill f/jobs/publish, right after writing the
 * openings feed to the CDN (docs/job-postings.md). Signed like the site's
 * own requests to Windmill (packages/contracts/src/signing.ts, the shared
 * SUBMISSION_SIGNING_SECRET); anything else is refused.
 *
 * Expires the OPENINGS_TAG cache with no stale window, so the next request
 * to an opening, a hub or the jobs sitemap reads the new feed, and answers
 * with every code's page URLs (the languages it is published in, English
 * first) for Google's Indexing API and IndexNow.
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.SUBMISSION_SIGNING_SECRET?.trim() ?? "";
  const raw = await request.text();
  const check = checkSignature(secret, Object.fromEntries(request.headers), raw);
  if (check !== "ok") return Response.json({ ok: false, error: check }, { status: check === "missing" && !secret ? 503 : 401 });

  revalidateTag(OPENINGS_TAG, { expire: 0 });

  const res = await fetch(openingsFeedUrl(), { cache: "no-store", signal: AbortSignal.timeout(8000) });
  const feed = res.ok ? parseFeed(await res.json()) : null;
  if (!feed) return Response.json({ ok: false, error: `feed HTTP ${res.status}` }, { status: 502 });
  const pages: Record<string, string[]> = {};
  for (const o of [...feed.openings, ...feed.closed]) pages[o.code] = openingLocales(o).map((l) => openingUrl(o, l));
  return Response.json({ ok: true, openings: feed.openings.length, closed: feed.closed.length, pages }, { headers: { "cache-control": "no-store" } });
}
