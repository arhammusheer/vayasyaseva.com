"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "@/components/i18n/link";

/**
 * /resources, state first (owner pick, option A, 10 Dec 2026): one
 * decision, the state, then every answer for it in one numbered ledger:
 * the state's page, "None" where the state has no such levy, or "Not yet"
 * (the topic's page for every state). The state comes from a shared link
 * (#punjab), then the reader's last choice, then the IP region the proxy
 * puts in the vs_geo cookie. With none of those, or before the script runs,
 * each row opens the topic's page for every state.
 */

export type ResourcesTopic = { hub: string; name: string; formal?: string; count: number };
export type ResourcesState = { slug: string; name: string; cells: (string | "none" | "gap")[] };
export type ResourcesData = { topics: ResourcesTopic[]; states: ResourcesState[]; national: { href: string; label: string }[] };

const STORE = "vs-resources-state";

/** ISO 3166-2:IN codes (the vs_geo cookie's state) to the slugs used here; old codes included. */
const REGION_SLUGS: Record<string, string> = {
  AP: "andhra-pradesh", AS: "assam", CH: "chandigarh", DL: "delhi", GA: "goa", GJ: "gujarat", HR: "haryana",
  JH: "jharkhand", KA: "karnataka", KL: "kerala", MP: "madhya-pradesh", MH: "maharashtra", MN: "manipur",
  MZ: "mizoram", OD: "odisha", OR: "odisha", PB: "punjab", RJ: "rajasthan", TN: "tamil-nadu", TS: "telangana",
  TG: "telangana", TR: "tripura", UP: "uttar-pradesh", UK: "uttarakhand", UT: "uttarakhand", WB: "west-bengal",
};

type Source = "link" | "stored" | "geo" | "chosen";
const NOTE: Record<Source, string> = {
  link: "Tap the name to change.",
  chosen: "Tap the name to change.",
  stored: "Your last choice. Tap to change.",
  geo: "From your location. Tap to change.",
};

const pad = (n: number) => String(n).padStart(2, "0");

function geoState(): string | undefined {
  const raw = document.cookie.split("; ").find((c) => c.startsWith("vs_geo="))?.slice(7);
  const [country, region] = decodeURIComponent(raw ?? "").split(".");
  return country === "IN" && region ? REGION_SLUGS[region] : undefined;
}

export function ResourcesRouter({ data }: { data: ResourcesData }) {
  const [picked, setPicked] = useState<{ slug: string; source: Source } | null>(null);
  const known = (slug: string | null | undefined) => (slug && data.states.some((s) => s.slug === slug) ? slug : undefined);

  useEffect(() => {
    const fromHash = () => known(decodeURIComponent(window.location.hash.slice(1)));
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORE);
    } catch {}
    const hash = fromHash();
    const start = hash ? { slug: hash, source: "link" as const } : known(stored) ? { slug: stored!, source: "stored" as const } : known(geoState()) ? { slug: geoState()!, source: "geo" as const } : null;
    // Read once on arrival: the link, the last choice and the cookie live only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (start) setPicked(start);
    const onHash = () => {
      const h = fromHash();
      if (h) setPicked({ slug: h, source: "link" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // The data is static for the page's life.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (slug: string) => {
    try {
      window.localStorage.setItem(STORE, slug);
    } catch {}
    window.history.replaceState(null, "", `#${slug}`);
    setPicked({ slug, source: "chosen" });
  };

  const state = picked ? data.states.find((s) => s.slug === picked.slug) : undefined;
  const central = state?.slug === "central";
  // The central government has no Shops Act, Professional Tax or LWF of its own: show only its pages.
  const rows = data.topics
    .map((t, i) => ({ topic: t, cell: state ? state.cells[i] : undefined }))
    .filter((r) => !central || (r.cell !== "gap" && r.cell !== "none"));
  const words = (state?.name ?? "your state").split(" ");
  const last = words.pop();

  return (
    <div className="site-shell res-page">
      <aside className="res-rail" aria-label="States">
        <span className="res-label">State</span>
        <nav>
          {data.states.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className={s.slug === "central" ? "is-central" : undefined}
              aria-current={s.slug === state?.slug ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                choose(s.slug);
              }}
            >
              {s.name}
            </a>
          ))}
        </nav>
      </aside>

      <div>
        <div className="res-ask">
          <h1>
            <span className="res-lead">Labour law reference for</span>{" "}
            <span className="res-pick" data-empty={state ? undefined : true}>
              {words.length > 0 && `${words.join(" ")} `}
              <span className="res-pick-last">
                {last}
                <ChevronDown aria-hidden="true" />
              </span>
            </span>
          </h1>
          <select className="res-select" aria-label="Choose your state" value={state?.slug ?? ""} onChange={(e) => e.target.value && choose(e.target.value)}>
            <option value="" disabled>
              Choose your state
            </option>
            {data.states.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
          <p className="res-note">{picked ? NOTE[picked.source] : "Tap to choose your state."}</p>
        </div>

        <div className="res-ledger" aria-live="polite" key={state?.slug ?? "none"}>
          {rows.map(({ topic, cell }, i) => {
            const title = (
              <>
                {topic.name}
                {topic.formal && <small>{topic.formal}</small>}
              </>
            );
            if (cell === "none")
              return (
                <div className="res-row" data-kind="none" key={topic.hub}>
                  <span className="res-num">{pad(i + 1)}</span>
                  <span className="res-topic">{title}</span>
                  <span className="res-answer">None</span>
                  <span className="res-sub">{state!.name} has none</span>
                </div>
              );
            if (!cell || cell === "gap")
              return (
                <div className="res-row" data-kind={cell ? "gap" : "hub"} key={topic.hub}>
                  <span className="res-num">{pad(i + 1)}</span>
                  <Link className="res-topic res-row-link" href={topic.hub}>
                    {title}
                  </Link>
                  <span className="res-answer">{cell ? "Not yet" : <ArrowRight aria-hidden="true" />}</span>
                  <span className="res-sub">{cell ? `See all ${topic.count} states` : `${topic.count} states`}</span>
                </div>
              );
            return (
              <div className="res-row" data-kind="page" key={topic.hub}>
                <span className="res-num">{pad(i + 1)}</span>
                <Link className="res-topic res-row-link" href={cell}>
                  {title}
                </Link>
                <span className="res-answer">
                  <ArrowRight aria-hidden="true" />
                </span>
                <Link className="res-sub" href={topic.hub}>
                  All {topic.count} states
                </Link>
              </div>
            );
          })}
        </div>

        <div className="res-break">
          <span className="res-label">Same in every state</span>
        </div>
        <div className="res-ledger is-national">
          {data.national.map((n, i) => (
            <div className="res-row" data-kind="page" key={n.href}>
              <span className="res-num">{pad(rows.length + i + 1)}</span>
              <Link className="res-topic res-row-link" href={n.href}>
                {n.label}
              </Link>
              <span className="res-answer">
                <ArrowRight aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
