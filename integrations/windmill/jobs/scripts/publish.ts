/**
 * f/jobs/publish: every minute (on with --enable-jobs). Job postings in
 * Twenty → the public feed on the CDN → the website's pages, checked live →
 * Google's Indexing API and IndexNow → the outcome back in Twenty.
 * Step by step in jobs/lib/run-publish.ts; docs/job-postings.md.
 */
import { randomBytes } from "node:crypto";
import { config } from "../../talent/lib/config.ts";
import { withDatabase } from "../../talent/lib/db.ts";
import { twentyFromConfig } from "../../talent/lib/twenty.ts";
import { tryEmit } from "../../notify/lib/emit.ts";
import { codeFromBytes } from "../../../../packages/contracts/src/openings.ts";
import { googleIndexing, indexNow } from "../lib/google.ts";
import { putFeed } from "../lib/cdn.ts";
import { siteClient } from "../lib/site.ts";
import { runPublish } from "../lib/run-publish.ts";

export async function main() {
  const site = siteClient(await config("site_base_url"), await config("submission_signing_secret"));
  const google = googleIndexing({ audience: await config("google_wif_audience"), serviceAccount: await config("google_indexing_account") });
  const crm = await twentyFromConfig();
  return withDatabase("leads_pg_url", (query) =>
    runPublish({
      query,
      crm,
      putFeed,
      revalidate: site.revalidate,
      fetchPage: site.fetchPage,
      google,
      indexNow: (urls) => indexNow(urls),
      notify: tryEmit,
      now: () => new Date(),
      newCode: () => codeFromBytes(randomBytes(6)),
    }),
  );
}
