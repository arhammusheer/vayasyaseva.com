/**
 * The website's side of publishing: POST /api/jobs/openings (signed like the
 * site's own requests to Windmill, packages/contracts/src/signing.ts) makes
 * every page that reads the feed fetch it again on its next request, and
 * answers with each code's page URLs (English first). Then the pages are
 * loaded as a crawler would, to check them before Google is told.
 */
import { signRequest } from "../../../../packages/contracts/src/signing.ts";

export const REVALIDATE_PATH = "/api/jobs/openings";

export function siteClient(baseUrl: string, secret: string, fetchImpl: typeof fetch = fetch) {
  const base = baseUrl.replace(/\/$/, "");
  return {
    async revalidate(): Promise<Record<string, string[]>> {
      const body = JSON.stringify({ action: "revalidate", at: new Date().toISOString() });
      const res = await fetchImpl(`${base}${REVALIDATE_PATH}`, {
        method: "POST",
        headers: { "content-type": "application/json", ...signRequest(secret, body) },
        body,
        signal: AbortSignal.timeout(60_000),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(`site revalidate: HTTP ${res.status} ${text.slice(0, 200)}`);
      const json = JSON.parse(text) as { ok?: boolean; pages?: Record<string, string[]> };
      if (!json.ok || !json.pages) throw new Error("site revalidate: no pages in the answer");
      return json.pages;
    },
    async fetchPage(url: string): Promise<{ status: number; body: string }> {
      const res = await fetchImpl(url, {
        headers: { "user-agent": "VSPL job publisher (+https://www.vayasyaseva.com)", "cache-control": "no-cache" },
        redirect: "manual",
        signal: AbortSignal.timeout(30_000),
      });
      return { status: res.status, body: await res.text() };
    },
  };
}
