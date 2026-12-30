# Twenty CRM (crm.vayasyaseva.com)

VSPL's back office: job seekers as people with their applications and every message to them, and client leads as crew requests. Twenty v2.43.0, single workspace "Vayasya Seva", self-hosted in vayasya-infra (`apps/twenty`, RUNBOOK "Twenty"); behind Cloudflare Access.

## The model (`setup.mts`)

| Object | What | Fields we added |
|---|---|---|
| **Person** | Workers and client contacts, one per phone number | Type (Worker / Client contact), Worker status (New, Callable, Placed, Not available, Do not contact), Clusters, Roles (`workRoles`; "roles" is reserved), Home area, Language, Consent version/at, Last applied, Last contact (the retention clock) |
| **Application** (custom) | A job application; name = its reference VS-J-XXXXXX | Phone, Source, Role (`jobRole`), Work wanted, Area, Experience, Education, Can start, Shifts, Skills (the quick form's answers as real fields), Cluster, Message, Answers (raw), Submitted, Consent version, Page, Talent DB id (unique sync key); → Person |
| **Communication** (custom) | Every SMS, WhatsApp, call or email, with delivery status | Channel, Direction, Delivery (Queued, Sent, Delivered, Read, Failed, Unknown), Template, Message, Provider, Provider ID, Status at, Error, Sync key (unique); → Person, Application, Crew request |
| **Company** | Client companies | (standard) |
| **Opportunity**, labelled **Crew request** | A crew request | Crew size, Services, Site, Cluster, Start, Lead source, Enquiry, Case ID (unique sync key), from the lead; what workers are told: Job and Place (for workers), Stay and food (select), Interview at, Interview time, Ask for, Map link. No sales stage (removed 19 Nov 2026) |
| **Crew member** (custom) | A worker invited to interview for a crew request (docs/crew-offers.md) | Status (Invited, Said yes, Said no, No reply, Interview fixed, Can't come, Came, Didn't come, Not needed), Message note, Last reply, Replied, Invite sent, Interview details sent, Reminder sent; → Person (Worker), Crew request |
| **Phone call** (custom) | Every call the phone assistant answered | Called at, About (Wants workers, Injury, Client complaint…), Phone, Call back on, Caller, Company, Requirement, City, WhatsApp (the message after the call: Said no, Not sent, Sent, Delivered, Read, Replied, Failed), Language, Seconds, What was said (both sides), Technical problem, Case ID, Call ID (unique sync key); → Person, Crew request |
| **Job posting** (custom) | A real opening on a crew request, published on the website while Open (docs/job-postings.md) | Status (Open, Filled, Closed, Expired), Role, Cluster, Place (for workers), Pincode, Openings, Pay from / up to / per / basis, Shift, Hours a day, Qualification, Experience, Gender, Stay and food, Work type, Start, Apply by, Details (English, Hindi, Hinglish); set by Windmill: Reference (VS-O-XXXXXX, unique), On the website, Publish note, Page, Went up, Taken down, Google told; → Crew request. Applications link to it (Job posting) |

## How it is laid out (`layout.mts`)

**Only what the automation fills** (owner, 19 Nov 2026), plus what inviting workers to interview needs (the crew request's worker fields, a crew member's status) and a worker's Do not contact / Not available. Twenty's own unused fields (crew request stage, amount, close date, owner; company domain, address, revenue, account owner, LinkedIn; person LinkedIn) are deactivated, not deleted (`DEACTIVATED_FIELDS` in setup.mts); the sidebar has no Tasks, Notes, Dashboards or Workflows (`HIDDEN_SIDEBAR` in layout.mts).

Applications read as a **log, not a pipeline** (owner, 17 Oct 2026): nothing asks staff to move cards or work a queue.

- **Sidebar**: Job applications dashboard, Applications, People, Communications, Crew requests, Companies, Tasks, Notes, Dashboards; Workflows after.
- **Applications**: **Applications log** (every application newest first: reference, submitted, person, phone, role, area, experience, can start, work wanted, shifts, education, skills, source, message), **Last 7 days**, **Calendar** (by submitted date). Raw answers, sync key and consent stay on the record only.
- **People**: **Workers** (newest applicant first), **Client contacts**. **Communications**: newest first; **Needs attention** (failed or unknown SMS). **Crew requests**: the list. **Crew members**: all, **To call** (Said yes and Can't come, oldest reply first), **By status**.
- **Phone calls**: newest first; **Wants workers**; **No details** (hung up, said nothing, not clear).
- **Record pages**: submitted, person, phone and the answers first; bookkeeping last.
- **Job applications dashboard**: today / 7 days / 30 days / all-time counts; applications per day by role (30 days); per week; cumulative over time; role and area for the last 30 days; the latest applications, newest first.

The status field is kept but not shown in lists. Views of the earlier pipeline layout are listed in `RETIRED` and removed by setup.

Option values are UPPER_SNAKE (`DELHI_NCR`, `FACTORY_HELPER`); the site's slugs map onto them (`integrations/windmill/talent/lib/crm.ts`).

```bash
node integrations/twenty/setup.mts --dry-run       # what it would add
node integrations/twenty/setup.mts                 # add missing objects, fields, options, views
node integrations/twenty/setup.mts --remove-demo   # also remove Twenty's sample records (done once, 17 Oct 2026)
node integrations/twenty/setup.mts --reset-layout  # put every view, record page, the dashboard and the sidebar back as layout.mts says
node integrations/twenty/setup.mts --reset-view="opportunity/Opportunity Record Page Fields"  # one view only (repeatable)
node integrations/twenty/backfill-applications.mts # fill new application fields from Answers (done once, 17 Oct 2026)
```

Idempotent: it creates what is missing and updates select options; it never deletes data (apart from `--remove-demo`), and leaves an existing view and the dashboard as staff may have changed them (`--reset-layout` overrides). Calls are spaced under Twenty's 100-a-minute key limit, so a reset takes a few minutes. It reaches Twenty through `kubectl port-forward svc/twenty` with the key in Secret `growth/twenty-api` and prints neither.

## How data gets in

- **Applications**: Windmill `f/talent/sync_crm` every minute: each new submission in the talent database becomes (or updates) its person by phone, an application and an SMS-acknowledgement communication; a changed SMS status is written again. The talent database stays the record of truth and consent evidence; `crm_sync` there says what was written. Backfilled on 17 Oct 2026: 37 people, 41 applications, 27 acknowledgements.
- **Applicants' files**: the dispatcher's `files` target attaches each application's photos and documents to it, labelled `VS-J-XXXXXX-<n>.<ext>` (never the applicant's file name). The Windmill API key's role needs the **Upload files** permission (integrations/windmill/README.md, "Applicants' files into Twenty").
- **Leads**: the website's `/api/contact` and `/api/agent/contact` post each enquiry (after emailing it, in `after()`) to Windmill `f/leads/intake`, which files the company, the client contact, the crew request at stage New and the enquiry as an inbound communication. Replay-safe by case ID.
- **Phone calls**: the phone assistant posts each call when it is over to Windmill `f/leads/call_intake`; `f/leads/sync_crm` files it, linked to the person on that number and to the crew request it became (which comes through **Leads**, as before). It never makes a person. Needs the object: run setup before the Windmill deploy that brings it.
- **Job postings**: the **Post job** button on a crew request (a workflow made in the UI, docs/job-postings.md) creates one; Windmill `f/jobs/publish` puts it on the website and writes back what happened.
- **By hand**: staff add notes, tasks, calls and anything else in Twenty itself.

## Erasure and retention

The talent pipeline's erasure (`f/talent/retention`, privacy notice §10) removes the person's Twenty records too (their applications' attachments, trashed ones too, their communications, applications and the person with its own attachments) before the database rows, and stops if Twenty fails. Phone calls from the number go with an applicant's erasure, unless they became a crew request; an enquiry erasure (`f/leads/erase`) takes them all. Leads follow the business retention in the privacy notice; delete a company's records in Twenty by hand when asked.

## The API key

"Windmill (automation)", minted with Twenty's `workspace:generate-api-key` command (it refuses in production mode, so it was run once with `NODE_ENV=development` in the server pod), stored in `growth/twenty-api` (SOPS, vayasya-infra `apps/twenty/overlays/growth/secrets.sops.yaml`). Twenty limits a key to 100 requests a minute. Revoke it in Settings → APIs & Webhooks.
