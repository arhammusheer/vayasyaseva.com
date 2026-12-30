# Job seeker intake: Windmill scripts

The VSPL talent pipeline, ported from n8n (retired 17 October 2026; the workflows are in git history) to the growth cluster's Windmill CE (v1.822.0), workspace **`vspl`**. Same SQL, same claims and retries, same retention order; the website does not change.

```
website (SUBMISSION_SIGNING_SECRET set) ──POST envelope.v1, HMAC──► hooks.vayasyaseva.com/api/r/webhook/vspl-submission
                  f/platform/submission  checks the signature (timestamp + raw body, 5 min skew),
                                        saves a job application (talent DB) or a lead (lead inbox),
                                        answers 202
website without the secret (the older routes, kept as adapters):
                  webhook/vspl-talent-intake → f/talent/intake   (x-vspl-intake-secret)
                  webhook/vspl-lead          → f/leads/intake    (x-vspl-lead-secret)
                  webhook/vspl-call          → f/leads/call_intake (x-vspl-call-secret; phone assistant)

talent DB         f/talent/dispatch     every minute, and started by intake for the new acknowledgement: the
                                        one worker for the deliveries table (acknowledgement on WhatsApp,
                                        else SMS; Twenty CRM; files into Twenty),
                                        backoff, caps, dead / unknown;
                                        every 15 minutes also the missing SMS delivery reports
                  f/talent/retention    hourly: the 12-month rule and erasure requests,
                                        across R2, Twenty CRM and the talent DB
                  f/talent/setup        the schema (talent/schema.sql), run by every deploy
                  f/talent/acknowledge, sync_crm, delivery_check
                                        the steps the dispatcher runs; their schedules are off
                                        (deploy turns them off), kept for hand runs

lead inbox (leads DB)
                  f/leads/sync_crm      every minute, and started by intake: due leads into Twenty
                                        (company, contact, crew request, enquiry), backoff, cap 8
                  f/leads/setup         the schema (leads/schema.sql), run by every deploy

crew offers       f/talent/crew         every minute (on only with --enable-crew), and started by
                                        whatsapp_inbound: crew members in Twenty → WhatsApp offer,
                                        confirmation, reminder, crew full; replies and delivery back
                                        into Twenty (docs/crew-offers.md)
job postings      f/jobs/publish        every minute (on only with --enable-jobs): Job postings in
                                        Twenty → the feed on cdn.vayasyaseva.com → the site's
                                        /jobs/open pages, checked live → Google Indexing API and
                                        IndexNow → back into Twenty (docs/job-postings.md)
Fast2SMS WhatsApp, incoming ──POST──► hooks.vayasyaseva.com/api/r/webhook/fast2sms-whatsapp-in
                  f/talent/whatsapp_inbound  checks x-vspl-wa-secret (or ?key=), saves a reply to a
                                        crew message, starts f/talent/crew; ignores the rest

Fast2SMS delivery reports ──POST──► hooks.vayasyaseva.com/api/r/webhook/fast2sms-dlr
                  f/talent/delivery_report  checks x-vspl-dlr-secret (or ?key=), marks the
                                        acknowledgement delivered / failed; the CRM delivery reruns

site Idempotency-Key store ──POST, HMAC──► webhook/vspl-idempotency
                  f/platform/idempotency  begin / complete / abandon; jobs keys in the talent DB,
                                        contact keys in the lead inbox, kept a day
                  f/platform/health     every 15 minutes (with --enable-notify) and on demand: dead,
                                        unknown, stuck and overdue counts per database and target;
                                        each condition to the notification hub when it starts and clears
```

Twenty's side (the model, views, setup) is `integrations/twenty/README.md`.

The Sarvam transcribe workflow is not ported (voice notes ended 16 October 2026).

## Layout

| Path | What |
|---|---|
| `talent/scripts/*.ts` | Script entries: `main` (and intake's `preprocessor`). Thin: they wire the real database, Fast2SMS, Twenty and R2 into `talent/lib/run-*.ts`. |
| `talent/lib/run-*.ts` | What each script does, step by step, with its outside world injected (the tests drive these). |
| `talent/lib/sql.ts` | Every query, copied verbatim from the n8n workflows when they were ported. |
| `contracts/validate.ts` | ajv over the contracts package's generated canonical schemas (`packages/contracts/generated`, inlined by the build). Intake and leads validate with it; the fixture corpus (`packages/contracts/fixtures`) runs through it in `contracts.test.mts`. |
| `talent/lib/intake-payload.ts` | The application checked (ajv, plus the one rule JSON Schema cannot say: file keys under the reference) and shaped for SAVE_SUBMISSION. |
| `talent/lib/{sms,erasure,mask}.ts` | The n8n Code nodes, as plain functions, using the shared `packages/contracts/src/rules.ts`. |
| `talent/lib/{config,db,r2}.ts` | Windmill variables, Postgres (`postgres` npm, one connection per run), R2 (`aws4fetch`). |
| `talent/lib/response.ts` | How a sync HTTP route answers: `{ wm_status_code, result }` (the body is `result` only). |
| `talent/schema.sql` | The `talent` schema: first the n8n copy, since extended (`crm_sync`, `deliveries`, the files columns) and without the Chatwoot columns (24 October 2026). |
| `talent/lib/{twenty,crm}.ts`, `run-sync-crm.ts` | Twenty's REST API, the talent→Twenty mapping and erasure, and the sync step by step. |
| `leads/scripts/*.ts`, `leads/lib/{lead,run-leads,sql}.ts`, `leads/schema.sql` | The lead inbox: intake checks business_enquiry.v1 and saves the lead, sync_crm files it in Twenty (company, contact, crew request, enquiry), each record found before it is created. |
| `talent/lib/run-dispatch.ts` | The one dispatcher: claims due `deliveries` rows (SKIP LOCKED, one run at a time by advisory lock) and runs the SMS, CRM and files steps. |
| `talent/lib/crew*.ts`, `run-crew.ts` | Crew offers (docs/crew-offers.md): the templates and their Fast2SMS ids (`crew-templates.ts`), the decisions (`crew.ts`), the incoming webhook (`crew-inbound.ts`), the queries (`crew-sql.ts`) and the run. |
| `talent/lib/run-files.ts` | The files step: an application's R2 files into Twenty as attachments on its Application (`twenty.ts` `twentyFilesClient` for the upload). |
| `platform/scripts/*.ts`, `platform/lib/*.ts` | The signed envelope route, the Idempotency-Key store and health. `signed.ts` checks `packages/contracts/src/signing.ts`'s HMAC over the raw body. |
| `jobs/scripts/publish.ts`, `jobs/lib/*` | Job postings (docs/job-postings.md): a Twenty record as the public opening (`posting.ts`), the run (`run-publish.ts`), Google's Indexing API keyless and IndexNow (`google.ts`), the CDN feed (`cdn.ts`) and the site's revalidate route (`site.ts`). Its tables are in `leads/schema.sql` (`job_*`). |
| `notify/` | The notification hub (ntfy pushes, Resend email, daily digest): `docs/notification-hub.md`. Other scripts raise notifications with `notify/lib/emit.ts`. |
| `test-db.mts` | PGlite (Postgres in WebAssembly) for the tests that run the schemas and queries as SQL. |
| `scripts.mts` | The scripts: summary, argument schema, schedule, HTTP route. Shared by build and deploy. |
| `build.mts` | Generates `f/talent/<name>.ts` (one self-contained Bun file: relative imports inlined, npm imports kept) and `<name>.script.yaml`. |
| `f/talent/*`, `f/leads/*` | **Generated.** Never edit by hand. |
| `deploy.mts` | Pushes everything to Windmill over its API (below). |

```bash
pnpm windmill:check            # type-check the sources (part of pnpm type-check)
pnpm windmill:test             # intake, acknowledgement, retention, dispatch, files, lead inbox, signed route, generated files
pnpm windmill:build            # regenerate f/talent/*
pnpm windmill:build --check    # CI: fail if f/ is stale
pnpm windmill:deploy --dry-run # what deploy would change
pnpm windmill:deploy           # ship (kubectl access, WARP on)
```

## Variables (workspace `vspl`, folder `talent`)

Scripts read `f/talent/<name>` with `wmill.getVariable` (`talent/lib/config.ts`). `deploy.mts` fills them from the cluster; nothing is printed or written locally.

| Variable | Secret | Source (was the n8n credential) |
|---|---|---|
| `talent_pg_url` | yes | `data/pg-main-talent` password, as `postgres://talent:…@pg-main-rw.data.svc.cluster.local:5432/talent` (`talent-pg`) |
| `intake_webhook_secret` | yes | `TALENT_INTAKE_WEBHOOK_SECRET` (`vspl-talent-intake-webhook`) |
| `fast2sms_api_key` | yes | `FAST2SMS_API_KEY` (`fast2sms-vspl`) |
| `r2_read_key_id`, `r2_read_secret` | yes | `TALENT_R2_ACCESS_KEY_ID` / `_SECRET_ACCESS_KEY`, read-only on `vayasya-talent-intake` (`r2-talent-intake`) |
| `r2_erase_key_id`, `r2_erase_secret` | yes | `TALENT_R2_ERASE_*`, delete rights, retention only (`r2-talent-erase`) |
| `r2_endpoint`, `r2_bucket` | no | Constants in `deploy.mts` |
| `twenty_api_key` | yes | `TWENTY_API_KEY` in `growth/twenty-api` (the workspace key "Windmill (automation)") |
| `twenty_base_url` | no | `http://twenty.growth.svc.cluster.local` |
| `lead_webhook_secret` | yes | `LEAD_WEBHOOK_SECRET` in `growth/windmill-leads`; the website has the same value as Vercel `LEAD_WEBHOOK_SECRET` |
| `call_webhook_secret` | yes | `CALL_WEBHOOK_SECRET` in `growth/windmill-leads`; the phone assistant has the same value as `CALLS_SECRET`. Missing: a random value, so the route refuses everything |
| `leads_pg_url` | yes | `data/pg-main-leads` password (vayasya-infra, RUNBOOK "Leads inbox"), as `postgres://leads:…@pg-main-rw.data.svc.cluster.local:5432/leads` |
| `alerts_email_from`, `alerts_reply_to` | no | Constants in `deploy.mts`: the rate alerts' sender (on the hub's verified Resend domain) and reply address. The alerts send with `f/notify/resend_api_key` |
| `lead_staff_email_from`, `lead_buyer_email_from`, `lead_inbox_email` | no | Constants in `deploy.mts`: the contact forms' emails (leads/lib/lead-mail.ts): the shared inbox email's sender, the buyer copy's sender, and the shared inbox (help@). They send with `f/notify/resend_api_key` |
| `submission_signing_secret` | yes | `SUBMISSION_SIGNING_SECRET` in `growth/windmill-submission`; Vercel has the same value. Until that Secret exists, deploy sets a random value nobody knows, so the signed routes refuse everything |
| `fast2sms_dlr_secret` | yes | `FAST2SMS_DLR_SECRET` in `growth/windmill-fast2sms`; the `x-vspl-dlr-secret` header of the Fast2SMS webhook |
| `call_whatsapp_to` | no | `everyone`, or anything else for only the `crew_test_phones`: who gets the WhatsApp message after a phone call. Edited by hand, kept by deploy |
| `fast2sms_whatsapp_secret` | yes | `FAST2SMS_WA_SECRET` in `growth/windmill-fast2sms`, else `FAST2SMS_DLR_SECRET`; the `x-vspl-wa-secret` header (or `?key=`) of the WhatsApp webhook into f/talent/whatsapp_inbound |
| `cdn_r2_key_id`, `cdn_r2_secret` | yes | `R2_ARCHIVE_ACCESS_KEY_ID` / `_SECRET_ACCESS_KEY` in `growth/compliance-monitor`: the compliance monitor's key, scoped to bucket cdn-vspl; f/jobs/publish writes the openings feed with it |
| `cdn_r2_bucket`, `site_base_url` | no | Constants in `deploy.mts`: `cdn-vspl` and `https://www.vayasyaseva.com` |
| `google_wif_audience`, `google_indexing_account` | no | Constants in `deploy.mts`: the `vayasya-cluster` workload identity provider and `jobs-indexing@vayasya-ads` (docs/job-postings.md, "Google access") |

The `TALENT_*` and `FAST2SMS_*` keys are read from `growth/windmill-talent` (vayasya-infra `apps/windmill/overlays/growth/secrets-talent.sops.yaml`); `--secrets-from=<secret>` reads another Secret in `growth` with the same keys. The hand-run `whatsapp-templates.mts` and `fast2sms-webhook.mts` read the Fast2SMS key from the same Secret. The `chatwoot_*` variables went with Chatwoot (24 October 2026); deploy deletes them (`RETIRED` in `deploy.mts`). The API token is `SUPERADMIN_SECRET` in `growth/windmill-env`.

## Deploy

`pnpm windmill:build && pnpm windmill:deploy`:

1. reads the secrets from the cluster;
2. ensures workspace `vspl` and folder `talent`;
3. upserts the variables;
4. pushes each script as a new version only when its content or metadata changed;
5. runs `f/talent/setup` and waits for it;
6. creates or updates the schedules and the route `/api/r/webhook/vspl-talent-intake` (sync, no Windmill auth: the script checks the secret);
7. warms the route with a wrong secret and expects 403 (the first call after a new version installs dependencies, ~7.5 s).

**Schedules are created disabled.** `--enable-schedules` turns on `f/talent/dispatch` and `f/leads/sync_crm`; `--enable-crew` turns on `f/talent/crew`, which messages workers (never with `--enable-schedules`); `--enable-call-whatsapp` turns on `f/leads/call_whatsapp`, which messages people who phoned; `--enable-jobs` turns on `f/jobs/publish`, which publishes job postings and tells Google; `--enable-retention` turns on retention (after a hand-run check, as with n8n). A later deploy without the flags leaves each schedule as it is. The schedules the dispatcher replaced (acknowledge, sync_crm, delivery_check) are turned off by every deploy; if any of them was on, the dispatcher and the lead sync are turned on in the same deploy, so deliveries never stop in between. Retired scripts (`RETIRED` in `deploy.mts`: the WhatsApp apply chat, and Chatwoot's `f/talent/deliver`) lose their schedule, route, script and variables.

Cron is Windmill's six-field form (seconds first), timezone Asia/Kolkata: dispatch (and acknowledge, before it) `0 * * * * *`, sync_crm `30 * * * * *`, delivery_check `0 */15 * * * *`, retention `0 0 * * * *`.

## Behaviour (unchanged from n8n unless noted)

- **Intake** answers 202 `{ ok: true, ref }` once saved; a replayed reference answers 202 and saves and sends nothing. A wrong or missing secret answers **403**; an invalid payload answers **400** `{ ok: false, error: "Invalid submission: …" }` (n8n threw, which answered 500; the website treats any non-202 the same). The preprocessor passes only `authorized` and the body to `main`, so the secret never appears in job arguments.
- **SMS**: unchanged rules: `accepted` needs HTTP 200, `return: true` and a request ID; explicit 400/401 rejections are `failed`; 429 retries up to three attempts; everything else, and sends interrupted for five minutes, is `unknown` and never resent automatically. One SMS per run.
- **Retention**: R2 files, then the person's Twenty records (each application's attachments, trashed ones too, and communications, then the application; the person's own attachments and the person), then rows; any R2 or Twenty failure stops the run before a row is deleted. The Twenty step and the row delete hold the dispatcher's advisory lock (waiting up to two minutes for a running dispatcher), so no attachment is added mid-erasure; `removed_crm_files` counts the attachments deleted. Chatwoot contacts were erased between the R2 and Twenty steps until Chatwoot was retired (24 October 2026); `erasure_requests.removed_contacts` is no longer written and keeps the earlier counts.
- **Connections**: one Postgres connection per run. The `talent` role is capped at 5 connections on pg-main.

- **CRM sync**: ten submissions a run (Twenty allows the API key 100 requests a minute, shared with the leads route); a 429 ends the run quietly and the rest go next minute. One failing submission is logged by reference and retried next run. A person is matched by phone; staff's worker status (callable, placed) is never downgraded, but a do-not-contact request always wins.
- **Delivery reports** (new, no n8n equivalent): `sms_acknowledgements.delivery_status` is `delivered`, `failed` or `pending`, with Fast2SMS's own status and text in `delivery_detail`; a late or repeated report never turns delivered back. Only accepted acknowledgements are touched; reports for other messages answer 200 `matched: 0` so Fast2SMS stops retrying. The preprocessor keeps only the request ID, status, text and time, so no phone number lands in job arguments. In Twenty the Communication's Delivery becomes **Delivered** or **Failed** (with the reason in Error). Fast2SMS keeps reports about 7 days: acknowledgements from before 11 October 2026 stay Sent.
- **The webhook** is made once in the Fast2SMS dashboard (its API answers 401 to creating one): `node integrations/windmill/fast2sms-webhook.mts` prints the values and confirms it exists; `--copy-secret` puts the header value on the clipboard.
- **Leads**: a replayed case ID answers 202 and changes nothing; errors answer a bare 500. The website posts in `after()`, so a slow or failing route never touches the form, and the email to the shared inbox stays the primary path.

## The WhatsApp acknowledgement (20 October 2026)

- **WhatsApp first.** The `sms` delivery sends the reference as the approved Utility template `vspl_application_received` (`_hinglish` for hi-Latn-IN) from the WhatsApp Business number, +91 78958 50598 (Fast2SMS, co-existence with the Business app), so an applicant who replies opens a chat the team answers in the app (`talent/lib/whatsapp-ack.ts`). One send per application, ever.
- **SMS as the fallback.** The dispatcher looks the WhatsApp report up each minute (`GET /dev/whatsapp/{request_id}`; there is no WhatsApp webhook). Delivered or read: done, and the SMS is `skipped`. A refused or unclear send, a failure report, or 10 minutes with neither delivered nor read: the DLT SMS goes as before. Waiting does not use the delivery's three attempts. A language without an approved template in `WA_TEMPLATES` gets the SMS straight away.
- **Columns.** `sms_acknowledgements.wa_status` (`sending`, `accepted`, `failed`, `unknown`, `skipped`), `wa_request_id`, `wa_delivery` (`read`, `delivered`, `failed`, `pending`) with Fast2SMS's text in `wa_detail`. In Twenty the WhatsApp message is its own Communication (channel WhatsApp, Delivery up to **Read**); the SMS has one only when it was sent.
- **Templates.** `node integrations/windmill/whatsapp-templates.mts` shows each language's status and Fast2SMS message id; `--create` submits any missing (submitted 20 Oct 2026, all five approved by 22 Oct 2026 and live in `WA_TEMPLATES`: 38422 en-IN, 38423 hi-IN, 38424 hi-Latn-IN, 38425 pa-IN, 38426 kn-IN). A new language's approved id goes in `WA_TEMPLATES`, then deploy. The WhatsApp apply chat that ran on this number (19 Oct 2026) was removed the same day, before its webhook existed; deploy deletes its route, script and variable.

## Crew offers (19 November 2026)

The procedure, the refusals and going live are in `docs/crew-offers.md`. Here:

- **Who decides what.** Recruiters set a Crew member's status in Twenty; `f/talent/crew` reads the watched ones (Offered, Said yes, Confirmed, Not needed) each minute with the people and crew requests they point to (`findEvery`, `isIn` in `twenty.ts`), and sends what each is due (`crew.ts` `planMember`). It holds the dispatcher's lock, so it never runs beside the dispatcher or an erasure.
- **Once each.** `crew_messages` has one row per crew member and kind, claimed before the send (`CLAIM_CREW_MESSAGE`). `sending` cut off for 5 minutes becomes `unknown` and is never resent. Ten sends a run.
- **Reports.** No WhatsApp report webhook on this number: accepted messages are looked up (`GET /dev/whatsapp/{request_id}`) every minute for half an hour, then every 15 minutes, for two days.
- **Into Twenty.** Each message is a Communication (`crew:<id>`, Delivery up to Read) on the person and the crew request; the crew member gets its sent time and Message note. `crm_state` remembers what was written, so a change in status or delivery writes again.
- **Replies.** The route keeps a reply only when the number had a crew message in the last 7 days (`OPEN_CREW_MESSAGE`; the latest one is what it answers), saves it once per Fast2SMS id or message hash, renews the person's retention clock, and starts `f/talent/crew`. The run sets Said yes / Said no (offer) or Can't come (reminder), Last reply and an inbound Communication (`crew-reply:<key>`), pushes Said yes and Can't come to the hub (`crew.said_yes`, `crew.cant_come`), then drops the text from the database. Everything else on the number stays in the WhatsApp Business app.
- **Erasure.** `DELETE_ROWS` removes the phone's crew messages and replies with the person's last application; `erasePerson` removes their crew members and crew Communications in Twenty.
- **Templates.** `node integrations/windmill/whatsapp-templates.mts --create --only=crew` submits them with their quick-reply buttons; approved ids go in `CREW_TEMPLATES`, then deploy.

## Minimum wage rate alerts (10 November 2026)

`docs/rate-alerts.md` has the flow. Here: the subscriber list is two tables in the lead inbox (`alert_subscribers`, `alert_sends`, `leads/schema.sql`); `f/platform/submission` runs the site's subscribe, confirm and unsubscribe actions (`rate_alert.v1`, `leads/lib/run-alerts.ts`) and sends the confirmation email through Resend (`leads/lib/alert-mail.ts`); `f/leads/alerts_send` has no schedule and is run by hand with `pnpm alerts:send <state>` (`alerts-send.mts`) after a wage update is live. A confirmed address raises `alert.subscribed` in the hub (digest only, states but no address).

## Deliveries and the lead inbox (roadmap 1F)

- **Deliveries.** Each application gets three rows (a trigger on `submissions`): `sms` (3 attempts), `crm` (8), `files` (8). A run works them in the order sms, crm, files. The dispatcher claims due rows with `FOR UPDATE SKIP LOCKED`; a failure waits 1, 2, 4… minutes (at most an hour), and at the cap the row is `dead`. An SMS whose send was ambiguous or interrupted is `unknown` and is never resent. When the acknowledgement's status changes (on WhatsApp or by SMS: accepted, delivered, read, failed), a trigger reopens the `crm` row so Twenty shows it. A `wait` (the WhatsApp report not in yet) puts the row back a minute later without counting an attempt. The older status columns (`sms_acknowledgements.status`, `crm_sync`) are kept and still written; the view `delivery_status` shows the old statuses from the deliveries, and setup carried the existing statuses over once. The `chatwoot` target retired with Chatwoot (24 October 2026): setup deletes its rows, the target is no longer allowed, and the `submissions` columns only it used (`status`, `attempts`, `last_error`, `chatwoot_contact_id`, `chatwoot_conversation_id`) are dropped.
- **Connections.** The talent role has five. At most: one intake per request in flight, the dispatcher (one at a time, advisory lock; intake's targeted run exits at once if the dispatcher holds the lock), retention (hourly), a delivery report. The dispatcher replaced four every-minute schedules.
- **Lead inbox.** A lead is saved (inbox row and its `crm` delivery, one statement) before the route answers 202, then filed in Twenty by `f/leads/sync_crm`. A Twenty outage no longer loses a lead; it waits and retries.
- **Signed route.** `x-vspl-timestamp` (Unix seconds) and `x-vspl-signature: v1=<base64url HMAC-SHA256 of "v1:<timestamp>.<raw body>">`; more than five minutes off is refused. The route is created with `raw_string` so the body is checked exactly as signed.
- **Phone calls.** The phone assistant sends each call when it is over; `f/leads/call_intake` saves it (`phone_calls`) before it answers 202, and `f/leads/sync_crm` files it in Twenty after the leads (`leads/lib/{call,run-calls}.ts`). A call whose crew request is not in Twenty yet is filed at once and linked later, at most 15 minutes on. Once a call is in Twenty the inbox clears what was said and keeps only the call ID. Run `integrations/twenty/setup.mts` before the deploy that adds this: the erasures look in Twenty's Phone calls and fail without it.
- **WhatsApp after a phone call.** When the caller said yes on the call (`whatsapp: "yes"`), `call_intake` plans one message (`leads/lib/call-messages.ts`, `call_messages`): who wants workers gets what was noted, a request for the company's GST certificate and the site's address, and the page about that work; who wants a job gets the jobs page for their place, else their work, in their language where the site has it. `f/leads/call_whatsapp` sends it once from the Business number, follows its delivery, and shows it in Twenty as the phone call's WhatsApp field and a Communication on the crew request or person. More than two hours after the call it is not sent. Its schedule is on only with `--enable-call-whatsapp`, and until the variable `f/talent/call_whatsapp_to` says `everyone`, only the `crew_test_phones` are sent anything. Templates: `whatsapp-templates.mts --create --only=call`; approved ids go in `CALL_TEMPLATES`.
- **Replies after a phone call.** The WhatsApp route saves a reply within 7 days of the message (a crew message comes first), and `call_whatsapp` puts it on the crew request and notifies `vspl-leads` once per message (`call.whatsapp_reply`; a live notification policy needs the new rule, `--reset-notify-policy`). A file they send stays in the WhatsApp Business app. The values are cleared after three days and the row, with the number, after fourteen; an erasure by phone or case ID takes them at once.
- **Health.** `POST /api/w/vspl/jobs/run_wait_result/p/f/platform/health` with `{}` answers `{ ok, talent: { dead, unknown, stuck, overdue, erasureFailed }, leads: {…}, errors, notified }`. Each condition is a `platform.*` event in the notification hub when it starts firing and when it clears (`platform/lib/health-notify.ts`), not at every run. The CRM steps raise `application.received` and `lead.received` (`docs/notification-hub.md`, "Producers").

## Applicants' files into Twenty (the `files` target)

Since 18 October 2026 each application's photos and documents are copied from R2 (`vayasya-talent-intake`, where they expire after 90 days) into Twenty as attachments on its Application. Twenty stores files on R2 too (`STORAGE_TYPE=S_3`, bucket `vayasya-twenty`).

- **When.** A `files` row is claimable only once the CRM step has recorded `crm_sync.application_id`; until then it waits without spending attempts (and is not counted overdue: the CRM row is). One application's files per run; a 429 from Twenty (the key's 100 requests a minute are shared) ends the CRM and files work for that run.
- **How** (Twenty's direct upload, `talent/lib/twenty.ts`): `createFileUpload(filename, size, fileFolder: FilesField, fieldMetadataId)` on `/metadata`, with the attachment object's `file` field id (looked up once per run); `PUT` the bytes to the upload URL, its host swapped for `twenty_base_url` (Twenty builds it from `SERVER_URL`, behind Cloudflare Access), `Content-Type: application/octet-stream`, the body exactly the downloaded blob's size; `completeFileUpload(fileId)`; then `POST /rest/attachments` `{ name, file: [{ fileId, label }], fileCategory, targetApplicationId }`. The API key's role needs the **Upload files** permission (`UPLOAD_FILE`); without it the delivery's error says so.
- **Labels are neutral:** `VS-J-XXXXXX-<n>.<ext>` (n counts from 1), never the applicant's own file name.
- **Each file** (`attachments.crm_file_status`): `pending`; `done` (with `twenty_file_id`, `twenty_attachment_id`); `missing` (gone from R2: no retry spent); `skipped` (voice notes, kind `audio`, from before 16 Oct 2026, are not copied). `crm_file_error` keeps the last failure.
- **Retries.** The run first lists the application's attachments: a label already there is recorded, not attached again. A saved `twenty_file_id` is completed and attached rather than uploaded again (a reserved file whose bytes never arrived is started afresh). Failures back off like every target; at eight attempts the row is `dead`.
- **Backfill.** Setup queues a `files` row for every earlier application with files, oldest first and two minutes apart (re-running adds only what is missing). The first R2 files expire about 25 December 2026; the queue must drain before then (OPERATIONS.md).

## Operating it

The SQL for stuck work, SMS acknowledgements, the worker list, retention and erasure, and the DLT templates is in [OPERATIONS.md](OPERATIONS.md). Run history and errors are in Windmill (Runs, filter by `f/talent/`); job arguments include applicants' phone numbers, so keep Windmill's job retention short (instance setting).

Run a script by hand: Windmill UI, or `POST /api/w/vspl/jobs/run_wait_result/p/f/talent/<name>` with `{}`.

## Cutover (history)

The move from n8n is finished. In brief, for the record:

1. October 2026: Windmill deployed with schedules off, a test application sent straight to the intake route, then Traefik's `hooks.vayasyaseva.com/webhook/vspl-talent-intake` pointed at Windmill; the website did not change.
2. n8n's workflows unpublished as Windmill's schedules were turned on (`--enable-schedules`, then `--enable-retention` after a hand-run check).
3. 17 October 2026: the talent secrets moved to `growth/windmill-talent` (the deploy default) and `integrations/n8n` and its CI steps were removed.
4. 24 October 2026: Chatwoot retired (the `chatwoot` delivery, its erasure step, `f/talent/deliver` and the `chatwoot_*` variables) and the n8n app deleted. Final dumps of the chatwoot and n8n databases, and a copy of the `vayasya-chatwoot` bucket, are in R2 at `vayasya-production-postgres/archive/2026-10-24/`, expiring after 30 days.
