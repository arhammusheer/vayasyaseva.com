import { openNow } from "@vspl/contracts/openings";
import { openingLocales, openingUrl, openingsFeedOrEmpty } from "@/lib/openings";
import { locales } from "@/lib/i18n";

/**
 * The open jobs' sitemap (docs/job-postings.md): every open opening once per
 * language it is published in, with its other languages as alternates.
 * Read from the openings feed, so it changes with it (OPENINGS_TAG); listed
 * in robots.txt beside the page registry's sitemap.xml, which stays static
 * and snapshot-tested.
 */
export const revalidate = 3600;

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const feed = await openingsFeedOrEmpty();
  const entries = openNow(feed).flatMap((o) => {
    const langs = openingLocales(o);
    const alternates = langs.length > 1
      ? [...langs.map((l) => `<xhtml:link rel="alternate" hreflang="${locales[l].hreflang}" href="${xml(openingUrl(o, l))}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${xml(openingUrl(o, langs[0]))}"/>`].join("")
      : "";
    return langs.map((l) => `<url><loc>${xml(openingUrl(o, l))}</loc><lastmod>${o.updatedAt}</lastmod>${alternates}</url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
