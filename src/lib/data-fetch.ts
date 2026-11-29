/**
 * Fetches of the wage data files (src/lib/wage-feeds.ts, the per-state
 * rates.json and rates.csv): which file, in which format, and a coarse class
 * of client. The proxy counts each one in Umami (server events website,
 * event `data_fetch`), so we can see who depends on the data before deciding
 * anything about a paid feed. No IP, no user agent string, no query.
 * Light on purpose: the proxy imports it, so no wage datasets here.
 */
import { WAGE_HUB_PATH, WAGE_STATE_SLUGS } from "@/content/registry/identifiers";
import { aiFetchOf } from "@/lib/ai-fetch";

export type DataFetchFormat = "json" | "csv" | "atom";
/** A jurisdiction's slug, "all" (every jurisdiction) or "changes" (the revisions). */
export type DataFetchFile = (typeof WAGE_STATE_SLUGS)[number] | "all" | "changes";

const HUB = `/en-in${WAGE_HUB_PATH}`;
const HUB_FILES: Readonly<Record<string, { file: DataFetchFile; format: DataFetchFormat }>> = {
  "rates.json": { file: "all", format: "json" },
  "rates.csv": { file: "all", format: "csv" },
  "changes.json": { file: "changes", format: "json" },
  "changes.xml": { file: "changes", format: "atom" },
};
const STATE_FILES: Readonly<Record<string, DataFetchFormat>> = { "rates.json": "json", "rates.csv": "csv" };

/** The wage data file a path asks for, exactly as published (English, lower case), or null. */
export function dataFileOf(pathname: string): { file: DataFetchFile; format: DataFetchFormat } | null {
  if (!pathname.startsWith(`${HUB}/`)) return null;
  const rest = pathname.slice(HUB.length + 1).split("/");
  if (rest.length === 1) return HUB_FILES[rest[0]] ?? null;
  const [state, name] = rest;
  if (rest.length !== 2 || !(WAGE_STATE_SLUGS as readonly string[]).includes(state) || !Object.hasOwn(STATE_FILES, name)) return null;
  return { file: state as DataFetchFile, format: STATE_FILES[name] };
}

/** Scripts and HTTP libraries, by the name they put in their user agent. */
const SCRIPT = /\b(?:curl|wget|httpie|python|aiohttp|httpx|node|undici|axios|got|deno|bun|go-http-client|okhttp|java|apache-httpclient|libwww-perl|ruby|php|guzzle|powershell|postmanruntime|insomnia|r-curl|httr|rust|reqwest)\b/i;
/** Crawlers that are not on the AI list (search engines, link checkers, monitors). */
const CRAWLER = /bot\b|crawl|spider|slurp|monitor|preview|fetcher/i;
const BROWSER = /^Mozilla\/5\.0 .*(?:Chrome|Firefox|Safari|Edg)\//;

/**
 * Who fetched, coarsely: the bot's name when it is on the AI list
 * (src/lib/ai-fetch.ts), else "script" (curl, Python, Node, Go and other
 * HTTP clients), "crawler", "browser" or "other".
 */
export function dataClientOf(userAgent: string | null): string {
  if (!userAgent) return "other";
  const ai = aiFetchOf(userAgent);
  if (ai) return ai.bot;
  if (SCRIPT.test(userAgent) && !BROWSER.test(userAgent)) return "script";
  if (CRAWLER.test(userAgent)) return "crawler";
  if (BROWSER.test(userAgent)) return "browser";
  return "other";
}
