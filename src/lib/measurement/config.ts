/**
 * Build-time measurement settings (pure: no window, no server-only). The
 * NEXT_PUBLIC_ values are inlined into the client bundle by Next.js.
 */
export const gaId =
  process.env.NEXT_PUBLIC_GA_ID ||
  (process.env.NODE_ENV === "production" ? "G-80VCZT0V6G" : undefined);


// Google Ads: conversions, enhanced conversions, remarketing and ad
// personalisation, on every visit. Loaded through the same gtag.js as GA4.
export const googleAdsId =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ||
  (process.env.NODE_ENV === "production" ? "AW-18475903983" : undefined);

/** Conversion labels from Google Ads (Goals > Conversions). */
export const adsConversions = {
  jobApplication: "AzNfCOO8nI4dEO_X_-lE",
  // Secondary in Google Ads: recorded, not used for bidding on the jobs campaigns.
  businessEnquiry: "hotZCK2HrY4dEO_X_-lE",
  // "Hiring line tap (site)": a tap on a call desk's hiring line (primary, owner 12 Dec 2026).
  hiringLineTap: "v1B5CInZ78odEO_X_-lE",
} as const;
export type AdsConversion = keyof typeof adsConversions;

// Meta Pixel, on every visit once NEXT_PUBLIC_META_PIXEL_ID is set (Vercel,
// production). The privacy notice already describes it (§2, §3, §5).
export const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined;

// Umami runs on our own infrastructure; the tag is proxied through /_t (next.config.ts).
export const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

/** What a purpose's `enabled(env)` reads: which tools this build or server can run at all. */
export type MeasurementEnv = {
  /** NODE_ENV is production. */
  production: boolean;
  gaId?: string;
  googleAdsId?: string;
  metaPixelId?: string;
  umamiWebsiteId?: string;
};

/** This build's settings, as `enabled(env)` reads them. */
export const measurementEnv: MeasurementEnv = {
  production: process.env.NODE_ENV === "production",
  gaId,
  googleAdsId,
  metaPixelId,
  umamiWebsiteId,
};
