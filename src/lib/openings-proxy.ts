import { OPENINGS_FEED_URL, codeOfSegment, lookupOpening, openingPath, openingSegment, parseFeed, type OpeningsFeed } from "@vspl/contracts/openings";

/**
 * What the proxy (src/proxy.ts) does with a job opening's URL
 * (docs/job-postings.md): an open code is rewritten to the opening page (or
 * 308s to its one URL when the slug is wrong), a closed one answers 410 from the closed
 * page, an unknown one 404. The feed is read straight from the CDN and kept
 * a minute per instance; if it cannot be read, the page decides on its own.
 * Light on purpose: the proxy imports it.
 */
const TTL_MS = 60_000;
let cached: { feed: OpeningsFeed; at: number } | null = null;
let inFlight: Promise<OpeningsFeed | null> | null = null;

async function load(): Promise<OpeningsFeed | null> {
  try {
    const res = await fetch(process.env.OPENINGS_FEED_URL || OPENINGS_FEED_URL, { cache: "no-store", signal: AbortSignal.timeout(2500) });
    if (res.status === 404) return { version: 1, generatedAt: new Date(0).toISOString(), openings: [], closed: [] };
    if (!res.ok) return null;
    return parseFeed(await res.json());
  } catch {
    return null;
  }
}

async function proxyFeed(now: number): Promise<OpeningsFeed | null> {
  if (cached && now - cached.at < TTL_MS) return cached.feed;
  inFlight ??= load().finally(() => (inFlight = null));
  const feed = await inFlight;
  if (feed) cached = { feed, at: now };
  return feed ?? cached?.feed ?? null;
}

/** Where the proxy sends a code: the opening's page or the closed page (each takes ?code=), a redirect, or the 404. */
export const OPENING_PAGE = "/jobs/open/_opening";
export const CLOSED_PAGE = "/jobs/open/_closed";
export type OpeningRoute = { kind: "page"; code: string } | { kind: "redirect"; path: string } | { kind: "closed"; code: string } | { kind: "gone" };

/** `path` is the neutral path, /jobs/open/<segment>. */
export async function openingRoute(path: string, now = Date.now()): Promise<OpeningRoute> {
  const segment = path.slice("/jobs/open/".length);
  const code = codeOfSegment(segment);
  if (!code) return { kind: "gone" };
  const feed = await proxyFeed(now);
  // The feed cannot be read: the page reads it itself, and shows the closed page if it must.
  if (!feed) return { kind: "page", code };
  const hit = lookupOpening(feed, code, new Date(now));
  if (hit.state === "open") return segment === openingSegment(hit.opening) ? { kind: "page", code } : { kind: "redirect", path: openingPath(hit.opening) };
  if (hit.state === "closed") return { kind: "closed", code };
  return { kind: "gone" };
}

