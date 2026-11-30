/**
 * Read the page registry. Status rules (identifiers.ts PAGE_STATUSES):
 * draft and retired are not built, review and paused are built but noindex
 * and unlinked, published is indexed and linkable. src/lib/i18n.ts adds the
 * locale-wide publish flag on top: an unpublished locale is never indexed.
 *
 * The proxy imports this file: keep it free of heavy dependencies (the Zod
 * schema lives in schema.ts and is used only by content:check).
 */
import { LOCALE_TAGS, type LocaleTag, type PageStatus } from "./identifiers";
import { pageEntries, pathAliases, type PageEntry } from "./pages";

export { clusters, clusterById } from "./clusters";
export { pageEntries, pathAliases } from "./pages";
export type { PageEntry, PageKind } from "./pages";

/**
 * Preview builds may show drafts; production never does. A build-time flag:
 * next.config.ts inlines it so server, browser and proxy agree. Set it for
 * the build, not at runtime.
 */
const showDrafts = process.env.VSPL_SHOW_DRAFTS === "1";

const BUILT: ReadonlySet<PageStatus> = new Set<PageStatus>(
  showDrafts ? ["draft", "review", "published", "paused"] : ["review", "published", "paused"],
);

const entries = new Map(pageEntries.map((entry) => [entry.path, entry]));

/**
 * Job openings (/jobs/open/<slug>-<code>, docs/job-postings.md) are not in
 * the registry: they come and go with the openings feed. Each reads as a
 * page in every jobs language, like /jobs, under /jobs; which of those are
 * indexed, and whether the code is open at all, the page and the proxy
 * decide from the feed.
 */
const OPENING_PATH = /^\/jobs\/open\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const byPath = {
  get(path: string): PageEntry | undefined {
    const hit = entries.get(path);
    if (hit || !OPENING_PATH.test(path)) return hit;
    const jobs = entries.get("/jobs");
    return jobs && { ...jobs, path, parent: "/jobs", neutral: undefined };
  },
};

/** Whether a neutral path is a job opening's page (its code may still be unknown). */
export const isOpeningPath = (path: string) => OPENING_PATH.test(path);

export function pageEntry(path: string): PageEntry | undefined {
  return byPath.get(path);
}

export function statusOf(path: string, locale: LocaleTag): PageStatus | undefined {
  return byPath.get(path)?.locales[locale];
}

/** Languages a page is built in (has a URL that answers 200), in locale order. */
export function builtLocales(path: string): LocaleTag[] {
  const entry = byPath.get(path);
  if (!entry) return [];
  return LOCALE_TAGS.filter((l) => {
    const status = entry.locales[l];
    return status !== undefined && BUILT.has(status);
  });
}

/** Languages a page is published in, ignoring the locale-wide flag. */
export function publishedLocales(path: string): LocaleTag[] {
  const entry = byPath.get(path);
  if (!entry) return [];
  return LOCALE_TAGS.filter((l) => entry.locales[l] === "published");
}

/** Pages built in at least one language. */
export function builtPages(): PageEntry[] {
  return pageEntries.filter((entry) => builtLocales(entry.path).length > 0);
}

/**
 * Page kinds that can render the paused notice (PLAN §1a, §8.3): a cluster's
 * jobs hub ("We're not taking applications for this area right now", its form
 * replaced by a link to /jobs/apply) and a cluster's buyer hub. content:check
 * rejects `paused` on any other kind of page.
 */
export const PAUSABLE_KINDS: ReadonlySet<PageEntry["kind"]> = new Set(["jobs-city", "cluster-hub"]);

/** Whether this language version is paused: built, noindex, saying plainly it is not taking applications or new work. */
export function isPaused(path: string, locale: LocaleTag): boolean {
  return statusOf(path, locale) === "paused";
}

/**
 * Whether a published page may link to this page. With a locale: that
 * language version. Without one: any published version (links resolve to
 * a published language; see localizeHref in src/lib/i18n.ts). Links to a
 * paused page are allowed too (linkProblem in src/lib/i18n.ts): pausing an
 * area is a person's quick decision, so existing links keep working and land
 * on the page's notice; linkable() itself stays "published only" for lists.
 */
export function linkable(path: string, locale?: LocaleTag): boolean {
  return locale ? statusOf(path, locale) === "published" : publishedLocales(path).length > 0;
}

/** Whether a published page is kept out of search (built, linkable, noindex). */
export function isNoindex(path: string): boolean {
  return byPath.get(path)?.noindex === true;
}

/**
 * Where a URL that is not a page 308s to (a neutral path, maybe with an
 * #anchor): an alias (/locations/haridwar), a retired page with a single
 * `retiredTo` (every language retired), or, with a locale, that language's
 * target when only some languages are retired. Undefined otherwise.
 */
export function redirectTarget(path: string, locale?: LocaleTag): string | undefined {
  if (Object.hasOwn(pathAliases, path)) return pathAliases[path];
  const entry = byPath.get(path);
  const to = entry?.retiredTo;
  if (!to) return undefined;
  if (typeof to !== "string") return locale && entry.locales[locale] === "retired" ? to[locale] : undefined;
  const statuses = Object.values(entry.locales);
  return statuses.length > 0 && statuses.every((s) => s === "retired") ? to : undefined;
}
