"use client";

import Script from "next/script";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { MetaPixel } from "@/components/measurement/meta-pixel";
import { googleAdsId, measurementEnv, metaPixelId, umamiWebsiteId } from "@/lib/measurement/config";
import { flushUmami } from "@/lib/measurement/gateway";
import { runs } from "@/lib/measurement/purposes";
import { GoogleAnalytics } from "@/lib/measurement/vendors/ga4";
import { adsConfigSnippet } from "@/lib/measurement/vendors/gtag-snippets";
import { VercelAnalytics, sanitizeBasicEvent } from "@/lib/measurement/vendors/vercel";

/**
 * Every measurement tag, in the order they load: Vercel Analytics, the Umami
 * tracker, AnalyticsTracker, Umami recordings, GA4 (which loads the Google
 * tag), the Google Ads config, the Meta Pixel. Each runs on every visit
 * where this build has its id (src/lib/measurement/purposes.ts); there is
 * no consent banner.
 */
export function MeasurementTags({ gaId }: { gaId: string }) {
  return (
    <>
      <VercelAnalytics beforeSend={sanitizeBasicEvent} />
      {umamiWebsiteId && (
        <Script
          src="/_t/s.js"
          data-host-url="/_t"
          data-website-id={umamiWebsiteId}
          // Production hosts only (the apex redirects to www): preview and
          // local builds with a website id set send nothing.
          data-domains="www.vayasyaseva.com,vayasyaseva.com"
          // AnalyticsTracker sends page views itself, with a sanitised URL, so
          // Umami's own page views stay off. Its tracker starts only to measure
          // page speed (Performance report); query strings and the hash, which
          // can hold a prefilled name or phone, never go into its URLs.
          data-auto-pageview="false"
          data-performance="true"
          data-exclude-search="true"
          data-exclude-hash="true"
          strategy="afterInteractive"
          onReady={flushUmami}
        />
      )}
      <AnalyticsTracker />
      {runs("replays", measurementEnv) && (
        // Umami replays and heatmaps, unmasked: forms and typed values are
        // recorded (mask level "moderate", nothing blocked, in the Umami
        // dashboard; /_t/recorder.js is patched to honour it, api/umami-recorder).
        <Script src="/_t/recorder.js" data-host-url="/_t" data-website-id={umamiWebsiteId} strategy="afterInteractive" />
      )}
      <GoogleAnalytics gaId={gaId} />
      {runs("ads-measurement", measurementEnv) && googleAdsId && (
        <Script id="google-ads-config" strategy="afterInteractive">
          {adsConfigSnippet(googleAdsId)}
        </Script>
      )}
      {runs("meta-pixel", measurementEnv) && metaPixelId && <MetaPixel pixelId={metaPixelId} />}
    </>
  );
}
