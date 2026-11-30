/**
 * Google's Indexing API (indexing.googleapis.com, v3), keyless: the Windmill
 * worker's projected Kubernetes token (audience = the vayasya-cluster
 * workload identity provider in vayasya-ads) is exchanged at Google's STS for
 * a federated token, which impersonates the service account
 * jobs-indexing@vayasya-ads with the indexing scope. No key file exists.
 * The service account must be a delegated Owner of sc-domain:vayasyaseva.com
 * in Search Console, or every call answers 403 (docs/job-postings.md).
 *
 * Quota: 200 publish calls a day (updates and removals together), reset at
 * midnight Pacific time.
 */
import { existsSync, readFileSync } from "node:fs";

export const WIF_TOKEN_FILE = "/var/run/secrets/google/token";
const INDEXING_SCOPE = "https://www.googleapis.com/auth/indexing";

export type GoogleNoticeType = "URL_UPDATED" | "URL_DELETED";
/** ok; quota (429: wait for the daily reset); denied (403: the Search Console owner grant is missing); failed (anything else). */
export type GoogleResult = { outcome: "ok" } | { outcome: "quota" | "denied" | "failed"; detail: string };

export interface GoogleIndexing {
  publish(url: string, type: GoogleNoticeType): Promise<GoogleResult>;
}

export interface GoogleSettings {
  /** //iam.googleapis.com/projects/<number>/locations/global/workloadIdentityPools/vayasya-cluster/providers/kubernetes */
  audience: string;
  /** jobs-indexing@vayasya-ads.iam.gserviceaccount.com */
  serviceAccount: string;
  tokenFile?: string;
}

type Fetch = typeof fetch;

/** The client, or null when this worker has no Google token (the infra change is not applied yet) or no settings. */
export function googleIndexing(settings: GoogleSettings | null, fetchImpl: Fetch = fetch): GoogleIndexing | null {
  const tokenFile = settings?.tokenFile ?? WIF_TOKEN_FILE;
  if (!settings || settings.audience === "-" || settings.serviceAccount === "-" || !existsSync(tokenFile)) return null;
  let cached: { token: string; until: number } | null = null;

  async function accessToken(): Promise<string> {
    if (cached && cached.until > Date.now() + 60_000) return cached.token;
    const subject = readFileSync(tokenFile, "utf8").trim();
    const sts = await fetchImpl("https://sts.googleapis.com/v1/token", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
        audience: settings!.audience,
        scope: "https://www.googleapis.com/auth/cloud-platform",
        requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
        subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
        subjectToken: subject,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!sts.ok) throw new Error(`Google STS exchange: HTTP ${sts.status} ${(await sts.text()).slice(0, 200)}`);
    const federated = ((await sts.json()) as { access_token: string }).access_token;
    const res = await fetchImpl(`https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${settings!.serviceAccount}:generateAccessToken`, {
      method: "POST",
      headers: { authorization: `Bearer ${federated}`, "content-type": "application/json" },
      body: JSON.stringify({ scope: [INDEXING_SCOPE], lifetime: "900s" }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`Google generateAccessToken: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
    const token = ((await res.json()) as { accessToken: string }).accessToken;
    cached = { token, until: Date.now() + 14 * 60_000 };
    return token;
  }

  return {
    async publish(url, type) {
      let token: string;
      try {
        token = await accessToken();
      } catch (err) {
        return { outcome: "denied", detail: err instanceof Error ? err.message : "token" };
      }
      const res = await fetchImpl("https://indexing.googleapis.com/v3/urlNotifications:publish", {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ url, type }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) {
        await res.body?.cancel().catch(() => {});
        return { outcome: "ok" };
      }
      const detail = `HTTP ${res.status} ${(await res.text()).replace(/\s+/g, " ").slice(0, 200)}`;
      if (res.status === 429) return { outcome: "quota", detail };
      if (res.status === 403) return { outcome: "denied", detail };
      return { outcome: "failed", detail };
    },
  };
}

/** IndexNow (Bing, Yandex, Seznam, Naver...): the site's key, the file public/<key>.txt. */
export const INDEXNOW_KEY = "b49baea781d6499a83ac8a0c5641b558";

export async function indexNow(urls: string[], fetchImpl: Fetch = fetch): Promise<{ ok: boolean; status: number }> {
  if (!urls.length) return { ok: true, status: 200 };
  const host = new URL(urls[0]).host;
  const res = await fetchImpl("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(20_000),
  });
  await res.body?.cancel().catch(() => {});
  return { ok: res.status === 200 || res.status === 202, status: res.status };
}
