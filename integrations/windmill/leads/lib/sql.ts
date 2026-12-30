/**
 * The lead inbox's queries (leads/schema.sql). Names start with LEADS_ so a
 * script that bundles the talent queries too keeps them apart.
 */

/**
 * $1 case ID, $2 type, $3 channel, $4 lead (JSON), $5 Idempotency-Key, $6
 * received at. A replayed case ID inserts nothing; either way the answer
 * says whether it was new.
 */
export const LEADS_SAVE = `
WITH l AS (
  INSERT INTO leads (case_id, type, channel, payload, idempotency_key, received_at)
  VALUES ($1, $2, $3, $4::jsonb, $5, $6::timestamptz)
  ON CONFLICT (case_id) DO NOTHING
  RETURNING id
), d AS (
  INSERT INTO deliveries (lead_id, target) SELECT l.id, t.target FROM l, unnest($7::text[]) AS t(target) RETURNING 1
)
SELECT (SELECT id FROM l) AS lead_id, (SELECT count(*) FROM d) AS deliveries;`;

/** One CRM sync at a time (the schedule can overlap a slow run). */
export const LEADS_SYNC_LOCK = `SELECT pg_try_advisory_lock(hashtext('leads:sync_crm')) AS locked;`;

/** Runs stuck for 15 minutes go back, or are dead at their cap. */
export const LEADS_RECOVER_STUCK = `
UPDATE deliveries
SET status = CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), next_attempt_at = now(), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '15 minutes'
RETURNING lead_id;`;

/** $1 lead id or null. The oldest due CRM delivery, claimed, with its lead. */
export const LEADS_CLAIM = `
WITH c AS (
  SELECT lead_id FROM deliveries
  WHERE target = 'crm' AND status = 'pending' AND next_attempt_at <= now() AND ($1::uuid IS NULL OR lead_id = $1::uuid)
  ORDER BY next_attempt_at, created_at LIMIT 1 FOR UPDATE SKIP LOCKED
), claimed AS (
  UPDATE deliveries d SET status = 'running', attempts = d.attempts + 1, updated_at = now()
  FROM c WHERE d.lead_id = c.lead_id AND d.target = 'crm'
  RETURNING d.lead_id, d.attempts
)
SELECT claimed.lead_id, claimed.attempts, l.case_id, l.payload
FROM claimed JOIN leads l ON l.id = claimed.lead_id;`;

/** $1 lead, $2 outcome (done, retry, dead), $3 error, $4 seconds before a retry, $5 result (JSON). */
export const LEADS_FINISH = `
UPDATE deliveries
SET status = CASE WHEN $2 = 'retry' THEN (CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END) ELSE $2 END,
    next_attempt_at = CASE WHEN $2 = 'retry' THEN now() + make_interval(secs => $4::int) ELSE next_attempt_at END,
    last_error = $3, result = coalesce($5::jsonb, result),
    done_at = CASE WHEN $2 = 'done' THEN now() ELSE done_at END, updated_at = now()
WHERE lead_id = $1::uuid AND target = 'crm' AND status = 'running'
RETURNING status;`;

// --- the lead's emails (leads/lib/lead-mail.ts) --------------------------------

/** $1 lead id or null. The oldest due email delivery, claimed, with its lead. */
export const LEAD_MAIL_CLAIM = `
WITH c AS (
  SELECT lead_id, target FROM deliveries
  WHERE target IN ('staff_mail', 'buyer_mail') AND status = 'pending' AND next_attempt_at <= now()
    AND ($1::uuid IS NULL OR lead_id = $1::uuid)
  ORDER BY next_attempt_at, created_at, target DESC LIMIT 1 FOR UPDATE SKIP LOCKED
), claimed AS (
  UPDATE deliveries d SET status = 'running', attempts = d.attempts + 1, updated_at = now()
  FROM c WHERE d.lead_id = c.lead_id AND d.target = c.target
  RETURNING d.lead_id, d.target, d.attempts
)
SELECT claimed.lead_id, claimed.target, claimed.attempts, l.case_id, l.payload
FROM claimed JOIN leads l ON l.id = claimed.lead_id;`;

/** $1 lead, $2 target, $3 outcome (done, retry, dead), $4 error, $5 seconds before a retry. */
export const LEAD_MAIL_FINISH = `
UPDATE deliveries
SET status = CASE WHEN $3 = 'retry' THEN (CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END) ELSE $3 END,
    next_attempt_at = CASE WHEN $3 = 'retry' THEN now() + make_interval(secs => $5::int) ELSE next_attempt_at END,
    last_error = $4, done_at = CASE WHEN $3 = 'done' THEN now() ELSE done_at END, updated_at = now()
WHERE lead_id = $1::uuid AND target = $2 AND status = 'running'
RETURNING status;`;

// --- phone calls (leads/lib/run-calls.ts) --------------------------------------

/** $1 call ID, $2 the call (JSON). A call sent again saves nothing. */
export const CALL_SAVE = `
INSERT INTO phone_calls (call_id, payload) VALUES ($1, $2::jsonb)
ON CONFLICT (call_id) DO NOTHING RETURNING id;`;

/** Runs stuck for 15 minutes go back, or are dead at their cap. */
export const CALLS_RECOVER_STUCK = `
UPDATE phone_calls
SET status = CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), next_attempt_at = now(), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '15 minutes'
RETURNING id;`;

/** The oldest due call, claimed. */
export const CALLS_CLAIM = `
UPDATE phone_calls SET status = 'running', attempts = attempts + 1, updated_at = now()
WHERE id = (
  SELECT id FROM phone_calls WHERE status = 'pending' AND next_attempt_at <= now()
  ORDER BY next_attempt_at, created_at LIMIT 1 FOR UPDATE SKIP LOCKED)
RETURNING id, attempts, payload;`;

/** $1 id, $2 outcome (done, retry), $3 error, $4 seconds before a retry. Once in Twenty, what was said is cleared here. */
export const CALLS_FINISH = `
UPDATE phone_calls
SET status = CASE WHEN $2 = 'done' THEN 'done' WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    payload = CASE WHEN $2 = 'done' THEN NULL ELSE payload END,
    next_attempt_at = CASE WHEN $2 = 'done' THEN next_attempt_at ELSE now() + make_interval(secs => $4::int) END,
    last_error = $3, done_at = CASE WHEN $2 = 'done' THEN now() END, updated_at = now()
WHERE id = $1::uuid AND status = 'running'
RETURNING status;`;

// --- the WhatsApp message after a call (f/leads/call_whatsapp, leads/lib/run-call-messages.ts) ---

/**
 * $1 call ID, $2 kind, $3 phone, $4 locale, $5 values. Once per call, and not
 * again when the same number was sent the same words in the last day.
 */
export const CALL_MESSAGE_PLAN = `
INSERT INTO call_messages (call_id, kind, phone, locale, variables)
SELECT $1, $2, $3, $4, $5::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM call_messages m
  WHERE m.phone = $3 AND m.kind = $2 AND m.variables = $5::jsonb
    AND m.status IN ('pending', 'sending', 'accepted') AND m.created_at > now() - interval '1 day')
ON CONFLICT (call_id) DO NOTHING RETURNING id;`;

/** A send cut off may have gone: unknown, never sent again. */
export const CALL_MESSAGES_RECOVER = `
UPDATE call_messages
SET status = 'unknown', error = 'Interrupted while sending: it may or may not have gone', updated_at = now()
WHERE status = 'sending' AND updated_at < now() - interval '5 minutes';`;

/** A message two hours late is no longer about "the call just now": it is not sent. */
export const CALL_MESSAGES_TOO_LATE = `
UPDATE call_messages
SET status = 'skipped', error = 'Not sent within two hours of the call', updated_at = now()
WHERE status = 'pending' AND created_at < now() - interval '2 hours';`;

/** The oldest waiting message, claimed: from here it is never sent twice. */
export const CALL_MESSAGE_CLAIM = `
UPDATE call_messages SET status = 'sending', updated_at = now()
WHERE id = (SELECT id FROM call_messages WHERE status = 'pending' ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED)
RETURNING id, kind, phone, locale, variables;`;

/** $1 id, $2 accepted / failed / unknown / skipped, $3 Fast2SMS request id, $4 error, $5 template id. */
export const CALL_MESSAGE_SENT = `
UPDATE call_messages
SET status = $2, request_id = $3, error = $4, template_id = $5::int,
    sent_at = CASE WHEN $2 = 'accepted' THEN now() END, updated_at = now()
WHERE id = $1::uuid AND status = 'sending';`;

/** $1 batch size. As for crew messages: every minute for half an hour, then every 15 minutes, for two days. */
export const CALL_REPORTS_DUE = `
SELECT id, request_id FROM call_messages
WHERE status = 'accepted' AND request_id IS NOT NULL
  AND (delivery IS NULL OR delivery IN ('pending', 'delivered'))
  AND sent_at > now() - interval '2 days'
  AND (checked_at IS NULL
       OR (sent_at > now() - interval '30 minutes' AND checked_at < now() - interval '50 seconds')
       OR checked_at < now() - interval '15 minutes')
ORDER BY checked_at NULLS FIRST, sent_at LIMIT $1;`;

export const CALL_REPORT_CHECKED = `UPDATE call_messages SET checked_at = now() WHERE id = $1::uuid;`;

/** $1 id, $2 outcome, $3 Fast2SMS's words. Read never goes back to delivered, nor either to pending. */
export const CALL_REPORT_SAVE = `
UPDATE call_messages SET delivery = $2, delivery_detail = $3, checked_at = now(), updated_at = now()
WHERE id = $1::uuid AND status = 'accepted' AND delivery IS DISTINCT FROM 'read'
  AND (delivery IS DISTINCT FROM 'delivered' OR $2 = 'read');`;

/** What Twenty shows of it (call.ts CALL_WHATSAPP). */
const CALL_MESSAGE_STATE = `
CASE WHEN m.replied_at IS NOT NULL THEN 'REPLIED'
     WHEN m.status = 'skipped' THEN 'NOT_SENT'
     WHEN m.status = 'failed' OR m.delivery = 'failed' THEN 'FAILED'
     WHEN m.status = 'accepted' AND m.delivery = 'read' THEN 'READ'
     WHEN m.status = 'accepted' AND m.delivery = 'delivered' THEN 'DELIVERED'
     ELSE 'SENT' END`;

/** $1 batch size. Messages whose outcome is not in Twenty yet. Only once the call is there, with its links. */
export const CALL_MESSAGES_CRM_DUE = `
SELECT m.id, m.call_id, m.kind, m.locale, m.variables, m.status, m.request_id, m.error, m.delivery, m.delivery_detail,
       m.sent_at, m.updated_at, ${CALL_MESSAGE_STATE} AS state
FROM call_messages m JOIN phone_calls c ON c.call_id = m.call_id AND c.status = 'done'
WHERE m.status NOT IN ('pending', 'sending') AND m.crm_state IS DISTINCT FROM ${CALL_MESSAGE_STATE}
ORDER BY m.updated_at LIMIT $1;`;

/** $1 id, $2 the state written. */
export const CALL_MESSAGE_CRM_DONE = `UPDATE call_messages m SET crm_state = $2 WHERE m.id = $1::uuid;`;

/** The values of messages older than three days, whose outcome is in Twenty: no longer needed. */
export const CALL_MESSAGES_CLEAR = `
UPDATE call_messages SET variables = NULL
WHERE variables IS NOT NULL AND crm_state IS NOT NULL AND created_at < now() - interval '3 days';`;

/** After two weeks (a reply counts for one) nothing of the message is kept here, the number included. */
export const CALL_MESSAGES_FORGET = `
DELETE FROM call_messages WHERE created_at < now() - interval '14 days' AND status NOT IN ('pending', 'sending');`;

/** $1 phone, $2 key, $3 message type, $4 text: a reply to the latest message sent to that number in the last week. Once per key. */
export const CALL_REPLY_SAVE = `
INSERT INTO call_replies (key, message_id, message_type, body)
SELECT $2, m.id, $3, $4 FROM call_messages m
WHERE m.phone = $1 AND m.status = 'accepted' AND m.sent_at > now() - interval '7 days'
ORDER BY m.sent_at DESC LIMIT 1
ON CONFLICT (key) DO NOTHING RETURNING key;`;

/** $1 batch size. */
export const CALL_REPLIES_DUE = `
SELECT r.key, r.message_type, r.body, r.received_at, m.id AS message_id, m.call_id, m.kind, m.phone
FROM call_replies r JOIN call_messages m ON m.id = r.message_id JOIN phone_calls c ON c.call_id = m.call_id AND c.status = 'done'
WHERE r.status = 'pending' ORDER BY r.received_at LIMIT $1;`;

/** $1 key: in Twenty, so its text goes. */
export const CALL_REPLY_DONE = `
WITH done AS (
  UPDATE call_replies SET status = 'done', body = NULL, last_error = NULL WHERE key = $1 RETURNING message_id, received_at
)
UPDATE call_messages m SET replied_at = coalesce(m.replied_at, done.received_at), updated_at = now() FROM done WHERE m.id = done.message_id;`;

/** $1 key, $2 error. After eight tries it is failed, and its text goes. */
export const CALL_REPLY_FAILED = `
UPDATE call_replies
SET attempts = attempts + 1, last_error = $2,
    status = CASE WHEN attempts + 1 >= 8 THEN 'failed' ELSE status END,
    body = CASE WHEN attempts + 1 >= 8 THEN NULL ELSE body END
WHERE key = $1;`;

// --- erasure (f/leads/erase, leads/lib/erase.ts) ------------------------------

/** Releases the sync lock taken with LEADS_SYNC_LOCK (erasure holds it so no sync runs in between). */
export const LEADS_SYNC_UNLOCK = `SELECT pg_advisory_unlock(hashtext('leads:sync_crm')) AS unlocked;`;

/** Requests stuck running for an hour go back, or fail at three attempts. */
export const LEADS_ERASURE_RECOVER = `
UPDATE erasure_requests
SET status = CASE WHEN attempts >= 3 THEN 'failed' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '1 hour'
RETURNING id;`;

/**
 * Claims the oldest pending request, with every lead it covers: its case ID,
 * or every lead whose phone has the same last ten digits.
 */
export const LEADS_ERASURE_CLAIM = `
WITH claimed AS (
  UPDATE erasure_requests e
  SET status = 'running', attempts = e.attempts + 1, last_error = NULL, updated_at = now()
  WHERE e.id = (
    SELECT id FROM erasure_requests WHERE status = 'pending'
    ORDER BY requested_at LIMIT 1 FOR UPDATE SKIP LOCKED)
  RETURNING e.id, e.case_id, e.phone
)
SELECT c.id, c.case_id, c.phone,
  coalesce((
    SELECT jsonb_agg(jsonb_build_object('id', l.id, 'caseId', l.case_id, 'company', l.payload->>'company', 'phone', l.payload->>'phone', 'opportunityId', d.result->>'opportunityId'))
    FROM leads l LEFT JOIN deliveries d ON d.lead_id = l.id AND d.target = 'crm'
    WHERE l.case_id = c.case_id
       OR (c.phone IS NOT NULL AND right(regexp_replace(l.payload->>'phone', '\\D', '', 'g'), 10) = right(regexp_replace(c.phone, '\\D', '', 'g'), 10))
  ), '[]'::jsonb) AS leads
FROM claimed c;`;

/**
 * $1 request, $2 lead ids (uuid[]), $3 opportunities, $4 people, $5 companies,
 * $6 attachments, $7 phone calls removed in Twenty. Deletes the leads (their
 * deliveries go with them), the phone calls still waiting for Twenty, and the
 * number's WhatsApp messages and replies, and keeps only the counts: case ID and phone are cleared.
 */
export const LEADS_ERASURE_DONE = `
WITH gone AS (
  DELETE FROM leads WHERE id = ANY($2::uuid[]) RETURNING id, right(regexp_replace(payload->>'phone', '\\D', '', 'g'), 10) AS digits
), calls AS (
  DELETE FROM phone_calls c USING erasure_requests e
  WHERE e.id = $1::uuid AND c.payload IS NOT NULL AND (
    c.payload->>'caseId' = e.case_id
    OR (e.phone IS NOT NULL AND right(regexp_replace(e.phone, '\\D', '', 'g'), 10)
        IN (right(c.payload->>'phone', 10), right(c.payload->>'callBackNumber', 10))))
  RETURNING c.id
), messages AS (
  DELETE FROM call_messages m USING erasure_requests e
  WHERE e.id = $1::uuid AND (right(m.phone, 10) = right(regexp_replace(e.phone, '\\D', '', 'g'), 10)
    OR right(m.phone, 10) IN (SELECT digits FROM gone))
  RETURNING m.id
)
UPDATE erasure_requests
SET status = 'done', processed_at = now(), updated_at = now(), case_id = NULL, phone = NULL,
    removed_leads = (SELECT count(*) FROM gone), removed_opportunities = $3::int, removed_people = $4::int,
    removed_companies = $5::int, removed_crm_files = $6::int, removed_calls = $7::int
WHERE id = $1::uuid AND status = 'running'
RETURNING id, removed_leads;`;

/** $1 request, $2 error: back to pending (picked up next run), or failed at three attempts. */
export const LEADS_ERASURE_FAIL = `
UPDATE erasure_requests
SET status = CASE WHEN attempts >= 3 THEN 'failed' ELSE 'pending' END, last_error = $2, updated_at = now()
WHERE id = $1::uuid AND status = 'running';`;
