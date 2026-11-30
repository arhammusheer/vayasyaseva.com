import Link from "@/components/i18n/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JOB_GROUPS, JOB_HUB_LINKS } from "@/components/layout/nav-links";
import { getJobCluster } from "@/content/pages/job-clusters";
import { JsonLd, webPageSchema } from "@/lib/structured-data";
import { JOB_GROUP_ROLES, jobsCopy } from "@/content/pages/jobs";
import { jobRolePath } from "@/components/pages/job-role";
import { localePath, locales, nearestLocalePath, type Locale, jobsLocale } from "@/lib/i18n";
import { orderedJobMarkets } from "@/context/surfaces";
import { DecidedApplyLink, MarketList, type MarketItem } from "@/components/sections/market-list";
import { OpeningsBrowser, type OpeningItem } from "@/components/jobs/openings-browser";
import { PhoneFold } from "@/components/jobs/phone-fold";
import { openingsFeedOrEmpty, openingHref, payText, dateText, placeOf, titleIn } from "@/lib/openings";
import { openingCopy } from "@/content/pages/job-openings";
import { STATE_NAMES, jobsIndexCopy } from "@/content/pages/jobs-index";
import { NO_FEE } from "@/content/pages/jobs";
import { clusterById } from "@/content/registry";
import { isMarketId } from "@/markets/index";
import { marketName } from "@/markets/labels";
import { openNow } from "@vspl/contracts/openings";

const PATH = "/jobs";

/**
 * Apply first or jobs first (owner, 1 Dec 2026). The visitor context's
 * jobs side (data-ctx-j1/-j2, set before paint) names the visitor's places;
 * when it names one and neither of them has an opening, the hero leads with
 * Apply (their place is a market we are building a list for) instead of
 * the jobs elsewhere. Unknown place, or a place with openings: jobs first.
 * Built per render from the feed, so it follows the openings.
 */
function applyFirstCss(markets: readonly string[], open: readonly string[]): string {
  const q = (v: string) => JSON.stringify(v);
  const quiet = markets.filter((m) => !open.includes(m));
  if (!quiet.length) return ".jobs-lead-apply{display:none}";
  const when = quiet.map((m) => `html[data-ctx-j1=${q(m)}]${open.map((o) => `:not([data-ctx-j2=${q(o)}])`).join("")}`);
  return [
    ".jobs-lead-apply{display:none}",
    `${when.map((w) => `${w} .jobs-lead-apply`).join(",")}{display:block}`,
    `${when.map((w) => `${w} .jobs-lead-jobs`).join(",")}{display:none}`,
  ].join("\n");
}

export function jobsMetadata(locale: Locale) {
  const t = jobsCopy[jobsLocale(locale)];
  return pageMetadata({
    title: { absolute: `${t.title} | Vayasya Seva` },
    description: t.description,
    alternates: { canonical: localePath(PATH, locale) },
    locale,
  });
}

/**
 * The jobs front door (owner, 1 Dec 2026: rebuilt for real openings and a
 * dozen markets; the "quiet" hero). One headline, one line saying where work
 * is open now, one button. Then the open jobs, in the visitor's order (their
 * place, then their work: src/context) with a place filter; then
 * every market under its state, the visitor's first; then the kinds of work,
 * theirs first, and the qualification pages. No counts, no form: the form
 * lives on the hubs and /jobs/apply.
 */
export async function JobsPage({ locale }: { locale: Locale }) {
  const jl = jobsLocale(locale);
  const t = jobsCopy[jl];
  const c = jobsIndexCopy[jl];
  const o = openingCopy[jl];
  const url = localePath(PATH, locale);
  const marketLabel = (id: string) => marketName(id, locale) ?? id;

  // Every market with a jobs hub, by state, in MARKET_ORDER (alphabetical); the context's CSS puts the visitor's first.
  const markets: (MarketItem & { state: string })[] = orderedJobMarkets().flatMap((id) => {
    const hub = getJobCluster(id, locale);
    const state = clusterById(id)?.states[0] ?? "";
    if (!hub) return [];
    const stateWide = STATE_NAMES[id] !== undefined;
    const stateName = STATE_NAMES[state]?.[jl] ?? marketLabel(id);
    return [{ cluster: id, href: nearestLocalePath(`/jobs/${id}`, locale), title: stateWide ? c.across(stateName) : marketLabel(id), state }];
  });
  // A state's own market (its jobs outside the cities) comes after its cities.
  const states = [...new Set(markets.map((m) => m.state))].sort((a, b) => (STATE_NAMES[a]?.["en-IN"] ?? a).localeCompare(STATE_NAMES[b]?.["en-IN"] ?? b));
  const hubs = Object.fromEntries(markets.map((m) => [m.cluster, m.href]));
  const title = (role: string) => t.work.find((w) => w.role === role)?.title ?? role;

  // Real openings (docs/job-postings.md).
  const openings = openNow(await openingsFeedOrEmpty());
  const items: OpeningItem[] = openings.map((x) => ({
    code: x.code,
    href: openingHref(x, locale),
    title: titleIn(x, jl),
    place: placeOf(x),
    detail: [x.pay ? payText(x.pay, o) : null, o.openNowApplyBy(dateText(x.validThrough, o))].filter(Boolean).join(" · "),
    market: isMarketId(x.cluster) ? x.cluster : "",
    role: x.role,
  }));
  const openMarkets = [...new Set(items.map((i) => i.market).filter(Boolean))].sort((a, b) => marketLabel(a).localeCompare(marketLabel(b)));
  const placeList = (() => {
    const names = openMarkets.map(marketLabel);
    if (names.length > 3) return `${names.slice(0, 3).join(", ")} ${c.and} ${c.morePlaces(names.length - 3)}`;
    return names.length > 1 ? `${names.slice(0, -1).join(", ")} ${c.and} ${names.at(-1)}` : (names[0] ?? "");
  })();

  return (
    <>
      <JsonLd
        data={{
          ...webPageSchema({ name: t.title, description: t.description, url, inLanguage: locales[locale].hreflang }),
          ...(items.length
            ? { mainEntity: { "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `https://www.vayasyaseva.com${i.href}` })) } }
            : {}),
        }}
      />
      <Breadcrumbs path={PATH} locale={locale} name={t.breadcrumb} />
      {/* Phones (owner, 1 Dec 2026: no filler on a ~360x640 first screen): the
          headline and the no-fee line only, and the jobs straight after; the
          places line, the work list and the jump button are for wider screens. */}
      <section className={items.length ? "jobs-hero has-open" : "jobs-hero"}>
        <div className="site-shell">
          <h1 className="jobs-title">{t.heading}</h1>
          {items.length ? (
            <>
              {/* Jobs first: the visitor's place has an opening, or their place is not known. */}
              <div className="jobs-lead-jobs">
                <p className="jobs-hero-lede">
                  {placeList && <strong className="jobs-wide-only">{c.openIn(placeList)} </strong>}
                  <span className="jobs-wide-only">{t.lede} </span>
                  <span className="jobs-hero-fee">{NO_FEE[jl]}</span>
                </p>
                <a href="#open" className="jobs-submit jobs-top-apply jobs-wide-only">
                  {c.seeOpen} <ArrowRight size={20} aria-hidden="true" className="rotate-90" />
                </a>
              </div>
              {/* Apply first: the visitor's place has none (APPLY_FIRST_CSS), a market we are building a list for. */}
              <div className="jobs-lead-apply">
                <p className="jobs-hero-lede">
                  <strong>{c.applyLead}</strong> <span className="jobs-hero-fee">{NO_FEE[jl]}</span>
                </p>
                <DecidedApplyLink hubs={hubs} fallback={localePath("/jobs/apply", locale)} label={t.apply} className="jobs-submit jobs-top-apply" />
              </div>
              <style>{applyFirstCss(markets.map((m) => m.cluster), openMarkets)}</style>
            </>
          ) : (
            <>
              <p className="jobs-hero-lede">
                {t.lede} <span className="jobs-hero-fee">{NO_FEE[jl]}</span>
              </p>
              <DecidedApplyLink hubs={hubs} fallback={localePath("/jobs/apply", locale)} label={t.apply} className="jobs-submit jobs-top-apply" />
            </>
          )}
        </div>
      </section>

      {items.length > 0 && (
        <Section variant="subtle" id="open" className="jobs-index-section jobs-open-section">
          <div className="jobs-index-grid">
            <div>
              <h2 className="jobs-index-heading">{c.openHeading}</h2>
              <p className="jobs-index-intro jobs-wide-only">{c.openIntro}</p>
            </div>
            <div>
              <OpeningsBrowser
                items={items}
                places={openMarkets.map((m) => ({ id: m, label: marketLabel(m) }))}
                labels={{ where: c.where, allPlaces: c.allPlaces, showAll: c.showAll, showFewer: c.showFewer, noMatch: c.noMatch }}
              />
              <p className="openings-apply">
                {c.nothingFits}{" "}
                <DecidedApplyLink hubs={hubs} fallback={localePath("/jobs/apply", locale)} label={c.applyOnce} className="text-link mt-0" />
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section className="jobs-index-section jobs-fold-section">
        <div className="jobs-index-grid">
          <div className="jobs-wide-only">
            <h2 className="jobs-index-heading">{c.whereHeading}</h2>
            <p className="jobs-index-intro">{c.whereIntro}</p>
          </div>
          <PhoneFold summary={c.whereHeading}>
            <div className="jobs-states">
              {states.map((state) => (
                <div key={state} className="jobs-state">
                  <h3>{STATE_NAMES[state]?.[jl] ?? state}</h3>
                  <MarketList items={markets.filter((m) => m.state === state).sort((a, b) => Number(a.cluster === a.state) - Number(b.cluster === b.state))} side="jobs" surface="jobs-index" className="jobs-state-markets" />
                </div>
              ))}
            </div>
          </PhoneFold>
        </div>
      </Section>

      <Section variant="subtle" className="jobs-index-section jobs-fold-section">
        <div className="jobs-index-grid">
          <div className="jobs-wide-only">
            <h2 className="jobs-index-heading">{c.workHeading}</h2>
          </div>
          <PhoneFold summary={c.workHeading}>
              {/* The visitor's work first (src/context, model 12): groups by .ctx-wg, roles by .ctx-w. */}
              <div className="ctx-wg jobs-groups">
                {JOB_GROUPS[locale].map((group) => (
                  <section key={group.id} id={group.id} className="jobs-group" data-wg={group.id}>
                    <h3>{group.label}</h3>
                    <ul className="ctx-w">
                      {JOB_GROUP_ROLES[group.id].map((role) => (
                        <li key={role} data-w={role}>
                          <Link href={nearestLocalePath(jobRolePath(role), locale)} className="jobs-work-link">
                            {title(role)} <ArrowUpRight size={20} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <dl className="jobs-lines">
                <div>
                  <dt>{t.who}</dt>
                  <dd>
                    {JOB_HUB_LINKS[locale].map((hub) => (
                      <Link key={hub.slug} href={nearestLocalePath(`/jobs/${hub.slug}`, locale)} className="text-link mt-0">
                        {hub.label} <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>
          </PhoneFold>
        </div>
      </Section>
    </>
  );
}
