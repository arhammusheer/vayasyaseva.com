# Marketing and measurement stack

How the tools around www.vayasyaseva.com fit together, what each one is for, and how they feed each other. Updated 29 November 2026. The source of truth for what runs is the code in `src/lib/measurement/` (see "Where it lives in the code" below): this page explains it, and where the two disagree the code wins. The event-by-event detail is in `docs/seo-checklist.md` and the event catalogue; claims rules are in `docs/claim-policy.md`.

## No consent banner (owner decision, 29 November 2026)

No Indian law in force requires a cookie or consent banner, and the site does not target the EU, so GDPR and ePrivacy do not apply. The DPDP Act's notice and consent duties for data fiduciaries start on **13 May 2027** (DPDP Rules 2025, notified 13 Nov 2025; MeitY's proposal to bring this forward was not notified). Until then every tag runs on every visit, and the privacy notice (/privacy §2, §3, §5) describes each one. Data collected before 13 May 2027 can keep being used if a notice is sent afterwards (DPDP Act s.5(2)).

**Before 13 May 2027:** build a DPDP notice and consent flow (itemised notice, consent for tracking that is not a "legitimate use" under s.7, withdrawal as easy as consent), and send the s.5(2) notice for data already held. Check first whether the commencement date has moved.

The banner, its consent versions (v1 to v9), the 180-day expiry, Consent Mode and the browser's consent claim on job applications were removed on 29 Nov 2026. Choices old visitors left in local storage (`vayasya-site-measurement-v*`) are ignored.

## Who does what

| Tool | Job | Gets data from | Runs |
|------|-----|----------------|------|
| **Umami** (self-hosted, t.vayasyaseva.com) | The main analytics: page views, referrers and campaigns, the events visitors cause (forms, contact taps, downloads, picks), funnels, the Jobs & Ads board, replays and heatmaps | The site's tracker (`/_t`), and the server for application and enquiry counts | Every visit |
| **Vercel Web Analytics** | Cookie-free page counts as a cross-check | Vercel | Every visit |
| **Google Analytics 4** (property 556021189, stream `G-80VCZT0V6G`) | Google-side reporting, Google signals, audiences for Google Ads, Search Console data | The Google tag | Every visit |
| **Google Ads** (account 994-521-4823, manager 874-352-1700) | Search campaigns for job seekers; conversions, bidding, remarketing | The server (job applications from an ad click, Data Manager click import: the primary conversion), the Google tag (secondary conversions, enhanced conversions, remarketing audiences), GA4 (imported key events, secondary) | Every visit |
| **Google Search Console** | Organic search queries, indexing, sitemap | Google's crawler, the sitemap, IndexNow | n/a |
| **Bing Webmaster Tools + IndexNow** | Bing, Yahoo, DuckDuckGo and other engines | Sitemap, IndexNow on every deploy | n/a |
| **Google Business Profile** | Maps and local search, reviews | Manual | n/a |
| **Meta Pixel** | Facebook and Instagram ads for job seekers: conversions, audiences, remarketing (dormant until its id is set, see below) | The site | Every visit, once the id is set |
| **Windmill + Twenty CRM** | The applications and enquiries themselves (the true count) | The forms through the Windmill intake route (`integrations/windmill`) and Twenty | Form consent |

## What Umami gets (Group Wiki, "Web Tracking Standard")

1. **No double entry.** Umami records the page URL and title, referrer, the UTM tags and click ids, device, location, browser language, visit duration, entry and exit pages, web vitals (`data-performance`), heatmaps and replays. None of these is sent again: no `page` property, no campaign tags in session data, no timers, scroll or impression events. A 404 is a page view of `/_404/<path>`.
2. **Land and leave = one page view, zero events.** Every event comes from a click, tap, key press or submit. In Umami 3.4 any event in a visit stops it counting as a bounce; session data (`identify`, with a data object only, never an id) and performance beacons do not. `pnpm measurement:check` loads the home, a jobs page and the contact page without touching them and fails if any event leaves the browser.

Browser events (`src/lib/measurement/catalogue/events.ts`, typed, so a wrong name or property fails `tsc`): `job_form_start`, `job_form_step`, `job_form_error`, `job_form_submit`, `contact_form_start`, `contact_form_step`, `contact_form_error`, `contact_form_submit`, `form_abandon` (only after a form's start event), `contact_click`, `file_download`, `outbound_click`, `market_pick`, `language_select`, `rate_alert_subscribe`, `rate_alert_error` and `form_abandon_draft` (Umami only). Session data: `locale`, `holdout` and the visitor context's `ctx_*` (docs/visitor-context.md). Server events (the "Vayasya Seva (server events)" website): `application_received`, `enquiry_received`, `rate_alert`, `ai_fetch`, `data_fetch`.

`data_fetch` counts each GET of a wage data file (the per-state `rates.json` and `rates.csv`, and beside the hub `rates.json`, `rates.csv`, `changes.json` and the Atom feed `changes.xml`), to see who depends on the data before any paid feed is considered (owner, 29 Nov 2026). The files are static, so the proxy reports it (`src/proxy.ts`, `src/lib/data-fetch.ts`) after the response, as it does `ai_fetch`. Properties: `file` (the jurisdiction's slug, `all` or `changes`), `format` (`json`, `csv`, `atom`) and `client` (the AI bot's name from `src/lib/ai-fetch.ts`, else `script` for curl, Python, Node, Go and other HTTP clients, `crawler`, `browser` or `other`). The event URL is the file's path; no IP, user agent or query is sent. An AI bot fetching a data file is counted here only, not again as `ai_fetch`. `SERVER_EVENTS_DEBUG=1` on a local `next start` prints each server event's body instead of sending it.

No Google Tag Manager: tags live in the code (`src/components/measurement/tags.tsx`), and the platforms are configured through their APIs.

## One Google tag

On every visit the site loads one Google tag (gtag.js) with two destinations:

- `G-80VCZT0V6G` (GA4) and `AW-18475903983` (Google Ads), both configured on load, so the ad click id (gclid) is kept in a first-party cookie across pages and a later application still credits the ad.
- Google signals and ad personalisation on (Google's defaults); the Ads destination sets `allow_ad_personalization_signals: true` and `allow_enhanced_conversions: true`, so remarketing audiences fill and enhanced conversions work once they are turned on in the account.
- No Consent Mode commands: nothing is denied.

The server's ad-click report for job applications is separate: it needs no tag (below).

## Conversions and key events

| Outcome | Site event | GA4 key event | Google Ads | Meta (when on) | Server count (Umami) |
|---------|-----------|---------------|------------|----------------|----------------------|
| Job application | `job_form_submit` (quick form, `variant`) | yes | **Job application (server)**, the click import from the server (primary); the tag's Job Application form Filled (secondary) | SubmitApplication | `application_received` |
| Business enquiry | `contact_form_submit` (GA4 receives it as `generate_lead`) | yes | Business enquiry sent (secondary) | Lead | `enquiry_received` |
| Phone, email or WhatsApp click | `contact_click` | yes | not tracked | Contact | n/a |

Google Ads bids on the server's "Job application (server)" conversion (`src/lib/google-ads-conversions.ts`, through `src/lib/measurement/server.ts`): the browser keeps the ad click id (`gclid`, `gbraid` or `wbraid`) for the tab, the jobs form sends it with the application, and after the server accepts it the click, the time and the application reference go to Google Ads, with user-data and ad-personalisation consent marked granted. The browser tag's conversion and GA4's imported `job_form_submit` are secondary, so nothing is counted twice.

## GA4 setup (done through the Admin API)

- Linked to Google Ads 994-521-4823. **To do in the GA4 admin:** turn ads personalisation and Google signals on (both were off under the old consent rules).
- Event data retention 14 months.
- Enhanced measurement: only page changes (needed for in-app navigation). Scrolls, outbound clicks, file downloads, forms, site search and video are off; the site's own events cover them with more detail.
- 22 event-scoped custom dimensions (variant, page, form, reason, checks, locale, contact_method, zone, target, step, answer, work, experience, …), so the site's event properties are usable in reports. Since 28 Nov 2026 the site no longer sends `page`, `locale`, `target` or `contact_method` (now `method`); those dimensions can be archived.

## Campaign tagging (UTM)

Every paid link carries UTM tags. Umami reads them from the page URL (its UTM and Channel reports, and filters on any report), so the site does not repeat them. The server counts (`application_received`, `enquiry_received`) also carry the first page's `first_utm_source`, `first_utm_campaign` and `landing`, kept in the tab (`src/lib/measurement/attribution.ts`) and sent with the submission, so a confirmed conversion says which campaign began the visit.

| Parameter | Value | Example |
|-----------|-------|---------|
| `utm_source` | the platform | `google`, `meta`, `whatsapp`, `bing` |
| `utm_medium` | the type | `cpc` (paid search), `paid_social`, `social`, `referral` |
| `utm_campaign` | a stable campaign slug | `search_jobs`, `search_jobs_quick` |
| `utm_content` | ad group or creative id | `{adgroupid}` |
| `utm_term` | keyword | `{keyword}` |

Google Ads also adds `gclid` (auto-tagging on). Lower case, words joined with `_`, never personal data.

## Links still to make in the web UIs (no API for these)

1. **Search Console ↔ GA4**: GA4 → Admin → Product links → Search Console links → Link → choose the www.vayasyaseva.com property and the web stream.
2. **Search Console ↔ Google Ads**: Google Ads → Tools → Data manager → Linked accounts → Search Console → Link.
3. **Google Business Profile ↔ Google Ads**: Google Ads → Assets → Location → link the Business Profile, to show your area and reviews on ads.
4. **Enhanced conversions on**: Google Ads → Goals → Settings → Enhanced conversions (for web, and for leads), with the Google tag as the method. The tag allows it since 29 Nov 2026.
5. **Remarketing audiences**: Google Ads → Tools → Audience manager → Your data segments → create website visitor and applicant segments (the GA4 link also shares GA4 audiences).

## Turning on the Meta Pixel

The code is in place (`src/components/measurement/meta-pixel.tsx`, purpose `meta-pixel` in `src/lib/measurement/purposes.ts`) and the privacy notice already describes it (§2 "Meta (Facebook and Instagram)", §3, §5). It does nothing until a pixel id is set:

1. In Meta Events Manager, create a dataset (pixel) for www.vayasyaseva.com. Automatic Advanced Matching and automatic event setup may be on.
2. Set `NEXT_PUBLIC_META_PIXEL_ID` in Vercel (production), then redeploy. The pixel loads on every page and sends `PageView`, plus `SubmitApplication`, `Lead` and `Contact` from the gateway (`routes.ts` `META_EVENTS`).
3. In Ads Manager, use `utm_source=meta&utm_medium=paid_social&utm_campaign=…` on every ad link, optimise for SubmitApplication, and build website custom audiences for remarketing.
4. Later: the Conversions API from the server, mirroring the Google Ads click import, so applications count even when the browser blocks the pixel.

## Where it lives in the code

Everything about measurement is in `src/lib/measurement/`, in layers:

- **Pure** (node tests import these): `purposes.ts`, the purpose registry (each purpose's vendors, data, storage keys, privacy notice paragraph, and `enabled`, whether this build has the tool's id; `runs(id, env)`); `notice.ts`, the §3 table on /privacy; `catalogue/`, every event with its typed properties, data classes, sinks and readers, and the session-data keys; `retention.ts`, how long each store keeps data (checked against the privacy notice by content-check C14).
- **Gateway** (`gateway.ts`): the only way the browser sends measurement (`track`, `trackPage`, `setSession` for session data, `trackConversion`, `trackDraft`, the ad click); `attribution.ts` reads campaign tags and keeps the first touch. Only `vendors/` touches Umami, the Google tag, Meta or Vercel.
- **Server** (`server.ts`): `reportServerCount` (typed like `track`), `reportAiFetch`, `reportDataFetch`, the first touch from a submission's header and the ad-click report.

ESLint stops code outside the module from importing the vendor libraries or touching their globals. `pnpm measurement:check` pins which tags load (a fresh visit, an old consent choice left in storage, blocked storage), every tracker call of a job application, and that a visit with no interaction sends no event.
