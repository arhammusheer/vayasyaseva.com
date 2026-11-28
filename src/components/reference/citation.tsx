import { siteConfig } from "@/content/site";
import { wageUi as x } from "@/content/pages/minimum-wages";
import { formatDate } from "@/content/wages";
import type { Citation } from "@/lib/wage-citation";

/**
 * The preferred citation as one quiet line at the foot of a wage page, for
 * the people who quote the figures. The same words are the JSON-LD
 * creditText (src/lib/wage-citation.ts); the title links the canonical URL.
 */
export function CiteLine({ citation }: { citation: Citation }) {
  return (
    <p className="wage-cite">
      {x.cite.lead} {siteConfig.companyName},{" "}
      <cite>
        <a href={citation.url}>{citation.title}</a>
      </cite>
      , {x.cite.updated(formatDate(citation.updated))}.
    </p>
  );
}

/**
 * <link rel="cite-as"> (RFC 8574): the URL to cite this page by. And the
 * Dublin Core schema link the DC.* meta tags refer to. Rendered with the
 * page; React places both in <head>.
 */
export function CitationLinks({ url }: { url: string }) {
  return (
    <>
      <link rel="cite-as" href={url} />
      <link rel="schema.DC" href="http://purl.org/dc/elements/1.1/" />
    </>
  );
}
