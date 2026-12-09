"use client";

import { useEffect, useId, useState } from "react";
import Link from "@/components/i18n/link";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";

/**
 * /resources, state first (owner pick, 10 Dec 2026), in the reference
 * pages' own parts: the page hero with the state as a labelled select, then
 * that state's answer for each topic, then the topics that are the same in
 * every state, then every state as a link. Each state's topics run in order
 * of its own search demand. Each answer is the link's own words ("Holidays in Punjab"),
 * or plain text where the state has no such levy. No numbers, arrows, mono
 * labels or reveals (docs/ai-slop-registry.md; owner, 10 Dec 2026).
 *
 * The state comes from a shared link (#punjab), then the reader's last
 * choice, then the IP region the proxy puts in the vs_geo cookie. With none
 * of those, or before the script runs, each topic opens its page for every
 * state.
 */

export type ResourcesTopic = { hub: string; name: string; count: number };
/** `order`: the topics' indexes, most searched in this state first. */
export type ResourcesState = { slug: string; name: string; cells: (string | "none" | "gap")[]; order: number[] };
export type ResourcesData = { topics: ResourcesTopic[]; states: ResourcesState[]; national: { href: string; label: string }[] };

const STORE = "vs-resources-state";

/** ISO 3166-2:IN codes (the vs_geo cookie's state) to the slugs used here; old codes included. */
const REGION_SLUGS: Record<string, string> = {
  AP: "andhra-pradesh", AS: "assam", CH: "chandigarh", DL: "delhi", GA: "goa", GJ: "gujarat", HR: "haryana",
  JH: "jharkhand", KA: "karnataka", KL: "kerala", MP: "madhya-pradesh", MH: "maharashtra", MN: "manipur",
  MZ: "mizoram", OD: "odisha", OR: "odisha", PB: "punjab", RJ: "rajasthan", TN: "tamil-nadu", TS: "telangana",
  TG: "telangana", TR: "tripura", UP: "uttar-pradesh", UK: "uttarakhand", UT: "uttarakhand", WB: "west-bengal",
};

function geoState(): string | undefined {
  const raw = document.cookie.split("; ").find((c) => c.startsWith("vs_geo="))?.slice(7);
  const [country, region] = decodeURIComponent(raw ?? "").split(".");
  return country === "IN" && region ? REGION_SLUGS[region] : undefined;
}

export function ResourcesRouter({ data, crumbs }: { data: ResourcesData; crumbs: React.ReactNode }) {
  const [slug, setSlug] = useState<string>("");
  const selectId = useId();
  const known = (s: string | null | undefined) => (s && data.states.some((x) => x.slug === s) ? s : undefined);

  useEffect(() => {
    const fromHash = () => known(decodeURIComponent(window.location.hash.slice(1)));
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORE);
    } catch {}
    const start = fromHash() ?? known(stored) ?? known(geoState());
    // Read once on arrival: the link, the last choice and the cookie live only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (start) setSlug(start);
    const onHash = () => {
      const h = fromHash();
      if (h) setSlug(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // The data is static for the page's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (next: string) => {
    try {
      window.localStorage.setItem(STORE, next);
    } catch {}
    window.history.replaceState(null, "", `#${next}`);
    setSlug(next);
  };

  const state = data.states.find((s) => s.slug === slug);
  const central = state?.slug === "central";
  const place = central ? "the central sphere" : state?.name;
  const order = state?.order ?? data.topics.map((_, i) => i);
  const pick = (next: string) => {
    choose(next);
    document.getElementById("state")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  };

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title="Labour law by state."
        aside={
          <div className="res-pick">
            <label htmlFor={selectId}>Your state</label>
            <select id={selectId} value={slug} onChange={(e) => e.target.value && choose(e.target.value)}>
              <option value="" disabled>
                Choose a state
              </option>
              {data.states.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        }
        className="pb-10 pt-6 sm:pb-12 sm:pt-14 lg:pb-14 lg:pt-14"
      />
      {/* Phones: the state's list, then the national one. Desktop: side by side. */}
      <Section id="state" className="pt-10 sm:pt-14 lg:pt-16">
        <div className="res-cols">
          <div>
            <h2 className="ref-h2">{state ? `${state.name}.` : "Every state."}</h2>
            <ul className="res-list" aria-live="polite">
              {order.map((i) => {
                const t = data.topics[i];
                const cell = state?.cells[i];
                // The central government has no Shops Act, Professional Tax or LWF of its own.
                if (central && (cell === "gap" || cell === "none")) return null;
                if (cell === "none")
                  return (
                    <li key={t.hub} className="is-none">
                      No {t.name} in {place}
                    </li>
                  );
                if (state && cell !== "gap")
                  return (
                    <li key={t.hub}>
                      <Link href={cell!}>
                        {t.name} in {place}
                      </Link>
                    </li>
                  );
                return (
                  <li key={t.hub} className={cell === "gap" ? "is-gap" : undefined}>
                    <Link href={t.hub}>{t.name}</Link>
                    <span>{cell === "gap" ? `No ${state!.name} page yet` : `${t.count} states`}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="ref-h2">Same in every state.</h2>
            <ul className="res-list">
              {data.national.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section id="states" className="border-t border-border">
        <h2 className="ref-h2">All states.</h2>
        <ul className="res-states">
          {data.states.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                aria-current={s.slug === slug ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  pick(s.slug);
                }}
              >
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
