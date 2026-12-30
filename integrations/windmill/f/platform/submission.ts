// Generated from integrations/windmill/platform/scripts/submission.ts by integrations/windmill/build.mts. Edit the source, not this.

import * as wmill from "windmill-client";

import postgres from "postgres";

import { Ajv2020 } from "ajv/dist/2020.js";

import { randomBytes } from "node:crypto";

import { createHmac, timingSafeEqual } from "node:crypto";

// integrations/windmill/talent/lib/config.ts
const { VARIABLES, isKept, variablePath, setConfigForTests, config } = (() => {
const VARIABLES = {
    talent_pg_url: { secret: true },
    fast2sms_api_key: { secret: true },
    intake_webhook_secret: { secret: true },
    r2_read_key_id: { secret: true },
    r2_read_secret: { secret: true },
    r2_erase_key_id: { secret: true },
    r2_erase_secret: { secret: true },
    r2_endpoint: { secret: false },
    r2_bucket: { secret: false },
    twenty_base_url: { secret: false },
    twenty_api_key: { secret: true },
    lead_webhook_secret: { secret: true },
    call_webhook_secret: { secret: true },
    fast2sms_dlr_secret: { secret: true },
    leads_pg_url: { secret: true },
    submission_signing_secret: { secret: true },
    fast2sms_whatsapp_secret: { secret: true },
    crew_test_phones: { secret: true, kept: true },
    call_whatsapp_to: { secret: false, kept: true },
    alerts_email_from: { secret: false },
    alerts_reply_to: { secret: false },
    lead_staff_email_from: { secret: false },
    lead_buyer_email_from: { secret: false },
    lead_inbox_email: { secret: false },
    cdn_r2_key_id: { secret: true },
    cdn_r2_secret: { secret: true },
    cdn_r2_bucket: { secret: false },
    site_base_url: { secret: false },
    google_wif_audience: { secret: false },
    google_indexing_account: { secret: false },
};
const isKept = (name) => "kept" in VARIABLES[name];
const variablePath = (name) => `f/talent/${name}`;
let override = null;
function setConfigForTests(values) {
    override = values;
}
async function config(name) {
    if (override) {
        const value = override[name];
        if (value === undefined)
            throw new Error(`test config has no ${name}`);
        return value;
    }
    const value = await wmill.getVariable(variablePath(name));
    if (!value)
        throw new Error(`variable ${variablePath(name)} is empty`);
    return value;
}
  return { VARIABLES, isKept, variablePath, setConfigForTests, config };
})();

// integrations/windmill/notify/lib/config.ts
const { NOTIFY_VARIABLES, notifyVariablePath, setNotifyConfigForTests, notifyConfig, OWNER_PLACEHOLDER } = (() => {
const NOTIFY_VARIABLES = {
    notify_pg_url: { secret: true },
    ingest_secret: { secret: true },
    alertmanager_secret: { secret: true },
    ntfy_token: { secret: true },
    ntfy_base_url: { secret: false },
    resend_api_key: { secret: true },
    email_from: { secret: false },
    email_to: { secret: true },
    policy: { secret: false },
    watch_recipients: { secret: true },
};
const notifyVariablePath = (name) => `f/notify/${name}`;
let notifyOverride = null;
function setNotifyConfigForTests(values) {
    notifyOverride = values;
}
async function notifyConfig(name) {
    if (notifyOverride) {
        const value = notifyOverride[name];
        if (value === undefined)
            throw new Error(`test config has no ${name}`);
        return value;
    }
    const value = await wmill.getVariable(notifyVariablePath(name));
    if (!value)
        throw new Error(`variable ${notifyVariablePath(name)} is empty`);
    return value;
}
const OWNER_PLACEHOLDER = "set-by-owner";
  return { NOTIFY_VARIABLES, notifyVariablePath, setNotifyConfigForTests, notifyConfig, OWNER_PLACEHOLDER };
})();

// integrations/windmill/notify/lib/db.ts
const { withNotifyDb, NOTIFY_INSERT_EVENT, NOTIFY_KEY_STATUSES, NOTIFY_CLAIM_UNROUTED, NOTIFY_ENSURE_KEY, NOTIFY_LOCK_KEY, NOTIFY_SAVE_KEY, NOTIFY_MARK_ROUTED, NOTIFY_ADD_DELIVERY, NOTIFY_CLAIM_SWEEP, NOTIFY_CLAIM_DIGEST, NOTIFY_MARK_DIGESTED, NOTIFY_RECOVER_STUCK, NOTIFY_CLAIM_DELIVERIES, NOTIFY_FINISH_DELIVERY, NOTIFY_RELEASE_PII, NOTIFY_CLEAR_PII_BEFORE, NOTIFY_PURGE_BEFORE, toStoredEvent, insertEventWith, pgNotifyStore, notifySchemaStatements } = (() => {
async function withNotifyDb(fn) {
    const sql = postgres(await notifyConfig("notify_pg_url"), {
        max: 1,
        connect_timeout: 10,
        idle_timeout: 5,
        prepare: false,
        onnotice: () => { },
    });
    try {
        return await fn(sql);
    }
    finally {
        await sql.end({ timeout: 5 });
    }
}
const NOTIFY_INSERT_EVENT = `
INSERT INTO notify_events (v, source, type, severity, dedupe_key, status, occurred_at, title, summary, body, link, pii, received_at)
VALUES (1, $1, $2, $3, $4, $5, $6::timestamptz, $7, $8, $9, $10::jsonb, $11::jsonb, $12::timestamptz)
RETURNING id::text AS id;`;
const NOTIFY_KEY_STATUSES = `
WITH k AS (
  SELECT dedupe_key, status FROM notify_keys WHERE left(dedupe_key, length($1)) = $1 AND status IS NOT NULL
), p AS (
  SELECT DISTINCT ON (dedupe_key) dedupe_key, status FROM notify_events
  WHERE routed_at IS NULL AND status IS NOT NULL AND left(dedupe_key, length($1)) = $1
  ORDER BY dedupe_key, id DESC
)
SELECT dedupe_key, coalesce(p.status, k.status) AS status FROM k FULL JOIN p USING (dedupe_key);`;
const EVENT_COLUMNS = `e.id::text AS id, e.source, e.type, e.severity, e.dedupe_key, e.status, e.occurred_at, e.received_at, e.title, e.summary, e.body, e.link, e.pii`;
const NOTIFY_CLAIM_UNROUTED = `
SELECT ${EVENT_COLUMNS} FROM notify_events e
WHERE e.routed_at IS NULL
ORDER BY e.id
LIMIT $1
FOR UPDATE SKIP LOCKED;`;
const NOTIFY_ENSURE_KEY = `INSERT INTO notify_keys (dedupe_key) VALUES ($1) ON CONFLICT (dedupe_key) DO NOTHING RETURNING 1 AS created;`;
const NOTIFY_LOCK_KEY = `SELECT status, firing_pushed, firing_emailed, last_push_at, pending_count, seen_count FROM notify_keys WHERE dedupe_key = $1 FOR UPDATE;`;
const NOTIFY_SAVE_KEY = `
UPDATE notify_keys SET status = $2, firing_pushed = $3, firing_emailed = $4, last_push_at = $5::timestamptz,
  pending_count = $6, seen_count = $7, last_event_id = coalesce($8::bigint, last_event_id), updated_at = $9::timestamptz
WHERE dedupe_key = $1;`;
const NOTIFY_MARK_ROUTED = `
UPDATE notify_events SET routed_at = $6::timestamptz, rule = $2, duplicate = $3, digest = $4,
  pii = CASE WHEN $5 THEN pii ELSE NULL END
WHERE id = $1::bigint;`;
const NOTIFY_ADD_DELIVERY = `
INSERT INTO notify_deliveries (event_id, channel, kind, count, next_attempt_at, created_at, updated_at)
VALUES ($1::bigint, $2, $3, $4, $5::timestamptz, $5::timestamptz, $5::timestamptz);`;
const NOTIFY_CLAIM_SWEEP = `
SELECT k.dedupe_key, k.status AS key_status, k.firing_pushed, k.firing_emailed, k.last_push_at, k.pending_count, k.seen_count, ${EVENT_COLUMNS}
FROM notify_keys k JOIN notify_events e ON e.id = k.last_event_id
WHERE k.last_push_at IS NOT NULL AND (
  (k.status = 'firing' AND k.firing_pushed AND k.last_push_at <= $1::timestamptz - make_interval(mins => $2::int))
  OR (k.pending_count > 0 AND k.last_push_at <= $1::timestamptz - make_interval(mins => $3::int))
)
ORDER BY k.last_push_at
LIMIT $4
FOR UPDATE OF k SKIP LOCKED;`;
const NOTIFY_CLAIM_DIGEST = `
SELECT ${EVENT_COLUMNS} FROM notify_events e
WHERE e.digest AND e.digested_at IS NULL AND e.routed_at IS NOT NULL
ORDER BY e.id
LIMIT $1
FOR UPDATE SKIP LOCKED;`;
const NOTIFY_MARK_DIGESTED = `UPDATE notify_events SET digested_at = $2::timestamptz WHERE id = ANY($1::bigint[]);`;
const NOTIFY_RECOVER_STUCK = `
UPDATE notify_deliveries
SET status = CASE WHEN attempts >= $2 THEN 'failed' ELSE 'pending' END, last_error = 'interrupted', updated_at = $1::timestamptz
WHERE status = 'sending' AND updated_at <= $1::timestamptz - interval '10 minutes'
RETURNING id;`;
const NOTIFY_CLAIM_DELIVERIES = `
WITH due AS (
  SELECT id FROM notify_deliveries
  WHERE status = 'pending' AND next_attempt_at <= $1::timestamptz AND attempts < $3
  ORDER BY next_attempt_at, id
  LIMIT $2
  FOR UPDATE SKIP LOCKED
), claimed AS (
  UPDATE notify_deliveries d SET status = 'sending', attempts = d.attempts + 1, updated_at = $1::timestamptz
  FROM due WHERE d.id = due.id
  RETURNING d.id, d.event_id, d.channel, d.kind, d.count, d.attempts
)
SELECT c.id::text AS delivery_id, c.channel, c.kind, c.count, c.attempts, ${EVENT_COLUMNS}
FROM claimed c JOIN notify_events e ON e.id = c.event_id
ORDER BY c.id;`;
const NOTIFY_FINISH_DELIVERY = `
UPDATE notify_deliveries SET status = $2, last_error = $3, next_attempt_at = coalesce($4::timestamptz, next_attempt_at),
  sent_at = CASE WHEN $2 = 'sent' THEN $5::timestamptz ELSE sent_at END, updated_at = $5::timestamptz
WHERE id = $1::bigint;`;
const NOTIFY_RELEASE_PII = `
UPDATE notify_events SET pii = NULL
WHERE id = $1::bigint AND pii IS NOT NULL AND NOT EXISTS (
  SELECT 1 FROM notify_deliveries d WHERE d.event_id = $1::bigint AND d.channel = 'push' AND d.status IN ('pending', 'sending')
);`;
const NOTIFY_CLEAR_PII_BEFORE = `UPDATE notify_events SET pii = NULL WHERE pii IS NOT NULL AND received_at < $1::timestamptz RETURNING id;`;
const NOTIFY_PURGE_BEFORE = `DELETE FROM notify_events WHERE received_at < $1::timestamptz RETURNING id;`;
const iso = (v) => (v instanceof Date ? v.toISOString() : v === null || v === undefined ? null : new Date(String(v)).toISOString());
function toStoredEvent(r) {
    return {
        v: 1,
        id: String(r.id),
        source: r.source,
        type: String(r.type),
        severity: r.severity,
        dedupeKey: String(r.dedupe_key),
        ...(r.status ? { status: r.status } : {}),
        occurredAt: iso(r.occurred_at),
        receivedAt: iso(r.received_at),
        title: String(r.title),
        summary: String(r.summary),
        ...(r.body ? { body: String(r.body) } : {}),
        ...(r.link ? { link: r.link } : {}),
        ...(r.pii ? { pii: r.pii } : {}),
    };
}
const toState = (r, statusColumn = "status") => ({
    status: r[statusColumn] ?? null,
    firingPushed: Boolean(r.firing_pushed),
    firingEmailed: Boolean(r.firing_emailed),
    lastPushAt: iso(r.last_push_at),
    pendingCount: Number(r.pending_count ?? 0),
    seenCount: Number(r.seen_count ?? 0),
});
const execOn = (sql) => async (text, params = []) => (await sql.unsafe(text, params));
function insertEventWith(exec) {
    return async (e, now) => {
        const rows = await exec(NOTIFY_INSERT_EVENT, [
            e.source, e.type, e.severity, e.dedupeKey, e.status ?? null, e.occurredAt, e.title, e.summary, e.body ?? null, e.link ?? null, e.pii ?? null, now,
        ]);
        return String(rows[0].id);
    };
}
function txOn(exec) {
    const addDelivery = async (eventId, channel, kind, count, now) => {
        await exec(NOTIFY_ADD_DELIVERY, [eventId, channel, kind, count, now]);
    };
    return {
        claimUnrouted: async (limit) => (await exec(NOTIFY_CLAIM_UNROUTED, [limit])).map(toStoredEvent),
        async lockKey(key) {
            const created = (await exec(NOTIFY_ENSURE_KEY, [key])).length > 0;
            const rows = await exec(NOTIFY_LOCK_KEY, [key]);
            return created || rows.length === 0 ? null : toState(rows[0]);
        },
        async saveKey(key, s, lastEventId, now) {
            await exec(NOTIFY_SAVE_KEY, [key, s.status, s.firingPushed, s.firingEmailed, s.lastPushAt, s.pendingCount, s.seenCount, lastEventId, now]);
        },
        async markRouted(id, o, now) {
            await exec(NOTIFY_MARK_ROUTED, [id, o.rule, o.duplicate, o.digest, o.keepPii, now]);
        },
        addDelivery,
        claimSweepKeys: async (now, reminderMinutes, collapseMinutes, limit) => (await exec(NOTIFY_CLAIM_SWEEP, [now, Math.round(reminderMinutes), Math.round(collapseMinutes), limit])).map((r) => ({
            key: String(r.dedupe_key),
            state: toState(r, "key_status"),
            event: toStoredEvent(r),
        })),
        claimDigest: async (limit) => (await exec(NOTIFY_CLAIM_DIGEST, [limit])).map(toStoredEvent),
        async markDigested(ids, now) {
            await exec(NOTIFY_MARK_DIGESTED, [ids, now]);
        },
    };
}
function pgNotifyStore(sql) {
    const exec = execOn(sql);
    const tx = txOn(exec);
    return {
        transaction: async (fn) => (await sql.begin((t) => fn(txOn(execOn(t))))),
        insertEvent: insertEventWith(exec),
        keyStatuses: async (prefix) => Object.fromEntries((await exec(NOTIFY_KEY_STATUSES, [prefix])).map((r) => [String(r.dedupe_key), r.status])),
        recoverStuck: async (now, maxAttempts) => (await exec(NOTIFY_RECOVER_STUCK, [now, maxAttempts])).length,
        claimDeliveries: async (now, limit, maxAttempts) => (await exec(NOTIFY_CLAIM_DELIVERIES, [now, limit, maxAttempts])).map((r) => ({
            id: String(r.delivery_id),
            channel: r.channel,
            kind: r.kind,
            count: Number(r.count),
            attempts: Number(r.attempts),
            event: toStoredEvent(r),
        })),
        async finishDelivery(id, o, now) {
            await exec(NOTIFY_FINISH_DELIVERY, [id, o.status, o.status === "sent" ? null : o.error, o.status === "pending" ? o.retryAt : null, now]);
        },
        addDelivery: tx.addDelivery,
        async releasePii(eventId) {
            await exec(NOTIFY_RELEASE_PII, [eventId]);
        },
        clearPiiBefore: async (before) => (await exec(NOTIFY_CLEAR_PII_BEFORE, [before])).length,
        purgeBefore: async (before) => (await exec(NOTIFY_PURGE_BEFORE, [before])).length,
    };
}
const notifySchemaStatements = (schema) => schema.replace(/^--.*\n/gm, "");
  return { withNotifyDb, NOTIFY_INSERT_EVENT, NOTIFY_KEY_STATUSES, NOTIFY_CLAIM_UNROUTED, NOTIFY_ENSURE_KEY, NOTIFY_LOCK_KEY, NOTIFY_SAVE_KEY, NOTIFY_MARK_ROUTED, NOTIFY_ADD_DELIVERY, NOTIFY_CLAIM_SWEEP, NOTIFY_CLAIM_DIGEST, NOTIFY_MARK_DIGESTED, NOTIFY_RECOVER_STUCK, NOTIFY_CLAIM_DELIVERIES, NOTIFY_FINISH_DELIVERY, NOTIFY_RELEASE_PII, NOTIFY_CLEAR_PII_BEFORE, NOTIFY_PURGE_BEFORE, toStoredEvent, insertEventWith, pgNotifyStore, notifySchemaStatements };
})();

// integrations/windmill/talent/lib/mask.ts
const { maskIds, maskDeep } = (() => {
function maskIds(value) {
    return value
        .replace(/\b([2-9]\d{3})[ -]?(\d{4})[ -]?(\d{4})\b/g, (_m, _a, _b, last) => `XXXX XXXX ${last}`)
        .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, "[PAN removed]");
}
function maskDeep(value) {
    if (typeof value === "string")
        return maskIds(value);
    if (Array.isArray(value))
        return value.map(maskDeep);
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, maskDeep(v)]));
    }
    return value;
}
  return { maskIds, maskDeep };
})();

// integrations/windmill/notify/lib/event.ts
const { EVENT_SOURCES, SEVERITIES, STATUSES, TITLE_MAX, SUMMARY_MAX, BODY_MAX, scrubText, validateEvent, maskPhone, telUrl } = (() => {
const EVENT_SOURCES = ["talent", "leads", "seo-watch", "compliance", "platform", "alertmanager", "github", "website"];
const SEVERITIES = ["info", "notice", "warning", "critical"];
const STATUSES = ["firing", "resolved"];
const TITLE_MAX = 80;
const SUMMARY_MAX = 500;
const BODY_MAX = 20_000;
const PII_MAX = 200;
const PHONE_LIKE = /(?<![\w/=-])\+?\d(?:[\s.-]?\d){9,14}(?![\w/-])/g;
const EMAIL_LIKE = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
function scrubText(value) {
    return maskIds(value).replace(EMAIL_LIKE, "[email removed]").replace(PHONE_LIKE, "[phone removed]");
}
const clip = (value, max) => (value.length <= max ? value : `${value.slice(0, max - 1)}…`);
const oneLine = (value) => value.replace(/\s+/g, " ").trim();
const isRecord = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v) => (typeof v === "string" ? v : undefined);
function validateEvent(input, now = new Date()) {
    if (!isRecord(input))
        return { ok: false, errors: ["event must be an object"] };
    const errors = [];
    if (input.v !== 1)
        errors.push("v must be 1");
    const source = str(input.source);
    if (!source || !EVENT_SOURCES.includes(source))
        errors.push(`source must be one of ${EVENT_SOURCES.join(", ")}`);
    const type = str(input.type);
    if (!type || !/^[a-z][a-z0-9_]*(\.[a-zA-Z0-9_-]+)+$/.test(type) || type.length > 100)
        errors.push("type must be dotted, e.g. lead.received");
    const severity = str(input.severity);
    if (!severity || !SEVERITIES.includes(severity))
        errors.push(`severity must be one of ${SEVERITIES.join(", ")}`);
    const dedupeKey = str(input.dedupeKey);
    if (!dedupeKey || dedupeKey.length > 200)
        errors.push("dedupeKey is required (≤ 200 characters)");
    const status = input.status === undefined || input.status === null ? undefined : str(input.status);
    if (status !== undefined && !STATUSES.includes(status))
        errors.push("status must be firing or resolved");
    const occurred = str(input.occurredAt);
    const occurredAt = occurred && !Number.isNaN(Date.parse(occurred)) ? new Date(occurred) : null;
    if (occurred !== undefined && !occurredAt)
        errors.push("occurredAt must be an ISO 8601 time");
    const title = str(input.title);
    if (!title?.trim())
        errors.push("title is required");
    const summary = str(input.summary);
    if (summary === undefined)
        errors.push("summary is required");
    if (input.body !== undefined && input.body !== null && typeof input.body !== "string")
        errors.push("body must be text");
    let link;
    if (input.link !== undefined && input.link !== null) {
        const l = isRecord(input.link) ? input.link : {};
        const url = str(l.url);
        if (!url || !/^https?:\/\//.test(url) || url.length > 2000)
            errors.push("link.url must be an http(s) URL");
        else
            link = { label: clip(oneLine(scrubText(str(l.label) ?? "Open")), 40), url };
    }
    let pii;
    if (input.pii !== undefined && input.pii !== null) {
        if (!isRecord(input.pii))
            errors.push("pii must be an object");
        else {
            pii = {};
            for (const key of ["name", "phone", "email", "company"]) {
                const value = input.pii[key];
                if (value === undefined || value === null || value === "")
                    continue;
                if (typeof value !== "string")
                    errors.push(`pii.${key} must be text`);
                else if (key === "phone") {
                    const phone = value.replace(/[^\d+]/g, "");
                    if (!/^\+?\d{6,15}$/.test(phone))
                        errors.push("pii.phone must be a phone number");
                    else
                        pii.phone = phone;
                }
                else
                    pii[key] = clip(oneLine(maskIds(value)), PII_MAX);
            }
            if (Object.keys(pii).length === 0)
                pii = undefined;
        }
    }
    if (errors.length)
        return { ok: false, errors };
    return {
        ok: true,
        event: {
            v: 1,
            source: source,
            type: type,
            severity: severity,
            dedupeKey: dedupeKey,
            ...(status ? { status: status } : {}),
            occurredAt: (occurredAt ?? now).toISOString(),
            title: clip(oneLine(scrubText(title)), TITLE_MAX),
            summary: clip(scrubText(summary).trim(), SUMMARY_MAX),
            ...(typeof input.body === "string" && input.body.trim() ? { body: clip(maskIds(input.body), BODY_MAX) } : {}),
            ...(link ? { link } : {}),
            ...(pii ? { pii } : {}),
        },
    };
}
function maskPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 4)
        return "XXXX";
    const last = digits.slice(-4);
    if (digits.length === 12 && digits.startsWith("91"))
        return `+91 XXXXXX${last}`;
    return `${"X".repeat(Math.max(2, digits.length - 4))}${last}`;
}
function telUrl(phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 6)
        return null;
    if (digits.length === 10 && /^[6-9]/.test(digits))
        return `tel:+91${digits}`;
    if (digits.length === 12 && /^91[6-9]/.test(digits))
        return `tel:+${digits}`;
    return `tel:${phone.trim().startsWith("+") ? "+" : ""}${digits}`;
}
  return { EVENT_SOURCES, SEVERITIES, STATUSES, TITLE_MAX, SUMMARY_MAX, BODY_MAX, scrubText, validateEvent, maskPhone, telUrl };
})();

// integrations/windmill/notify/lib/emit.ts
const { InvalidEventError, emit, tryEmit } = (() => {
class InvalidEventError extends Error {
    errors;
    constructor(errors) {
        super(`invalid notification event: ${errors.join("; ")}`);
        this.name = "InvalidEventError";
        this.errors = errors;
    }
}
async function emit(input, options = {}) {
    const now = options.now ?? new Date();
    const checked = validateEvent({ v: 1, ...input }, now);
    if (!checked.ok)
        throw new InvalidEventError(checked.errors);
    if (options.store)
        return options.store.insertEvent(checked.event, now);
    return withNotifyDb((sql) => pgNotifyStore(sql).insertEvent(checked.event, now));
}
async function tryEmit(input, options = {}) {
    try {
        await emit(input, options);
        return true;
    }
    catch (err) {
        console.error("notify: emit failed:", err instanceof InvalidEventError ? err.message : err instanceof Error ? err.name : "unknown error");
        return false;
    }
}
  return { InvalidEventError, emit, tryEmit };
})();

// integrations/windmill/notify/lib/ntfy.ts
const { retryableStatus, responseDetail, ntfyClient } = (() => {
const retryableStatus = (status) => status === 408 || status === 429 || status >= 500;
async function responseDetail(res) {
    try {
        return (await res.text()).replace(/\s+/g, " ").slice(0, 200);
    }
    catch {
        return "";
    }
}
function ntfyClient(baseUrl, token, fetchImpl = fetch) {
    const base = baseUrl.replace(/\/$/, "");
    return {
        async publish(message) {
            try {
                const res = await fetchImpl(`${base}/`, {
                    method: "POST",
                    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
                    body: JSON.stringify(message),
                    signal: AbortSignal.timeout(15_000),
                });
                if (res.ok)
                    return { ok: true, retryable: false };
                return { ok: false, retryable: retryableStatus(res.status), error: `ntfy HTTP ${res.status} ${await responseDetail(res)}`.trim() };
            }
            catch (err) {
                return { ok: false, retryable: true, error: `ntfy ${err instanceof Error ? err.name : "error"}` };
            }
        },
    };
}
  return { retryableStatus, responseDetail, ntfyClient };
})();

// integrations/windmill/leads/lib/alert-mail.ts
const { ALERT_SITE, alertMailer, alertStateName, alertStateList, alertConfirmUrl, alertUnsubscribeUrl, alertConfirmEmail, alertUpdatedEmail, alertRatesEmail } = (() => {
const ALERT_SITE = "https://www.vayasyaseva.com";
const RESEND_EMAILS = "https://api.resend.com/emails";
const SENDER_NAME = "Vayasya Seva Private Limited";
function alertMailer(apiKey, from, replyTo, fetchImpl = fetch) {
    return {
        async send(email, idempotencyKey) {
            if (!apiKey || apiKey === "set-by-owner")
                return { ok: false, retryable: false, error: "resend is not configured" };
            try {
                const res = await fetchImpl(RESEND_EMAILS, {
                    method: "POST",
                    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", "idempotency-key": idempotencyKey },
                    body: JSON.stringify({ from, to: [email.to], reply_to: replyTo, subject: email.subject, text: email.text, html: email.html, headers: email.headers }),
                    signal: AbortSignal.timeout(20_000),
                });
                if (res.ok)
                    return { ok: true, retryable: false };
                return { ok: false, retryable: retryableStatus(res.status), error: `resend HTTP ${res.status} ${await responseDetail(res)}`.trim() };
            }
            catch (err) {
                return { ok: false, retryable: true, error: `resend ${err instanceof Error ? err.name : "error"}` };
            }
        },
    };
}
const alertStateName = (slug) => slug
    .split("-")
    .map((word) => (word === "and" ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
function alertStateList(slugs) {
    const names = slugs.map(alertStateName);
    return names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}
const alertConfirmUrl = (token) => `${ALERT_SITE}/en-in/alerts#confirm=${token}`;
const alertUnsubscribeUrl = (token) => `${ALERT_SITE}/en-in/alerts#stop=${token}`;
const oneClickUrl = (token) => `${ALERT_SITE}/api/alerts/unsubscribe?t=${token}`;
const escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function render(parts) {
    const text = parts.map((p) => (p.link ? `${p.link.label}:\n${p.link.url}` : (p.text ?? ""))).join("\n\n");
    const body = parts
        .map((p) => {
        if (p.link?.button) {
            return `<p style="margin:24px 0"><a href="${escapeHtml(p.link.url)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#DAA236;color:#111111;font-weight:600;text-decoration:none">${escapeHtml(p.link.label)}</a></p>`;
        }
        const style = p.quiet ? "margin:16px 0;font-size:14px;line-height:1.5;color:#4B5563" : "margin:16px 0";
        if (p.link)
            return `<p style="${style}"><a href="${escapeHtml(p.link.url)}" style="color:#8F6818">${escapeHtml(p.link.label)}</a></p>`;
        return `<p style="${style}">${escapeHtml(p.text ?? "")}</p>`;
    })
        .join("");
    const html = `<!doctype html><html lang="en"><body style="margin:0;padding:24px;background:#FFFFFF;color:#111111;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:16px;line-height:1.6"><div style="max-width:560px">${body}</div></body></html>`;
    return { text, html };
}
const footer = (token) => [
    { link: { label: "Stop these emails", url: alertUnsubscribeUrl(token) }, quiet: true },
    { text: `${SENDER_NAME} · ${ALERT_SITE}`, quiet: true },
];
const unsubscribeHeaders = (token) => ({
    "List-Unsubscribe": `<${oneClickUrl(token)}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
});
function alertConfirmEmail(to, states, token) {
    const { text, html } = render([
        { text: `You asked Vayasya Seva to email you when minimum wage rates change in ${alertStateList(states)}.` },
        { link: { label: "Confirm this address", url: alertConfirmUrl(token), button: true } },
        { text: "If you did not ask for this, ignore this email. Nothing more will be sent, and the address is deleted after 7 days.", quiet: true },
        { text: `${SENDER_NAME} · ${ALERT_SITE}`, quiet: true },
    ]);
    return { to, subject: "Confirm your minimum wage alerts", text, html };
}
function alertUpdatedEmail(to, states, token) {
    const { text, html } = render([
        { text: `This address already gets our minimum wage alerts. It now follows ${alertStateList(states)}.` },
        { text: "If you did not ask for this, you can stop the emails below.", quiet: true },
        ...footer(token),
    ]);
    return { to, subject: "Your minimum wage alerts", text, html, headers: unsubscribeHeaders(token) };
}
function alertRatesEmail(to, content, token) {
    const { text, html } = render([
        ...content.lines.map((line) => ({ text: line })),
        { link: { label: `${alertStateName(content.state)} minimum wages: every rate and the notification`, url: `${ALERT_SITE}/en-in/minimum-wages/${content.state}`, button: true } },
        { link: { label: "How we check the figures", url: `${ALERT_SITE}/en-in/minimum-wages/how-we-check` }, quiet: true },
        { text: `You get this because you asked for alerts on ${alertStateName(content.state)}'s minimum wages.`, quiet: true },
        ...footer(token),
    ]);
    return { to, subject: content.subject, text, html, headers: unsubscribeHeaders(token) };
}
  return { ALERT_SITE, alertMailer, alertStateName, alertStateList, alertConfirmUrl, alertUnsubscribeUrl, alertConfirmEmail, alertUpdatedEmail, alertRatesEmail };
})();

// integrations/windmill/talent/lib/db.ts
const { withTalentDb, withDatabase, queryWith } = (() => {
const passThroughJson = (oid) => ({
    to: oid,
    from: [oid],
    serialize: (value) => (typeof value === "string" ? value : JSON.stringify(value)),
    parse: (value) => JSON.parse(value),
});
async function withTalentDb(fn) {
    return withDatabase("talent_pg_url", fn);
}
async function withDatabase(url, fn) {
    const sql = postgres(await config(url), {
        max: 1,
        connect_timeout: 10,
        idle_timeout: 5,
        prepare: false,
        types: { json: passThroughJson(114), jsonb: passThroughJson(3802) },
        onnotice: () => { },
    });
    try {
        return await fn(queryWith(sql));
    }
    finally {
        await sql.end({ timeout: 5 });
    }
}
const queryWith = (sql) => async (text, params = []) => (await sql.unsafe(text, params));
  return { withTalentDb, withDatabase, queryWith };
})();

// integrations/windmill/contracts/validate.ts
const { check, SCHEMAS } = (() => {
const jobApplicationSchema = {"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"https://www.vayasyaseva.com/contracts/job_application.v1.canonical.schema.json","type":"object","properties":{"ref":{"type":"string","pattern":"^VS-J-[A-Z0-9]{6}$"},"source":{"anyOf":[{"type":"string","const":"web"},{"type":"string","const":"whatsapp"},{"type":"string","enum":["web_en","web_hi","web_hinglish"]}]},"locale":{"anyOf":[{"type":"string","enum":["en-IN","hi-IN","hi-Latn-IN","pa-IN","kn-IN"]},{"type":"null"}]},"cluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"pageCluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"pagePath":{"anyOf":[{"type":"string","maxLength":200,"pattern":"^\\/([a-z0-9]+(-[a-z0-9]+)*(\\/[a-z0-9]+(-[a-z0-9]+)*)*)?$"},{"type":"null"}]},"role":{"anyOf":[{"type":"string","enum":["factory-helper","packing","machine-operator","warehouse","forklift-operator","data-entry-operator","housekeeping","iti-trades","electrician","welder","fitter"]},{"type":"null"}]},"hub":{"anyOf":[{"type":"string","enum":["freshers","10th-pass","12th-pass"]},{"type":"null"}]},"channel":{"type":"string","enum":["web","agent","whatsapp"]},"agentName":{"anyOf":[{"type":"string","maxLength":100},{"type":"null"}]},"phone":{"type":"string","pattern":"^\\+91[6-9]\\d{9}$"},"adult":{"type":"boolean","const":true},"consent":{"type":"object","properties":{"version":{"type":"string","minLength":1,"maxLength":40},"at":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"}},"required":["version","at"],"additionalProperties":false},"text":{"anyOf":[{"type":"string","maxLength":4000},{"type":"null"}]},"attachments":{"maxItems":8,"type":"array","items":{"oneOf":[{"type":"object","properties":{"kind":{"type":"string","const":"image"},"key":{"type":"string","minLength":1,"maxLength":300},"mime":{"type":"string","pattern":"^image\\/(jpeg|png|webp)$"},"size":{"type":"integer","minimum":1,"maximum":10485760},"name":{"anyOf":[{"type":"string","maxLength":200},{"type":"null"}]}},"required":["kind","key","mime","size","name"],"additionalProperties":false},{"type":"object","properties":{"kind":{"type":"string","const":"document"},"key":{"type":"string","minLength":1,"maxLength":300},"mime":{"type":"string","pattern":"^application\\/(pdf|msword|vnd\\.openxmlformats-officedocument\\.wordprocessingml\\.document)$"},"size":{"type":"integer","minimum":1,"maximum":20971520},"name":{"anyOf":[{"type":"string","maxLength":200},{"type":"null"}]}},"required":["kind","key","mime","size","name"],"additionalProperties":false}]}},"form":{"anyOf":[{"type":"string","enum":["long","quick"]},{"type":"null"}]},"applicantName":{"anyOf":[{"type":"string","minLength":1,"maxLength":80},{"type":"null"}]},"answers":{"anyOf":[{"type":"object","properties":{"work":{"minItems":1,"type":"array","items":{"type":"string","enum":["factory-helper","packing","warehouse","machine-operator","iti-trades","housekeeping","data-entry-operator","forklift-operator","any"]},"uniqueItems":true},"trade":{"minItems":1,"type":"array","items":{"type":"string","enum":["electrician","welder","fitter","machinist","other-trade"]},"uniqueItems":true},"iti":{"minItems":1,"type":"array","items":{"type":"string","enum":["iti-pass","iti-pursuing","no-iti"]},"uniqueItems":true},"machines":{"minItems":1,"type":"array","items":{"type":"string","enum":["packing-machine","moulding","press","cnc-vmc","other-machine"]},"uniqueItems":true},"forklift":{"minItems":1,"type":"array","items":{"type":"string","enum":["licence-experience","experience-only","want-to-learn"]},"uniqueItems":true},"computer":{"minItems":1,"type":"array","items":{"type":"string","enum":["typing","excel","tally","sap-erp"]},"uniqueItems":true},"experience":{"minItems":1,"type":"array","items":{"type":"string","enum":["fresher","under-1","1-3","3-plus"]},"uniqueItems":true},"education":{"minItems":1,"type":"array","items":{"type":"string","enum":["below-10th","10th","12th","iti-diploma","graduate"]},"uniqueItems":true},"shift":{"minItems":1,"type":"array","items":{"type":"string","enum":["day","night","rotating"]},"uniqueItems":true},"start":{"minItems":1,"type":"array","items":{"type":"string","enum":["now","week","month"]},"uniqueItems":true},"area":{"minItems":1,"type":"array","items":{"type":"string","enum":["sidcul-bahadrabad","haridwar-jwalapur","roorkee-bhagwanpur","laksar","outside","bengaluru:north","bengaluru:south","bengaluru:east","bengaluru:west","bengaluru:outside","jalandhar:kapurthala","jalandhar:city","jalandhar:phagwara-goraya","jalandhar:outside","jalandhar:goraya-phillaur","uttarakhand:haridwar","uttarakhand:dehradun-selaqui","uttarakhand:udham-singh-nagar","uttarakhand:other","uttarakhand:outside","punjab:jalandhar-kapurthala","punjab:ludhiana","punjab:mohali","punjab:amritsar","punjab:other","punjab:outside","punjab:jalandhar","punjab:kapurthala","dehradun:selaqui-sahaspur","dehradun:city","dehradun:rishikesh-doiwala","dehradun:vikasnagar","dehradun:outside","kapurthala:city","kapurthala:phagwara","kapurthala:sultanpur-lodhi","kapurthala:outside","kapurthala:jalandhar","visakhapatnam:city","visakhapatnam:gajuwaka","visakhapatnam:pendurthi","visakhapatnam:anakapalli","visakhapatnam:outside","andhra-pradesh:visakhapatnam","andhra-pradesh:vijayawada-guntur","andhra-pradesh:kakinada-rajahmundry","andhra-pradesh:nellore-tirupati","andhra-pradesh:other","andhra-pradesh:outside","hyderabad:city","hyderabad:patancheru","hyderabad:jeedimetla-medchal","hyderabad:uppal-cherlapally","hyderabad:shamshabad-kothur","hyderabad:outside","telangana:hyderabad","telangana:warangal","telangana:karimnagar-ramagundam","telangana:nalgonda-suryapet","telangana:mahabubnagar-jadcherla","telangana:other","telangana:outside","market:haridwar","market:uttarakhand","market:jalandhar","market:punjab","market:bengaluru","market:other","market:dehradun","market:kapurthala","market:visakhapatnam","market:andhra-pradesh","market:hyderabad","market:telangana","haridwar:rest-of-uttarakhand","jalandhar:rest-of-punjab","dehradun:rest-of-uttarakhand","kapurthala:rest-of-punjab","visakhapatnam:rest-of-andhra-pradesh","hyderabad:rest-of-telangana"]},"uniqueItems":true},"home":{"minItems":1,"type":"array","items":{"anyOf":[{"type":"string","enum":["an","ap","ar","as","br","ch","cg","dh","dl","ga","gj","hr","hp","jk","jh","ka","kl","la","ld","mp","mh","mn","ml","mz","nl","od","py","pb","rj","sk","tn","ts","tr","up","uk","wb","uk:haridwar","uk:sidcul","uk:roorkee","uk:laksar","uk:dehradun","uk:selaqui","uk:rishikesh","uk:vikasnagar","uk:rudrapur","uk:kashipur","uk:sitarganj","uk:haldwani","pb:jalandhar","pb:kapurthala","pb:phagwara","pb:sultanpur-lodhi","pb:goraya","pb:ludhiana","pb:mohali","pb:amritsar","pb:patiala","pb:bathinda","pb:hoshiarpur","pb:gobindgarh","ka:bengaluru","ka:peenya","ka:electronic-city","ka:whitefield","ka:kengeri","ka:tumakuru","ka:mysuru","ka:hubballi","ka:belagavi","ka:mangaluru","ka:kalaburagi","ka:ballari","ap:visakhapatnam","ap:gajuwaka","ap:pendurthi","ap:anakapalli","ap:vijayawada","ap:guntur","ap:kakinada","ap:rajahmundry","ap:nellore","ap:tirupati","ap:sri-city","ap:kurnool","ap:anantapur","ts:hyderabad","ts:patancheru","ts:jeedimetla","ts:uppal","ts:shamshabad","ts:warangal","ts:karimnagar","ts:nalgonda","ts:mahabubnagar","ts:khammam","ts:nizamabad","dl:bawana","dl:okhla","up:noida","up:greater-noida","up:ghaziabad","up:meerut","up:saharanpur","up:muzaffarnagar","up:bijnor","up:moradabad","up:bareilly","up:aligarh","up:agra","up:lucknow","up:kanpur","up:prayagraj","up:varanasi","up:gorakhpur","up:azamgarh","hr:gurugram","hr:manesar","hr:faridabad","hr:sonipat","hr:panipat","hr:karnal","hr:yamunanagar","hr:ambala","hr:hisar","hr:bawal","hp:baddi","hp:paonta-sahib","hp:shimla","hp:una","jk:jammu","jk:srinagar","jk:kathua","rj:jaipur","rj:jodhpur","rj:kota","rj:udaipur","rj:bhiwadi","rj:neemrana","rj:alwar","rj:bhilwara","gj:ahmedabad","gj:sanand","gj:surat","gj:vadodara","gj:rajkot","gj:vapi","gj:ankleshwar","gj:morbi","mh:mumbai","mh:thane","mh:navi-mumbai","mh:bhiwandi","mh:pune","mh:chakan","mh:nashik","mh:sambhajinagar","mh:nagpur","mh:kolhapur","mp:indore","mp:pithampur","mp:dewas","mp:bhopal","mp:jabalpur","mp:gwalior","cg:raipur","cg:bhilai","cg:bilaspur","br:patna","br:gaya","br:muzaffarpur","br:bhagalpur","br:darbhanga","br:purnia","jh:ranchi","jh:jamshedpur","jh:dhanbad","jh:bokaro","wb:kolkata","wb:howrah","wb:durgapur","wb:asansol","wb:siliguri","wb:kharagpur","wb:haldia","od:bhubaneswar","od:cuttack","od:rourkela","od:jharsuguda","od:angul","od:berhampur","as:guwahati","as:dibrugarh","tr:agartala","mn:imphal","ml:shillong","tn:chennai","tn:sriperumbudur","tn:hosur","tn:coimbatore","tn:tiruppur","tn:madurai","tn:trichy","tn:salem","kl:kochi","kl:thiruvananthapuram","kl:kozhikode","dh:silvassa","dh:daman","ga:panaji","py:puducherry"]},{"type":"string","maxLength":80,"pattern":"^(?:an|ap|ar|as|br|ch|cg|dh|dl|ga|gj|hr|hp|jk|jh|ka|kl|la|ld|mp|mh|mn|ml|mz|nl|od|py|pb|rj|sk|tn|ts|tr|up|uk|wb):(?!.*\\p{N}{5})(?=.*\\p{L})[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+(?:-[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+)*$"}]},"uniqueItems":true}},"additionalProperties":false,"minProperties":1},{"type":"null"}]}},"required":["ref","source","locale","cluster","pageCluster","pagePath","role","hub","channel","agentName","phone","adult","consent","text","attachments","form","applicantName","answers"],"additionalProperties":false,"title":"job_application.v1 (canonical)","description":"A job application as the website forwards it to Windmill f/talent/intake.","allOf":[{"anyOf":[{"properties":{"text":{"type":"string","minLength":1}},"required":["text"]},{"properties":{"attachments":{"minItems":1}},"required":["attachments"]},{"properties":{"answers":{"type":"object"}},"required":["answers"]}]},{"if":{"properties":{"source":{"const":"web"}},"required":["source"]},"then":{"properties":{"locale":{"type":"string"}}}},{"if":{"properties":{"source":{"const":"whatsapp"}},"required":["source"]},"then":{"properties":{"channel":{"const":"whatsapp"},"locale":{"type":"string"}}}}]};
const businessEnquirySchema = {"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"https://www.vayasyaseva.com/contracts/business_enquiry.v1.canonical.schema.json","type":"object","properties":{"caseId":{"type":"string","pattern":"^(REQ|AGT)-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"channel":{"type":"string","enum":["web","agent"]},"name":{"type":"string","minLength":1,"maxLength":120},"company":{"anyOf":[{"type":"string","minLength":1,"maxLength":160},{"type":"null"}]},"jobTitle":{"anyOf":[{"type":"string","minLength":1,"maxLength":120},{"type":"null"}]},"phone":{"type":"string","maxLength":30,"pattern":"^\\D*(?:\\d\\D*){10,}$"},"email":{"anyOf":[{"type":"string","maxLength":200,"pattern":"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"},{"type":"null"}]},"services":{"maxItems":20,"type":"array","items":{"type":"string","minLength":1,"maxLength":40}},"headcount":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"headcountBand":{"anyOf":[{"type":"string","minLength":1,"maxLength":20},{"type":"null"}]},"site":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"cluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"startWindow":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"targetStartDate":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"requestType":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"enquiry":{"type":"string","minLength":1,"maxLength":8000},"sourcePath":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"mail":{"type":"object","properties":{"staff":{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},"buyer":{"anyOf":[{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},{"type":"null"}]}},"required":["staff","buyer"],"additionalProperties":false}},"required":["caseId","receivedAt","channel","name","company","jobTitle","phone","email","services","headcount","headcountBand","site","cluster","startWindow","targetStartDate","requestType","enquiry","sourcePath"],"additionalProperties":false,"title":"business_enquiry.v1 (canonical)","description":"A business enquiry as the website forwards it to Windmill f/leads/intake."};
const envelopeSchema = {"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"https://www.vayasyaseva.com/contracts/envelope.v1.canonical.schema.json","oneOf":[{"type":"object","properties":{"v":{"type":"number","const":1},"sentAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"idempotencyKey":{"anyOf":[{"type":"string","pattern":"^[A-Za-z0-9_.:-]{8,128}$"},{"type":"null"}]},"type":{"type":"string","const":"job_application.v1"},"id":{"type":"string","pattern":"^VS-J-[A-Z0-9]{6}$"},"payload":{"type":"object","properties":{"ref":{"type":"string","pattern":"^VS-J-[A-Z0-9]{6}$"},"source":{"anyOf":[{"type":"string","const":"web"},{"type":"string","const":"whatsapp"},{"type":"string","enum":["web_en","web_hi","web_hinglish"]}]},"locale":{"anyOf":[{"type":"string","enum":["en-IN","hi-IN","hi-Latn-IN","pa-IN","kn-IN"]},{"type":"null"}]},"cluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"pageCluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"pagePath":{"anyOf":[{"type":"string","maxLength":200,"pattern":"^\\/([a-z0-9]+(-[a-z0-9]+)*(\\/[a-z0-9]+(-[a-z0-9]+)*)*)?$"},{"type":"null"}]},"role":{"anyOf":[{"type":"string","enum":["factory-helper","packing","machine-operator","warehouse","forklift-operator","data-entry-operator","housekeeping","iti-trades","electrician","welder","fitter"]},{"type":"null"}]},"hub":{"anyOf":[{"type":"string","enum":["freshers","10th-pass","12th-pass"]},{"type":"null"}]},"channel":{"type":"string","enum":["web","agent","whatsapp"]},"agentName":{"anyOf":[{"type":"string","maxLength":100},{"type":"null"}]},"phone":{"type":"string","pattern":"^\\+91[6-9]\\d{9}$"},"adult":{"type":"boolean","const":true},"consent":{"type":"object","properties":{"version":{"type":"string","minLength":1,"maxLength":40},"at":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"}},"required":["version","at"],"additionalProperties":false},"text":{"anyOf":[{"type":"string","maxLength":4000},{"type":"null"}]},"attachments":{"maxItems":8,"type":"array","items":{"oneOf":[{"type":"object","properties":{"kind":{"type":"string","const":"image"},"key":{"type":"string","minLength":1,"maxLength":300},"mime":{"type":"string","pattern":"^image\\/(jpeg|png|webp)$"},"size":{"type":"integer","minimum":1,"maximum":10485760},"name":{"anyOf":[{"type":"string","maxLength":200},{"type":"null"}]}},"required":["kind","key","mime","size","name"],"additionalProperties":false},{"type":"object","properties":{"kind":{"type":"string","const":"document"},"key":{"type":"string","minLength":1,"maxLength":300},"mime":{"type":"string","pattern":"^application\\/(pdf|msword|vnd\\.openxmlformats-officedocument\\.wordprocessingml\\.document)$"},"size":{"type":"integer","minimum":1,"maximum":20971520},"name":{"anyOf":[{"type":"string","maxLength":200},{"type":"null"}]}},"required":["kind","key","mime","size","name"],"additionalProperties":false}]}},"form":{"anyOf":[{"type":"string","enum":["long","quick"]},{"type":"null"}]},"applicantName":{"anyOf":[{"type":"string","minLength":1,"maxLength":80},{"type":"null"}]},"answers":{"anyOf":[{"type":"object","properties":{"work":{"minItems":1,"type":"array","items":{"type":"string","enum":["factory-helper","packing","warehouse","machine-operator","iti-trades","housekeeping","data-entry-operator","forklift-operator","any"]},"uniqueItems":true},"trade":{"minItems":1,"type":"array","items":{"type":"string","enum":["electrician","welder","fitter","machinist","other-trade"]},"uniqueItems":true},"iti":{"minItems":1,"type":"array","items":{"type":"string","enum":["iti-pass","iti-pursuing","no-iti"]},"uniqueItems":true},"machines":{"minItems":1,"type":"array","items":{"type":"string","enum":["packing-machine","moulding","press","cnc-vmc","other-machine"]},"uniqueItems":true},"forklift":{"minItems":1,"type":"array","items":{"type":"string","enum":["licence-experience","experience-only","want-to-learn"]},"uniqueItems":true},"computer":{"minItems":1,"type":"array","items":{"type":"string","enum":["typing","excel","tally","sap-erp"]},"uniqueItems":true},"experience":{"minItems":1,"type":"array","items":{"type":"string","enum":["fresher","under-1","1-3","3-plus"]},"uniqueItems":true},"education":{"minItems":1,"type":"array","items":{"type":"string","enum":["below-10th","10th","12th","iti-diploma","graduate"]},"uniqueItems":true},"shift":{"minItems":1,"type":"array","items":{"type":"string","enum":["day","night","rotating"]},"uniqueItems":true},"start":{"minItems":1,"type":"array","items":{"type":"string","enum":["now","week","month"]},"uniqueItems":true},"area":{"minItems":1,"type":"array","items":{"type":"string","enum":["sidcul-bahadrabad","haridwar-jwalapur","roorkee-bhagwanpur","laksar","outside","bengaluru:north","bengaluru:south","bengaluru:east","bengaluru:west","bengaluru:outside","jalandhar:kapurthala","jalandhar:city","jalandhar:phagwara-goraya","jalandhar:outside","jalandhar:goraya-phillaur","uttarakhand:haridwar","uttarakhand:dehradun-selaqui","uttarakhand:udham-singh-nagar","uttarakhand:other","uttarakhand:outside","punjab:jalandhar-kapurthala","punjab:ludhiana","punjab:mohali","punjab:amritsar","punjab:other","punjab:outside","punjab:jalandhar","punjab:kapurthala","dehradun:selaqui-sahaspur","dehradun:city","dehradun:rishikesh-doiwala","dehradun:vikasnagar","dehradun:outside","kapurthala:city","kapurthala:phagwara","kapurthala:sultanpur-lodhi","kapurthala:outside","kapurthala:jalandhar","visakhapatnam:city","visakhapatnam:gajuwaka","visakhapatnam:pendurthi","visakhapatnam:anakapalli","visakhapatnam:outside","andhra-pradesh:visakhapatnam","andhra-pradesh:vijayawada-guntur","andhra-pradesh:kakinada-rajahmundry","andhra-pradesh:nellore-tirupati","andhra-pradesh:other","andhra-pradesh:outside","hyderabad:city","hyderabad:patancheru","hyderabad:jeedimetla-medchal","hyderabad:uppal-cherlapally","hyderabad:shamshabad-kothur","hyderabad:outside","telangana:hyderabad","telangana:warangal","telangana:karimnagar-ramagundam","telangana:nalgonda-suryapet","telangana:mahabubnagar-jadcherla","telangana:other","telangana:outside","market:haridwar","market:uttarakhand","market:jalandhar","market:punjab","market:bengaluru","market:other","market:dehradun","market:kapurthala","market:visakhapatnam","market:andhra-pradesh","market:hyderabad","market:telangana","haridwar:rest-of-uttarakhand","jalandhar:rest-of-punjab","dehradun:rest-of-uttarakhand","kapurthala:rest-of-punjab","visakhapatnam:rest-of-andhra-pradesh","hyderabad:rest-of-telangana"]},"uniqueItems":true},"home":{"minItems":1,"type":"array","items":{"anyOf":[{"type":"string","enum":["an","ap","ar","as","br","ch","cg","dh","dl","ga","gj","hr","hp","jk","jh","ka","kl","la","ld","mp","mh","mn","ml","mz","nl","od","py","pb","rj","sk","tn","ts","tr","up","uk","wb","uk:haridwar","uk:sidcul","uk:roorkee","uk:laksar","uk:dehradun","uk:selaqui","uk:rishikesh","uk:vikasnagar","uk:rudrapur","uk:kashipur","uk:sitarganj","uk:haldwani","pb:jalandhar","pb:kapurthala","pb:phagwara","pb:sultanpur-lodhi","pb:goraya","pb:ludhiana","pb:mohali","pb:amritsar","pb:patiala","pb:bathinda","pb:hoshiarpur","pb:gobindgarh","ka:bengaluru","ka:peenya","ka:electronic-city","ka:whitefield","ka:kengeri","ka:tumakuru","ka:mysuru","ka:hubballi","ka:belagavi","ka:mangaluru","ka:kalaburagi","ka:ballari","ap:visakhapatnam","ap:gajuwaka","ap:pendurthi","ap:anakapalli","ap:vijayawada","ap:guntur","ap:kakinada","ap:rajahmundry","ap:nellore","ap:tirupati","ap:sri-city","ap:kurnool","ap:anantapur","ts:hyderabad","ts:patancheru","ts:jeedimetla","ts:uppal","ts:shamshabad","ts:warangal","ts:karimnagar","ts:nalgonda","ts:mahabubnagar","ts:khammam","ts:nizamabad","dl:bawana","dl:okhla","up:noida","up:greater-noida","up:ghaziabad","up:meerut","up:saharanpur","up:muzaffarnagar","up:bijnor","up:moradabad","up:bareilly","up:aligarh","up:agra","up:lucknow","up:kanpur","up:prayagraj","up:varanasi","up:gorakhpur","up:azamgarh","hr:gurugram","hr:manesar","hr:faridabad","hr:sonipat","hr:panipat","hr:karnal","hr:yamunanagar","hr:ambala","hr:hisar","hr:bawal","hp:baddi","hp:paonta-sahib","hp:shimla","hp:una","jk:jammu","jk:srinagar","jk:kathua","rj:jaipur","rj:jodhpur","rj:kota","rj:udaipur","rj:bhiwadi","rj:neemrana","rj:alwar","rj:bhilwara","gj:ahmedabad","gj:sanand","gj:surat","gj:vadodara","gj:rajkot","gj:vapi","gj:ankleshwar","gj:morbi","mh:mumbai","mh:thane","mh:navi-mumbai","mh:bhiwandi","mh:pune","mh:chakan","mh:nashik","mh:sambhajinagar","mh:nagpur","mh:kolhapur","mp:indore","mp:pithampur","mp:dewas","mp:bhopal","mp:jabalpur","mp:gwalior","cg:raipur","cg:bhilai","cg:bilaspur","br:patna","br:gaya","br:muzaffarpur","br:bhagalpur","br:darbhanga","br:purnia","jh:ranchi","jh:jamshedpur","jh:dhanbad","jh:bokaro","wb:kolkata","wb:howrah","wb:durgapur","wb:asansol","wb:siliguri","wb:kharagpur","wb:haldia","od:bhubaneswar","od:cuttack","od:rourkela","od:jharsuguda","od:angul","od:berhampur","as:guwahati","as:dibrugarh","tr:agartala","mn:imphal","ml:shillong","tn:chennai","tn:sriperumbudur","tn:hosur","tn:coimbatore","tn:tiruppur","tn:madurai","tn:trichy","tn:salem","kl:kochi","kl:thiruvananthapuram","kl:kozhikode","dh:silvassa","dh:daman","ga:panaji","py:puducherry"]},{"type":"string","maxLength":80,"pattern":"^(?:an|ap|ar|as|br|ch|cg|dh|dl|ga|gj|hr|hp|jk|jh|ka|kl|la|ld|mp|mh|mn|ml|mz|nl|od|py|pb|rj|sk|tn|ts|tr|up|uk|wb):(?!.*\\p{N}{5})(?=.*\\p{L})[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+(?:-[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+)*$"}]},"uniqueItems":true}},"additionalProperties":false,"minProperties":1},{"type":"null"}]}},"required":["ref","source","locale","cluster","pageCluster","pagePath","role","hub","channel","agentName","phone","adult","consent","text","attachments","form","applicantName","answers"],"additionalProperties":false,"title":"job_application.v1 (canonical)","description":"A job application as the website forwards it to Windmill f/talent/intake.","allOf":[{"anyOf":[{"properties":{"text":{"type":"string","minLength":1}},"required":["text"]},{"properties":{"attachments":{"minItems":1}},"required":["attachments"]},{"properties":{"answers":{"type":"object"}},"required":["answers"]}]},{"if":{"properties":{"source":{"const":"web"}},"required":["source"]},"then":{"properties":{"locale":{"type":"string"}}}},{"if":{"properties":{"source":{"const":"whatsapp"}},"required":["source"]},"then":{"properties":{"channel":{"const":"whatsapp"},"locale":{"type":"string"}}}}]}},"required":["v","sentAt","idempotencyKey","type","id","payload"],"additionalProperties":false},{"type":"object","properties":{"v":{"type":"number","const":1},"sentAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"idempotencyKey":{"anyOf":[{"type":"string","pattern":"^[A-Za-z0-9_.:-]{8,128}$"},{"type":"null"}]},"type":{"type":"string","const":"business_enquiry.v1"},"id":{"type":"string","pattern":"^(REQ|AGT)-\\d{8}-[0-9A-F]{8}$"},"payload":{"type":"object","properties":{"caseId":{"type":"string","pattern":"^(REQ|AGT)-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"channel":{"type":"string","enum":["web","agent"]},"name":{"type":"string","minLength":1,"maxLength":120},"company":{"anyOf":[{"type":"string","minLength":1,"maxLength":160},{"type":"null"}]},"jobTitle":{"anyOf":[{"type":"string","minLength":1,"maxLength":120},{"type":"null"}]},"phone":{"type":"string","maxLength":30,"pattern":"^\\D*(?:\\d\\D*){10,}$"},"email":{"anyOf":[{"type":"string","maxLength":200,"pattern":"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"},{"type":"null"}]},"services":{"maxItems":20,"type":"array","items":{"type":"string","minLength":1,"maxLength":40}},"headcount":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"headcountBand":{"anyOf":[{"type":"string","minLength":1,"maxLength":20},{"type":"null"}]},"site":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"cluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"startWindow":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"targetStartDate":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"requestType":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"enquiry":{"type":"string","minLength":1,"maxLength":8000},"sourcePath":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"mail":{"type":"object","properties":{"staff":{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},"buyer":{"anyOf":[{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},{"type":"null"}]}},"required":["staff","buyer"],"additionalProperties":false}},"required":["caseId","receivedAt","channel","name","company","jobTitle","phone","email","services","headcount","headcountBand","site","cluster","startWindow","targetStartDate","requestType","enquiry","sourcePath"],"additionalProperties":false,"title":"business_enquiry.v1 (canonical)","description":"A business enquiry as the website forwards it to Windmill f/leads/intake."}},"required":["v","sentAt","idempotencyKey","type","id","payload"],"additionalProperties":false},{"type":"object","properties":{"v":{"type":"number","const":1},"sentAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"idempotencyKey":{"anyOf":[{"type":"string","pattern":"^[A-Za-z0-9_.:-]{8,128}$"},{"type":"null"}]},"type":{"type":"string","const":"compliance_help.v1"},"id":{"type":"string","pattern":"^(REQ|AGT)-\\d{8}-[0-9A-F]{8}$"},"payload":{"type":"object","properties":{"caseId":{"type":"string","pattern":"^(REQ|AGT)-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"channel":{"type":"string","enum":["web","agent"]},"name":{"type":"string","minLength":1,"maxLength":120},"company":{"anyOf":[{"type":"string","minLength":1,"maxLength":160},{"type":"null"}]},"jobTitle":{"anyOf":[{"type":"string","minLength":1,"maxLength":120},{"type":"null"}]},"phone":{"type":"string","maxLength":30,"pattern":"^\\D*(?:\\d\\D*){10,}$"},"email":{"anyOf":[{"type":"string","maxLength":200,"pattern":"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"},{"type":"null"}]},"services":{"maxItems":20,"type":"array","items":{"type":"string","minLength":1,"maxLength":40}},"headcount":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"headcountBand":{"anyOf":[{"type":"string","minLength":1,"maxLength":20},{"type":"null"}]},"site":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"cluster":{"anyOf":[{"type":"string","enum":["haridwar","uttarakhand","delhi-ncr","bengaluru","jalandhar","saharanpur","other","punjab","dehradun","kapurthala","visakhapatnam","andhra-pradesh","hyderabad","telangana"]},{"type":"null"}]},"startWindow":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"targetStartDate":{"anyOf":[{"type":"string","minLength":1,"maxLength":40},{"type":"null"}]},"requestType":{"type":"string","const":"compliance-help"},"enquiry":{"type":"string","minLength":1,"maxLength":8000},"sourcePath":{"anyOf":[{"type":"string","minLength":1,"maxLength":300},{"type":"null"}]},"mail":{"type":"object","properties":{"staff":{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},"buyer":{"anyOf":[{"type":"object","properties":{"subject":{"type":"string","minLength":1,"maxLength":300},"text":{"type":"string","minLength":1,"maxLength":12000},"html":{"type":"string","minLength":1,"maxLength":60000}},"required":["subject","text"],"additionalProperties":false},{"type":"null"}]}},"required":["staff","buyer"],"additionalProperties":false}},"required":["caseId","receivedAt","channel","name","company","jobTitle","phone","email","services","headcount","headcountBand","site","cluster","startWindow","targetStartDate","requestType","enquiry","sourcePath"],"additionalProperties":false,"title":"compliance_help.v1 (canonical)","description":"A compliance help request: a lead with requestType compliance-help."}},"required":["v","sentAt","idempotencyKey","type","id","payload"],"additionalProperties":false},{"type":"object","properties":{"v":{"type":"number","const":1},"sentAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"idempotencyKey":{"anyOf":[{"type":"string","pattern":"^[A-Za-z0-9_.:-]{8,128}$"},{"type":"null"}]},"type":{"type":"string","const":"rate_alert.v1"},"id":{"type":"string","pattern":"^ALR-\\d{8}-[0-9A-F]{8}$"},"payload":{"oneOf":[{"type":"object","properties":{"ref":{"type":"string","pattern":"^ALR-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"action":{"type":"string","const":"subscribe"},"email":{"type":"string","maxLength":200,"pattern":"^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"},"states":{"minItems":1,"maxItems":40,"type":"array","items":{"type":"string","pattern":"^[a-z][a-z-]{1,31}$"},"uniqueItems":true},"sourcePath":{"anyOf":[{"type":"string","minLength":1,"maxLength":200},{"type":"null"}]},"noticeVersion":{"type":"string","minLength":1,"maxLength":40}},"required":["ref","receivedAt","action","email","states","sourcePath","noticeVersion"],"additionalProperties":false},{"type":"object","properties":{"ref":{"type":"string","pattern":"^ALR-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"action":{"type":"string","const":"confirm"},"token":{"type":"string","pattern":"^[A-Za-z0-9_-]{32,64}$"}},"required":["ref","receivedAt","action","token"],"additionalProperties":false},{"type":"object","properties":{"ref":{"type":"string","pattern":"^ALR-\\d{8}-[0-9A-F]{8}$"},"receivedAt":{"type":"string","format":"date-time","pattern":"^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$"},"action":{"type":"string","const":"unsubscribe"},"token":{"type":"string","pattern":"^[A-Za-z0-9_-]{32,64}$"}},"required":["ref","receivedAt","action","token"],"additionalProperties":false}],"title":"rate_alert.v1 (canonical)","description":"One action on the rate alert subscriber list, as the website forwards it to Windmill."}},"required":["v","sentAt","idempotencyKey","type","id","payload"],"additionalProperties":false}],"title":"envelope.v1","description":"One submission, as the site delivers it to Windmill webhook/vspl-submission."};
let ajv;
const compiled = new Map();
function validator(schema) {
    ajv ??= new Ajv2020({ allErrors: true, strict: false, validateFormats: false });
    let validate = compiled.get(schema);
    if (!validate) {
        validate = ajv.compile(schema);
        compiled.set(schema, validate);
    }
    return validate;
}
function fieldsOf(validate) {
    const names = new Set();
    for (const e of validate.errors ?? []) {
        const top = e.instancePath.split("/")[1];
        if (top)
            names.add(top);
        else if (e.keyword === "required" || e.keyword === "additionalProperties") {
            const p = e.params;
            names.add(p.missingProperty ?? p.additionalProperty ?? "payload");
        }
        else
            names.add("payload");
    }
    return names.size ? [...names].sort() : ["payload"];
}
function check(schema, body) {
    const validate = validator(schema);
    return validate(body) ? { ok: true, value: body } : { ok: false, errors: fieldsOf(validate) };
}
const SCHEMAS = {
    "job_application.v1": jobApplicationSchema,
    "business_enquiry.v1": businessEnquirySchema,
    "envelope.v1": envelopeSchema,
};
  return { check, SCHEMAS };
})();

// integrations/windmill/talent/lib/twenty.ts
const { isIn, findEvery, eq, twentyClient, twentyFromConfig, TwentyGraphqlError, inClusterUploadUrl, twentyFilesClient, twentyFilesFromConfig } = (() => {
const isIn = (field, values) => `${field}[in]:${JSON.stringify(values)}`;
async function findEvery(crm, plural, filter, max = 600) {
    if (!crm.findPage)
        return crm.find(plural, filter);
    const out = [];
    let after = null;
    do {
        const page = await crm.findPage(plural, filter, after);
        out.push(...page.records);
        after = page.next;
    } while (after && out.length < max);
    return out;
}
const eq = (field, value) => `${field}[eq]:${JSON.stringify(value)}`;
function twentyClient(baseUrl, apiKey, fetchImpl = fetch) {
    const base = baseUrl.replace(/\/$/, "");
    async function call(method, path, body) {
        const res = await fetchImpl(`${base}/rest${path}`, {
            method,
            headers: { authorization: `Bearer ${apiKey}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
            body: body === undefined ? undefined : JSON.stringify(body),
            signal: AbortSignal.timeout(30_000),
        });
        const text = await res.text();
        let json = null;
        try {
            json = text ? JSON.parse(text) : null;
        }
        catch { }
        if (!res.ok && !(method === "DELETE" && res.status === 404)) {
            const messages = json?.messages?.join("; ") ?? text.slice(0, 200);
            throw new Error(`Twenty ${method} ${path.split("?")[0]}: HTTP ${res.status} ${messages}`);
        }
        return { status: res.status, json };
    }
    return {
        async find(plural, filter) {
            const { json } = await call("GET", `/${plural}?limit=60&filter=${encodeURIComponent(filter)}`);
            return (json.data[plural] ?? []);
        },
        async findPage(plural, filter, after) {
            const cursor = after ? `&starting_after=${encodeURIComponent(after)}` : "";
            const { json } = await call("GET", `/${plural}?limit=60&filter=${encodeURIComponent(filter)}${cursor}`);
            const body = json;
            const records = (body.data[plural] ?? []);
            return { records, next: body.pageInfo?.hasNextPage && body.pageInfo.endCursor ? body.pageInfo.endCursor : null };
        },
        async create(plural, singular, body) {
            const { json } = await call("POST", `/${plural}`, body);
            const created = json.data[`create${singular}`];
            if (!created?.id)
                throw new Error(`Twenty POST /${plural}: no record in the answer`);
            return created;
        },
        async update(plural, id, body) {
            await call("PATCH", `/${plural}/${id}`, body);
        },
        async remove(plural, id) {
            const { status } = await call("DELETE", `/${plural}/${id}`);
            return status !== 404;
        },
    };
}
async function twentyFromConfig() {
    return twentyClient(await config("twenty_base_url"), await config("twenty_api_key"));
}
class TwentyGraphqlError extends Error {
    codes;
    constructor(message, codes) {
        super(message);
        this.codes = codes;
    }
}
const FILE_UPLOAD_PATH = "/file-upload/";
function inClusterUploadUrl(uploadUrl, baseUrl) {
    const url = new URL(uploadUrl);
    if (!url.pathname.startsWith(FILE_UPLOAD_PATH))
        return uploadUrl;
    return `${baseUrl.replace(/\/$/, "")}${url.pathname}${url.search}`;
}
const isPermissionError = (messages, codes) => codes.includes("FORBIDDEN") || codes.includes("PERMISSION_DENIED") || messages.some((m) => /permission/i.test(m));
function twentyFilesClient(baseUrl, apiKey, fetchImpl = fetch) {
    const base = baseUrl.replace(/\/$/, "");
    let fieldId = null;
    async function gql(operation, query, variables = {}) {
        const res = await fetchImpl(`${base}/metadata`, {
            method: "POST",
            headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
            body: JSON.stringify({ query, variables }),
            signal: AbortSignal.timeout(30_000),
        });
        const text = await res.text();
        let json = null;
        try {
            json = text ? JSON.parse(text) : null;
        }
        catch { }
        const errors = json?.errors ?? [];
        if (errors.length) {
            const messages = errors.map((e) => e.message);
            const codes = errors.map((e) => e.extensions?.code ?? "").filter(Boolean);
            if (isPermissionError(messages, codes)) {
                throw new TwentyGraphqlError(`Twenty ${operation}: refused for permissions; the API key's role needs the Upload files permission (UPLOAD_FILE). ${messages.join("; ").slice(0, 200)}`, codes);
            }
            const limited = !res.ok ? res.status === 429 : messages.some((m) => /too many requests|rate limit|limit reached/i.test(m));
            const status = limited ? "HTTP 429 " : res.ok ? "" : `HTTP ${res.status} `;
            throw new TwentyGraphqlError(`Twenty ${operation}: ${status}${messages.join("; ").slice(0, 300)}`, codes);
        }
        if (!res.ok)
            throw new Error(`Twenty ${operation}: HTTP ${res.status} ${text.slice(0, 200)}`);
        if (!json?.data)
            throw new Error(`Twenty ${operation}: no data in the answer`);
        return json.data;
    }
    return {
        attachmentFileFieldId() {
            fieldId ??= gql("objects", `{ objects(paging:{first:500}) { edges { node { id nameSingular fields(paging:{first:500}) { edges { node { id name type } } } } } } }`)
                .then((data) => {
                const attachment = data.objects.edges.map((e) => e.node).find((o) => o.nameSingular === "attachment");
                const field = attachment?.fields.edges.map((e) => e.node).find((f) => f.name === "file" && f.type === "FILES");
                if (!field)
                    throw new Error("Twenty has no attachment.file (FILES) field");
                return field.id;
            })
                .catch((err) => {
                fieldId = null;
                throw err;
            });
            return fieldId;
        },
        async createFileUpload(filename, size, fieldMetadataId) {
            const data = await gql("createFileUpload", `mutation CreateFileUpload($filename: String!, $size: Float!, $fileFolder: FileFolder!, $fieldMetadataId: String) {
  createFileUpload(filename: $filename, size: $size, fileFolder: $fileFolder, fieldMetadataId: $fieldMetadataId) { fileId uploadUrl contentType expiresAt }
}`, { filename, size, fileFolder: "FilesField", fieldMetadataId });
            const target = data.createFileUpload;
            if (!target?.fileId || !target.uploadUrl)
                throw new Error("Twenty createFileUpload: no upload target in the answer");
            return target;
        },
        async put(uploadUrl, data) {
            const res = await fetchImpl(inClusterUploadUrl(uploadUrl, base), {
                method: "PUT",
                headers: { "content-type": "application/octet-stream" },
                body: data,
                signal: AbortSignal.timeout(120_000),
            });
            if (!res.ok)
                throw new Error(`Twenty PUT /file-upload: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
            await res.body?.cancel().catch(() => { });
        },
        async completeFileUpload(fileId) {
            await gql("completeFileUpload", `mutation CompleteFileUpload($fileId: String!) { completeFileUpload(fileId: $fileId) { id } }`, { fileId });
        },
    };
}
async function twentyFilesFromConfig() {
    return twentyFilesClient(await config("twenty_base_url"), await config("twenty_api_key"));
}
  return { isIn, findEvery, eq, twentyClient, twentyFromConfig, TwentyGraphqlError, inClusterUploadUrl, twentyFilesClient, twentyFilesFromConfig };
})();

// packages/contracts/src/rules.ts
const { REF_PATTERN, INTAKE_SOURCES, WEB_SOURCE, WHATSAPP_SOURCE, isSubmissionSource, INTAKE_LOCALES, isIntakeLocale, LEGACY_SOURCE_LOCALES, INTAKE_CLUSTERS, isIntakeCluster, PAGE_PATH_PATTERN, MAX_PAGE_PATH_LENGTH, isPagePath, INTAKE_CHANNELS, AGENT_LANGUAGE_SOURCES, MAX_AGENT_NAME_LENGTH, JOB_ROLES, JOB_ROLE_SLUGS, isJobRole, JOB_HUBS, JOB_HUB_SLUGS, isJobHub, INTAKE_FORMS, INTAKE_FORM_KEYS, MAX_APPLICANT_NAME_LENGTH, HOME_STATES, HOME_CITIES, homeStateOf, HOME_PLACE_PATTERN, MAX_HOME_LENGTH, homeSlug, isHomePlace, homeName, homeLabel, QUICK_ANSWERS, AREA_CLUSTERS, FORMLESS_AREAS, submissionCluster, QUICK_QUESTIONS, cleanQuickAnswers, ATTACHMENT_KINDS, ATTACHMENT_MIME, INTAKE_LIMITS, attachmentKeyPrefix, isAttachmentKeyFor, normaliseIndianMobile } = (() => {
const REF_PATTERN = /^VS-J-[A-Z0-9]{6}$/;
const INTAKE_SOURCES = {
    web_en: "en",
    web_hi: "hi",
    web_hinglish: "hinglish",
};
const WEB_SOURCE = "web";
const WHATSAPP_SOURCE = "whatsapp";
function isSubmissionSource(value) {
    return value === WEB_SOURCE || (typeof value === "string" && Object.hasOwn(INTAKE_SOURCES, value));
}
const INTAKE_LOCALES = ["en-IN", "hi-IN", "hi-Latn-IN", "pa-IN", "kn-IN"];
function isIntakeLocale(value) {
    return typeof value === "string" && INTAKE_LOCALES.includes(value);
}
const LEGACY_SOURCE_LOCALES = { web_en: "en-IN", web_hi: "hi-IN", web_hinglish: "hi-Latn-IN" };
const INTAKE_CLUSTERS = ["haridwar", "uttarakhand", "delhi-ncr", "bengaluru", "jalandhar", "saharanpur", "other", "punjab", "dehradun", "kapurthala", "visakhapatnam", "andhra-pradesh", "hyderabad", "telangana"];
function isIntakeCluster(value) {
    return typeof value === "string" && INTAKE_CLUSTERS.includes(value);
}
const PAGE_PATH_PATTERN = /^\/([a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*)?$/;
const MAX_PAGE_PATH_LENGTH = 200;
function isPagePath(value) {
    return typeof value === "string" && value.length <= MAX_PAGE_PATH_LENGTH && PAGE_PATH_PATTERN.test(value);
}
const INTAKE_CHANNELS = ["web", "agent", "whatsapp"];
const AGENT_LANGUAGE_SOURCES = { en: "web_en", hi: "web_hi", hinglish: "web_hinglish" };
const MAX_AGENT_NAME_LENGTH = 100;
const JOB_ROLES = {
    "factory-helper": "Factory helper",
    packing: "Packing",
    "machine-operator": "Machine operator",
    warehouse: "Warehouse: loading, picking, packing",
    "forklift-operator": "Forklift operator",
    "data-entry-operator": "Data entry operator",
    housekeeping: "Housekeeping",
    "iti-trades": "ITI trades: welder, fitter, electrician",
    electrician: "Electrician",
    welder: "Welder",
    fitter: "Fitter",
};
const JOB_ROLE_SLUGS = Object.keys(JOB_ROLES);
function isJobRole(value) {
    return typeof value === "string" && Object.hasOwn(JOB_ROLES, value);
}
const JOB_HUBS = {
    freshers: "Freshers page",
    "10th-pass": "10th pass page",
    "12th-pass": "12th pass page",
};
const JOB_HUB_SLUGS = Object.keys(JOB_HUBS);
function isJobHub(value) {
    return typeof value === "string" && Object.hasOwn(JOB_HUBS, value);
}
const INTAKE_FORMS = {
    long: "Long form (/jobs and role pages)",
    quick: "Quick apply (/jobs/apply)",
};
const INTAKE_FORM_KEYS = Object.keys(INTAKE_FORMS);
const MAX_APPLICANT_NAME_LENGTH = 80;
const HOME_STATES = {
    an: "Andaman and Nicobar Islands", ap: "Andhra Pradesh", ar: "Arunachal Pradesh", as: "Assam", br: "Bihar", ch: "Chandigarh",
    cg: "Chhattisgarh", dh: "Dadra and Nagar Haveli and Daman and Diu", dl: "Delhi", ga: "Goa", gj: "Gujarat", hr: "Haryana",
    hp: "Himachal Pradesh", jk: "Jammu and Kashmir", jh: "Jharkhand", ka: "Karnataka", kl: "Kerala", la: "Ladakh", ld: "Lakshadweep",
    mp: "Madhya Pradesh", mh: "Maharashtra", mn: "Manipur", ml: "Meghalaya", mz: "Mizoram", nl: "Nagaland", od: "Odisha",
    py: "Puducherry", pb: "Punjab", rj: "Rajasthan", sk: "Sikkim", tn: "Tamil Nadu", ts: "Telangana", tr: "Tripura",
    up: "Uttar Pradesh", uk: "Uttarakhand", wb: "West Bengal",
};
const HOME_CITIES = {
    "uk:haridwar": "Haridwar", "uk:sidcul": "SIDCUL Haridwar / Bahadrabad", "uk:roorkee": "Roorkee / Bhagwanpur", "uk:laksar": "Laksar",
    "uk:dehradun": "Dehradun", "uk:selaqui": "Selaqui / Sahaspur", "uk:rishikesh": "Rishikesh / Doiwala", "uk:vikasnagar": "Vikasnagar / Herbertpur",
    "uk:rudrapur": "Rudrapur / Pantnagar", "uk:kashipur": "Kashipur", "uk:sitarganj": "Sitarganj", "uk:haldwani": "Haldwani",
    "pb:jalandhar": "Jalandhar", "pb:kapurthala": "Kapurthala", "pb:phagwara": "Phagwara", "pb:sultanpur-lodhi": "Sultanpur Lodhi / Bholath",
    "pb:goraya": "Goraya / Phillaur", "pb:ludhiana": "Ludhiana", "pb:mohali": "Mohali / Kharar", "pb:amritsar": "Amritsar",
    "pb:patiala": "Patiala", "pb:bathinda": "Bathinda", "pb:hoshiarpur": "Hoshiarpur", "pb:gobindgarh": "Mandi Gobindgarh",
    "ka:bengaluru": "Bengaluru", "ka:peenya": "Peenya", "ka:electronic-city": "Electronic City / Bommasandra", "ka:whitefield": "Whitefield / Hoskote",
    "ka:kengeri": "Kengeri / Bidadi", "ka:tumakuru": "Tumakuru", "ka:mysuru": "Mysuru", "ka:hubballi": "Hubballi-Dharwad",
    "ka:belagavi": "Belagavi", "ka:mangaluru": "Mangaluru", "ka:kalaburagi": "Kalaburagi", "ka:ballari": "Ballari",
    "ap:visakhapatnam": "Visakhapatnam", "ap:gajuwaka": "Gajuwaka / Steel Plant", "ap:pendurthi": "Pendurthi / Sabbavaram",
    "ap:anakapalli": "Anakapalli / Parawada", "ap:vijayawada": "Vijayawada", "ap:guntur": "Guntur", "ap:kakinada": "Kakinada",
    "ap:rajahmundry": "Rajahmundry", "ap:nellore": "Nellore", "ap:tirupati": "Tirupati", "ap:sri-city": "Sri City", "ap:kurnool": "Kurnool",
    "ap:anantapur": "Anantapur",
    "ts:hyderabad": "Hyderabad / Secunderabad", "ts:patancheru": "Patancheru / Bollaram", "ts:jeedimetla": "Jeedimetla / Medchal",
    "ts:uppal": "Uppal / Cherlapally", "ts:shamshabad": "Shamshabad / Shadnagar", "ts:warangal": "Warangal", "ts:karimnagar": "Karimnagar / Ramagundam",
    "ts:nalgonda": "Nalgonda / Suryapet", "ts:mahabubnagar": "Mahabubnagar / Jadcherla", "ts:khammam": "Khammam", "ts:nizamabad": "Nizamabad",
    "dl:bawana": "Bawana / Narela", "dl:okhla": "Okhla",
    "up:noida": "Noida", "up:greater-noida": "Greater Noida", "up:ghaziabad": "Ghaziabad", "up:meerut": "Meerut", "up:saharanpur": "Saharanpur",
    "up:muzaffarnagar": "Muzaffarnagar", "up:bijnor": "Bijnor", "up:moradabad": "Moradabad", "up:bareilly": "Bareilly", "up:aligarh": "Aligarh",
    "up:agra": "Agra", "up:lucknow": "Lucknow", "up:kanpur": "Kanpur", "up:prayagraj": "Prayagraj", "up:varanasi": "Varanasi",
    "up:gorakhpur": "Gorakhpur", "up:azamgarh": "Azamgarh",
    "hr:gurugram": "Gurugram", "hr:manesar": "Manesar", "hr:faridabad": "Faridabad", "hr:sonipat": "Sonipat / Kundli", "hr:panipat": "Panipat",
    "hr:karnal": "Karnal", "hr:yamunanagar": "Yamunanagar", "hr:ambala": "Ambala", "hr:hisar": "Hisar", "hr:bawal": "Bawal / Rewari",
    "hp:baddi": "Baddi / Nalagarh", "hp:paonta-sahib": "Paonta Sahib", "hp:shimla": "Shimla", "hp:una": "Una",
    "jk:jammu": "Jammu", "jk:srinagar": "Srinagar", "jk:kathua": "Kathua",
    "rj:jaipur": "Jaipur", "rj:jodhpur": "Jodhpur", "rj:kota": "Kota", "rj:udaipur": "Udaipur", "rj:bhiwadi": "Bhiwadi", "rj:neemrana": "Neemrana",
    "rj:alwar": "Alwar", "rj:bhilwara": "Bhilwara",
    "gj:ahmedabad": "Ahmedabad", "gj:sanand": "Sanand", "gj:surat": "Surat", "gj:vadodara": "Vadodara", "gj:rajkot": "Rajkot", "gj:vapi": "Vapi",
    "gj:ankleshwar": "Ankleshwar / Bharuch", "gj:morbi": "Morbi",
    "mh:mumbai": "Mumbai", "mh:thane": "Thane", "mh:navi-mumbai": "Navi Mumbai", "mh:bhiwandi": "Bhiwandi", "mh:pune": "Pune / Pimpri-Chinchwad",
    "mh:chakan": "Chakan / Talegaon", "mh:nashik": "Nashik", "mh:sambhajinagar": "Chhatrapati Sambhajinagar (Aurangabad)", "mh:nagpur": "Nagpur",
    "mh:kolhapur": "Kolhapur",
    "mp:indore": "Indore", "mp:pithampur": "Pithampur", "mp:dewas": "Dewas", "mp:bhopal": "Bhopal / Mandideep", "mp:jabalpur": "Jabalpur",
    "mp:gwalior": "Gwalior",
    "cg:raipur": "Raipur", "cg:bhilai": "Bhilai / Durg", "cg:bilaspur": "Bilaspur",
    "br:patna": "Patna", "br:gaya": "Gaya", "br:muzaffarpur": "Muzaffarpur", "br:bhagalpur": "Bhagalpur", "br:darbhanga": "Darbhanga", "br:purnia": "Purnia",
    "jh:ranchi": "Ranchi", "jh:jamshedpur": "Jamshedpur", "jh:dhanbad": "Dhanbad", "jh:bokaro": "Bokaro",
    "wb:kolkata": "Kolkata", "wb:howrah": "Howrah", "wb:durgapur": "Durgapur", "wb:asansol": "Asansol", "wb:siliguri": "Siliguri",
    "wb:kharagpur": "Kharagpur", "wb:haldia": "Haldia",
    "od:bhubaneswar": "Bhubaneswar", "od:cuttack": "Cuttack", "od:rourkela": "Rourkela", "od:jharsuguda": "Jharsuguda", "od:angul": "Angul",
    "od:berhampur": "Berhampur",
    "as:guwahati": "Guwahati", "as:dibrugarh": "Dibrugarh", "tr:agartala": "Agartala", "mn:imphal": "Imphal", "ml:shillong": "Shillong",
    "tn:chennai": "Chennai", "tn:sriperumbudur": "Sriperumbudur / Oragadam", "tn:hosur": "Hosur", "tn:coimbatore": "Coimbatore",
    "tn:tiruppur": "Tiruppur", "tn:madurai": "Madurai", "tn:trichy": "Tiruchirappalli", "tn:salem": "Salem",
    "kl:kochi": "Kochi", "kl:thiruvananthapuram": "Thiruvananthapuram", "kl:kozhikode": "Kozhikode",
    "dh:silvassa": "Silvassa", "dh:daman": "Daman",
    "ga:panaji": "Panaji", "py:puducherry": "Puducherry",
};
const homeStateOf = (id) => {
    const state = id.split(":")[0];
    return Object.hasOwn(HOME_STATES, state) ? state : undefined;
};
const HOME_LABELS = {
    ...HOME_STATES,
    ...Object.fromEntries(Object.entries(HOME_CITIES).map(([id, name]) => [id, `${name}, ${HOME_STATES[homeStateOf(id)]}`])),
};
const HOME_PLACE_PATTERN = new RegExp(`^(?:${Object.keys(HOME_STATES).join("|")}):(?!.*\\p{N}{5})(?=.*\\p{L})[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+(?:-[\\p{L}\\p{M}\\p{N}\\u200c\\u200d]+)*$`, "u");
const MAX_HOME_LENGTH = 80;
const homeSlug = (name) => name
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\u200c\u200d]+/gu, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
const isHomePlace = (id) => Object.hasOwn(HOME_LABELS, id) || (id.length <= MAX_HOME_LENGTH && HOME_PLACE_PATTERN.test(id));
const CAPITALS = new Set(("midc riico gidc ia sidco sipcot sez kinfra ie iidc ida ii iii iv vi vii viii ix xi xii it epip sidc hsiidc imt ksidc iid iie yeida dlf msme mia sidcul emc " +
    "gt sir igc apsez dsiidc bbn nh kmp nit kiadb seepz ttc jnpa omr hitec nimz bhel gida nsez upsidc upsida tgiic apiic pcc").split(" "));
const homeName = (id) => Object.hasOwn(HOME_CITIES, id)
    ? HOME_CITIES[id]
    : id
        .slice(id.indexOf(":") + 1)
        .split("-")
        .map((w) => (CAPITALS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(" ");
function homeLabel(id) {
    if (Object.hasOwn(HOME_LABELS, id))
        return HOME_LABELS[id];
    const state = homeStateOf(id);
    return state && isHomePlace(id) ? `${homeName(id)}, ${HOME_STATES[state]}` : null;
}
const QUICK_ANSWERS = {
    work: {
        "factory-helper": "Factory helper", packing: "Packing", warehouse: "Warehouse / loading", "machine-operator": "Machine operator",
        "iti-trades": "ITI trade", housekeeping: "Housekeeping", "data-entry-operator": "Data entry", "forklift-operator": "Forklift operator",
        any: "Any work",
    },
    trade: { electrician: "Electrician", welder: "Welder", fitter: "Fitter", machinist: "Machinist / turner", "other-trade": "Other trade" },
    iti: { "iti-pass": "ITI passed", "iti-pursuing": "Studying / apprentice", "no-iti": "Experience, no ITI" },
    machines: {
        "packing-machine": "Packing machines", moulding: "Injection moulding", press: "Press / sheet metal", "cnc-vmc": "CNC / VMC",
        "other-machine": "Other machines",
    },
    forklift: { "licence-experience": "Licence and experience", "experience-only": "Experience, no licence", "want-to-learn": "Wants to learn" },
    computer: { typing: "Typing", excel: "Excel", tally: "Tally", "sap-erp": "SAP / ERP" },
    experience: { fresher: "Fresher", "under-1": "Under 1 year", "1-3": "1 to 3 years", "3-plus": "3+ years" },
    education: { "below-10th": "Below 10th", "10th": "10th pass", "12th": "12th pass", "iti-diploma": "ITI / diploma", graduate: "Graduate" },
    shift: { day: "Day", night: "Night", rotating: "Rotating / any" },
    start: { now: "Immediately", week: "Within a week", month: "Within a month" },
    area: {
        "sidcul-bahadrabad": "SIDCUL / Bahadrabad", "haridwar-jwalapur": "Haridwar city / Jwalapur", "roorkee-bhagwanpur": "Roorkee / Bhagwanpur",
        laksar: "Laksar", outside: "Outside Haridwar",
        "bengaluru:north": "Bengaluru North / Peenya", "bengaluru:south": "Bengaluru South / Electronic City", "bengaluru:east": "Bengaluru East / Whitefield",
        "bengaluru:west": "Bengaluru West / Kengeri", "bengaluru:outside": "Outside Bengaluru",
        "jalandhar:kapurthala": "Kapurthala", "jalandhar:city": "Jalandhar city", "jalandhar:phagwara-goraya": "Phagwara / Goraya",
        "jalandhar:outside": "Outside Jalandhar", "jalandhar:goraya-phillaur": "Goraya / Phillaur",
        "uttarakhand:haridwar": "Haridwar / Roorkee", "uttarakhand:dehradun-selaqui": "Dehradun / Selaqui",
        "uttarakhand:udham-singh-nagar": "Rudrapur / Kashipur / Sitarganj", "uttarakhand:other": "Elsewhere in Uttarakhand",
        "uttarakhand:outside": "Outside Uttarakhand",
        "punjab:jalandhar-kapurthala": "Jalandhar / Kapurthala", "punjab:ludhiana": "Ludhiana", "punjab:mohali": "Mohali / Kharar",
        "punjab:amritsar": "Amritsar", "punjab:other": "Elsewhere in Punjab", "punjab:outside": "Outside Punjab",
        "punjab:jalandhar": "Jalandhar", "punjab:kapurthala": "Kapurthala / Phagwara",
        "dehradun:selaqui-sahaspur": "Selaqui / Sahaspur", "dehradun:city": "Dehradun city", "dehradun:rishikesh-doiwala": "Rishikesh / Doiwala",
        "dehradun:vikasnagar": "Vikasnagar / Herbertpur", "dehradun:outside": "Outside Dehradun",
        "kapurthala:city": "Kapurthala city", "kapurthala:phagwara": "Phagwara", "kapurthala:sultanpur-lodhi": "Sultanpur Lodhi / Bholath",
        "kapurthala:outside": "Outside Kapurthala", "kapurthala:jalandhar": "Jalandhar (Kapurthala form)",
        "visakhapatnam:city": "Visakhapatnam city", "visakhapatnam:gajuwaka": "Gajuwaka / Steel Plant / Duvvada",
        "visakhapatnam:pendurthi": "Pendurthi / Sabbavaram", "visakhapatnam:anakapalli": "Anakapalli / Parawada / Atchutapuram",
        "visakhapatnam:outside": "Outside Visakhapatnam",
        "andhra-pradesh:visakhapatnam": "Visakhapatnam / Anakapalli", "andhra-pradesh:vijayawada-guntur": "Vijayawada / Guntur",
        "andhra-pradesh:kakinada-rajahmundry": "Kakinada / Rajahmundry", "andhra-pradesh:nellore-tirupati": "Nellore / Tirupati / Sri City",
        "andhra-pradesh:other": "Elsewhere in Andhra Pradesh", "andhra-pradesh:outside": "Outside Andhra Pradesh",
        "hyderabad:city": "Hyderabad / Secunderabad city", "hyderabad:patancheru": "Patancheru / Pashamylaram / Bollaram",
        "hyderabad:jeedimetla-medchal": "Jeedimetla / Kukatpally / Medchal", "hyderabad:uppal-cherlapally": "Uppal / Cherlapally / Nacharam",
        "hyderabad:shamshabad-kothur": "Shamshabad / Kothur / Shadnagar", "hyderabad:outside": "Outside Hyderabad",
        "telangana:hyderabad": "Hyderabad / Secunderabad", "telangana:warangal": "Warangal / Hanamkonda",
        "telangana:karimnagar-ramagundam": "Karimnagar / Ramagundam", "telangana:nalgonda-suryapet": "Nalgonda / Suryapet",
        "telangana:mahabubnagar-jadcherla": "Mahabubnagar / Jadcherla", "telangana:other": "Elsewhere in Telangana",
        "telangana:outside": "Outside Telangana",
        "market:haridwar": "Haridwar / Roorkee", "market:uttarakhand": "Elsewhere in Uttarakhand", "market:jalandhar": "Jalandhar",
        "market:punjab": "Elsewhere in Punjab", "market:bengaluru": "Bengaluru", "market:other": "Somewhere else",
        "market:dehradun": "Dehradun / Selaqui", "market:kapurthala": "Kapurthala / Phagwara",
        "market:visakhapatnam": "Visakhapatnam (Vizag)", "market:andhra-pradesh": "Elsewhere in Andhra Pradesh",
        "market:hyderabad": "Hyderabad", "market:telangana": "Elsewhere in Telangana",
        "haridwar:rest-of-uttarakhand": "Elsewhere in Uttarakhand (Haridwar form)", "jalandhar:rest-of-punjab": "Elsewhere in Punjab (Jalandhar form)",
        "dehradun:rest-of-uttarakhand": "Elsewhere in Uttarakhand (Dehradun form)",
        "kapurthala:rest-of-punjab": "Elsewhere in Punjab (Kapurthala form)",
        "visakhapatnam:rest-of-andhra-pradesh": "Elsewhere in Andhra Pradesh (Visakhapatnam form)",
        "hyderabad:rest-of-telangana": "Elsewhere in Telangana (Hyderabad form)",
    },
    home: HOME_LABELS,
};
const AREA_CLUSTERS = {
    "sidcul-bahadrabad": "haridwar",
    "haridwar-jwalapur": "haridwar",
    "roorkee-bhagwanpur": "haridwar",
    laksar: "haridwar",
    outside: null,
    "bengaluru:north": "bengaluru",
    "bengaluru:south": "bengaluru",
    "bengaluru:east": "bengaluru",
    "bengaluru:west": "bengaluru",
    "bengaluru:outside": null,
    "jalandhar:kapurthala": "kapurthala",
    "jalandhar:city": "jalandhar",
    "jalandhar:phagwara-goraya": "jalandhar",
    "jalandhar:outside": null,
    "jalandhar:goraya-phillaur": "jalandhar",
    "uttarakhand:haridwar": "haridwar",
    "uttarakhand:dehradun-selaqui": "dehradun",
    "uttarakhand:udham-singh-nagar": "uttarakhand",
    "uttarakhand:other": "uttarakhand",
    "uttarakhand:outside": null,
    "punjab:jalandhar-kapurthala": "jalandhar",
    "punjab:ludhiana": "punjab",
    "punjab:mohali": "punjab",
    "punjab:amritsar": "punjab",
    "punjab:other": "punjab",
    "punjab:outside": null,
    "punjab:jalandhar": "jalandhar",
    "punjab:kapurthala": "kapurthala",
    "dehradun:selaqui-sahaspur": "dehradun",
    "dehradun:city": "dehradun",
    "dehradun:rishikesh-doiwala": "dehradun",
    "dehradun:vikasnagar": "dehradun",
    "dehradun:outside": null,
    "kapurthala:city": "kapurthala",
    "kapurthala:phagwara": "kapurthala",
    "kapurthala:sultanpur-lodhi": "kapurthala",
    "kapurthala:outside": null,
    "kapurthala:jalandhar": "jalandhar",
    "visakhapatnam:city": "visakhapatnam",
    "visakhapatnam:gajuwaka": "visakhapatnam",
    "visakhapatnam:pendurthi": "visakhapatnam",
    "visakhapatnam:anakapalli": "visakhapatnam",
    "visakhapatnam:outside": null,
    "andhra-pradesh:visakhapatnam": "visakhapatnam",
    "andhra-pradesh:vijayawada-guntur": "andhra-pradesh",
    "andhra-pradesh:kakinada-rajahmundry": "andhra-pradesh",
    "andhra-pradesh:nellore-tirupati": "andhra-pradesh",
    "andhra-pradesh:other": "andhra-pradesh",
    "andhra-pradesh:outside": null,
    "hyderabad:city": "hyderabad",
    "hyderabad:patancheru": "hyderabad",
    "hyderabad:jeedimetla-medchal": "hyderabad",
    "hyderabad:uppal-cherlapally": "hyderabad",
    "hyderabad:shamshabad-kothur": "hyderabad",
    "hyderabad:outside": null,
    "telangana:hyderabad": "hyderabad",
    "telangana:warangal": "telangana",
    "telangana:karimnagar-ramagundam": "telangana",
    "telangana:nalgonda-suryapet": "telangana",
    "telangana:mahabubnagar-jadcherla": "telangana",
    "telangana:other": "telangana",
    "telangana:outside": null,
    "market:haridwar": "haridwar",
    "market:uttarakhand": "uttarakhand",
    "market:jalandhar": "jalandhar",
    "market:punjab": "punjab",
    "market:bengaluru": "bengaluru",
    "market:other": null,
    "market:dehradun": "dehradun",
    "market:kapurthala": "kapurthala",
    "market:visakhapatnam": "visakhapatnam",
    "market:andhra-pradesh": "andhra-pradesh",
    "market:hyderabad": "hyderabad",
    "market:telangana": "telangana",
    "haridwar:rest-of-uttarakhand": "uttarakhand",
    "jalandhar:rest-of-punjab": "punjab",
    "dehradun:rest-of-uttarakhand": "uttarakhand",
    "kapurthala:rest-of-punjab": "punjab",
    "visakhapatnam:rest-of-andhra-pradesh": "andhra-pradesh",
    "hyderabad:rest-of-telangana": "telangana",
};
const FORMLESS_AREAS = new Set([
    "jalandhar:phagwara-goraya", "punjab:jalandhar-kapurthala",
    "uttarakhand:other", "punjab:other", "andhra-pradesh:other", "telangana:other",
    "haridwar:rest-of-uttarakhand", "dehradun:rest-of-uttarakhand", "jalandhar:rest-of-punjab", "kapurthala:rest-of-punjab",
    "visakhapatnam:rest-of-andhra-pradesh", "hyderabad:rest-of-telangana",
    "market:uttarakhand", "market:punjab", "market:andhra-pradesh", "market:telangana",
]);
function submissionCluster(pageCluster, answers) {
    const area = answers?.area?.[0];
    const fromArea = area && Object.hasOwn(AREA_CLUSTERS, area) ? AREA_CLUSTERS[area] : null;
    return fromArea ?? pageCluster ?? "other";
}
const QUICK_QUESTIONS = {
    work: "Work", trade: "ITI trade", iti: "ITI", machines: "Machines", forklift: "Forklift", computer: "Computer skills",
    experience: "Experience", education: "Education", shift: "Shifts", start: "Can start", area: "Area", home: "Lives in",
};
function cleanQuickAnswers(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const out = {};
    for (const [question, options] of Object.entries(QUICK_ANSWERS)) {
        const values = raw[question];
        if (!Array.isArray(values))
            continue;
        const kept = [...new Set(values.filter((v) => typeof v === "string" && (question === "home" ? isHomePlace(v) : Object.hasOwn(options, v))))];
        if (kept.length)
            out[question] = kept;
    }
    return Object.keys(out).length ? out : null;
}
const ATTACHMENT_KINDS = ["image", "document"];
const ATTACHMENT_MIME = {
    image: /^image\/(jpeg|png|webp)$/,
    document: /^application\/(pdf|msword|vnd\.openxmlformats-officedocument\.wordprocessingml\.document)$/,
};
const INTAKE_LIMITS = {
    maxAttachments: 8,
    maxTextLength: 4000,
    maxFileNameLength: 200,
    maxBytes: { image: 10 * 1024 * 1024, document: 20 * 1024 * 1024 },
};
function attachmentKeyPrefix(ref, at) {
    const month = String(at.getUTCMonth() + 1).padStart(2, "0");
    return `intake/${at.getUTCFullYear()}/${month}/${ref}/`;
}
function isAttachmentKeyFor(key, ref) {
    return key.startsWith("intake/") && key.includes(`/${ref}/`);
}
function normaliseIndianMobile(input) {
    const digits = input.replace(/\D/g, "");
    if (/^[6-9]\d{9}$/.test(digits))
        return `+91${digits}`;
    if (/^91[6-9]\d{9}$/.test(digits))
        return `+${digits}`;
    if (/^0[6-9]\d{9}$/.test(digits))
        return `+91${digits.slice(1)}`;
    return null;
}
  return { REF_PATTERN, INTAKE_SOURCES, WEB_SOURCE, WHATSAPP_SOURCE, isSubmissionSource, INTAKE_LOCALES, isIntakeLocale, LEGACY_SOURCE_LOCALES, INTAKE_CLUSTERS, isIntakeCluster, PAGE_PATH_PATTERN, MAX_PAGE_PATH_LENGTH, isPagePath, INTAKE_CHANNELS, AGENT_LANGUAGE_SOURCES, MAX_AGENT_NAME_LENGTH, JOB_ROLES, JOB_ROLE_SLUGS, isJobRole, JOB_HUBS, JOB_HUB_SLUGS, isJobHub, INTAKE_FORMS, INTAKE_FORM_KEYS, MAX_APPLICANT_NAME_LENGTH, HOME_STATES, HOME_CITIES, homeStateOf, HOME_PLACE_PATTERN, MAX_HOME_LENGTH, homeSlug, isHomePlace, homeName, homeLabel, QUICK_ANSWERS, AREA_CLUSTERS, FORMLESS_AREAS, submissionCluster, QUICK_QUESTIONS, cleanQuickAnswers, ATTACHMENT_KINDS, ATTACHMENT_MIME, INTAKE_LIMITS, attachmentKeyPrefix, isAttachmentKeyFor, normaliseIndianMobile };
})();

// packages/contracts/src/openings.ts
const { OPENINGS_FEED_KEY, OPENINGS_FEED_URL, OPENINGS_TAG, OPENINGS_PATH, CLOSED_KEEP_DAYS, PAY_PER, PAY_BASIS, SHIFTS, GENDERS, STAY_AND_FOOD, EMPLOYMENT_TYPES, EDUCATION_LEVELS, EXPERIENCE_LEVELS, DETAIL_LOCALES, emptyFeed, CODE_ALPHABET, CODE_PATTERN, codeFromBytes, openingReference, slugify, openingSegment, openingPath, codeOfSegment, codeOfPagePath, closesAt, isPastValidThrough, indiaDate, validThroughIso, parseOpening, parseFeed, lookupOpening, openNow } = (() => {
const OPENINGS_FEED_KEY = "jobs/openings.v1.json";
const OPENINGS_FEED_URL = `https://cdn.vayasyaseva.com/${OPENINGS_FEED_KEY}`;
const OPENINGS_TAG = "openings";
const OPENINGS_PATH = "/jobs/open";
const CLOSED_KEEP_DAYS = 180;
const PAY_PER = ["day", "month"];
const PAY_BASIS = ["in-hand", "gross", "with-employer-pf-esi"];
const SHIFTS = ["day", "night", "rotating"];
const GENDERS = ["women", "men"];
const STAY_AND_FOOD = ["room", "food", "room-and-food"];
const EMPLOYMENT_TYPES = ["full-time", "temporary"];
const EDUCATION_LEVELS = Object.keys(QUICK_ANSWERS.education);
const EXPERIENCE_LEVELS = Object.keys(QUICK_ANSWERS.experience);
const DETAIL_LOCALES = ["en-IN", "hi-IN", "hi-Latn-IN"];
const emptyFeed = () => ({ version: 1, generatedAt: new Date(0).toISOString(), openings: [], closed: [] });
const CODE_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";
const CODE_PATTERN = /^[2-9a-hjkmnp-z]{6}$/;
function codeFromBytes(bytes) {
    let out = "";
    for (let i = 0; i < 6; i++)
        out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    return out;
}
const openingReference = (code) => `VS-O-${code.toUpperCase()}`;
function slugify(text) {
    const words = text
        .normalize("NFKD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
    let slug = "";
    for (const w of words) {
        const next = slug ? `${slug}-${w}` : w;
        if (next.length > 60)
            break;
        slug = next;
    }
    return slug || "job";
}
const openingSegment = (o) => `${o.slug}-${o.code}`;
const openingPath = (o) => `${OPENINGS_PATH}/${openingSegment(o)}`;
function codeOfSegment(segment) {
    const m = /^(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?([a-z0-9]{6})$/.exec(segment);
    return m && CODE_PATTERN.test(m[1]) ? m[1] : null;
}
function codeOfPagePath(pagePath) {
    if (!pagePath?.startsWith(`${OPENINGS_PATH}/`))
        return null;
    const rest = pagePath.slice(OPENINGS_PATH.length + 1);
    return rest.includes("/") ? null : codeOfSegment(rest);
}
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const closesAt = (validThrough) => new Date(`${validThrough}T23:59:59.999+05:30`);
const isPastValidThrough = (validThrough, now = new Date()) => now.getTime() > closesAt(validThrough).getTime();
const indiaDate = (at = new Date()) => new Date(at.getTime() + 330 * 60_000).toISOString().slice(0, 10);
const validThroughIso = (validThrough) => `${validThrough}T23:59:59+05:30`;
const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const oneOf = (list, v) => typeof v === "string" && list.includes(v);
const strOrNull = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const numOrNull = (v) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.round(v) : null);
const dateOrNull = (v) => (typeof v === "string" && DATE.test(v) ? v : null);
const isoOrNull = (v) => (typeof v === "string" && !Number.isNaN(Date.parse(v)) ? v : null);
function parsePay(v) {
    if (!isObj(v))
        return null;
    const from = numOrNull(v.from);
    if (!from || !oneOf(PAY_PER, v.per) || !oneOf(PAY_BASIS, v.basis))
        return null;
    const to = numOrNull(v.to);
    return { from, to: to && to > from ? to : null, per: v.per, basis: v.basis };
}
function parseOpening(v) {
    if (!isObj(v))
        return null;
    const { code, slug, role, cluster } = v;
    if (typeof code !== "string" || !CODE_PATTERN.test(code))
        return null;
    if (typeof slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
        return null;
    if (!oneOf(JOB_ROLE_SLUGS, role) || !oneOf(INTAKE_CLUSTERS, cluster))
        return null;
    const title = strOrNull(v.title, 80);
    const locality = strOrNull(v.locality, 80);
    const region = strOrNull(v.region, 40);
    const validThrough = dateOrNull(v.validThrough);
    const datePosted = isoOrNull(v.datePosted);
    if (!title || !locality || !region || !validThrough || !datePosted)
        return null;
    const details = {};
    if (isObj(v.details)) {
        for (const l of DETAIL_LOCALES) {
            const text = strOrNull(v.details[l], 2000);
            if (text)
                details[l] = text;
        }
    }
    const postalCode = typeof v.postalCode === "string" && /^\d{6}$/.test(v.postalCode) ? v.postalCode : null;
    return {
        code,
        slug,
        role,
        cluster,
        title,
        locality,
        postalCode,
        region,
        openings: numOrNull(v.openings),
        pay: parsePay(v.pay),
        shift: oneOf(SHIFTS, v.shift) ? v.shift : null,
        hoursPerDay: numOrNull(v.hoursPerDay),
        education: oneOf(EDUCATION_LEVELS, v.education) ? v.education : null,
        experience: oneOf(EXPERIENCE_LEVELS, v.experience) ? v.experience : null,
        gender: oneOf(GENDERS, v.gender) ? v.gender : null,
        stayAndFood: oneOf(STAY_AND_FOOD, v.stayAndFood) ? v.stayAndFood : null,
        employmentType: oneOf(EMPLOYMENT_TYPES, v.employmentType) ? v.employmentType : "full-time",
        startDate: dateOrNull(v.startDate),
        datePosted,
        validThrough,
        updatedAt: isoOrNull(v.updatedAt) ?? datePosted,
        details,
    };
}
function parseClosed(v) {
    if (!isObj(v))
        return null;
    const { code, slug, role, cluster, closedAt } = v;
    if (typeof code !== "string" || !CODE_PATTERN.test(code))
        return null;
    if (typeof slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
        return null;
    if (!oneOf(JOB_ROLE_SLUGS, role) || !oneOf(INTAKE_CLUSTERS, cluster) || !isoOrNull(closedAt))
        return null;
    return { code, slug, role, cluster, closedAt: closedAt };
}
function parseFeed(json) {
    if (!isObj(json) || json.version !== 1 || !Array.isArray(json.openings) || !Array.isArray(json.closed))
        return null;
    return {
        version: 1,
        generatedAt: isoOrNull(json.generatedAt) ?? new Date(0).toISOString(),
        openings: json.openings.map(parseOpening).filter((o) => o !== null),
        closed: json.closed.map(parseClosed).filter((o) => o !== null),
    };
}
function lookupOpening(feed, code, now = new Date()) {
    const opening = feed.openings.find((o) => o.code === code);
    if (opening && !isPastValidThrough(opening.validThrough, now))
        return { state: "open", opening };
    if (opening)
        return { state: "closed", closed: { code, slug: opening.slug, role: opening.role, cluster: opening.cluster, closedAt: closesAt(opening.validThrough).toISOString() } };
    const closed = feed.closed.find((c) => c.code === code);
    if (closed && now.getTime() - Date.parse(closed.closedAt) <= CLOSED_KEEP_DAYS * 864e5)
        return { state: "closed", closed };
    return { state: "unknown" };
}
const openNow = (feed, now = new Date()) => feed.openings.filter((o) => !isPastValidThrough(o.validThrough, now)).sort((a, b) => b.datePosted.localeCompare(a.datePosted));
  return { OPENINGS_FEED_KEY, OPENINGS_FEED_URL, OPENINGS_TAG, OPENINGS_PATH, CLOSED_KEEP_DAYS, PAY_PER, PAY_BASIS, SHIFTS, GENDERS, STAY_AND_FOOD, EMPLOYMENT_TYPES, EDUCATION_LEVELS, EXPERIENCE_LEVELS, DETAIL_LOCALES, emptyFeed, CODE_ALPHABET, CODE_PATTERN, codeFromBytes, openingReference, slugify, openingSegment, openingPath, codeOfSegment, codeOfPagePath, closesAt, isPastValidThrough, indiaDate, validThroughIso, parseOpening, parseFeed, lookupOpening, openNow };
})();

// integrations/windmill/talent/lib/crm.ts
const { optionValue, clusterValue, roleValue, languageValue, sourceValue, phoneDigits, workRoles, clusters, homeAreaText, personFields, ANSWER_OPTIONS, screeningFields, phoneValue, applicationFields, ACK_TEMPLATE, ackText, deliveryStatus, ackSyncState, smsWasSent, whatsAppWasSent, WA_ACK_TEMPLATE, waAckText, whatsAppDeliveryStatus, waAckKey, waAckFields, ackKey, ackFields, upsertPerson, ensureApplication, postingOfPage, upsertAcknowledgement, findAll, removeAttachments, removePhoneCalls, erasePerson } = (() => {
const CLUSTER_VALUES = new Set(["HARIDWAR", "UTTARAKHAND", "DELHI_NCR", "BENGALURU", "JALANDHAR", "SAHARANPUR", "OTHER", "PUNJAB", "DEHRADUN", "KAPURTHALA", "VISAKHAPATNAM", "ANDHRA_PRADESH", "HYDERABAD", "TELANGANA"]);
const ROLE_VALUES = new Set([
    "FACTORY_HELPER", "PACKING", "MACHINE_OPERATOR", "WAREHOUSE", "FORKLIFT_OPERATOR", "DATA_ENTRY_OPERATOR",
    "HOUSEKEEPING", "ITI_TRADES", "ELECTRICIAN", "WELDER", "FITTER", "ANY",
]);
const optionValue = (slug) => slug.trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_");
function clusterValue(slug) {
    if (!slug)
        return null;
    const v = optionValue(slug);
    return CLUSTER_VALUES.has(v) ? v : null;
}
function roleValue(slug) {
    if (!slug)
        return null;
    const v = optionValue(slug);
    return ROLE_VALUES.has(v) ? v : null;
}
const unique = (values) => [...new Set(values.filter((v) => Boolean(v)))];
function languageValue(locale) {
    switch (locale) {
        case "en":
        case "en-IN":
            return "EN";
        case "hi":
        case "hi-IN":
            return "HI";
        case "hinglish":
        case "hi-Latn-IN":
            return "HI_LATN";
        case "pa-IN":
            return "PA";
        case "kn-IN":
            return "KN";
        default:
            return null;
    }
}
function sourceValue(c) {
    if (c.channel === "agent")
        return "AGENT";
    if (c.source === "web" || c.source.startsWith("web_"))
        return "WEBSITE";
    if (c.source === "whatsapp")
        return "WHATSAPP";
    if (c.source === "phone")
        return "PHONE";
    return "OTHER";
}
function phoneDigits(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length > 10 ? digits.slice(-10) : digits;
}
const iso = (value) => (value ? new Date(value).toISOString() : null);
function workRoles(c) {
    const work = Array.isArray(c.answers?.work) ? c.answers.work : [];
    return unique([...(c.person_roles ?? []), c.role, ...work].map(roleValue));
}
function clusters(c) {
    return unique([...(c.person_clusters ?? []), c.cluster].map(clusterValue));
}
function homeAreaText(id) {
    const area = QUICK_ANSWERS.area;
    return homeLabel(id) ?? (Object.hasOwn(area, id) ? area[id] : id);
}
function personFields(c, existing) {
    const has = (field) => existing && existing[field] !== null && existing[field] !== undefined && existing[field] !== "";
    const existingList = (field) => (Array.isArray(existing?.[field]) ? existing[field] : []);
    const name = c.person_name ?? c.applicant_name;
    const lastContact = [c.last_contact_at, c.last_confirmed_at].filter(Boolean).map((d) => new Date(d).getTime());
    const fields = {
        clusters: unique([...existingList("clusters"), ...clusters(c)]),
        workRoles: unique([...existingList("workRoles"), ...workRoles(c)]),
        lastAppliedAt: iso(c.last_applied_at ?? c.created_at),
        lastContactAt: lastContact.length ? new Date(Math.max(...lastContact)).toISOString() : iso(c.created_at),
        consentVersion: c.consent_version,
        consentedAt: iso(c.consented_at),
    };
    const language = languageValue(c.person_locale ?? c.locale);
    if (language)
        fields.language = language;
    if (c.home_area)
        fields.homeArea = homeAreaText(c.home_area);
    if (!has("personType"))
        fields.personType = "WORKER";
    if (c.person_status === "do-not-contact")
        fields.workerStatus = "DO_NOT_CONTACT";
    else if (!has("workerStatus"))
        fields.workerStatus = "NEW";
    const currentName = existing?.name;
    if (name && !currentName?.firstName && !currentName?.lastName)
        fields.name = { firstName: name, lastName: "" };
    if (!existing) {
        fields.phones = phoneValue(c.phone);
        if (!fields.name)
            fields.name = { firstName: `Applicant ${c.ref}`, lastName: "" };
    }
    return fields;
}
const ANSWER_OPTIONS = {
    experience: {
        fresher: ["FRESHER", "Fresher"],
        "under-1": ["UNDER_1_YEAR", "Under 1 year"],
        "1-3": ["YEARS_1_TO_3", "1 to 3 years"],
        "3-plus": ["YEARS_3_PLUS", "3+ years"],
    },
    education: {
        "below-10th": ["BELOW_CLASS_10", "Below 10th"],
        "10th": ["CLASS_10", "10th pass"],
        "12th": ["CLASS_12", "12th pass"],
        "iti-diploma": ["ITI_DIPLOMA", "ITI / diploma"],
        graduate: ["GRADUATE", "Graduate"],
    },
    start: { now: ["NOW", "Immediately"], week: ["WITHIN_WEEK", "Within a week"], month: ["WITHIN_MONTH", "Within a month"] },
    shift: { day: ["DAY", "Day"], night: ["NIGHT", "Night"], rotating: ["ROTATING", "Rotating / any"] },
    area: {
        "sidcul-bahadrabad": ["SIDCUL_BAHADRABAD", "SIDCUL / Bahadrabad"],
        "haridwar-jwalapur": ["HARIDWAR_JWALAPUR", "Haridwar city / Jwalapur"],
        "roorkee-bhagwanpur": ["ROORKEE_BHAGWANPUR", "Roorkee / Bhagwanpur"],
        laksar: ["LAKSAR", "Laksar"],
        outside: ["OUTSIDE_HARIDWAR", "Outside Haridwar"],
        "bengaluru:north": ["BENGALURU_NORTH", "Bengaluru North / Peenya"],
        "bengaluru:south": ["BENGALURU_SOUTH", "Bengaluru South / Electronic City"],
        "bengaluru:east": ["BENGALURU_EAST", "Bengaluru East / Whitefield"],
        "bengaluru:west": ["BENGALURU_WEST", "Bengaluru West / Kengeri"],
        "bengaluru:outside": ["OUTSIDE_BENGALURU", "Outside Bengaluru"],
        "jalandhar:kapurthala": ["KAPURTHALA", "Kapurthala / Phagwara (Jalandhar form)"],
        "jalandhar:city": ["JALANDHAR_CITY", "Jalandhar city"],
        "jalandhar:phagwara-goraya": ["PHAGWARA_GORAYA", "Phagwara / Goraya"],
        "jalandhar:outside": ["OUTSIDE_JALANDHAR", "Outside Jalandhar"],
        "jalandhar:goraya-phillaur": ["GORAYA_PHILLAUR", "Goraya / Phillaur"],
        "uttarakhand:haridwar": ["UK_HARIDWAR_ROORKEE", "Haridwar / Roorkee (Uttarakhand form)"],
        "uttarakhand:dehradun-selaqui": ["DEHRADUN_SELAQUI", "Dehradun / Selaqui"],
        "uttarakhand:udham-singh-nagar": ["UDHAM_SINGH_NAGAR", "Rudrapur / Kashipur / Sitarganj"],
        "uttarakhand:other": ["ELSEWHERE_UTTARAKHAND", "Elsewhere in Uttarakhand"],
        "uttarakhand:outside": ["OUTSIDE_UTTARAKHAND", "Outside Uttarakhand"],
        "punjab:jalandhar-kapurthala": ["PB_JALANDHAR_KAPURTHALA", "Jalandhar / Kapurthala (Punjab form)"],
        "punjab:ludhiana": ["LUDHIANA", "Ludhiana"],
        "punjab:mohali": ["MOHALI_KHARAR", "Mohali / Kharar"],
        "punjab:amritsar": ["AMRITSAR", "Amritsar"],
        "punjab:other": ["ELSEWHERE_PUNJAB", "Elsewhere in Punjab"],
        "punjab:outside": ["OUTSIDE_PUNJAB", "Outside Punjab"],
        "punjab:jalandhar": ["PB_JALANDHAR", "Jalandhar (Punjab form)"],
        "punjab:kapurthala": ["PB_KAPURTHALA", "Kapurthala / Phagwara (Punjab form)"],
        "market:haridwar": ["MARKET_HARIDWAR", "Haridwar / Roorkee (market)"],
        "market:uttarakhand": ["MARKET_UTTARAKHAND", "Elsewhere in Uttarakhand (market)"],
        "market:jalandhar": ["MARKET_JALANDHAR", "Jalandhar (market)"],
        "market:punjab": ["MARKET_PUNJAB", "Elsewhere in Punjab (market)"],
        "market:bengaluru": ["MARKET_BENGALURU", "Bengaluru (market)"],
        "market:other": ["MARKET_OTHER", "Somewhere else"],
        "haridwar:rest-of-uttarakhand": ["HW_REST_OF_UTTARAKHAND", "Elsewhere in Uttarakhand (Haridwar form)"],
        "jalandhar:rest-of-punjab": ["JL_REST_OF_PUNJAB", "Elsewhere in Punjab (Jalandhar form)"],
        "dehradun:selaqui-sahaspur": ["DD_SELAQUI_SAHASPUR", "Selaqui / Sahaspur"],
        "dehradun:city": ["DEHRADUN_CITY", "Dehradun city"],
        "dehradun:rishikesh-doiwala": ["RISHIKESH_DOIWALA", "Rishikesh / Doiwala"],
        "dehradun:vikasnagar": ["VIKASNAGAR_HERBERTPUR", "Vikasnagar / Herbertpur"],
        "dehradun:outside": ["OUTSIDE_DEHRADUN", "Outside Dehradun"],
        "kapurthala:city": ["KAPURTHALA_CITY", "Kapurthala city"],
        "kapurthala:phagwara": ["PHAGWARA", "Phagwara"],
        "kapurthala:sultanpur-lodhi": ["SULTANPUR_LODHI_BHOLATH", "Sultanpur Lodhi / Bholath"],
        "kapurthala:outside": ["OUTSIDE_KAPURTHALA", "Outside Kapurthala"],
        "kapurthala:jalandhar": ["KP_JALANDHAR", "Jalandhar (Kapurthala form)"],
        "market:dehradun": ["MARKET_DEHRADUN", "Dehradun / Selaqui (market)"],
        "market:kapurthala": ["MARKET_KAPURTHALA", "Kapurthala / Phagwara (market)"],
        "dehradun:rest-of-uttarakhand": ["DD_REST_OF_UTTARAKHAND", "Elsewhere in Uttarakhand (Dehradun form)"],
        "kapurthala:rest-of-punjab": ["KP_REST_OF_PUNJAB", "Elsewhere in Punjab (Kapurthala form)"],
        "visakhapatnam:city": ["VISAKHAPATNAM_CITY", "Visakhapatnam city"],
        "visakhapatnam:gajuwaka": ["GAJUWAKA_DUVVADA", "Gajuwaka / Steel Plant / Duvvada"],
        "visakhapatnam:pendurthi": ["PENDURTHI_SABBAVARAM", "Pendurthi / Sabbavaram"],
        "visakhapatnam:anakapalli": ["ANAKAPALLI_PARAWADA", "Anakapalli / Parawada / Atchutapuram"],
        "visakhapatnam:outside": ["OUTSIDE_VISAKHAPATNAM", "Outside Visakhapatnam"],
        "andhra-pradesh:visakhapatnam": ["AP_VISAKHAPATNAM", "Visakhapatnam / Anakapalli (Andhra Pradesh form)"],
        "andhra-pradesh:vijayawada-guntur": ["VIJAYAWADA_GUNTUR", "Vijayawada / Guntur"],
        "andhra-pradesh:kakinada-rajahmundry": ["KAKINADA_RAJAHMUNDRY", "Kakinada / Rajahmundry"],
        "andhra-pradesh:nellore-tirupati": ["NELLORE_TIRUPATI", "Nellore / Tirupati / Sri City"],
        "andhra-pradesh:other": ["ELSEWHERE_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh"],
        "andhra-pradesh:outside": ["OUTSIDE_ANDHRA_PRADESH", "Outside Andhra Pradesh"],
        "market:visakhapatnam": ["MARKET_VISAKHAPATNAM", "Visakhapatnam (market)"],
        "market:andhra-pradesh": ["MARKET_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh (market)"],
        "visakhapatnam:rest-of-andhra-pradesh": ["VP_REST_OF_ANDHRA_PRADESH", "Elsewhere in Andhra Pradesh (Visakhapatnam form)"],
        "hyderabad:city": ["HYDERABAD_CITY", "Hyderabad / Secunderabad city"],
        "hyderabad:patancheru": ["PATANCHERU_PASHAMYLARAM", "Patancheru / Pashamylaram / Bollaram"],
        "hyderabad:jeedimetla-medchal": ["JEEDIMETLA_MEDCHAL", "Jeedimetla / Kukatpally / Medchal"],
        "hyderabad:uppal-cherlapally": ["UPPAL_CHERLAPALLY", "Uppal / Cherlapally / Nacharam"],
        "hyderabad:shamshabad-kothur": ["SHAMSHABAD_KOTHUR", "Shamshabad / Kothur / Shadnagar"],
        "hyderabad:outside": ["OUTSIDE_HYDERABAD", "Outside Hyderabad"],
        "telangana:hyderabad": ["TS_HYDERABAD", "Hyderabad / Secunderabad (Telangana form)"],
        "telangana:warangal": ["WARANGAL_HANAMKONDA", "Warangal / Hanamkonda"],
        "telangana:karimnagar-ramagundam": ["KARIMNAGAR_RAMAGUNDAM", "Karimnagar / Ramagundam"],
        "telangana:nalgonda-suryapet": ["NALGONDA_SURYAPET", "Nalgonda / Suryapet"],
        "telangana:mahabubnagar-jadcherla": ["MAHABUBNAGAR_JADCHERLA", "Mahabubnagar / Jadcherla"],
        "telangana:other": ["ELSEWHERE_TELANGANA", "Elsewhere in Telangana"],
        "telangana:outside": ["OUTSIDE_TELANGANA", "Outside Telangana"],
        "market:hyderabad": ["MARKET_HYDERABAD", "Hyderabad (market)"],
        "market:telangana": ["MARKET_TELANGANA", "Elsewhere in Telangana (market)"],
        "hyderabad:rest-of-telangana": ["HY_REST_OF_TELANGANA", "Elsewhere in Telangana (Hyderabad form)"],
    },
};
const SKILL_LABELS = {
    iti: { "iti-pass": "ITI passed", "iti-pursuing": "ITI studying / apprentice", "no-iti": "Experience, no ITI" },
    trade: { electrician: "Electrician", welder: "Welder", fitter: "Fitter", machinist: "Machinist / turner", "other-trade": "Other trade" },
    machines: {
        "packing-machine": "Packing machines", moulding: "Injection moulding", press: "Press / sheet metal", "cnc-vmc": "CNC / VMC",
        "other-machine": "Other machines",
    },
    forklift: { "licence-experience": "Forklift licence and experience", "experience-only": "Forklift experience, no licence", "want-to-learn": "Wants to learn forklift" },
    computer: { typing: "Typing", excel: "Excel", tally: "Tally", "sap-erp": "SAP / ERP" },
};
const answerList = (answers, question) => {
    const v = answers?.[question];
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
};
function answerOption(answers, question) {
    const options = ANSWER_OPTIONS[question];
    const id = answerList(answers, question).find((a) => Object.hasOwn(options, a));
    return id ? options[id][0] : null;
}
function screeningFields(answers) {
    const shifts = ANSWER_OPTIONS.shift;
    const skills = Object.entries(SKILL_LABELS).flatMap(([q, labels]) => answerList(answers, q).map((a) => labels[a]).filter(Boolean));
    return {
        experience: answerOption(answers, "experience"),
        education: answerOption(answers, "education"),
        canStart: answerOption(answers, "start"),
        area: answerOption(answers, "area"),
        shifts: unique(answerList(answers, "shift").map((a) => shifts[a]?.[0] ?? null)),
        workWanted: unique(answerList(answers, "work").map(roleValue)),
        skills: skills.join(" · "),
    };
}
const phoneValue = (phone) => ({ primaryPhoneNumber: phoneDigits(phone), primaryPhoneCountryCode: "IN", primaryPhoneCallingCode: "+91" });
function applicationFields(c, personId) {
    return {
        ...screeningFields(c.answers),
        phone: phoneValue(c.phone),
        name: c.ref,
        source: sourceValue(c),
        jobRole: roleValue(c.role),
        cluster: clusterValue(c.cluster),
        message: c.text ?? "",
        answers: c.answers ?? null,
        submittedAt: iso(c.created_at),
        consentVersion: c.consent_version,
        pagePath: c.page_path ?? "",
        talentSubmissionId: c.id,
        personId,
    };
}
const ACK_TEMPLATE = "Job application received (DLT 1677100000000394062)";
const ackText = (ref) => `Vayasya Seva received your job application. Ref ${ref}. We will contact you on this number about work.`;
function deliveryStatus(ackStatus, delivery = null) {
    if (ackStatus === "accepted" && delivery === "delivered")
        return "DELIVERED";
    if (ackStatus === "accepted" && delivery === "failed")
        return "FAILED";
    switch (ackStatus) {
        case "accepted":
            return "SENT";
        case "failed":
            return "FAILED";
        case "unknown":
            return "UNKNOWN";
        default:
            return "QUEUED";
    }
}
const ackSyncState = (c) => [c.ack_status, c.delivery_status, c.wa_status, c.wa_delivery].filter(Boolean).join(":") || null;
const smsWasSent = (c) => !!c.ack_status && c.ack_status !== "pending" && c.ack_status !== "skipped";
const whatsAppWasSent = (c) => !!c.wa_status && c.wa_status !== "skipped";
const WA_ACK_TEMPLATE = "vspl_application_received (WhatsApp, Utility)";
const waAckText = (ref) => `Vayasya Seva received your job application.\nReference: ${ref}\n\nIf the work fits, our team will contact you.\nReply here if you have a question. You can send a voice note too.\n\nThis number takes messages only, not calls.`;
function whatsAppDeliveryStatus(waStatus, delivery) {
    if (waStatus === "accepted" && delivery === "read")
        return "READ";
    if (waStatus === "accepted" && delivery === "delivered")
        return "DELIVERED";
    if (waStatus === "accepted" && delivery === "failed")
        return "FAILED";
    if (waStatus === "accepted")
        return "SENT";
    if (waStatus === "failed")
        return "FAILED";
    if (waStatus === "unknown")
        return "UNKNOWN";
    return "QUEUED";
}
const waAckKey = (submissionId) => `wa-ack:${submissionId}`;
function waAckFields(c, personId, applicationId) {
    return {
        name: `WhatsApp · application received · ${c.ref}`,
        channel: "WHATSAPP",
        direction: "OUTBOUND",
        deliveryStatus: whatsAppDeliveryStatus(c.wa_status, c.wa_delivery),
        template: WA_ACK_TEMPLATE,
        body: waAckText(c.ref),
        provider: "Fast2SMS",
        providerId: c.wa_request_id ?? "",
        statusAt: iso(c.wa_delivered_at ?? c.wa_sent_at ?? c.wa_updated_at),
        error: c.wa_delivery === "failed" || c.wa_delivery === "pending" ? (c.wa_detail ?? "") : (c.wa_error ?? ""),
        externalKey: waAckKey(c.id),
        personId,
        applicationId,
    };
}
const ackKey = (submissionId) => `sms-ack:${submissionId}`;
function ackFields(c, personId, applicationId) {
    return {
        name: `SMS · application received · ${c.ref}`,
        channel: "SMS",
        direction: "OUTBOUND",
        deliveryStatus: deliveryStatus(c.ack_status, c.delivery_status),
        template: ACK_TEMPLATE,
        body: ackText(c.ref),
        provider: "Fast2SMS",
        providerId: c.request_id ?? "",
        statusAt: iso(c.delivered_at ?? c.accepted_at ?? c.ack_updated_at),
        error: c.delivery_status === "failed" ? (c.delivery_detail ?? "") : (c.ack_error ?? ""),
        externalKey: ackKey(c.id),
        personId,
        applicationId,
    };
}
async function upsertPerson(crm, c) {
    const people = await crm.find("people", eq("phones.primaryPhoneNumber", phoneDigits(c.phone)));
    const existing = people.find((p) => p.personType !== "CLIENT_CONTACT") ?? people[0];
    const fields = personFields(c, existing ?? null);
    if (existing) {
        await crm.update("people", existing.id, fields);
        return existing.id;
    }
    return (await crm.create("people", "Person", fields)).id;
}
async function ensureApplication(crm, c, personId) {
    const [existing] = await crm.find("applications", eq("talentSubmissionId", c.id));
    if (existing)
        return existing.id;
    const jobPostingId = await postingOfPage(crm, c.page_path);
    return (await crm.create("applications", "Application", { ...applicationFields(c, personId), ...(jobPostingId ? { jobPostingId } : {}) })).id;
}
async function postingOfPage(crm, pagePath) {
    const code = codeOfPagePath(pagePath);
    if (!code)
        return null;
    try {
        const [posting] = await crm.find("jobPostings", eq("code", openingReference(code)));
        return posting?.id ?? null;
    }
    catch {
        return null;
    }
}
async function upsertAcknowledgement(crm, c, personId, applicationId) {
    const records = [];
    if (whatsAppWasSent(c))
        records.push([waAckKey(c.id), waAckFields(c, personId, applicationId)]);
    if (smsWasSent(c))
        records.push([ackKey(c.id), ackFields(c, personId, applicationId)]);
    for (const [key, fields] of records) {
        const [existing] = await crm.find("communications", eq("externalKey", key));
        if (existing)
            await crm.update("communications", existing.id, fields);
        else
            await crm.create("communications", "Communication", fields);
    }
}
const WORKER_FIELDS_CLEARED = {
    personType: "CLIENT_CONTACT",
    workerStatus: null,
    clusters: [],
    workRoles: [],
    homeArea: "",
    language: null,
    consentVersion: "",
    consentedAt: null,
    lastAppliedAt: null,
    lastContactAt: null,
};
const CLIENT_NAME_CLEARED = { firstName: "Client contact", lastName: "" };
async function findAll(crm, plural, filter) {
    const live = await crm.find(plural, filter);
    const trashed = await crm.find(plural, `and(${filter},deletedAt[is]:NOT_NULL)`);
    return [...new Map([...live, ...trashed].map((r) => [r.id, r])).values()];
}
async function removeAttachments(crm, field, id) {
    let removed = 0;
    for (const a of await findAll(crm, "attachments", eq(field, id)))
        if (await crm.remove("attachments", a.id))
            removed++;
    return removed;
}
async function removePhoneCalls(crm, by, keepCrewRequests = false) {
    const filters = [
        ...(by.phone ? ["phone", "callBackPhone"].map((field) => eq(`${field}.primaryPhoneNumber`, phoneDigits(by.phone))) : []),
        ...(by.caseId ? [eq("caseId", by.caseId)] : []),
    ];
    let removed = 0;
    for (const filter of filters) {
        for (const call of await findAll(crm, "phoneCalls", filter)) {
            if (keepCrewRequests && (call.opportunityId || call.caseId))
                continue;
            await removeAttachments(crm, "targetPhoneCallId", call.id);
            if (await crm.remove("phoneCalls", call.id))
                removed++;
        }
    }
    return removed;
}
async function erasePerson(crm, phone) {
    const people = await findAll(crm, "people", eq("phones.primaryPhoneNumber", phoneDigits(phone)));
    let files = 0;
    await removePhoneCalls(crm, { phone }, true);
    for (const person of people) {
        for (const app of await findAll(crm, "applications", eq("personId", person.id))) {
            files += await removeAttachments(crm, "targetApplicationId", app.id);
            for (const comm of await findAll(crm, "communications", eq("applicationId", app.id)))
                await crm.remove("communications", comm.id);
            await crm.remove("applications", app.id);
        }
        for (const member of await findAll(crm, "crewMembers", eq("personId", person.id)))
            await crm.remove("crewMembers", member.id);
        const clientContact = !person.deletedAt &&
            (person.personType === "CLIENT_CONTACT" || (await crm.find("opportunities", eq("pointOfContactId", person.id))).length > 0);
        for (const comm of await findAll(crm, "communications", eq("personId", person.id))) {
            if (typeof comm.externalKey === "string" && comm.externalKey.startsWith("crew")) {
                await crm.remove("communications", comm.id);
                continue;
            }
            if (!clientContact || !comm.opportunityId)
                await crm.remove("communications", comm.id);
        }
        if (clientContact) {
            const name = person.name;
            const fromApplication = person.personType !== "CLIENT_CONTACT" || /^Applicant VS-J-/.test(name?.firstName ?? "");
            await crm.update("people", person.id, fromApplication ? { ...WORKER_FIELDS_CLEARED, name: CLIENT_NAME_CLEARED } : WORKER_FIELDS_CLEARED);
        }
        else {
            files += await removeAttachments(crm, "targetPersonId", person.id);
            await crm.remove("people", person.id);
        }
    }
    return { people: people.length, files };
}
  return { optionValue, clusterValue, roleValue, languageValue, sourceValue, phoneDigits, workRoles, clusters, homeAreaText, personFields, ANSWER_OPTIONS, screeningFields, phoneValue, applicationFields, ACK_TEMPLATE, ackText, deliveryStatus, ackSyncState, smsWasSent, whatsAppWasSent, WA_ACK_TEMPLATE, waAckText, whatsAppDeliveryStatus, waAckKey, waAckFields, ackKey, ackFields, upsertPerson, ensureApplication, postingOfPage, upsertAcknowledgement, findAll, removeAttachments, removePhoneCalls, erasePerson };
})();

// integrations/windmill/leads/lib/lead.ts
const { checkLead, serviceValues, crewSize, opportunityName, recordLead } = (() => {
function checkLead(body) {
    const checked = check(SCHEMAS["business_enquiry.v1"], body);
    return checked.ok ? { ok: true, lead: { ...checked.value, receivedAt: new Date(checked.value.receivedAt).toISOString() } } : checked;
}
function serviceValues(roles) {
    const out = new Set();
    for (const role of roles) {
        if (["loading-unloading", "warehouse", "forklift"].includes(role))
            out.add("LOADING_UNLOADING");
        else if (["housekeeping", "gardening"].includes(role))
            out.add("HOUSEKEEPING");
        else if (["factory-helpers", "packing", "machine-operators", "iti-trades", "maintenance", "fabrication-civil", "data-entry"].includes(role))
            out.add("FACTORY_LABOUR");
        else
            out.add("OTHER");
    }
    return [...out];
}
function crewSize(lead) {
    const stated = lead.headcount?.match(/\d+/)?.[0];
    if (stated)
        return Number(stated);
    const low = lead.headcountBand?.match(/^\d+/)?.[0];
    return low ? Number(low) : null;
}
function opportunityName(lead) {
    const who = lead.company ?? lead.name;
    const size = lead.headcount ?? lead.headcountBand;
    const what = lead.requestType === "compliance-help"
        ? "compliance help"
        : lead.requestType === "site-assessment"
            ? "site assessment"
            : lead.requestType === "callback"
                ? "call back"
                : "crew";
    return `${who} · ${size ? `${size} ` : ""}${what}`.slice(0, 200);
}
const isoDate = (v) => (v && /^\d{4}-\d{2}-\d{2}/.test(v) && !Number.isNaN(Date.parse(v)) ? v.slice(0, 10) : null);
async function recordLead(crm, lead) {
    const [existing] = await crm.find("opportunities", eq("caseId", lead.caseId));
    if (existing) {
        const personId = typeof existing.pointOfContactId === "string" ? existing.pointOfContactId : null;
        if (personId)
            await recordEnquiry(crm, lead, personId, existing.id);
        return { opportunityId: existing.id, created: false };
    }
    let companyId = null;
    if (lead.company) {
        const [company] = await crm.find("companies", eq("name", lead.company));
        companyId = company?.id ?? (await crm.create("companies", "Company", { name: lead.company })).id;
    }
    const notWorker = (people) => people.find((p) => p.personType !== "WORKER");
    const byPhone = notWorker(await crm.find("people", eq("phones.primaryPhoneNumber", phoneDigits(lead.phone))));
    const byEmail = byPhone || !lead.email ? undefined : notWorker(await crm.find("people", eq("emails.primaryEmail", lead.email)));
    const contact = byPhone ?? byEmail;
    let personId;
    if (contact) {
        personId = contact.id;
        const patch = {};
        if (!contact.personType)
            patch.personType = "CLIENT_CONTACT";
        if (companyId && !contact.companyId)
            patch.companyId = companyId;
        if (lead.jobTitle && !contact.jobTitle)
            patch.jobTitle = lead.jobTitle;
        if (Object.keys(patch).length)
            await crm.update("people", personId, patch);
    }
    else {
        personId = (await crm.create("people", "Person", {
            name: { firstName: lead.name, lastName: "" },
            phones: { primaryPhoneNumber: phoneDigits(lead.phone), primaryPhoneCountryCode: "IN", primaryPhoneCallingCode: "+91" },
            ...(lead.email ? { emails: { primaryEmail: lead.email, additionalEmails: [] } } : {}),
            ...(lead.jobTitle ? { jobTitle: lead.jobTitle } : {}),
            personType: "CLIENT_CONTACT",
            ...(companyId ? { companyId } : {}),
        })).id;
    }
    const opportunity = await crm.create("opportunities", "Opportunity", {
        name: opportunityName(lead),
        leadSource: lead.channel === "agent" ? "OTHER" : "WEBSITE_FORM",
        caseId: lead.caseId,
        crewSize: crewSize(lead),
        services: serviceValues(lead.services),
        siteLocation: lead.site ?? "",
        cluster: lead.cluster ? optionValue(lead.cluster) : null,
        startDate: isoDate(lead.targetStartDate),
        enquiry: lead.enquiry,
        pointOfContactId: personId,
        ...(companyId ? { companyId } : {}),
    });
    await recordEnquiry(crm, lead, personId, opportunity.id);
    return { opportunityId: opportunity.id, created: true };
}
async function recordEnquiry(crm, lead, personId, opportunityId) {
    const externalKey = `lead:${lead.caseId}`;
    if ((await crm.find("communications", eq("externalKey", externalKey))).length)
        return;
    await crm.create("communications", "Communication", {
        name: `Website enquiry ${lead.caseId}`,
        channel: "EMAIL",
        direction: "INBOUND",
        deliveryStatus: "DELIVERED",
        body: lead.enquiry,
        provider: lead.channel === "agent" ? "AI agent (/api/agent/contact)" : "Website form (/api/contact)",
        statusAt: lead.receivedAt,
        externalKey,
        personId,
        opportunityId,
    });
}
  return { checkLead, serviceValues, crewSize, opportunityName, recordLead };
})();

// integrations/windmill/talent/lib/notify-application.ts
const { TWENTY_APP_URL, CLUSTER_LABELS, roleLabel, areaLabel, clusterLabel, applicationEvent } = (() => {
const TWENTY_APP_URL = "https://crm.vayasyaseva.com";
const CLUSTER_LABELS = {
    haridwar: "Haridwar",
    uttarakhand: "Uttarakhand",
    "delhi-ncr": "Delhi NCR",
    bengaluru: "Bengaluru",
    jalandhar: "Jalandhar",
    saharanpur: "Saharanpur",
    punjab: "Punjab",
    dehradun: "Dehradun",
    kapurthala: "Kapurthala",
    visakhapatnam: "Visakhapatnam",
    "andhra-pradesh": "Andhra Pradesh",
    hyderabad: "Hyderabad",
    telangana: "Telangana",
    other: "other area",
};
const LANGUAGE_LABELS = {
    en: "English",
    "en-IN": "English",
    hi: "Hindi",
    "hi-IN": "Hindi",
    hinglish: "Hinglish",
    "hi-Latn-IN": "Hinglish",
    "pa-IN": "Punjabi",
    "kn-IN": "Kannada",
};
const has = (table, key) => typeof key === "string" && Object.hasOwn(table, key);
const firstAnswer = (c, question) => {
    const value = c.answers?.[question];
    return Array.isArray(value) && typeof value[0] === "string" ? value[0] : null;
};
function roleLabel(c) {
    if (has(JOB_ROLES, c.role))
        return JOB_ROLES[c.role];
    const work = firstAnswer(c, "work");
    if (has(QUICK_ANSWERS.work, work))
        return QUICK_ANSWERS.work[work];
    return "any work";
}
function areaLabel(c) {
    const home = firstAnswer(c, "home");
    const place = home && homeLabel(home);
    if (place)
        return `lives in ${place}`;
    const area = firstAnswer(c, "area");
    return has(QUICK_ANSWERS.area, area) ? QUICK_ANSWERS.area[area] : null;
}
const clusterLabel = (cluster) => (cluster && has(CLUSTER_LABELS, cluster) ? CLUSTER_LABELS[cluster] : "no area");
function formLabel(c) {
    if (c.channel === "agent")
        return "AI agent";
    if (c.channel === "whatsapp")
        return "WhatsApp chat";
    if (c.answers && Object.keys(c.answers).length)
        return "quick form";
    if (c.source === "web" || c.source.startsWith("web_"))
        return "website form";
    return c.source;
}
function applicationEvent(c, personId) {
    const role = roleLabel(c);
    const cluster = clusterLabel(c.cluster);
    const area = areaLabel(c);
    const language = LANGUAGE_LABELS[c.person_locale ?? c.locale] ?? LANGUAGE_LABELS[c.locale] ?? c.locale;
    const name = (c.applicant_name ?? c.person_name ?? "").trim();
    return {
        source: "talent",
        type: "application.received",
        severity: "info",
        dedupeKey: `application:${c.ref}`,
        title: `New job application: ${role}, ${cluster}`,
        summary: [c.ref, role, area, cluster, formLabel(c), language].filter(Boolean).join(" · "),
        link: { label: "View in Twenty", url: `${TWENTY_APP_URL}/object/person/${encodeURIComponent(personId)}` },
        pii: { ...(name ? { name } : {}), phone: c.phone },
    };
}
  return { TWENTY_APP_URL, CLUSTER_LABELS, roleLabel, areaLabel, clusterLabel, applicationEvent };
})();

// integrations/windmill/leads/lib/lead-notify.ts
const { WINDMILL_APP_URL, isQualified, crewSummary, leadReceivedEvent, leadForwardFailedEvent, leadEmailFailedEvent } = (() => {
const WINDMILL_APP_URL = "https://windmill.vayasyaseva.com";
function isQualified(lead) {
    const header = lead.enquiry.split(/\n\s*\n/)[0] ?? "";
    return /^Flags: (?:.*; )?qualified\b/m.test(header);
}
const SERVICE_WORDS = {
    "loading-unloading": "loaders",
    warehouse: "warehouse staff",
    forklift: "forklift operators",
    housekeeping: "housekeeping",
    gardening: "gardeners",
    "factory-helpers": "factory helpers",
    packing: "packers",
    "machine-operators": "machine operators",
    "iti-trades": "ITI trades",
    maintenance: "maintenance staff",
    "fabrication-civil": "fabrication and civil",
    "data-entry": "data entry",
};
function crewSummary(lead) {
    if (lead.requestType === "compliance-help")
        return `compliance help${lead.cluster ? `, ${clusterLabel(lead.cluster)}` : ""}`;
    const size = /^[\d+\s-]{1,12}$/.test(lead.headcountBand ?? "") ? lead.headcountBand : /^\d{1,5}$/.test(lead.headcount?.trim() ?? "") ? lead.headcount.trim() : null;
    const first = lead.services[0];
    const what = first ? (SERVICE_WORDS[first] ?? "workers") + (lead.services.length > 1 ? ` +${lead.services.length - 1}` : "") : "workers";
    const kind = lead.requestType === "site-assessment" ? "site assessment: " : lead.requestType === "callback" ? "call back: " : "";
    return `${kind}${size ? `${size} ` : ""}${what}${lead.cluster ? `, ${clusterLabel(lead.cluster)}` : ""}`;
}
const requestWord = (lead) => lead.requestType === "compliance-help" ? "compliance help request" : lead.requestType === "callback" ? "call back request" : "crew request";
function leadReceivedEvent(lead, opportunityId) {
    const qualified = isQualified(lead);
    const from = lead.channel === "agent" ? "AI agent" : (lead.sourcePath ?? "/contact");
    return {
        source: "leads",
        type: "lead.received",
        severity: qualified ? "notice" : "info",
        dedupeKey: `lead:${lead.caseId}`,
        title: `New ${requestWord(lead)}${qualified ? " (qualified)" : ""}: ${crewSummary(lead)}`,
        summary: `${lead.caseId} · from ${from}`,
        link: { label: "View in Twenty", url: `${TWENTY_APP_URL}/object/opportunity/${encodeURIComponent(opportunityId)}` },
        pii: { name: lead.name, ...(lead.company ? { company: lead.company } : {}), phone: lead.phone },
    };
}
const errorKind = (error) => error?.match(/HTTP \d{3}/)?.[0] ?? (error ? "an error" : "no answer");
function leadForwardFailedEvent(caseId, attempts, error) {
    return {
        source: "leads",
        type: "lead.forward_failed",
        severity: "warning",
        dedupeKey: `lead-dead:${caseId}`,
        title: `Lead not filed in Twenty: ${caseId}`,
        summary: `${caseId} stopped after ${attempts} attempts (last: ${errorKind(error)}). It is safe in the lead inbox; fix the cause, then reset its delivery (OPERATIONS.md, lead inbox).`,
        link: { label: "Windmill runs", url: `${WINDMILL_APP_URL}/runs/f/leads/sync_crm?workspace=vspl` },
    };
}
function leadEmailFailedEvent(caseId, attempts, error) {
    return {
        source: "leads",
        type: "lead.email_failed",
        severity: "warning",
        dedupeKey: `lead-email:${caseId}`,
        title: `Enquiry email not sent: ${caseId}`,
        summary: `The shared inbox email for ${caseId} stopped after ${attempts} attempts (last: ${errorKind(error)}). The lead is in the lead inbox and Twenty; check Resend, then reset its staff_mail delivery (OPERATIONS.md, lead inbox).`,
        link: { label: "Windmill runs", url: `${WINDMILL_APP_URL}/runs/f/leads/sync_crm?workspace=vspl` },
    };
}
  return { WINDMILL_APP_URL, isQualified, crewSummary, leadReceivedEvent, leadForwardFailedEvent, leadEmailFailedEvent };
})();

// integrations/windmill/leads/lib/sql.ts
const { LEADS_SAVE, LEADS_SYNC_LOCK, LEADS_RECOVER_STUCK, LEADS_CLAIM, LEADS_FINISH, LEAD_MAIL_CLAIM, LEAD_MAIL_FINISH, CALL_SAVE, CALLS_RECOVER_STUCK, CALLS_CLAIM, CALLS_FINISH, CALL_MESSAGE_PLAN, CALL_MESSAGES_RECOVER, CALL_MESSAGES_TOO_LATE, CALL_MESSAGE_CLAIM, CALL_MESSAGE_SENT, CALL_REPORTS_DUE, CALL_REPORT_CHECKED, CALL_REPORT_SAVE, CALL_MESSAGES_CRM_DUE, CALL_MESSAGE_CRM_DONE, CALL_MESSAGES_CLEAR, CALL_MESSAGES_FORGET, CALL_REPLY_SAVE, CALL_REPLIES_DUE, CALL_REPLY_DONE, CALL_REPLY_FAILED, LEADS_SYNC_UNLOCK, LEADS_ERASURE_RECOVER, LEADS_ERASURE_CLAIM, LEADS_ERASURE_DONE, LEADS_ERASURE_FAIL } = (() => {
const LEADS_SAVE = `
WITH l AS (
  INSERT INTO leads (case_id, type, channel, payload, idempotency_key, received_at)
  VALUES ($1, $2, $3, $4::jsonb, $5, $6::timestamptz)
  ON CONFLICT (case_id) DO NOTHING
  RETURNING id
), d AS (
  INSERT INTO deliveries (lead_id, target) SELECT l.id, t.target FROM l, unnest($7::text[]) AS t(target) RETURNING 1
)
SELECT (SELECT id FROM l) AS lead_id, (SELECT count(*) FROM d) AS deliveries;`;
const LEADS_SYNC_LOCK = `SELECT pg_try_advisory_lock(hashtext('leads:sync_crm')) AS locked;`;
const LEADS_RECOVER_STUCK = `
UPDATE deliveries
SET status = CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), next_attempt_at = now(), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '15 minutes'
RETURNING lead_id;`;
const LEADS_CLAIM = `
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
const LEADS_FINISH = `
UPDATE deliveries
SET status = CASE WHEN $2 = 'retry' THEN (CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END) ELSE $2 END,
    next_attempt_at = CASE WHEN $2 = 'retry' THEN now() + make_interval(secs => $4::int) ELSE next_attempt_at END,
    last_error = $3, result = coalesce($5::jsonb, result),
    done_at = CASE WHEN $2 = 'done' THEN now() ELSE done_at END, updated_at = now()
WHERE lead_id = $1::uuid AND target = 'crm' AND status = 'running'
RETURNING status;`;
const LEAD_MAIL_CLAIM = `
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
const LEAD_MAIL_FINISH = `
UPDATE deliveries
SET status = CASE WHEN $3 = 'retry' THEN (CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END) ELSE $3 END,
    next_attempt_at = CASE WHEN $3 = 'retry' THEN now() + make_interval(secs => $5::int) ELSE next_attempt_at END,
    last_error = $4, done_at = CASE WHEN $3 = 'done' THEN now() ELSE done_at END, updated_at = now()
WHERE lead_id = $1::uuid AND target = $2 AND status = 'running'
RETURNING status;`;
const CALL_SAVE = `
INSERT INTO phone_calls (call_id, payload) VALUES ($1, $2::jsonb)
ON CONFLICT (call_id) DO NOTHING RETURNING id;`;
const CALLS_RECOVER_STUCK = `
UPDATE phone_calls
SET status = CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), next_attempt_at = now(), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '15 minutes'
RETURNING id;`;
const CALLS_CLAIM = `
UPDATE phone_calls SET status = 'running', attempts = attempts + 1, updated_at = now()
WHERE id = (
  SELECT id FROM phone_calls WHERE status = 'pending' AND next_attempt_at <= now()
  ORDER BY next_attempt_at, created_at LIMIT 1 FOR UPDATE SKIP LOCKED)
RETURNING id, attempts, payload;`;
const CALLS_FINISH = `
UPDATE phone_calls
SET status = CASE WHEN $2 = 'done' THEN 'done' WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    payload = CASE WHEN $2 = 'done' THEN NULL ELSE payload END,
    next_attempt_at = CASE WHEN $2 = 'done' THEN next_attempt_at ELSE now() + make_interval(secs => $4::int) END,
    last_error = $3, done_at = CASE WHEN $2 = 'done' THEN now() END, updated_at = now()
WHERE id = $1::uuid AND status = 'running'
RETURNING status;`;
const CALL_MESSAGE_PLAN = `
INSERT INTO call_messages (call_id, kind, phone, locale, variables)
SELECT $1, $2, $3, $4, $5::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM call_messages m
  WHERE m.phone = $3 AND m.kind = $2 AND m.variables = $5::jsonb
    AND m.status IN ('pending', 'sending', 'accepted') AND m.created_at > now() - interval '1 day')
ON CONFLICT (call_id) DO NOTHING RETURNING id;`;
const CALL_MESSAGES_RECOVER = `
UPDATE call_messages
SET status = 'unknown', error = 'Interrupted while sending: it may or may not have gone', updated_at = now()
WHERE status = 'sending' AND updated_at < now() - interval '5 minutes';`;
const CALL_MESSAGES_TOO_LATE = `
UPDATE call_messages
SET status = 'skipped', error = 'Not sent within two hours of the call', updated_at = now()
WHERE status = 'pending' AND created_at < now() - interval '2 hours';`;
const CALL_MESSAGE_CLAIM = `
UPDATE call_messages SET status = 'sending', updated_at = now()
WHERE id = (SELECT id FROM call_messages WHERE status = 'pending' ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED)
RETURNING id, kind, phone, locale, variables;`;
const CALL_MESSAGE_SENT = `
UPDATE call_messages
SET status = $2, request_id = $3, error = $4, template_id = $5::int,
    sent_at = CASE WHEN $2 = 'accepted' THEN now() END, updated_at = now()
WHERE id = $1::uuid AND status = 'sending';`;
const CALL_REPORTS_DUE = `
SELECT id, request_id FROM call_messages
WHERE status = 'accepted' AND request_id IS NOT NULL
  AND (delivery IS NULL OR delivery IN ('pending', 'delivered'))
  AND sent_at > now() - interval '2 days'
  AND (checked_at IS NULL
       OR (sent_at > now() - interval '30 minutes' AND checked_at < now() - interval '50 seconds')
       OR checked_at < now() - interval '15 minutes')
ORDER BY checked_at NULLS FIRST, sent_at LIMIT $1;`;
const CALL_REPORT_CHECKED = `UPDATE call_messages SET checked_at = now() WHERE id = $1::uuid;`;
const CALL_REPORT_SAVE = `
UPDATE call_messages SET delivery = $2, delivery_detail = $3, checked_at = now(), updated_at = now()
WHERE id = $1::uuid AND status = 'accepted' AND delivery IS DISTINCT FROM 'read'
  AND (delivery IS DISTINCT FROM 'delivered' OR $2 = 'read');`;
const CALL_MESSAGE_STATE = `
CASE WHEN m.replied_at IS NOT NULL THEN 'REPLIED'
     WHEN m.status = 'skipped' THEN 'NOT_SENT'
     WHEN m.status = 'failed' OR m.delivery = 'failed' THEN 'FAILED'
     WHEN m.status = 'accepted' AND m.delivery = 'read' THEN 'READ'
     WHEN m.status = 'accepted' AND m.delivery = 'delivered' THEN 'DELIVERED'
     ELSE 'SENT' END`;
const CALL_MESSAGES_CRM_DUE = `
SELECT m.id, m.call_id, m.kind, m.locale, m.variables, m.status, m.request_id, m.error, m.delivery, m.delivery_detail,
       m.sent_at, m.updated_at, ${CALL_MESSAGE_STATE} AS state
FROM call_messages m JOIN phone_calls c ON c.call_id = m.call_id AND c.status = 'done'
WHERE m.status NOT IN ('pending', 'sending') AND m.crm_state IS DISTINCT FROM ${CALL_MESSAGE_STATE}
ORDER BY m.updated_at LIMIT $1;`;
const CALL_MESSAGE_CRM_DONE = `UPDATE call_messages m SET crm_state = $2 WHERE m.id = $1::uuid;`;
const CALL_MESSAGES_CLEAR = `
UPDATE call_messages SET variables = NULL
WHERE variables IS NOT NULL AND crm_state IS NOT NULL AND created_at < now() - interval '3 days';`;
const CALL_MESSAGES_FORGET = `
DELETE FROM call_messages WHERE created_at < now() - interval '14 days' AND status NOT IN ('pending', 'sending');`;
const CALL_REPLY_SAVE = `
INSERT INTO call_replies (key, message_id, message_type, body)
SELECT $2, m.id, $3, $4 FROM call_messages m
WHERE m.phone = $1 AND m.status = 'accepted' AND m.sent_at > now() - interval '7 days'
ORDER BY m.sent_at DESC LIMIT 1
ON CONFLICT (key) DO NOTHING RETURNING key;`;
const CALL_REPLIES_DUE = `
SELECT r.key, r.message_type, r.body, r.received_at, m.id AS message_id, m.call_id, m.kind, m.phone
FROM call_replies r JOIN call_messages m ON m.id = r.message_id JOIN phone_calls c ON c.call_id = m.call_id AND c.status = 'done'
WHERE r.status = 'pending' ORDER BY r.received_at LIMIT $1;`;
const CALL_REPLY_DONE = `
WITH done AS (
  UPDATE call_replies SET status = 'done', body = NULL, last_error = NULL WHERE key = $1 RETURNING message_id, received_at
)
UPDATE call_messages m SET replied_at = coalesce(m.replied_at, done.received_at), updated_at = now() FROM done WHERE m.id = done.message_id;`;
const CALL_REPLY_FAILED = `
UPDATE call_replies
SET attempts = attempts + 1, last_error = $2,
    status = CASE WHEN attempts + 1 >= 8 THEN 'failed' ELSE status END,
    body = CASE WHEN attempts + 1 >= 8 THEN NULL ELSE body END
WHERE key = $1;`;
const LEADS_SYNC_UNLOCK = `SELECT pg_advisory_unlock(hashtext('leads:sync_crm')) AS unlocked;`;
const LEADS_ERASURE_RECOVER = `
UPDATE erasure_requests
SET status = CASE WHEN attempts >= 3 THEN 'failed' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again'), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '1 hour'
RETURNING id;`;
const LEADS_ERASURE_CLAIM = `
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
const LEADS_ERASURE_DONE = `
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
const LEADS_ERASURE_FAIL = `
UPDATE erasure_requests
SET status = CASE WHEN attempts >= 3 THEN 'failed' ELSE 'pending' END, last_error = $2, updated_at = now()
WHERE id = $1::uuid AND status = 'running';`;
  return { LEADS_SAVE, LEADS_SYNC_LOCK, LEADS_RECOVER_STUCK, LEADS_CLAIM, LEADS_FINISH, LEAD_MAIL_CLAIM, LEAD_MAIL_FINISH, CALL_SAVE, CALLS_RECOVER_STUCK, CALLS_CLAIM, CALLS_FINISH, CALL_MESSAGE_PLAN, CALL_MESSAGES_RECOVER, CALL_MESSAGES_TOO_LATE, CALL_MESSAGE_CLAIM, CALL_MESSAGE_SENT, CALL_REPORTS_DUE, CALL_REPORT_CHECKED, CALL_REPORT_SAVE, CALL_MESSAGES_CRM_DUE, CALL_MESSAGE_CRM_DONE, CALL_MESSAGES_CLEAR, CALL_MESSAGES_FORGET, CALL_REPLY_SAVE, CALL_REPLIES_DUE, CALL_REPLY_DONE, CALL_REPLY_FAILED, LEADS_SYNC_UNLOCK, LEADS_ERASURE_RECOVER, LEADS_ERASURE_CLAIM, LEADS_ERASURE_DONE, LEADS_ERASURE_FAIL };
})();

// integrations/windmill/leads/lib/run-leads.ts
const { leadTargets, saveLead, LEADS_BATCH, leadBackoffSeconds, runLeadsSync } = (() => {
function leadTargets(lead) {
    return ["crm", ...(lead.mail ? ["staff_mail"] : []), ...(lead.mail?.buyer && lead.email ? ["buyer_mail"] : [])];
}
async function saveLead(query, lead, idempotencyKey = null) {
    const type = lead.requestType === "compliance-help" ? "compliance_help.v1" : "business_enquiry.v1";
    const [row] = await query(LEADS_SAVE, [
        lead.caseId,
        type,
        lead.channel,
        JSON.stringify(lead),
        idempotencyKey,
        lead.receivedAt,
        leadTargets(lead),
    ]);
    return { leadId: row?.lead_id ?? null, created: Boolean(row?.lead_id) };
}
const LEADS_BATCH = 5;
const leadBackoffSeconds = (attempts) => Math.min(60 * 2 ** Math.max(0, attempts - 1), 3600);
async function runLeadsSync(deps, options = {}) {
    const log = deps.log ?? ((m) => console.error(m));
    const result = { recovered: 0, done: 0, retried: 0, dead: 0 };
    const [lock] = await deps.query(LEADS_SYNC_LOCK);
    if (!lock?.locked)
        return { ...result, skipped: "another sync is running" };
    result.recovered = (await deps.query(LEADS_RECOVER_STUCK)).length;
    const batch = options.leadId ? 1 : (options.batch ?? LEADS_BATCH);
    for (let n = 0; n < batch; n++) {
        const [claim] = await deps.query(LEADS_CLAIM, [options.leadId ?? null]);
        if (!claim)
            break;
        let outcome = "done";
        let error = null;
        let written = null;
        try {
            written = await recordLead(deps.crm, claim.payload);
        }
        catch (err) {
            outcome = "retry";
            error = (err instanceof Error ? err.message : "unknown error").slice(0, 500);
        }
        const [finished] = await deps.query(LEADS_FINISH, [
            claim.lead_id,
            outcome,
            error,
            leadBackoffSeconds(claim.attempts),
            written === null ? null : JSON.stringify(written),
        ]);
        if (finished?.status === "done")
            result.done++;
        else if (finished?.status === "dead")
            result.dead++;
        else
            result.retried++;
        if (deps.notify && written)
            await deps.notify(leadReceivedEvent(claim.payload, written.opportunityId));
        if (deps.notify && finished?.status === "dead")
            await deps.notify(leadForwardFailedEvent(claim.case_id, claim.attempts, error));
        if (error && /HTTP 429/.test(error)) {
            result.rateLimited = true;
            break;
        }
        if (error)
            log(`lead ${claim.case_id} not in Twenty yet: ${error}`);
    }
    return result;
}
  return { leadTargets, saveLead, LEADS_BATCH, leadBackoffSeconds, runLeadsSync };
})();

// integrations/windmill/talent/lib/response.ts
const { respond, accepted, forbidden, invalid, failed } = (() => {
function respond(status, body) {
    return { wm_status_code: status, result: body };
}
const accepted = (ref) => respond(202, { ok: true, ref });
const forbidden = () => respond(403, { ok: false, error: "Forbidden" });
const invalid = (errors) => respond(400, { ok: false, error: `Invalid submission: ${errors.join(", ")}` });
const failed = () => respond(500, { ok: false, error: "Internal error" });
  return { respond, accepted, forbidden, invalid, failed };
})();

// integrations/windmill/leads/lib/alerts-sql.ts
const { ALERTS_PURGE_PENDING, ALERTS_BY_EMAIL, ALERTS_UPSERT, ALERTS_MAILED, ALERTS_CONFIRM, ALERTS_UNSUBSCRIBE, ALERTS_DUE, ALERTS_SENT, ALERTS_COUNTS } = (() => {
const ALERTS_PURGE_PENDING = `DELETE FROM alert_subscribers WHERE status = 'pending' AND created_at < now() - interval '7 days' RETURNING id;`;
const ALERTS_BY_EMAIL = `SELECT id, status, states, token, last_mail_at FROM alert_subscribers WHERE email = $1;`;
const ALERTS_UPSERT = `
INSERT INTO alert_subscribers AS s (email, states, token, source_path, notice_version, ref)
VALUES ($1, ARRAY(SELECT jsonb_array_elements_text($2::jsonb) ORDER BY 1), $3, $4, $5, $6)
ON CONFLICT (email) DO UPDATE
  SET states = ARRAY(SELECT DISTINCT e FROM unnest(s.states || EXCLUDED.states) AS e ORDER BY 1),
      notice_version = EXCLUDED.notice_version,
      updated_at = now()
RETURNING s.id, s.status, s.states, s.token, s.last_mail_at;`;
const ALERTS_MAILED = `UPDATE alert_subscribers SET last_mail_at = $2::timestamptz WHERE id = $1;`;
const ALERTS_CONFIRM = `
WITH before AS (
  SELECT id, confirmed_at IS NULL AS first_time FROM alert_subscribers WHERE token = $1 FOR UPDATE
)
UPDATE alert_subscribers s SET status = 'confirmed', confirmed_at = coalesce(s.confirmed_at, now()), updated_at = now()
FROM before WHERE s.id = before.id
RETURNING s.id, s.states, before.first_time;`;
const ALERTS_UNSUBSCRIBE = `DELETE FROM alert_subscribers WHERE token = $1 RETURNING states;`;
const ALERTS_DUE = `
SELECT s.id, s.email, s.token
FROM alert_subscribers s
WHERE s.status = 'confirmed' AND $1 = ANY (s.states)
  AND NOT EXISTS (SELECT 1 FROM alert_sends x WHERE x.subscriber_id = s.id AND x.state = $1 AND x.revision = $2)
ORDER BY s.confirmed_at, s.id
LIMIT $3;`;
const ALERTS_SENT = `INSERT INTO alert_sends (subscriber_id, state, revision) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING;`;
const ALERTS_COUNTS = `
SELECT e AS state, count(*)::int AS subscribers
FROM alert_subscribers s, unnest(s.states) AS e
WHERE s.status = 'confirmed'
GROUP BY e ORDER BY e;`;
  return { ALERTS_PURGE_PENDING, ALERTS_BY_EMAIL, ALERTS_UPSERT, ALERTS_MAILED, ALERTS_CONFIRM, ALERTS_UNSUBSCRIBE, ALERTS_DUE, ALERTS_SENT, ALERTS_COUNTS };
})();

// integrations/windmill/leads/lib/run-alerts.ts
const { ALERT_MAIL_GAP_MS, runAlertAction, ALERT_SEND_PAUSE_MS, runAlertSend } = (() => {
const ALERT_MAIL_GAP_MS = 10 * 60_000;
async function runAlertAction(payload, deps) {
    if (payload.action === "confirm") {
        const [row] = await deps.query(ALERTS_CONFIRM, [payload.token]);
        if (!row)
            return respond(404, { ok: false, error: "unknown_token" });
        if (row.first_time && deps.notify) {
            await deps.notify({
                source: "leads",
                type: "alert.subscribed",
                severity: "info",
                dedupeKey: `alert-subscriber:${row.id}`,
                title: `New rate alert subscriber: ${alertStateList(row.states)}`.slice(0, 80),
                summary: `${payload.ref} · confirmed their address for minimum wage alerts`,
            });
        }
        return respond(200, { ok: true, states: row.states });
    }
    if (payload.action === "unsubscribe") {
        const [row] = await deps.query(ALERTS_UNSUBSCRIBE, [payload.token]);
        return row ? respond(200, { ok: true, states: row.states }) : respond(404, { ok: false, error: "unknown_token" });
    }
    await deps.query(ALERTS_PURGE_PENDING);
    const token = (deps.newToken ?? (() => randomBytes(32).toString("base64url")))();
    const [row] = await deps.query(ALERTS_UPSERT, [
        payload.email,
        JSON.stringify(payload.states),
        token,
        payload.sourcePath,
        payload.noticeVersion,
        payload.ref,
    ]);
    const now = (deps.now ?? (() => new Date()))().getTime();
    const lastMail = row.last_mail_at ? new Date(row.last_mail_at).getTime() : null;
    if (lastMail !== null && now - lastMail < ALERT_MAIL_GAP_MS)
        return respond(202, { ok: true });
    const email = row.status === "confirmed" ? alertUpdatedEmail(payload.email, row.states, row.token) : alertConfirmEmail(payload.email, row.states, row.token);
    const sent = await deps.mail.send(email, `alert-${row.status}:${payload.ref}`);
    if (!sent.ok) {
        console.error("rate alert email not sent:", payload.ref, sent.error?.match(/HTTP \d{3}|not configured/)?.[0] ?? "error");
        return respond(sent.retryable ? 502 : 503, { ok: false, error: "email_not_sent" });
    }
    await deps.query(ALERTS_MAILED, [row.id, new Date(now).toISOString()]);
    return respond(202, { ok: true });
}
const ALERT_SEND_PAUSE_MS = 600;
async function runAlertSend(args, deps) {
    const pause = deps.pause ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
    const counts = await deps.query(ALERTS_COUNTS);
    const due = await deps.query(ALERTS_DUE, [args.state, args.revision, args.limit ?? 500]);
    const result = {
        state: args.state,
        revision: args.revision,
        dryRun: Boolean(args.dryRun),
        due: due.length,
        sent: 0,
        failed: 0,
        subscribers: Object.fromEntries(counts.map((c) => [c.state, c.subscribers])),
    };
    if (args.dryRun)
        return result;
    for (const [index, subscriber] of due.entries()) {
        if (index > 0)
            await pause(ALERT_SEND_PAUSE_MS);
        const sent = await deps.mail.send(alertRatesEmail(subscriber.email, args, subscriber.token), `alert-rates:${subscriber.id}:${args.state}:${args.revision}`);
        if (sent.ok) {
            await deps.query(ALERTS_SENT, [subscriber.id, args.state, args.revision]);
            result.sent++;
        }
        else {
            result.failed++;
            console.error("rate alert not sent to one subscriber:", sent.error?.match(/HTTP \d{3}|not configured/)?.[0] ?? "error");
            if (!sent.retryable)
                break;
        }
    }
    return result;
}
  return { ALERT_MAIL_GAP_MS, runAlertAction, ALERT_SEND_PAUSE_MS, runAlertSend };
})();

// integrations/windmill/talent/lib/sql.ts
const { RETENTION_MONTHS, SAVE_SUBMISSION, CLAIM_ACKNOWLEDGEMENT, CLAIM_ACKNOWLEDGEMENT_FOR, RECOVER_INTERRUPTED_SENDS, SAVE_ACKNOWLEDGEMENT_RESULT, GET_ACKNOWLEDGEMENT, SKIP_WHATSAPP, CLAIM_WHATSAPP_ACK, SAVE_WHATSAPP_RESULT, RECOVER_WHATSAPP_SEND, SAVE_WHATSAPP_REPORT, SKIP_SMS, QUEUE_EXPIRED_AND_RECOVER, CLAIM_ERASURE, DELETE_ROWS, schemaStatements, CRM_SYNC_LOCK, SYNC_CANDIDATES, RECORD_CRM_SYNC, SAVE_DELIVERY_REPORT, DELIVERY_CHECK_DUE, MARK_DELIVERY_CHECKED, DISPATCH_LOCK, RECOVER_STUCK_DISPATCH, CLAIM_DELIVERY, FINISH_DELIVERY, LEGACY_STATUS, SYNC_CANDIDATE_FOR, ERASURE_DISPATCH_LOCK, ERASURE_DISPATCH_UNLOCK, FILES_SUBMISSION, FILES_FOR, SAVE_FILE_ID, SETTLE_FILE, FILE_ERROR, CLEAR_FILE_ID } = (() => {
const RETENTION_MONTHS = 12;
const SAVE_SUBMISSION = `
WITH s AS (
  INSERT INTO submissions (ref, source, locale, phone, consent_version, consented_at, adult, text, role, hub, channel, agent_name, form, applicant_name, answers, cluster, page_cluster, page_path)
  VALUES ($1, $2, $3, $4, $5, $6::timestamptz, true, $7, $9, $10, $11, $12, $13, $14, $15::jsonb, $16, $17, $18)
  ON CONFLICT (ref) DO NOTHING
  RETURNING id
), ack AS (
  INSERT INTO sms_acknowledgements (submission_id)
  SELECT id FROM s
  RETURNING 1
), person AS (
  -- The worker list (PLAN §8.2): an application is the person reaching us,
  -- so it renews last_contact_at. Lists merge; the newest name and language win.
  INSERT INTO people (phone, name, clusters, home_area, roles, locale, consent_version, last_applied_at, last_contact_at)
  SELECT $4, $14,
         CASE WHEN $16::text IS NULL THEN '{}'::text[] ELSE ARRAY[$16::text] END,
         -- Where they live: the exact place when they picked one (answers.home), else the area answer.
         coalesce($15::jsonb #>> '{home,0}', $15::jsonb #>> '{area,0}'),
         ARRAY(SELECT DISTINCT r FROM unnest(array_remove(ARRAY[$9::text], NULL) || ARRAY(SELECT jsonb_array_elements_text(coalesce($15::jsonb -> 'work', '[]'::jsonb)))) AS r),
         $3, $5, now(), now()
  FROM s
  ON CONFLICT (phone) DO UPDATE SET
    name = coalesce(EXCLUDED.name, people.name),
    clusters = ARRAY(SELECT DISTINCT c FROM unnest(people.clusters || EXCLUDED.clusters) AS c),
    home_area = coalesce(EXCLUDED.home_area, people.home_area),
    roles = ARRAY(SELECT DISTINCT r FROM unnest(people.roles || EXCLUDED.roles) AS r),
    locale = EXCLUDED.locale,
    consent_version = EXCLUDED.consent_version,
    status = CASE WHEN people.status = 'do-not-contact' THEN 'active' ELSE people.status END,
    last_applied_at = now(),
    last_contact_at = now(),
    updated_at = now()
  RETURNING 1
), a AS (
  INSERT INTO attachments (submission_id, position, kind, r2_key, mime, size_bytes, original_name, transcript_status)
  SELECT s.id, (x->>'position')::int, x->>'kind', x->>'key', x->>'mime', (x->>'size')::int, x->>'name',
         CASE WHEN x->>'kind' = 'audio' THEN 'pending' ELSE 'none' END
  FROM s, jsonb_array_elements($8::jsonb) AS x
  RETURNING 1
)
SELECT (SELECT id FROM s) AS submission_id, (SELECT count(*) FROM a) AS attachments, (SELECT count(*) FROM ack) AS acknowledgements, (SELECT count(*) FROM person) AS people;`;
const claimAcknowledgement = (filter) => `
WITH candidate AS (
  SELECT a.submission_id FROM sms_acknowledgements a
  JOIN submissions s ON s.id = a.submission_id
  WHERE a.status = 'pending' AND a.next_attempt_at <= now() AND a.attempts < 3 AND ${filter}
  ORDER BY a.created_at LIMIT 1 FOR UPDATE OF a SKIP LOCKED
), claimed AS (
  UPDATE sms_acknowledgements a SET status = 'sending', attempts = attempts + 1, updated_at = now()
  FROM candidate c WHERE a.submission_id = c.submission_id RETURNING a.*
)
SELECT c.submission_id, c.attempts, s.ref, s.phone FROM claimed c
JOIN submissions s ON s.id = c.submission_id;`;
const CLAIM_ACKNOWLEDGEMENT = claimAcknowledgement("true");
const CLAIM_ACKNOWLEDGEMENT_FOR = claimAcknowledgement("s.id = $1::uuid");
const RECOVER_INTERRUPTED_SENDS = `
UPDATE sms_acknowledgements SET status = 'unknown',
  last_error = 'Interrupted send; check Fast2SMS delivery history before retrying', updated_at = now()
WHERE status = 'sending' AND updated_at < now() - interval '5 minutes';`;
const SAVE_ACKNOWLEDGEMENT_RESULT = `
UPDATE sms_acknowledgements
SET status = $2, request_id = $3, last_error = $4,
    accepted_at = CASE WHEN $2 = 'accepted' THEN now() ELSE accepted_at END,
    next_attempt_at = now() + interval '1 minute', updated_at = now()
WHERE submission_id = $1::uuid AND status = 'sending'
RETURNING submission_id, status;`;
const GET_ACKNOWLEDGEMENT = `
SELECT a.status, a.wa_status, a.wa_request_id, a.wa_sent_at, a.wa_delivery, a.wa_updated_at, s.ref, s.phone, s.locale
FROM sms_acknowledgements a JOIN submissions s ON s.id = a.submission_id
WHERE a.submission_id = $1::uuid;`;
const SKIP_WHATSAPP = `
UPDATE sms_acknowledgements SET wa_status = 'skipped', wa_error = $2, wa_updated_at = now(), updated_at = now()
WHERE submission_id = $1::uuid AND wa_status IS NULL;`;
const CLAIM_WHATSAPP_ACK = `
UPDATE sms_acknowledgements SET wa_status = 'sending', wa_updated_at = now(), updated_at = now()
WHERE submission_id = $1::uuid AND wa_status IS NULL AND status = 'pending'
RETURNING submission_id;`;
const SAVE_WHATSAPP_RESULT = `
UPDATE sms_acknowledgements
SET wa_status = $2, wa_request_id = $3, wa_error = $4,
    wa_sent_at = CASE WHEN $2 = 'accepted' THEN now() ELSE wa_sent_at END,
    wa_updated_at = now(), updated_at = now()
WHERE submission_id = $1::uuid AND wa_status = 'sending';`;
const RECOVER_WHATSAPP_SEND = `
UPDATE sms_acknowledgements
SET wa_status = 'unknown', wa_error = 'Interrupted WhatsApp send; the SMS goes instead', wa_updated_at = now(), updated_at = now()
WHERE submission_id = $1::uuid AND wa_status = 'sending';`;
const SAVE_WHATSAPP_REPORT = `
UPDATE sms_acknowledgements
SET wa_delivery = $2, wa_detail = $3,
    wa_delivered_at = CASE WHEN $2 IN ('delivered', 'read') THEN coalesce(wa_delivered_at, $4::timestamptz, now()) ELSE wa_delivered_at END,
    wa_updated_at = now(), updated_at = now()
WHERE submission_id = $1::uuid AND wa_status = 'accepted'
  AND wa_delivery IS DISTINCT FROM 'read'
  AND (wa_delivery IS DISTINCT FROM 'delivered' OR $2 = 'read');`;
const SKIP_SMS = `
UPDATE sms_acknowledgements SET status = 'skipped', last_error = NULL, updated_at = now()
WHERE submission_id = $1::uuid AND status = 'pending';`;
const EXPIRED_PHONES = `
  SELECT p.phone FROM people p
  WHERE greatest(coalesce(p.last_contact_at, p.created_at), coalesce(p.last_confirmed_at, p.created_at)) < now() - interval '${RETENTION_MONTHS} months'
  UNION
  -- Submissions from before the people table, with no row of their own.
  SELECT s.phone FROM submissions s
  WHERE NOT EXISTS (SELECT 1 FROM people p WHERE p.phone = s.phone)
  GROUP BY s.phone HAVING max(s.created_at) < now() - interval '${RETENTION_MONTHS} months'`;
const QUEUE_EXPIRED_AND_RECOVER = `
WITH recovered AS (
  UPDATE erasure_requests
  SET status = CASE WHEN attempts >= 3 THEN 'failed' ELSE 'pending' END,
      last_error = coalesce(last_error, 'Interrupted; retried'), updated_at = now()
  WHERE status = 'running' AND updated_at < now() - interval '1 hour'
  RETURNING id
), expired AS (${EXPIRED_PHONES}
), withdrawn AS (
  -- Queued for retention, then applied or confirmed again: no longer due.
  DELETE FROM erasure_requests
  WHERE status = 'pending' AND reason = 'retention' AND phone NOT IN (SELECT phone FROM expired)
  RETURNING id
), queued AS (
  INSERT INTO erasure_requests (phone, reason)
  SELECT phone, 'retention' FROM expired
  ON CONFLICT (phone) WHERE status IN ('pending', 'running') DO NOTHING
  RETURNING id
)
SELECT (SELECT count(*) FROM recovered) AS recovered, (SELECT count(*) FROM queued) AS queued;`;
const CLAIM_ERASURE = `
WITH claimed AS (
  UPDATE erasure_requests e
  SET status = 'running', attempts = e.attempts + 1, last_error = NULL, updated_at = now()
  WHERE e.id = (
    SELECT id FROM erasure_requests
    WHERE status = 'pending' AND phone IS NOT NULL
      AND (reason = 'request' OR phone IN (${EXPIRED_PHONES}))
    ORDER BY reason = 'request' DESC, requested_at LIMIT 1 FOR UPDATE SKIP LOCKED)
  RETURNING e.id, e.phone, e.reason
)
SELECT c.id, c.phone, c.reason,
  coalesce((SELECT jsonb_agg(s.id) FROM submissions s WHERE s.phone = c.phone), '[]'::jsonb) AS submissions,
  coalesce((SELECT jsonb_agg(a.r2_key) FROM attachments a JOIN submissions s ON s.id = a.submission_id WHERE s.phone = c.phone), '[]'::jsonb) AS files
FROM claimed c;`;
const DELETE_ROWS = `
WITH gone AS (
  DELETE FROM submissions WHERE phone = $2 AND id = ANY($5::uuid[]) RETURNING id
), crew AS (
  DELETE FROM crew_messages WHERE phone = $2
    AND NOT EXISTS (SELECT 1 FROM submissions s WHERE s.phone = $2 AND s.id <> ALL($5::uuid[]))
  RETURNING 1
), person AS (
  DELETE FROM people WHERE phone = $2
    AND NOT EXISTS (SELECT 1 FROM submissions s WHERE s.phone = $2 AND s.id <> ALL($5::uuid[]))
  RETURNING 1
)
UPDATE erasure_requests
SET status = 'done', processed_at = now(), updated_at = now(),
    removed_submissions = (SELECT count(*) FROM gone), removed_files = $3::int,
    removed_crm_files = $4::int, phone = NULL, ref = NULL
WHERE id = $1::uuid AND status = 'running'
RETURNING id, status, removed_submissions;`;
const schemaStatements = (schema) => schema.replace(/^--.*\n/gm, "");
const CRM_SYNC_LOCK = `SELECT pg_try_advisory_lock(hashtext('talent:crm_sync')) AS locked;`;
const SYNC_CANDIDATES = `
SELECT s.id, s.ref, s.source, s.channel, s.locale, s.phone, s.consent_version, s.consented_at, s.text, s.role,
       s.cluster, s.answers, s.page_path, s.applicant_name, s.created_at,
       p.name AS person_name, p.clusters AS person_clusters, p.roles AS person_roles, p.home_area,
       p.locale AS person_locale, p.status AS person_status, p.last_applied_at, p.last_contact_at, p.last_confirmed_at,
       a.status AS ack_status, a.request_id, a.last_error AS ack_error, a.accepted_at, a.updated_at AS ack_updated_at,
       a.delivery_status, a.delivery_detail, a.delivered_at,
       a.wa_status, a.wa_request_id, a.wa_error, a.wa_sent_at, a.wa_delivery, a.wa_detail, a.wa_delivered_at, a.wa_updated_at,
       c.person_id, c.application_id, c.ack_status AS synced_ack_status, (c.submission_id IS NOT NULL) AS synced
FROM submissions s
LEFT JOIN people p ON p.phone = s.phone
LEFT JOIN sms_acknowledgements a ON a.submission_id = s.id
LEFT JOIN crm_sync c ON c.submission_id = s.id
WHERE c.submission_id IS NULL
   OR c.ack_status IS DISTINCT FROM nullif(concat_ws(':', a.status, a.delivery_status, a.wa_status, a.wa_delivery), '')
ORDER BY s.created_at
LIMIT $1;`;
const RECORD_CRM_SYNC = `
INSERT INTO crm_sync (submission_id, person_id, application_id, ack_status, synced_at)
VALUES ($1::uuid, $2::uuid, $3::uuid, $4, now())
ON CONFLICT (submission_id) DO UPDATE
SET person_id = EXCLUDED.person_id, application_id = EXCLUDED.application_id, ack_status = EXCLUDED.ack_status, synced_at = now();`;
const SAVE_DELIVERY_REPORT = `
UPDATE sms_acknowledgements
SET delivery_status = $2, delivery_detail = $3,
    delivered_at = CASE WHEN $2 = 'delivered' THEN coalesce($4::timestamptz, delivered_at, now()) ELSE delivered_at END,
    delivery_checked_at = now(), updated_at = now()
WHERE request_id = $1 AND status = 'accepted'
  AND (delivery_status IS DISTINCT FROM 'delivered' OR $2 = 'delivered')
RETURNING submission_id;`;
const DELIVERY_CHECK_DUE = `
SELECT submission_id, request_id
FROM sms_acknowledgements
WHERE status = 'accepted' AND request_id IS NOT NULL
  AND (delivery_status IS NULL OR delivery_status = 'pending')
  AND accepted_at < now() - interval '10 minutes'
  AND accepted_at > now() - interval '7 days'
  AND (delivery_checked_at IS NULL OR delivery_checked_at < now() - interval '1 hour')
ORDER BY accepted_at
LIMIT $1;`;
const MARK_DELIVERY_CHECKED = `UPDATE sms_acknowledgements SET delivery_checked_at = now() WHERE submission_id = $1::uuid;`;
const DISPATCH_LOCK = `SELECT pg_try_advisory_lock(hashtext('talent:dispatch')) AS locked;`;
const RECOVER_STUCK_DISPATCH = `
UPDATE deliveries
SET status = CASE WHEN target = 'sms' THEN 'unknown' WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END,
    last_error = coalesce(last_error, 'Interrupted; picked up again by the dispatcher'),
    next_attempt_at = now(), updated_at = now()
WHERE status = 'running' AND updated_at < now() - interval '15 minutes'
RETURNING submission_id, target, status;`;
const CLAIM_DELIVERY = `
WITH c AS (
  SELECT submission_id, target FROM deliveries d
  WHERE target = $1 AND status = 'pending' AND next_attempt_at <= now()
    AND ($2::uuid IS NULL OR submission_id = $2::uuid)
    AND ($1 <> 'files' OR EXISTS (
      SELECT 1 FROM crm_sync cs WHERE cs.submission_id = d.submission_id AND cs.application_id IS NOT NULL))
  ORDER BY next_attempt_at, created_at LIMIT 1 FOR UPDATE SKIP LOCKED
)
UPDATE deliveries d SET status = 'running', attempts = d.attempts + 1, updated_at = now()
FROM c WHERE d.submission_id = c.submission_id AND d.target = c.target
RETURNING d.submission_id, d.target, d.attempts, d.max_attempts;`;
const FINISH_DELIVERY = `
UPDATE deliveries
SET status = CASE WHEN $3 = 'retry' THEN (CASE WHEN attempts >= max_attempts THEN 'dead' ELSE 'pending' END)
                  WHEN $3 = 'wait' THEN 'pending' ELSE $3 END,
    attempts = CASE WHEN $3 = 'wait' THEN greatest(attempts - 1, 0) ELSE attempts END,
    next_attempt_at = CASE WHEN $3 IN ('retry', 'wait') THEN now() + make_interval(secs => $5::int) ELSE next_attempt_at END,
    last_error = $4,
    done_at = CASE WHEN $3 = 'done' THEN now() ELSE done_at END,
    updated_at = now()
WHERE submission_id = $1::uuid AND target = $2 AND status = 'running'
RETURNING status;`;
const LEGACY_STATUS = `
SELECT a.status AS sms, a.attempts AS sms_attempts, (c.submission_id IS NOT NULL) AS crm_synced
FROM submissions s
LEFT JOIN sms_acknowledgements a ON a.submission_id = s.id
LEFT JOIN crm_sync c ON c.submission_id = s.id
WHERE s.id = $1::uuid;`;
const SYNC_CANDIDATE_FOR = SYNC_CANDIDATES.replace(/WHERE c\.submission_id IS NULL\n {3}OR c\.ack_status IS DISTINCT FROM nullif\(concat_ws\(':', a\.status, a\.delivery_status, a\.wa_status, a\.wa_delivery\), ''\)\nORDER BY s\.created_at\nLIMIT \$1;/, "WHERE s.id = $1::uuid;");
if (SYNC_CANDIDATE_FOR === SYNC_CANDIDATES)
    throw new Error("SYNC_CANDIDATE_FOR: the WHERE clause was not replaced");
const ERASURE_DISPATCH_LOCK = DISPATCH_LOCK;
const ERASURE_DISPATCH_UNLOCK = `SELECT pg_advisory_unlock(hashtext('talent:dispatch')) AS unlocked;`;
const FILES_SUBMISSION = `
SELECT s.id, s.ref, c.application_id
FROM submissions s LEFT JOIN crm_sync c ON c.submission_id = s.id
WHERE s.id = $1::uuid;`;
const FILES_FOR = `
SELECT id, position, kind, r2_key, mime, size_bytes, twenty_file_id, twenty_attachment_id, crm_file_status
FROM attachments WHERE submission_id = $1::uuid ORDER BY position;`;
const SAVE_FILE_ID = `UPDATE attachments SET twenty_file_id = $2::uuid, crm_file_error = NULL, updated_at = now() WHERE id = $1::uuid;`;
const SETTLE_FILE = `
UPDATE attachments
SET crm_file_status = $2, twenty_attachment_id = coalesce($3::uuid, twenty_attachment_id),
    twenty_file_id = coalesce($4::uuid, twenty_file_id), crm_file_error = $5, crm_file_at = now(), updated_at = now()
WHERE id = $1::uuid;`;
const FILE_ERROR = `UPDATE attachments SET crm_file_error = $2, updated_at = now() WHERE id = $1::uuid;`;
const CLEAR_FILE_ID = `UPDATE attachments SET twenty_file_id = NULL, updated_at = now() WHERE id = $1::uuid;`;
  return { RETENTION_MONTHS, SAVE_SUBMISSION, CLAIM_ACKNOWLEDGEMENT, CLAIM_ACKNOWLEDGEMENT_FOR, RECOVER_INTERRUPTED_SENDS, SAVE_ACKNOWLEDGEMENT_RESULT, GET_ACKNOWLEDGEMENT, SKIP_WHATSAPP, CLAIM_WHATSAPP_ACK, SAVE_WHATSAPP_RESULT, RECOVER_WHATSAPP_SEND, SAVE_WHATSAPP_REPORT, SKIP_SMS, QUEUE_EXPIRED_AND_RECOVER, CLAIM_ERASURE, DELETE_ROWS, schemaStatements, CRM_SYNC_LOCK, SYNC_CANDIDATES, RECORD_CRM_SYNC, SAVE_DELIVERY_REPORT, DELIVERY_CHECK_DUE, MARK_DELIVERY_CHECKED, DISPATCH_LOCK, RECOVER_STUCK_DISPATCH, CLAIM_DELIVERY, FINISH_DELIVERY, LEGACY_STATUS, SYNC_CANDIDATE_FOR, ERASURE_DISPATCH_LOCK, ERASURE_DISPATCH_UNLOCK, FILES_SUBMISSION, FILES_FOR, SAVE_FILE_ID, SETTLE_FILE, FILE_ERROR, CLEAR_FILE_ID };
})();

// integrations/windmill/talent/lib/intake-payload.ts
const { checkSubmission, saveSubmissionParams } = (() => {
function checkSubmission(raw) {
    const checked = check(SCHEMAS["job_application.v1"], raw);
    if (!checked.ok)
        return checked;
    const p = checked.value;
    if (!p.attachments.every((a) => isAttachmentKeyFor(a.key, p.ref)))
        return { ok: false, errors: ["attachments"] };
    return {
        ok: true,
        value: {
            ref: p.ref,
            source: p.source,
            role: p.role,
            hub: p.hub,
            channel: p.channel,
            agentName: p.agentName?.trim() || null,
            form: p.form,
            applicantName: p.applicantName?.trim() || null,
            answers: p.answers,
            locale: p.locale ?? INTAKE_SOURCES[p.source],
            cluster: p.cluster,
            pageCluster: p.pageCluster,
            pagePath: p.pagePath,
            phone: p.phone,
            consentVersion: p.consent.version,
            consentedAt: new Date(p.consent.at).toISOString(),
            text: p.text?.trim() ? maskIds(p.text.trim()) : null,
            attachments: p.attachments.map((a, position) => ({ position, kind: a.kind, key: a.key, mime: a.mime, size: a.size, name: a.name })),
        },
    };
}
function saveSubmissionParams(s) {
    return [
        s.ref,
        s.source,
        s.locale,
        s.phone,
        s.consentVersion,
        s.consentedAt,
        s.text,
        JSON.stringify(s.attachments),
        s.role,
        s.hub,
        s.channel,
        s.agentName,
        s.form,
        s.applicantName,
        s.answers ? JSON.stringify(s.answers) : null,
        s.cluster,
        s.pageCluster,
        s.pagePath,
    ];
}
  return { checkSubmission, saveSubmissionParams };
})();

// integrations/windmill/talent/lib/run-intake.ts
const { runIntake } = (() => {
async function runIntake(authorized, body, deps) {
    if (!authorized)
        return forbidden();
    const checked = checkSubmission(body);
    if (!checked.ok)
        return invalid(checked.errors);
    const [saved] = await deps.query(SAVE_SUBMISSION, saveSubmissionParams(checked.value));
    if (saved?.submission_id) {
        try {
            await deps.startAcknowledgement(saved.submission_id);
        }
        catch {
        }
    }
    return accepted(checked.value.ref);
}
  return { runIntake };
})();

// integrations/windmill/platform/lib/run-submission.ts
const { runSubmission } = (() => {
async function runSubmission(authorized, body, deps) {
    if (!authorized)
        return forbidden();
    const envelope = check(SCHEMAS["envelope.v1"], body);
    if (!envelope.ok)
        return respond(400, { ok: false, error: `Invalid envelope: ${envelope.errors.join(", ")}` });
    const e = envelope.value;
    try {
        if (e.type === "job_application.v1") {
            if (e.id !== e.payload.ref)
                return respond(400, { ok: false, error: "Invalid envelope: id" });
            return await deps.talent((query) => runIntake(true, e.payload, { query, startAcknowledgement: deps.startDispatch }));
        }
        if (e.type === "rate_alert.v1") {
            if (e.id !== e.payload.ref)
                return respond(400, { ok: false, error: "Invalid envelope: id" });
            const alert = e.payload;
            const mail = await deps.alertMail();
            return await deps.leads((query) => runAlertAction(alert, { query, mail, notify: deps.notify }));
        }
        const lead = checkLead(e.payload);
        if (!lead.ok)
            return respond(400, { ok: false, error: `Invalid lead: ${lead.errors.join(", ")}` });
        if (e.id !== lead.lead.caseId)
            return respond(400, { ok: false, error: "Invalid envelope: id" });
        const saved = await deps.leads((query) => saveLead(query, lead.lead, e.idempotencyKey));
        if (saved.leadId)
            await deps.startLeadSync(saved.leadId).catch(() => { });
        return respond(202, { ok: true, caseId: lead.lead.caseId, created: saved.created });
    }
    catch (err) {
        console.error("submission failed:", e.type, e.id, err instanceof Error ? `${err.name}: ${err.message}` : "unknown error");
        return failed();
    }
}
  return { runSubmission };
})();

// packages/contracts/src/signing.ts
const { TIMESTAMP_HEADER, SIGNATURE_HEADER, SIGNATURE_SKEW_SECONDS, signRequest, checkSignature } = (() => {
const TIMESTAMP_HEADER = "x-vspl-timestamp";
const SIGNATURE_HEADER = "x-vspl-signature";
const SIGNATURE_SKEW_SECONDS = 5 * 60;
const mac = (secret, timestamp, body) => createHmac("sha256", secret).update(`v1:${timestamp}.${body}`).digest("base64url");
function signRequest(secret, body, nowSeconds = Math.floor(Date.now() / 1000)) {
    const timestamp = String(nowSeconds);
    return { [TIMESTAMP_HEADER]: timestamp, [SIGNATURE_HEADER]: `v1=${mac(secret, timestamp, body)}` };
}
function checkSignature(secret, headers, rawBody, nowSeconds = Math.floor(Date.now() / 1000)) {
    const lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
    const timestamp = lower[TIMESTAMP_HEADER];
    const signature = lower[SIGNATURE_HEADER];
    if (!secret || !timestamp || !signature || !/^\d{1,12}$/.test(timestamp))
        return "missing";
    if (Math.abs(nowSeconds - Number(timestamp)) > SIGNATURE_SKEW_SECONDS)
        return "stale";
    const expected = Buffer.from(`v1=${mac(secret, timestamp, rawBody)}`);
    const given = Buffer.from(signature);
    return expected.length === given.length && timingSafeEqual(expected, given) ? "ok" : "mismatch";
}
  return { TIMESTAMP_HEADER, SIGNATURE_HEADER, SIGNATURE_SKEW_SECONDS, signRequest, checkSignature };
})();

// integrations/windmill/platform/lib/signed.ts
const { signedPreprocessor } = (() => {
async function signedPreprocessor(event, nowSeconds = Math.floor(Date.now() / 1000)) {
    const raw = typeof event.raw_string === "string" ? event.raw_string : null;
    let secret = "";
    try {
        secret = await config("submission_signing_secret");
    }
    catch {
    }
    if (raw === null || checkSignature(secret, event.headers ?? {}, raw, nowSeconds) !== "ok")
        return { authorized: false, body: null };
    try {
        return { authorized: true, body: JSON.parse(raw) };
    }
    catch {
        return { authorized: true, body: null };
    }
}
  return { signedPreprocessor };
})();

export async function preprocessor(event) {
    return signedPreprocessor(event);
}
export async function main(authorized, body) {
    return runSubmission(authorized, body, {
        talent: (fn) => withTalentDb(fn),
        leads: (fn) => withDatabase("leads_pg_url", fn),
        startDispatch: async (submissionId) => {
            await wmill.runScriptByPathAsync("f/talent/dispatch", { submission_id: submissionId });
        },
        startLeadSync: async (leadId) => {
            await wmill.runScriptByPathAsync("f/leads/sync_crm", { lead_id: leadId });
        },
        alertMail: async () => alertMailer(await notifyConfig("resend_api_key").catch(() => ""), await config("alerts_email_from"), await config("alerts_reply_to")),
        notify: tryEmit,
    });
}

