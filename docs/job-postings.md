# Job postings

Real openings published from Twenty CRM to vayasyaseva.com as pages Google's job search can show. A crew request in Twenty gets a **Post job** button; the form makes a Job posting; Windmill puts it on the website, checks the page, and tells Google and IndexNow. When the job is filled, closed or past its Apply by date, the page answers 410 and Google is told it is gone. Built 1 December 2026; design approved by the owner the same day.

Code: `packages/contracts/src/openings.ts` (the feed both sides read), `integrations/twenty/setup.mts` (`jobPosting`), `integrations/windmill/jobs/` (`f/jobs/publish`), `src/lib/openings*.ts`, `src/components/pages/job-opening.tsx`, `src/app/[locale]/(jobs)/jobs/open/`, `src/app/api/jobs/openings`, `src/app/sitemap-jobs.xml`, `src/proxy.ts`.

```
Twenty: crew request ── "Post job" (workflow: form) ──► Job posting (Status Open)
                                                            │
Windmill f/jobs/publish, every minute ◄─────────────────────┘
  1. checks it (Publish note says what to fix), fills gaps from the crew request
  2. writes the public feed to cdn.vayasyaseva.com/jobs/openings.v1.json (R2, no-cache)
  3. POST www.vayasyaseva.com/api/jobs/openings (signed) → site expires its "openings" cache tag,
     answers each code's page URLs
  4. loads the page as a crawler would: 200 + JobPosting + this version (or 410 once down)
  5. Google Indexing API URL_UPDATED / URL_DELETED per language, IndexNow
  6. writes back to Twenty: On the website, Publish note, Page, Reference, dates, Google told
```

## Rules it keeps

- **Vayasya Seva is the employer.** `hiringOrganization` is Vayasya Seva; the client is never named. Windmill never reads the crew request's company, site, enquiry or contacts; it reads only Cluster, Place (for workers), Crew size, Start and Stay and food.
- **No phone, no WhatsApp number** on any job page (the jobs layout; `pnpm phone:check`). Windmill refuses Details that carry a phone number or a link.
- **Pay shows its basis**, always: "₹600+ a day, including the employer's PF and ESI". Google's `baseSalary` gets only an in-hand or gross figure; a figure that counts the employer's PF and ESI is not the worker's salary, so it stays out of the markup. Per-opening pay is shown even though the hubs and role pages carry none (owner, 1 Dec 2026: an opening's pay is that job's real figure; the general figures went on 29 Nov 2026).
- **One page per real opening.** No page without a role, a place and a state; nothing is published from a crew request alone.
- **Claims discipline.** No "guaranteed", no promised call. Apply by is honoured to the minute (end of that day, India time).
- **Gender.** Leave it empty. The Code on Wages, 2019 (s. 3) bars discrimination on gender in recruitment for the same or similar work, except where a law restricts women's employment in that work. Set Women only or Men only only when the client has given that reason and it holds; the page then says it.

## The data (Twenty)

**Job posting** (`jobPosting`), linked to its **Crew request** (`opportunity.jobPostings`); an **Application** links to the posting it came from (`application.jobPosting`).

| Field | Who | What |
|---|---|---|
| Name | Staff | The job title workers read ("Packing helper"). Empty: from the role. No pay, codes, `!` or `*` in it (Google's rule) |
| Status | Staff | **Open** (on the website), **Filled**, **Closed** (taken down at once), **Expired** (set by the automation after Apply by) |
| Role, Cluster | Staff | Cluster empty: the crew request's. Not "Other": the page needs the state |
| Place (for workers), Pincode | Staff | Town or industrial area ("SIDCUL, Haridwar"), never the client. Empty: the crew request's Place (for workers) |
| Openings | Staff | Empty: the crew request's crew size |
| Pay from, Pay up to, Pay per, Pay basis | Staff | Optional; given pay needs Per and Basis. ₹200–5,000 a day or ₹5,000–1,50,000 a month, else "check it" |
| Shift, Hours a day | Staff | Optional |
| Qualification, Experience | Staff | The least needed; empty means none / freshers welcome |
| Gender | Staff | See above |
| Stay and food, Start | Staff | Empty: the crew request's |
| Work type | Staff | Full time (default) or Temporary |
| Apply by | Staff | Last day to apply. Empty: 30 days after it first went up; at most 90 |
| Details (English, Hindi, Hinglish) | Staff | Optional plain words; at most 1,500 characters each |
| Reference | Automation | VS-O-XXXXXX; its six characters end the page's address |
| On the website, Publish note | Automation | Going up, Live, Not published (the note says what to fix) or Taken down |
| Page, Went up, Taken down, Google told | Automation | |

Views: **All Job postings**, **Open** (by Apply by). Sidebar: after Crew requests. `node integrations/twenty/setup.mts --dry-run`, then without; a new object's record page is laid out on a second run or with `--reset-view="jobPosting/Job posting Record Page Fields"`.

## The "Post job" button (Twenty workflow, made in the UI)

Twenty v2.43 lets only a signed-in user build a workflow's steps (the API key cannot). Built like "Offer job" (docs/crew-offers.md), about ten minutes:

1. Settings → Workflows → **+ New**, name **Post job**.
2. Trigger: **Launch manually**. Object **Crew requests**, availability **Single record**. Turn **Navbar** (pinned) on, so it is a button on the crew request's page as well as in Cmd+K.
3. Action **Form**, title "Post job". Add fields in this order. Each Select points at the Job posting field of the same name, so its options are the record's:
   - Text **Job title** (placeholder "Packing helper")
   - Select **Role** → Job posting · Role
   - Text **Place (for workers)** (placeholder "Empty: the crew request's")
   - Number **Openings**
   - Number **Pay from (₹)**, Number **Pay up to (₹)**, Select **Pay per** → Job posting · Pay per, Select **Pay basis** → Job posting · Pay basis
   - Select **Shift** → Job posting · Shift, Number **Hours a day**
   - Select **Qualification** → Job posting · Qualification, Select **Experience** → Job posting · Experience
   - Select **Gender** → Job posting · Gender (leave empty unless the law allows it; see above)
   - Date **Start**, Date **Apply by**
   - Text **Details (English)**, Text **Details (Hindi)**, Text **Details (Hinglish)**
4. Action **Create Record**, object **Job postings**: Name = form · Job title; Crew request = the crew request the button was pressed on (in the variable picker: Trigger → the record's Id; in the step's JSON, `{"opportunity": {"id": "{{trigger.payload.id}}"}}` style, as Offer job uses `{{<step>.crewRequest.id}}`); Status = **Open**; every other field = the form's answer of the same name. Leave Cluster, Pincode, Stay and food and Work type out (Windmill takes them from the crew request; staff edit the record for anything else).
5. **Activate.** Open a crew request: **Post job** is in the top bar and in Cmd+K.

**Built 1 December 2026** (workflow "Post job", version v1, active; the button shows on a crew request's page, pinned, and in Cmd+K). The API key cannot build steps, so it was made without the UI: `createWorkflow` with the API key (through `kubectl port-forward svc/twenty`, Host `crm.vayasyaseva.com`), then the draft version's trigger and steps written in Twenty's database in the exact shape of the list above (both copies: the workspace schema's `workflowVersion.trigger`/`steps` and `core."workflowVersion".triggers`/`steps`), then `activateWorkflowVersion` with the API key, which validates it and creates the command. Form selects point at the Job posting fields by id (`settings.selectType` EXISTING_FIELD, `selectedFieldId`); Create Record maps each answer `{{<form step id>.<name>}}` and sets Crew request to `{{trigger.id}}`, Status Open. To change it later, edit it in Twenty's UI (signed in): Workflows → Post job → a new draft.

Twenty forms cannot prefill or make a field required. Windmill fills the gaps from the crew request and holds an incomplete posting with a Publish note ("Pick the Role.", "Pick Pay basis…"); staff fix the record itself, and the next minute it goes up. Editing a live posting republishes it; a broken edit keeps the last good version up and says so in the note.

## The website

- **URL**: `/{locale}/jobs/open/<slug>-<code>`, e.g. `/en-in/jobs/open/packing-helper-sidcul-haridwar-7k2m9q`. The code is the identity; the slug is fixed when it first goes up, and any other slug before the code 308s to the right one.
- **Languages**: the page renders in every jobs language. It is indexed (JobPosting, hreflang, jobs sitemap, Google notices) in its cluster's jobs hub languages: English, Hindi and Hinglish, plus Punjabi for Jalandhar, Kapurthala and Punjab and Kannada for Bengaluru. Every line but staff's Details is built from translated labels (`src/content/pages/job-openings.ts`, drafts pending native review like the other jobs copy), so no one types Hindi; a reader whose language has no Details sees the nearest that exists.
- **Page**: title and place; on a phone the form comes next, then the facts as a ruled list (pay with basis, shift, work type, start, openings, education, experience, stay and food, apply by); on desktop the facts sit under the title beside the form. Then the role's duties (from its role page), staff's Details, and who employs you. Links: the role page, the cluster's jobs hub, all jobs, and other openings nearby. The jobs form is set to the role and the cluster, and the application's page path carries the code, so Twenty links the application to the posting (`f/talent/sync_crm`).
- **Lists**: none on the cluster's jobs hubs (owner, 1 Dec 2026: a short list there reads as "only these jobs" and puts people off applying; the hub is the form). On `/jobs` (rebuilt 1 Dec 2026): the hero line names where work is open (alphabetical), then every open job with a place filter, in the visitor's order from the visitor context: their place first, then their work (model 12, docs/visitor-context.md "What work"); past 8, "Show all". The hero leads with Apply instead when the visitor's place (the context's jobs side) is known and has no opening, a market we are building a list for (`applyFirstCss` in src/components/pages/jobs.tsx, CSS before paint); unknown place or a place with openings: jobs first. On a phone the page leads with the jobs (five, then Show all) and folds Where we hire and Kinds of work into a row each.
- **How it is served**: the feed is read with the fetch cache tag `openings`; Windmill's signed POST to `/api/jobs/openings` expires it with no stale window. The proxy reads the feed itself (kept a minute) and rewrites an open code to `/jobs/open/_opening?code=` (rendered per request from the cached feed: the `[locale]` layout's `dynamicParams = false` would 404 any opening posted after a deploy), a closed code to `/jobs/open/_closed?code=` with **410**, and an unknown code to the jobs 404. The internal paths 404 when asked for directly.
- **Sitemap**: `/sitemap-jobs.xml`, listed in robots.txt beside `/sitemap.xml`. Submit it once in Search Console.

## Indexing and expiry

- **Google Indexing API**: URL_UPDATED for each published language when an opening goes up or what its page shows changes; URL_DELETED when it comes down (410). Nothing is sent until the live page has been checked. Quota 200 a day (about 3 to 5 per posting); a 429 waits for the reset (midnight Pacific), a 403 pushes "Google refuses the job posting notices" to the hub once (and its resolution when it clears). Notices wait, without spending tries, until Google access is set up.
- **IndexNow** (Bing and others): the same URLs, in one batch per run.
- **Expiry**: an Open posting past Apply by (23:59:59 India time) comes down in the next minute and its Status becomes Expired. The page and the proxy also check the date themselves, so an expired job never shows its markup, whatever Windmill is doing.
- **Closed URLs** answer 410 for 180 days, with what is open nearby; after that, 404.

## Google access (keyless)

Windmill's workers mount a projected Kubernetes token (vayasya-infra `apps/windmill/base/deployment-worker.yaml`, audience the `vayasya-cluster` workload identity provider). `f/jobs/publish` exchanges it at Google's STS and acts as **jobs-indexing@vayasya-ads.iam.gserviceaccount.com**, which has no project role. No key file exists.

The Indexing API answers 403 unless that account is an **Owner** of `sc-domain:vayasyaseva.com` in Search Console. A Full user is not enough.

## Going live (owner)

In this order:

1. **Google** (once): `gcloud auth application-default login` (the owner's account), then `node scripts/search-console/setup-gcp.mjs`. It enables the Indexing API, admits `growth:windmill` to the cluster provider, creates `jobs-indexing` and lets the workers use it.
2. **Search Console**: Settings → Users and permissions → Add user → `jobs-indexing@vayasya-ads.iam.gserviceaccount.com`, permission **Owner**. Then Sitemaps → add `sitemap-jobs.xml`.
3. **Infra**: merge the vayasya-infra PR that mounts the token on the Windmill workers (Argo CD rolls the workers).
4. **Website**: merge this PR. Nothing shows until the feed exists.
5. **Twenty**: `node integrations/twenty/setup.mts --dry-run`, then without (adds Job postings, its fields, views and the two links). Then build the **Post job** workflow (above).
6. **Windmill**: `pnpm windmill:build && pnpm windmill:deploy --dry-run`, then `pnpm windmill:deploy --enable-jobs`. The deploy reads the cdn-vspl R2 key from `growth/compliance-monitor` and runs the leads schema (the `job_*` tables).
7. **Try it**: post a job on a real crew request; within two minutes On the website reads Live, Page opens, and (after steps 1 and 2) Google told is filled. Check the page in Google's Rich Results Test. Set Status to Filled: the page answers 410 and Google told updates.

Steps 1 to 3 can wait: without Google access the pages still go up and IndexNow is told; Google notices queue and go once access works.

## Operating it

In the lead inbox (`leads` database):

```sql
-- every posting as published
SELECT code, state, slug, verified_hash = content_hash AS announced, urls[1], date_posted, removed_at, last_error FROM job_postings ORDER BY created_at DESC;
-- notices still waiting, and why
SELECT kind, url, attempts, next_attempt_at, last_error FROM job_notices WHERE status = 'pending' ORDER BY id;
-- send waiting Google notices now (after fixing access)
UPDATE job_notices SET next_attempt_at = now() WHERE status = 'pending' AND kind LIKE 'google_%';
-- force the feed to be written and revalidated again
DELETE FROM job_feed;
```

Run by hand: Windmill → `f/jobs/publish` → Run, or `POST /api/w/vspl/jobs/run_wait_result/p/f/jobs/publish` with `{}`. It answers what it did: postings, live, held, feed, verified, Google sent/waiting/failed, IndexNow, Twenty writes, errors.

Try the pages locally against a feed file: `OPENINGS_FEED_URL=http://127.0.0.1:8765/jobs/openings.v1.json pnpm build && pnpm start` with a feed served from a folder (`python3 -m http.server 8765`).

## Not covered

- Minimum-wage check on the pay figure: the wage data's categories and zones are not mapped to roles and localities yet.
- Applications from an opening are linked to it in Twenty; inviting them is the crew offer flow (docs/crew-offers.md), unchanged.
- A Twenty app panel (front component) could prefill the form and require fields; v2.43 marks it as still in development, so the workflow form is used.
