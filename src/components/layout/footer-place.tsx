"use client";
import { usePathname } from "next/navigation";
import Link from "@/components/i18n/link";
import { linkable } from "@/content/registry";
import { HOLIDAYS_PATH, LOCATIONS_PATH, LWF_PATH, PT_PATH, SE_PATH, WAGE_HUB_PATH } from "@/content/registry/identifiers";
import { splitLocalePath } from "@/lib/i18n";

/**
 * The footer column that follows the page (docs/footer.md): a location page
 * lists its region's other areas, a state's reference page that state's
 * other topics. It gives each of those pages links from its neighbours
 * instead of the same long list under every page. Client components only
 * to read the path; the links are in the server HTML.
 */

export type FooterPlace = { id: string; label: string; href: string; areas: { label: string; href: string }[] };

/** Business pages: every market's page, the visitor's first (.ctx-b); inside a region, its areas. */
export function PlacesColumn({ places }: { places: FooterPlace[] }) {
  const { path } = splitLocalePath(usePathname());
  const here = places.find((p) => path.split("/").includes(p.id) && p.areas.length > 1);
  const label = here?.label ?? "Locations";
  return (
    <nav aria-label={label} className="ctx-b" data-wide="">
      <p className="footer-label">{label}</p>
      {here
        ? here.areas.filter((a) => a.href !== path).map((a) => <Link key={a.href} href={a.href}>{a.label}</Link>)
        : places.map((p) => <Link key={p.id} href={p.href} data-m={p.id}>{p.label}</Link>)}
      <Link href={LOCATIONS_PATH} className="footer-last">All locations</Link>
    </nav>
  );
}

const STATE_TOPICS = [
  { base: WAGE_HUB_PATH, label: "Minimum wages" },
  { base: HOLIDAYS_PATH, label: "Holidays" },
  { base: PT_PATH, label: "Professional Tax" },
  { base: LWF_PATH, label: "Labour Welfare Fund" },
  { base: SE_PATH, label: "Shops and Establishments" },
];
const nameOf = (slug: string) =>
  slug === "central" ? "Central government" : slug.split("-").map((w) => (w === "and" ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

/** A state's reference page: the same state's other topics. Nothing on any other page. */
export function StateColumn() {
  const { path } = splitLocalePath(usePathname());
  const topic = STATE_TOPICS.find((t) => path.startsWith(`${t.base}/`));
  const slug = topic && path.slice(topic.base.length + 1);
  if (!slug || slug.includes("/")) return null;
  const links = STATE_TOPICS.filter((t) => t !== topic && linkable(`${t.base}/${slug}`, "en-IN"));
  if (!links.length) return null;
  const name = nameOf(slug);
  return (
    <nav aria-label={name} data-wide="">
      <p className="footer-label">{name}</p>
      {links.map((t) => (
        <Link key={t.base} href={`${t.base}/${slug}`}>
          {t.label}
          <span className="sr-only"> in {name}</span>
        </Link>
      ))}
    </nav>
  );
}
