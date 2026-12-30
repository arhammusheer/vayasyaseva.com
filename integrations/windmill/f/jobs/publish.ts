// Generated from integrations/windmill/jobs/scripts/publish.ts by integrations/windmill/build.mts. Edit the source, not this.

import * as wmill from "windmill-client";

import postgres from "postgres";

import { existsSync, readFileSync } from "node:fs";

import { AwsClient } from "aws4fetch";

import { createHmac, timingSafeEqual } from "node:crypto";

import { createHash } from "node:crypto";

import { randomBytes } from "node:crypto";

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

// integrations/windmill/jobs/lib/google.ts
const { WIF_TOKEN_FILE, googleIndexing, INDEXNOW_KEY, indexNow } = (() => {
const WIF_TOKEN_FILE = "/var/run/secrets/google/token";
const INDEXING_SCOPE = "https://www.googleapis.com/auth/indexing";
function googleIndexing(settings, fetchImpl = fetch) {
    const tokenFile = settings?.tokenFile ?? WIF_TOKEN_FILE;
    if (!settings || settings.audience === "-" || settings.serviceAccount === "-" || !existsSync(tokenFile))
        return null;
    let cached = null;
    async function accessToken() {
        if (cached && cached.until > Date.now() + 60_000)
            return cached.token;
        const subject = readFileSync(tokenFile, "utf8").trim();
        const sts = await fetchImpl("https://sts.googleapis.com/v1/token", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
                grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
                audience: settings.audience,
                scope: "https://www.googleapis.com/auth/cloud-platform",
                requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
                subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
                subjectToken: subject,
            }),
            signal: AbortSignal.timeout(20_000),
        });
        if (!sts.ok)
            throw new Error(`Google STS exchange: HTTP ${sts.status} ${(await sts.text()).slice(0, 200)}`);
        const federated = (await sts.json()).access_token;
        const res = await fetchImpl(`https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${settings.serviceAccount}:generateAccessToken`, {
            method: "POST",
            headers: { authorization: `Bearer ${federated}`, "content-type": "application/json" },
            body: JSON.stringify({ scope: [INDEXING_SCOPE], lifetime: "900s" }),
            signal: AbortSignal.timeout(20_000),
        });
        if (!res.ok)
            throw new Error(`Google generateAccessToken: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
        const token = (await res.json()).accessToken;
        cached = { token, until: Date.now() + 14 * 60_000 };
        return token;
    }
    return {
        async publish(url, type) {
            let token;
            try {
                token = await accessToken();
            }
            catch (err) {
                return { outcome: "denied", detail: err instanceof Error ? err.message : "token" };
            }
            const res = await fetchImpl("https://indexing.googleapis.com/v3/urlNotifications:publish", {
                method: "POST",
                headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
                body: JSON.stringify({ url, type }),
                signal: AbortSignal.timeout(20_000),
            });
            if (res.ok) {
                await res.body?.cancel().catch(() => { });
                return { outcome: "ok" };
            }
            const detail = `HTTP ${res.status} ${(await res.text()).replace(/\s+/g, " ").slice(0, 200)}`;
            if (res.status === 429)
                return { outcome: "quota", detail };
            if (res.status === 403)
                return { outcome: "denied", detail };
            return { outcome: "failed", detail };
        },
    };
}
const INDEXNOW_KEY = "b49baea781d6499a83ac8a0c5641b558";
async function indexNow(urls, fetchImpl = fetch) {
    if (!urls.length)
        return { ok: true, status: 200 };
    const host = new URL(urls[0]).host;
    const res = await fetchImpl("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`, urlList: urls }),
        signal: AbortSignal.timeout(20_000),
    });
    await res.body?.cancel().catch(() => { });
    return { ok: res.status === 200 || res.status === 202, status: res.status };
}
  return { WIF_TOKEN_FILE, googleIndexing, INDEXNOW_KEY, indexNow };
})();

// integrations/windmill/jobs/lib/cdn.ts
const { putFeed } = (() => {
async function putFeed(json) {
    const [accessKeyId, secretAccessKey, endpoint, bucket] = await Promise.all([
        config("cdn_r2_key_id"),
        config("cdn_r2_secret"),
        config("r2_endpoint"),
        config("cdn_r2_bucket"),
    ]);
    const aws = new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" });
    const res = await aws.fetch(`${endpoint.replace(/\/$/, "")}/${bucket}/${OPENINGS_FEED_KEY}`, {
        method: "PUT",
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-cache, max-age=0" },
        body: json,
    });
    if (!res.ok)
        throw new Error(`R2 PUT ${OPENINGS_FEED_KEY}: HTTP ${res.status}`);
}
  return { putFeed };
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

// integrations/windmill/jobs/lib/site.ts
const { REVALIDATE_PATH, siteClient } = (() => {
const REVALIDATE_PATH = "/api/jobs/openings";
function siteClient(baseUrl, secret, fetchImpl = fetch) {
    const base = baseUrl.replace(/\/$/, "");
    return {
        async revalidate() {
            const body = JSON.stringify({ action: "revalidate", at: new Date().toISOString() });
            const res = await fetchImpl(`${base}${REVALIDATE_PATH}`, {
                method: "POST",
                headers: { "content-type": "application/json", ...signRequest(secret, body) },
                body,
                signal: AbortSignal.timeout(60_000),
            });
            const text = await res.text();
            if (!res.ok)
                throw new Error(`site revalidate: HTTP ${res.status} ${text.slice(0, 200)}`);
            const json = JSON.parse(text);
            if (!json.ok || !json.pages)
                throw new Error("site revalidate: no pages in the answer");
            return json.pages;
        },
        async fetchPage(url) {
            const res = await fetchImpl(url, {
                headers: { "user-agent": "VSPL job publisher (+https://www.vayasyaseva.com)", "cache-control": "no-cache" },
                redirect: "manual",
                signal: AbortSignal.timeout(30_000),
            });
            return { status: res.status, body: await res.text() };
        },
    };
}
  return { REVALIDATE_PATH, siteClient };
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

// integrations/windmill/jobs/lib/posting.ts
const { CLUSTER_REGION, DEFAULT_OPEN_DAYS, MAX_OPEN_DAYS, buildOpening, isExpired, roleTitle, addDays, contentHash, stableStringify } = (() => {
const slugOf = (v) => (typeof v === "string" && v ? v.toLowerCase().replace(/_/g, "-") : null);
const text = (v) => (typeof v === "string" ? v.trim() : "");
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const date = (v) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : null);
const CLUSTER_REGION = {
    haridwar: "Uttarakhand",
    uttarakhand: "Uttarakhand",
    dehradun: "Uttarakhand",
    "delhi-ncr": "Delhi NCR",
    bengaluru: "Karnataka",
    jalandhar: "Punjab",
    kapurthala: "Punjab",
    punjab: "Punjab",
    saharanpur: "Uttar Pradesh",
    visakhapatnam: "Andhra Pradesh",
    "andhra-pradesh": "Andhra Pradesh",
    hyderabad: "Telangana",
    telangana: "Telangana",
    other: null,
};
const PAY_BASIS = { IN_HAND: "in-hand", GROSS: "gross", WITH_EMPLOYER_PF_ESI: "with-employer-pf-esi" };
const STAY = { ROOM: "room", FOOD: "food", ROOM_AND_FOOD: "room-and-food" };
const answerIdOf = (question, value) => {
    const hit = Object.entries(ANSWER_OPTIONS[question]).find(([, [v]]) => v === value);
    return hit ? hit[0] : null;
};
const PHONE_IN_TEXT = /(?:\+?91[\s-]*)?[6-9](?:[\s-]*\d){9}/;
const LINK_IN_TEXT = /https?:\/\/|www\.|wa\.me/i;
const DEFAULT_OPEN_DAYS = 30;
const MAX_OPEN_DAYS = 90;
const PAY_BOUNDS = { day: [200, 5000], month: [5000, 150_000] };
function buildOpening(posting, crewRequest, state, now) {
    const problems = [];
    const defaults = [];
    const fromCrew = (own, crew, label) => {
        if (own !== null)
            return own;
        if (crew !== null)
            defaults.push(label);
        return crew;
    };
    if (!crewRequest)
        problems.push("Link it to its crew request.");
    const role = slugOf(posting.jobRole);
    if (!role || !JOB_ROLE_SLUGS.includes(role))
        problems.push("Pick the Role.");
    const clusterSlug = fromCrew(slugOf(posting.cluster), slugOf(crewRequest?.cluster), "cluster");
    const cluster = clusterSlug && INTAKE_CLUSTERS.includes(clusterSlug) ? clusterSlug : null;
    const region = cluster ? CLUSTER_REGION[cluster] : null;
    if (!cluster)
        problems.push("Pick the Cluster (here or on the crew request).");
    else if (!region)
        problems.push("Pick a Cluster other than Other: the page needs the state.");
    const locality = fromCrew(text(posting.locality) || null, text(crewRequest?.offerPlace) || null, "place");
    if (!locality)
        problems.push("Fill in Place (for workers): the town or industrial area, never the client's name.");
    const pincode = text(posting.pincode).replace(/\s/g, "");
    if (pincode && !/^\d{6}$/.test(pincode))
        problems.push("Pincode must be six digits, or empty.");
    const title = text(posting.name) || (role && JOB_ROLE_SLUGS.includes(role) ? roleTitle(role) : "");
    if (!text(posting.name) && title)
        defaults.push("title");
    if (title.length > 80)
        problems.push("Keep the job title under 80 characters.");
    if (/[!*]|₹|\d{3,}/.test(title))
        problems.push("The job title is the work only: no pay, codes, ! or *.");
    const openingsOwn = num(posting.openings);
    const openings = fromCrew(openingsOwn !== null && openingsOwn > 0 ? Math.round(openingsOwn) : null, num(crewRequest?.crewSize), "openings");
    let pay = null;
    const payFrom = num(posting.payFrom);
    const payTo = num(posting.payTo);
    const per = posting.payPer === "DAY" ? "day" : posting.payPer === "MONTH" ? "month" : null;
    const basis = typeof posting.payBasis === "string" ? PAY_BASIS[posting.payBasis] : undefined;
    if (payFrom !== null || payTo !== null) {
        if (payFrom === null || payFrom <= 0)
            problems.push("Fill in Pay from, or clear Pay up to.");
        if (!per)
            problems.push("Pick Pay per (day or month).");
        if (!basis)
            problems.push("Pick Pay basis: in hand, gross, or including employer's PF and ESI.");
        if (payFrom !== null && per) {
            const [lo, hi] = PAY_BOUNDS[per];
            if (payFrom < lo || payFrom > hi)
                problems.push(`Pay from ₹${payFrom} a ${per} looks wrong: check it.`);
        }
        if (payTo !== null && payFrom !== null && payTo < payFrom)
            problems.push("Pay up to is less than Pay from.");
        if (payFrom !== null && payFrom > 0 && per && basis)
            pay = { from: Math.round(payFrom), to: payTo && payTo > payFrom ? Math.round(payTo) : null, per, basis };
    }
    const shift = slugOf(posting.shift) ?? null;
    const hours = num(posting.hoursPerDay);
    if (hours !== null && (hours < 4 || hours > 12))
        problems.push("Hours a day must be between 4 and 12.");
    const education = answerIdOf("education", posting.education);
    const experience = answerIdOf("experience", posting.experience);
    const gender = posting.gender === "WOMEN" ? "women" : posting.gender === "MEN" ? "men" : null;
    const stayOwn = typeof posting.stayAndFood === "string" ? (STAY[posting.stayAndFood] ?? null) : null;
    const stayAndFood = fromCrew(stayOwn, typeof crewRequest?.stayAndFood === "string" ? (STAY[crewRequest.stayAndFood] ?? null) : null, "stay and food");
    const employmentType = posting.employmentType === "TEMPORARY" ? "temporary" : "full-time";
    const startDate = fromCrew(date(posting.startDate), date(crewRequest?.startDate), "start");
    const postedDay = indiaDate(state.datePosted ? new Date(state.datePosted) : now);
    let applyBy = date(posting.applyBy);
    if (!applyBy) {
        applyBy = addDays(postedDay, DEFAULT_OPEN_DAYS);
        defaults.push("apply by");
    }
    if (applyBy > addDays(postedDay, MAX_OPEN_DAYS))
        problems.push(`Apply by is more than ${MAX_OPEN_DAYS} days after it went up: post it again when the work is still there.`);
    const details = {};
    const detailFields = { "en-IN": "detailsEn", "hi-IN": "detailsHi", "hi-Latn-IN": "detailsHiLatn" };
    for (const locale of DETAIL_LOCALES) {
        const words = text(posting[detailFields[locale]]);
        if (!words)
            continue;
        if (words.length > 1500)
            problems.push(`Shorten Details (${locale}) to 1,500 characters.`);
        if (PHONE_IN_TEXT.test(words) || words.split(/\s+/).some((w) => normaliseIndianMobile(w)))
            problems.push(`Take the phone number out of Details (${locale}): workers apply through the page.`);
        if (LINK_IN_TEXT.test(words))
            problems.push(`Take the link out of Details (${locale}).`);
        details[locale] = words.slice(0, 1500);
    }
    if (problems.length || !role || !cluster || !region || !locality)
        return { ok: false, problems };
    const updatedAt = typeof posting.updatedAt === "string" ? posting.updatedAt : now.toISOString();
    return {
        ok: true,
        applyBy,
        defaults,
        opening: {
            code: state.code,
            slug: state.slug ?? slugify(`${title} ${locality}`),
            role: role,
            cluster,
            title,
            locality,
            postalCode: pincode || null,
            region,
            openings,
            pay,
            shift,
            hoursPerDay: hours,
            education,
            experience,
            gender: gender,
            stayAndFood,
            employmentType,
            startDate,
            datePosted: state.datePosted ?? now.toISOString(),
            validThrough: applyBy,
            updatedAt,
            details,
        },
    };
}
const isExpired = (applyBy, now) => isPastValidThrough(applyBy, now);
function roleTitle(role) {
    const titles = {
        "factory-helper": "Factory helper",
        packing: "Packing helper",
        warehouse: "Warehouse helper",
        "data-entry-operator": "Data entry operator",
        housekeeping: "Housekeeping staff",
        "iti-trades": "ITI technician",
    };
    return titles[role] ?? JOB_ROLES[role];
}
function addDays(day, n) {
    return new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}
function contentHash(o) {
    return stableStringify({ ...o, updatedAt: null });
}
function stableStringify(v) {
    if (Array.isArray(v))
        return `[${v.map(stableStringify).join(",")}]`;
    if (v && typeof v === "object") {
        return `{${Object.keys(v)
            .sort()
            .map((k) => `${JSON.stringify(k)}:${stableStringify(v[k])}`)
            .join(",")}}`;
    }
    return JSON.stringify(v ?? null);
}
  return { CLUSTER_REGION, DEFAULT_OPEN_DAYS, MAX_OPEN_DAYS, buildOpening, isExpired, roleTitle, addDays, contentHash, stableStringify };
})();

// integrations/windmill/jobs/lib/run-publish.ts
const { runPublish, feedOf } = (() => {
const LOCK = 7_402_119;
const VERIFY_PER_RUN = 8;
const GOOGLE_PER_RUN = 25;
const GOOGLE_MAX_ATTEMPTS = 10;
const iso = (v) => (v ? new Date(v).toISOString() : null);
const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 32);
const REMOVED = "removed";
async function runPublish(deps) {
    const { query } = deps;
    const result = {
        postings: 0, live: 0, held: 0, removedNow: 0, feed: "unchanged", verified: 0, google: { sent: 0, waiting: 0, failed: 0 }, indexNow: 0, crmWrites: 0, errors: [],
    };
    const [{ locked }] = await query("SELECT pg_try_advisory_lock($1) AS locked", [LOCK]);
    if (!locked)
        return { ...result, skipped: "locked" };
    try {
        const now = deps.now();
        const postings = await findEvery(deps.crm, "jobPostings", "id[is]:NOT_NULL", 1000);
        result.postings = postings.length;
        const crewIds = [...new Set(postings.map((p) => p.opportunityId).filter((v) => typeof v === "string"))];
        const crews = new Map();
        for (let i = 0; i < crewIds.length; i += 50) {
            for (const c of await findEvery(deps.crm, "opportunities", isIn("id", crewIds.slice(i, i + 50))))
                crews.set(c.id, c);
        }
        const rows = new Map((await query("SELECT * FROM job_postings")).map((r) => [r.twenty_id, r]));
        const notes = new Map();
        for (const p of postings) {
            let row = rows.get(p.id);
            if (!row)
                row = await newRow(deps, p);
            rows.set(p.id, row);
            const status = typeof p.status === "string" && p.status ? p.status : "OPEN";
            if (status !== "OPEN") {
                if (row.state === "live")
                    await takeDown(query, row, now, result);
                notes.set(p.id, { note: "" });
                continue;
            }
            const crew = typeof p.opportunityId === "string" ? (crews.get(p.opportunityId) ?? null) : null;
            const built = buildOpening(p, crew, { code: row.code, slug: row.slug, datePosted: iso(row.date_posted) }, now);
            if (!built.ok) {
                if (row.state === "live") {
                    notes.set(p.id, { note: `Changes not published; the page shows the last good version. ${built.problems.join(" ")}` });
                    result.live++;
                }
                else {
                    if (row.state !== "held")
                        await setState(query, row, "held");
                    notes.set(p.id, { note: built.problems.join(" ") });
                    result.held++;
                }
                continue;
            }
            if (isExpired(built.applyBy, now)) {
                if (row.state === "live")
                    await takeDown(query, row, now, result);
                else if (row.state !== "held")
                    await setState(query, row, "held");
                notes.set(p.id, { note: "Apply by has passed: it came down. Set a later Apply by and Open to post it again.", status: "EXPIRED" });
                continue;
            }
            const opening = built.opening;
            const hash = sha(contentHash(opening));
            if (row.state !== "live" || row.content_hash !== hash) {
                opening.updatedAt = now.toISOString();
                const posted = row.date_posted ? iso(row.date_posted) : now.toISOString();
                opening.datePosted = posted;
                await query(`UPDATE job_postings SET state = 'live', slug = $2, opening = $3::jsonb, content_hash = $4, date_posted = $5, removed_at = NULL, last_error = NULL, updated_at = now()
            WHERE twenty_id = $1`, [row.twenty_id, opening.slug, JSON.stringify(opening), hash, posted]);
                Object.assign(row, { state: "live", slug: opening.slug, opening, content_hash: hash, date_posted: posted, removed_at: null });
            }
            result.live++;
            const filled = built.defaults.length ? `Filled from the crew request or by rule: ${built.defaults.join(", ")}.` : "";
            notes.set(p.id, { note: filled });
        }
        const present = new Set(postings.map((p) => p.id));
        for (const row of rows.values())
            if (!present.has(row.twenty_id) && row.state === "live")
                await takeDown(query, row, now, result);
        const all = [...rows.values()];
        const feed = feedOf(all, now);
        const feedHash = sha(stableStringify({ openings: feed.openings, closed: feed.closed }));
        const [current] = await query("SELECT hash FROM job_feed WHERE id = 1");
        if (current?.hash !== feedHash) {
            try {
                await deps.putFeed(JSON.stringify({ ...feed, generatedAt: now.toISOString() }));
                const pages = await deps.revalidate();
                for (const row of all) {
                    const urls = pages[row.code];
                    if (!urls?.length)
                        continue;
                    if (row.state === "live" && stableStringify(urls) !== stableStringify(row.urls)) {
                        await query("UPDATE job_postings SET urls = $2 WHERE twenty_id = $1", [row.twenty_id, urls]);
                        row.urls = urls;
                    }
                }
                await query("INSERT INTO job_feed (id, hash) VALUES (1, $1) ON CONFLICT (id) DO UPDATE SET hash = EXCLUDED.hash, published_at = now()", [feedHash]);
                result.feed = "published";
            }
            catch (err) {
                result.feed = "failed";
                result.errors.push(`feed: ${message(err)}`);
            }
        }
        if (result.feed !== "failed") {
            const unverified = all.filter((r) => (r.state === "live" || r.state === "removed") && r.content_hash && r.verified_hash !== r.content_hash);
            for (const row of unverified.slice(0, VERIFY_PER_RUN)) {
                const urls = row.state === "live" ? row.urls : row.removed_urls;
                if (!urls.length) {
                    if (row.state === "removed")
                        await query("UPDATE job_postings SET verified_hash = content_hash WHERE twenty_id = $1", [row.twenty_id]);
                    continue;
                }
                const check = await checkPage(deps, row, urls[0]);
                if (check !== "ok") {
                    await query("UPDATE job_postings SET last_error = $2 WHERE twenty_id = $1", [row.twenty_id, check]);
                    row.last_error = check;
                    continue;
                }
                await queueNotices(query, row, urls, now);
                await query("UPDATE job_postings SET verified_hash = content_hash, last_error = NULL WHERE twenty_id = $1", [row.twenty_id]);
                row.verified_hash = row.content_hash;
                row.last_error = null;
                result.verified++;
            }
        }
        await sendGoogle(deps, result, now);
        await sendIndexNow(deps, result);
        const googleDone = new Map((await query(`SELECT twenty_id, max(done_at) FILTER (WHERE status = 'done') AS done, count(*) FILTER (WHERE status = 'pending')::int AS pending
             FROM job_notices WHERE kind IN ('google_updated', 'google_deleted') GROUP BY twenty_id`)).map((r) => [r.twenty_id, r]));
        for (const p of postings) {
            const row = rows.get(p.id);
            const n = notes.get(p.id) ?? { note: "" };
            const g = googleDone.get(row.twenty_id);
            const live = row.state === "live";
            const verified = row.verified_hash === row.content_hash;
            const pageCheck = row.last_error ? ` Page check: ${row.last_error}` : "";
            const fields = {
                code: openingReference(row.code),
                siteStatus: row.state === "held" ? "HELD" : row.state === "removed" ? "REMOVED" : live ? (verified ? "LIVE" : "PENDING") : null,
                publishNote: `${n.note}${pageCheck}`.trim() || null,
                pageUrl: row.urls[0] ?? null,
                publishedAt: iso(row.date_posted),
                removedAt: row.state === "removed" ? iso(row.removed_at) : null,
                googleNotifiedAt: g && g.pending === 0 && g.done ? iso(g.done) : null,
                ...(n.status ? { status: n.status } : {}),
            };
            const key = sha(stableStringify(fields));
            if (key === row.crm_written)
                continue;
            try {
                await deps.crm.update("jobPostings", p.id, fields);
                await query("UPDATE job_postings SET crm_written = $2 WHERE twenty_id = $1", [row.twenty_id, key]);
                result.crmWrites++;
            }
            catch (err) {
                result.errors.push(`twenty ${openingReference(row.code)}: ${message(err)}`);
                if (/HTTP 429/.test(message(err)))
                    break;
            }
        }
        return result;
    }
    finally {
        await query("SELECT pg_advisory_unlock($1)", [LOCK]);
    }
}
async function newRow(deps, p) {
    const given = typeof p.code === "string" ? p.code.replace(/^VS-O-/i, "").toLowerCase() : "";
    for (let i = 0; i < 5; i++) {
        const code = i === 0 && CODE_PATTERN.test(given) ? given : deps.newCode();
        const rows = await deps.query(`INSERT INTO job_postings (twenty_id, code) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING *`, [p.id, code]);
        if (rows[0])
            return rows[0];
        const [existing] = await deps.query("SELECT * FROM job_postings WHERE twenty_id = $1", [p.id]);
        if (existing)
            return existing;
    }
    throw new Error("could not pick a free code");
}
async function setState(query, row, state) {
    await query("UPDATE job_postings SET state = $2, updated_at = now() WHERE twenty_id = $1", [row.twenty_id, state]);
    row.state = state;
}
async function takeDown(query, row, now, result) {
    const hash = `${REMOVED}:${now.toISOString()}`;
    await query(`UPDATE job_postings SET state = 'removed', removed_at = $2, removed_urls = urls, content_hash = $3, updated_at = now() WHERE twenty_id = $1`, [row.twenty_id, now.toISOString(), hash]);
    Object.assign(row, { state: "removed", removed_at: now.toISOString(), removed_urls: row.urls, content_hash: hash });
    result.removedNow++;
}
function feedOf(rows, now) {
    const openings = rows
        .filter((r) => r.state === "live" && r.opening)
        .map((r) => r.opening)
        .sort((a, b) => a.code.localeCompare(b.code));
    const closed = rows
        .filter((r) => r.state === "removed" && r.opening && r.removed_at && now.getTime() - new Date(r.removed_at).getTime() <= CLOSED_KEEP_DAYS * 864e5)
        .map((r) => ({ code: r.code, slug: r.opening.slug, role: r.opening.role, cluster: r.opening.cluster, closedAt: iso(r.removed_at) }))
        .sort((a, b) => a.code.localeCompare(b.code));
    return { version: 1, generatedAt: now.toISOString(), openings, closed };
}
async function checkPage(deps, row, url) {
    let page;
    try {
        page = await deps.fetchPage(url);
    }
    catch (err) {
        return `could not load ${url} (${message(err)})`;
    }
    const hasMarkup = /"@type"\s*:\s*"JobPosting"/.test(page.body);
    if (row.state === "live") {
        if (page.status !== 200)
            return `${url} answered ${page.status}`;
        if (!hasMarkup)
            return `${url} has no JobPosting markup yet`;
        if (row.opening && !page.body.includes(row.opening.updatedAt))
            return `${url} still shows an older version`;
        return "ok";
    }
    if (page.status === 410 || page.status === 404)
        return "ok";
    if (page.status === 200 && !hasMarkup && /<meta[^>]+name="robots"[^>]+noindex/i.test(page.body))
        return "ok";
    return `${url} still answers ${page.status}${hasMarkup ? " with JobPosting markup" : ""}`;
}
async function queueNotices(query, row, urls, now) {
    const google = row.state === "live" ? "google_updated" : "google_deleted";
    await query(`UPDATE job_notices SET status = 'superseded' WHERE status = 'pending' AND url = ANY($1)`, [urls]);
    for (const url of urls) {
        await query("INSERT INTO job_notices (twenty_id, url, kind, next_attempt_at) VALUES ($1, $2, $3, $4), ($1, $2, 'indexnow', $4)", [row.twenty_id, url, google, now.toISOString()]);
    }
}
async function sendGoogle(deps, result, now) {
    const { query } = deps;
    const due = await query(`SELECT id, url, kind, attempts FROM job_notices
      WHERE status = 'pending' AND kind IN ('google_updated', 'google_deleted') AND next_attempt_at <= $1
      ORDER BY id LIMIT ${GOOGLE_PER_RUN}`, [now.toISOString()]);
    if (!due.length)
        return;
    if (!deps.google) {
        await query(`UPDATE job_notices SET last_error = 'Google access not set up', next_attempt_at = $2 WHERE id = ANY($1::bigint[])`, [
            due.map((d) => d.id),
            new Date(now.getTime() + 3600_000).toISOString(),
        ]);
        result.google.waiting += due.length;
        return;
    }
    let denied = null;
    for (const n of due) {
        const r = await deps.google.publish(n.url, n.kind === "google_updated" ? "URL_UPDATED" : "URL_DELETED");
        if (r.outcome === "ok") {
            await query("UPDATE job_notices SET status = 'done', done_at = now(), last_error = NULL WHERE id = $1", [n.id]);
            result.google.sent++;
            continue;
        }
        if (r.outcome === "quota") {
            await query(`UPDATE job_notices SET last_error = $1, next_attempt_at = $2 WHERE status = 'pending' AND kind IN ('google_updated', 'google_deleted')`, [
                r.detail,
                new Date(now.getTime() + 6 * 3600_000).toISOString(),
            ]);
            result.google.waiting += due.length - result.google.sent - result.google.failed;
            break;
        }
        const attempts = n.attempts + 1;
        const dead = attempts >= GOOGLE_MAX_ATTEMPTS;
        await query("UPDATE job_notices SET attempts = $2, last_error = $3, status = $4, next_attempt_at = $5 WHERE id = $1", [
            n.id, attempts, r.detail, dead ? "dead" : "pending", new Date(now.getTime() + Math.min(2 ** attempts, 360) * 60_000).toISOString(),
        ]);
        result.google.failed++;
        if (r.outcome === "denied") {
            denied = r.detail;
            break;
        }
    }
    const [flag] = await query("SELECT firing FROM job_alerts WHERE key = 'google_denied'");
    const wasFiring = flag?.firing ?? false;
    const firing = denied !== null ? true : result.google.sent > 0 ? false : wasFiring;
    if (firing === wasFiring)
        return;
    await query("INSERT INTO job_alerts (key, firing, at) VALUES ('google_denied', $1, now()) ON CONFLICT (key) DO UPDATE SET firing = EXCLUDED.firing, at = now()", [firing]);
    await deps.notify({
        source: "platform",
        type: "platform.jobs_google_denied",
        severity: "warning",
        dedupeKey: "jobs:google-denied",
        status: firing ? "firing" : "resolved",
        title: "Google refuses the job posting notices",
        summary: firing
            ? `The Indexing API answered: ${denied.slice(0, 200)}. Check that jobs-indexing is an Owner of sc-domain:vayasyaseva.com in Search Console (docs/job-postings.md).`
            : "Google refuses the job posting notices",
    }).catch(() => false);
}
async function sendIndexNow(deps, result) {
    const due = await deps.query(`SELECT id, url, attempts FROM job_notices WHERE status = 'pending' AND kind = 'indexnow' AND next_attempt_at <= now() ORDER BY id LIMIT 500`);
    if (!due.length)
        return;
    let r;
    try {
        r = await deps.indexNow([...new Set(due.map((d) => d.url))]);
    }
    catch (err) {
        r = { ok: false, status: 0 };
        result.errors.push(`indexnow: ${message(err)}`);
    }
    const ids = due.map((d) => d.id);
    if (r.ok) {
        await deps.query("UPDATE job_notices SET status = 'done', done_at = now() WHERE id = ANY($1::bigint[])", [ids]);
        result.indexNow += due.length;
    }
    else {
        await deps.query(`UPDATE job_notices SET attempts = attempts + 1, last_error = $2, next_attempt_at = now() + make_interval(mins => least(power(2, attempts + 1)::int, 360)),
              status = CASE WHEN attempts + 1 >= 8 THEN 'dead' ELSE 'pending' END
        WHERE id = ANY($1::bigint[])`, [ids, `IndexNow HTTP ${r.status}`]);
    }
}
const message = (err) => (err instanceof Error ? err.message : String(err)).slice(0, 300);
  return { runPublish, feedOf };
})();

export async function main() {
    const site = siteClient(await config("site_base_url"), await config("submission_signing_secret"));
    const google = googleIndexing({ audience: await config("google_wif_audience"), serviceAccount: await config("google_indexing_account") });
    const crm = await twentyFromConfig();
    return withDatabase("leads_pg_url", (query) => runPublish({
        query,
        crm,
        putFeed,
        revalidate: site.revalidate,
        fetchPage: site.fetchPage,
        google,
        indexNow: (urls) => indexNow(urls),
        notify: tryEmit,
        now: () => new Date(),
        newCode: () => codeFromBytes(randomBytes(6)),
    }));
}

