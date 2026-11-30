/**
 * The public job openings feed on cdn.vayasyaseva.com (bucket cdn-vspl),
 * over R2's S3 API. no-cache: Cloudflare's edge keeps no copy, so the site
 * reads the version just written.
 */
import { AwsClient } from "aws4fetch";
import { config } from "../../talent/lib/config.ts";
import { OPENINGS_FEED_KEY } from "../../../../packages/contracts/src/openings.ts";

export async function putFeed(json: string): Promise<void> {
  const [accessKeyId, secretAccessKey, endpoint, bucket] = await Promise.all([
    config("cdn_r2_key_id"),
    config("cdn_r2_secret"),
    config("r2_endpoint"),
    config("cdn_r2_bucket"),
  ]);
  const aws = new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" });
  const res = await aws.fetch(`${endpoint.replace(/\/$/, "")}/${bucket}/${OPENINGS_FEED_KEY}`, {
    method: "PUT",
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-cache, max-age=0" },
    body: json,
  });
  if (!res.ok) throw new Error(`R2 PUT ${OPENINGS_FEED_KEY}: HTTP ${res.status}`);
}
