-- The lead inbox: the `leads` database on pg-main (vayasya-infra
-- apps/pg-main), owned by the `leads` role. Applied by f/leads/setup (safe to
-- re-run). See integrations/windmill/README.md.
DO $$
BEGIN
  -- One row per business enquiry or compliance help request, saved before
  -- f/leads/intake (or f/platform/submission) answers 202: the canonical lead
  -- as the website sent it (packages/contracts business_enquiry.v1).
  CREATE TABLE IF NOT EXISTS leads (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         text NOT NULL UNIQUE,
    type            text NOT NULL CHECK (type IN ('business_enquiry.v1', 'compliance_help.v1')),
    channel         text NOT NULL CHECK (channel IN ('web', 'agent')),
    payload         jsonb NOT NULL,
    idempotency_key text,
    received_at     timestamptz NOT NULL,
    created_at      timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS leads_received_idx ON leads (received_at);

  -- Where each lead still has to go: Twenty CRM (company, contact, crew
  -- request, enquiry), and since 14 Nov 2026 its two emails through Resend
  -- (staff_mail to the shared inbox, buyer_mail to the person; leads/lib/lead-mail.ts),
  -- all by f/leads/sync_crm. Retries back off 1, 2, 4… minutes, at most an
  -- hour, and stop at max_attempts ('dead').
  CREATE TABLE IF NOT EXISTS deliveries (
    lead_id         uuid NOT NULL REFERENCES leads (id) ON DELETE CASCADE,
    target          text NOT NULL CHECK (target IN ('crm', 'staff_mail', 'buyer_mail')),
    status          text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'done', 'dead')),
    attempts        int NOT NULL DEFAULT 0,
    max_attempts    int NOT NULL DEFAULT 8,
    next_attempt_at timestamptz NOT NULL DEFAULT now(),
    last_error      text,
    result          jsonb,
    done_at         timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (lead_id, target)
  );
  CREATE INDEX IF NOT EXISTS deliveries_due_idx ON deliveries (target, next_attempt_at) WHERE status = 'pending';
  -- Databases made before the emails moved here allow 'crm' only.
  ALTER TABLE deliveries DROP CONSTRAINT IF EXISTS deliveries_target_check;
  ALTER TABLE deliveries ADD CONSTRAINT deliveries_target_check CHECK (target IN ('crm', 'staff_mail', 'buyer_mail'));

  -- Calls the phone assistant answered (f/leads/call_intake), on their way to
  -- Twenty's Phone calls (f/leads/sync_crm). The payload, with what was said,
  -- is cleared once the call is there; the call ID stays, so a call sent
  -- again is not filed twice.
  CREATE TABLE IF NOT EXISTS phone_calls (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    call_id         text NOT NULL UNIQUE,
    payload         jsonb,
    status          text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'done', 'dead')),
    attempts        int NOT NULL DEFAULT 0,
    max_attempts    int NOT NULL DEFAULT 8,
    next_attempt_at timestamptz NOT NULL DEFAULT now(),
    last_error      text,
    done_at         timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now(),
    CHECK (status = 'done' OR payload IS NOT NULL)
  );
  CREATE INDEX IF NOT EXISTS phone_calls_due_idx ON phone_calls (next_attempt_at) WHERE status = 'pending';

  -- The WhatsApp message a caller agreed to (f/leads/call_whatsapp), planned
  -- when the call arrives: at most one a call. The values hold what they asked
  -- for and their company, and are cleared once the outcome is final in Twenty.
  CREATE TABLE IF NOT EXISTS call_messages (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    call_id         text NOT NULL UNIQUE REFERENCES phone_calls (call_id) ON DELETE CASCADE,
    kind            text NOT NULL CHECK (kind IN ('summary', 'jobs')),
    phone           text NOT NULL,
    locale          text NOT NULL,
    variables       jsonb,
    status          text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sending', 'accepted', 'failed', 'unknown', 'skipped')),
    template_id     int,
    request_id      text,
    error           text,
    sent_at         timestamptz,
    delivery        text CHECK (delivery IN ('read', 'delivered', 'failed', 'pending')),
    delivery_detail text,
    checked_at      timestamptz,
    replied_at      timestamptz,
    crm_state       text,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS call_messages_phone_idx ON call_messages (phone, sent_at);
  CREATE INDEX IF NOT EXISTS call_messages_open_idx ON call_messages (created_at) WHERE status IN ('pending', 'sending');

  -- What a caller wrote back (f/talent/whatsapp_inbound). The text is cleared
  -- once it is in Twenty. A file they send stays in the WhatsApp Business app.
  CREATE TABLE IF NOT EXISTS call_replies (
    key          text PRIMARY KEY,
    message_id   uuid NOT NULL REFERENCES call_messages (id) ON DELETE CASCADE,
    message_type text,
    body         text,
    status       text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'done', 'failed')),
    attempts     int NOT NULL DEFAULT 0,
    last_error   text,
    received_at  timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS call_replies_pending_idx ON call_replies (received_at) WHERE status = 'pending';

  -- Dead rows, rows stuck running, and rows overdue by an hour (f/platform/health).
  CREATE OR REPLACE VIEW deliveries_attention AS
  SELECT d.*, l.case_id,
         CASE WHEN d.status = 'dead' THEN 'dead'
              WHEN d.status = 'running' AND d.updated_at < now() - interval '15 minutes' THEN 'stuck'
              ELSE 'overdue' END AS reason
  FROM deliveries d JOIN leads l ON l.id = d.lead_id
  WHERE d.status = 'dead'
     OR (d.status = 'running' AND d.updated_at < now() - interval '15 minutes')
     OR (d.status = 'pending' AND d.next_attempt_at < now() - interval '1 hour')
  UNION ALL
  SELECT c.id, 'phone_call', c.status, c.attempts, c.max_attempts, c.next_attempt_at, c.last_error, NULL::jsonb, c.done_at, c.created_at, c.updated_at,
         'call ' || c.call_id,
         CASE WHEN c.status = 'dead' THEN 'dead'
              WHEN c.status = 'running' AND c.updated_at < now() - interval '15 minutes' THEN 'stuck'
              ELSE 'overdue' END
  FROM phone_calls c
  WHERE c.status = 'dead'
     OR (c.status = 'running' AND c.updated_at < now() - interval '15 minutes')
     OR (c.status = 'pending' AND c.next_attempt_at < now() - interval '1 hour');

  -- Erasure of a business enquiry on request (privacy notice §10): by case ID
  -- or by phone (every enquiry from that number). f/leads/erase removes the
  -- enquiries from Twenty and this inbox, then clears case_id and phone here,
  -- keeping only the counts. Queued by hand (integrations/windmill/OPERATIONS.md);
  -- nothing is queued automatically.
  CREATE TABLE IF NOT EXISTS erasure_requests (
    id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id               text,
    phone                 text,
    reason                text NOT NULL DEFAULT 'request' CHECK (reason IN ('request')),
    status                text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'done', 'failed')),
    attempts              int NOT NULL DEFAULT 0,
    last_error            text,
    removed_leads         int,
    removed_opportunities int,
    removed_people        int,
    removed_companies     int,
    removed_crm_files     int,
    requested_at          timestamptz NOT NULL DEFAULT now(),
    processed_at          timestamptz,
    updated_at            timestamptz NOT NULL DEFAULT now(),
    CHECK (status = 'done' OR case_id IS NOT NULL OR phone IS NOT NULL)
  );
  -- Added with the phone calls.
  ALTER TABLE erasure_requests ADD COLUMN IF NOT EXISTS removed_calls int;
  CREATE INDEX IF NOT EXISTS erasure_requests_pending_idx ON erasure_requests (status, requested_at);

  -- Idempotency-Key answers of the contact routes (f/platform/idempotency). Kept a day.
  CREATE TABLE IF NOT EXISTS idempotency_keys (
    scope       text NOT NULL,
    key         text NOT NULL,
    fingerprint text NOT NULL,
    state       text NOT NULL CHECK (state IN ('running', 'done', 'failed')),
    answer      jsonb,
    carry       jsonb,
    updated_at  timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (scope, key)
  );
  CREATE INDEX IF NOT EXISTS idempotency_keys_updated_idx ON idempotency_keys (updated_at);

  -- Minimum wage rate alerts (rate_alert.v1, 10 Nov 2026): one row per email
  -- address, with the wage page states it follows. 'pending' until the link
  -- in the first email is opened; a pending row is deleted after 7 days.
  -- Unsubscribing deletes the row (and its sends). The token is the one in
  -- the confirm and unsubscribe links.
  CREATE TABLE IF NOT EXISTS alert_subscribers (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email          text NOT NULL UNIQUE,
    states         text[] NOT NULL,
    status         text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed')),
    token          text NOT NULL UNIQUE,
    source_path    text,
    notice_version text NOT NULL,
    ref            text NOT NULL,
    last_mail_at   timestamptz,
    created_at     timestamptz NOT NULL DEFAULT now(),
    confirmed_at   timestamptz,
    updated_at     timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS alert_subscribers_pending_idx ON alert_subscribers (created_at) WHERE status = 'pending';

  -- Which alert each subscriber has had: one per state and revision (the
  -- date the new rates are in force from), so f/leads/alerts_send can be
  -- run again after a failure without mailing anyone twice.
  CREATE TABLE IF NOT EXISTS alert_sends (
    subscriber_id uuid NOT NULL REFERENCES alert_subscribers (id) ON DELETE CASCADE,
    state         text NOT NULL,
    revision      text NOT NULL,
    sent_at       timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (subscriber_id, state, revision)
  );

  -- Job postings published on the website (f/jobs/publish, docs/job-postings.md).
  -- Twenty holds what staff wrote; this holds what was published from it.
  -- `opening` is the public entry as it is in the feed (no client data);
  -- `content_hash` is what the page shows now, `verified_hash` the version
  -- whose live page was checked and announced to Google and IndexNow.
  CREATE TABLE IF NOT EXISTS job_postings (
    twenty_id     uuid PRIMARY KEY,
    code          text NOT NULL UNIQUE,
    slug          text,
    state         text NOT NULL DEFAULT 'new' CHECK (state IN ('new', 'held', 'live', 'removed')),
    opening       jsonb,
    content_hash  text,
    verified_hash text,
    urls          text[] NOT NULL DEFAULT '{}',
    removed_urls  text[] NOT NULL DEFAULT '{}',
    date_posted   timestamptz,
    removed_at    timestamptz,
    crm_written   text,
    last_error    text,
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now()
  );
  -- The feed last uploaded to the CDN and revalidated on the site.
  CREATE TABLE IF NOT EXISTS job_feed (
    id             int PRIMARY KEY CHECK (id = 1),
    hash           text NOT NULL,
    published_at   timestamptz NOT NULL DEFAULT now()
  );
  -- Notices to search engines, one per URL and kind: Google's Indexing API
  -- (URL_UPDATED, URL_DELETED) and IndexNow. A newer notice for the same URL
  -- replaces a pending one. 'held' waits for Google access without spending attempts.
  CREATE TABLE IF NOT EXISTS job_notices (
    id              bigserial PRIMARY KEY,
    twenty_id       uuid NOT NULL,
    url             text NOT NULL,
    kind            text NOT NULL CHECK (kind IN ('google_updated', 'google_deleted', 'indexnow')),
    status          text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'done', 'dead', 'superseded')),
    attempts        int NOT NULL DEFAULT 0,
    next_attempt_at timestamptz NOT NULL DEFAULT now(),
    last_error      text,
    done_at         timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS job_notices_due_idx ON job_notices (kind, next_attempt_at) WHERE status = 'pending';
  CREATE INDEX IF NOT EXISTS job_notices_posting_idx ON job_notices (twenty_id);
  -- Conditions the hub has been told about (firing until resolved): google_denied.
  CREATE TABLE IF NOT EXISTS job_alerts (
    key    text PRIMARY KEY,
    firing boolean NOT NULL,
    at     timestamptz NOT NULL DEFAULT now()
  );
END
$$;
