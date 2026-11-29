/**
 * The Google tag's inline script, as a string (pure, so node tests can pin
 * it). tags.tsx renders it with next/script.
 */

/**
 * One Google tag for GA4 and Ads: the Ads destination is configured on
 * load, so the ad click id is kept across pages (conversion linker), with
 * remarketing, ad personalisation and enhanced conversions on (the account
 * setting decides whether enhanced conversions read the form fields).
 */
export function adsConfigSnippet(googleAdsId: string) {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('config','${googleAdsId}',{allow_ad_personalization_signals:true,allow_enhanced_conversions:true});`;
}
