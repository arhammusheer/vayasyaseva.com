// Generated from integrations/windmill/leads/scripts/sync_crm.ts by integrations/windmill/build.mts. Edit the source, not this.

import * as wmill from "windmill-client";

import postgres from "postgres";

import { Ajv2020 } from "ajv/dist/2020.js";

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

// integrations/windmill/leads/lib/lead-mail.ts
const { leadMailer, leadEmail, runLeadMail } = (() => {
const RESEND_EMAILS = "https://api.resend.com/emails";
function leadMailer(apiKey, fetchImpl = fetch) {
    return async (email, idempotencyKey) => {
        if (!apiKey || apiKey === "set-by-owner")
            return { ok: false, retryable: true, error: "resend is not configured" };
        try {
            const res = await fetchImpl(RESEND_EMAILS, {
                method: "POST",
                headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", "idempotency-key": idempotencyKey },
                body: JSON.stringify({
                    from: email.from,
                    to: [email.to],
                    reply_to: email.replyTo,
                    subject: email.subject,
                    text: email.text,
                    ...(email.html ? { html: email.html } : {}),
                }),
                signal: AbortSignal.timeout(20_000),
            });
            if (res.ok)
                return { ok: true, retryable: false };
            return { ok: false, retryable: retryableStatus(res.status), error: `resend HTTP ${res.status} ${await responseDetail(res)}`.trim() };
        }
        catch (err) {
            return { ok: false, retryable: true, error: `resend ${err instanceof Error ? err.name : "error"}` };
        }
    };
}
function leadEmail(lead, target, deps) {
    if (target === "staff_mail") {
        if (!lead.mail)
            return "the lead carries no emails";
        const replyTo = lead.channel === "web" && lead.email ? lead.email : deps.inbox;
        return { from: deps.staffFrom, to: deps.inbox, replyTo, ...lead.mail.staff };
    }
    if (!lead.mail?.buyer || !lead.email)
        return "the lead carries no buyer copy";
    return { from: deps.buyerFrom, to: lead.email, replyTo: deps.inbox, ...lead.mail.buyer };
}
async function runLeadMail(deps, options = {}) {
    const log = deps.log ?? ((m) => console.error(m));
    const result = { sent: 0, retried: 0, dead: 0 };
    const batch = options.batch ?? 20;
    for (let n = 0; n < batch; n++) {
        const [claim] = await deps.query(LEAD_MAIL_CLAIM, [
            options.leadId ?? null,
        ]);
        if (!claim)
            break;
        const email = leadEmail(claim.payload, claim.target, deps);
        const outcome = typeof email === "string" ? { ok: false, retryable: false, error: email } : await deps.send(email, `lead-mail:${claim.target}:${claim.case_id}`);
        const [finished] = await deps.query(LEAD_MAIL_FINISH, [
            claim.lead_id,
            claim.target,
            outcome.ok ? "done" : outcome.retryable ? "retry" : "dead",
            outcome.ok ? null : (outcome.error ?? "unknown error").slice(0, 500),
            leadBackoffSeconds(claim.attempts),
        ]);
        if (finished?.status === "done")
            result.sent++;
        else if (finished?.status === "dead")
            result.dead++;
        else
            result.retried++;
        if (!outcome.ok)
            log(`lead ${claim.case_id} ${claim.target} not sent: ${outcome.error ?? "unknown error"}`);
        if (finished?.status === "dead" && claim.target === "staff_mail" && deps.notify) {
            await deps.notify(leadEmailFailedEvent(claim.case_id, claim.attempts, outcome.error ?? null));
        }
    }
    return result;
}
  return { leadMailer, leadEmail, runLeadMail };
})();

// integrations/windmill/leads/lib/call-recordings.ts
const { RECORDINGS_BATCH, RECORDING_MOST_BYTES, PHONE_AGENT_URL, phoneAgent, runCallRecordings } = (() => {
const RECORDINGS_BATCH = 3;
const RECORDING_MOST_BYTES = 5_000_000;
const PHONE_AGENT_URL = "http://phone-agent.growth.svc.cluster.local";
function phoneAgent(secret, fetchImpl = fetch, base = PHONE_AGENT_URL) {
    async function ask(path, method = "GET", gone = false) {
        const res = await fetchImpl(`${base}${path}`, { method, headers: { "x-vspl-call-secret": secret }, signal: AbortSignal.timeout(20_000) });
        if (gone && res.status === 404)
            return null;
        if (!res.ok)
            throw new Error(`Phone assistant ${method} /${path.split("/")[1]}: HTTP ${res.status}`);
        return res;
    }
    return {
        waiting: async () => (await (await ask("/recordings")).json()).waiting,
        fetch: async (callId) => (await ask(`/recordings/${encodeURIComponent(callId)}`, "GET", true))?.blob() ?? null,
        taken: async (callId) => void (await ask(`/recordings/${encodeURIComponent(callId)}`, "DELETE")),
        forget: async (phone) => void (await ask(`/callers/${phone.replace(/\D/g, "")}`, "DELETE")),
    };
}
async function runCallRecordings(deps) {
    const result = { attached: 0, waiting: 0 };
    try {
        let tried = 0;
        for (const callId of await deps.agent.waiting()) {
            if (tried === RECORDINGS_BATCH) {
                result.waiting++;
                continue;
            }
            tried++;
            const [call] = await deps.crm.find("phoneCalls", eq("callId", callId));
            if (!call) {
                result.waiting++;
                continue;
            }
            const name = `call-${callId}`;
            const there = (await deps.crm.find("attachments", eq("targetPhoneCallId", call.id))).some((a) => String(a.name).startsWith(`${name}.`));
            if (!there) {
                const sound = await deps.agent.fetch(callId);
                if (!sound)
                    continue;
                if (sound.size > RECORDING_MOST_BYTES)
                    throw new Error(`the recording of call ${callId} is too large (${sound.size} bytes)`);
                const label = `${name}.${sound.type.startsWith("video/mp4") ? "mp4" : "mp3"}`;
                const target = await deps.files.createFileUpload(label, sound.size, await deps.files.attachmentFileFieldId());
                await deps.files.put(target.uploadUrl, sound);
                await deps.files.completeFileUpload(target.fileId);
                await deps.crm.create("attachments", "Attachment", {
                    name: label,
                    file: [{ fileId: target.fileId, label }],
                    fileCategory: "AUDIO",
                    targetPhoneCallId: call.id,
                });
                result.attached++;
            }
            await deps.agent.taken(callId);
        }
    }
    catch (err) {
        result.error = (err instanceof Error ? err.message : "unknown error").slice(0, 300);
    }
    return result;
}
  return { RECORDINGS_BATCH, RECORDING_MOST_BYTES, PHONE_AGENT_URL, phoneAgent, runCallRecordings };
})();

// integrations/windmill/leads/lib/call.ts
const { CALL_KINDS, CALL_LANGUAGES, CALL_WHATSAPP, checkCall, callName, recordCall } = (() => {
const CALL_KINDS = {
    "wants workers": ["WANTS_WORKERS", "Wants workers", "green"],
    injury: ["INJURY", "Injury", "red"],
    "client complaint": ["CLIENT_COMPLAINT", "Client complaint", "orange"],
    "our worker's problem": ["WORKER_PROBLEM", "Our worker's problem", "yellow"],
    "contractor offering workers": ["CONTRACTOR", "Contractor offering workers", "blue"],
    "network service": ["NETWORK_SERVICE", "Vayasya Network service", "turquoise"],
    "job seeker": ["JOB_SEEKER", "Looking for a job", "sky"],
    "sales call": ["SALES_CALL", "Sales call", "gray"],
    "wrong number": ["WRONG_NUMBER", "Wrong number", "gray"],
    "not clear": ["NOT_CLEAR", "Not clear", "purple"],
    "said nothing": ["SAID_NOTHING", "Said nothing", "gray"],
    "hung up at the menu": ["HUNG_UP_AT_MENU", "Hung up at the menu", "gray"],
};
const CALL_LANGUAGES = ["Hindi", "English", "Kannada", "Telugu", "Other"];
const CALL_WHATSAPP = {
    SAID_NO: ["Said no", "gray"],
    NOT_SENT: ["Not sent", "orange"],
    SENT: ["Sent", "sky"],
    DELIVERED: ["Delivered", "blue"],
    READ: ["Read", "turquoise"],
    REPLIED: ["Replied", "green"],
    FAILED: ["Failed", "red"],
};
const TEXTS = {
    callId: 200, startedAt: 40, phone: 16, callBackNumber: 16, kind: 60, language: 40, name: 300, company: 300, requirement: 2000, city: 300, caseId: 60, whatsapp: 3, transcript: 60_000,
};
function checkCall(body) {
    if (typeof body !== "object" || body === null || Array.isArray(body))
        return { ok: false, errors: ["not an object"] };
    const given = body;
    const errors = [];
    const text = {};
    for (const [field, longest] of Object.entries(TEXTS)) {
        const value = given[field];
        if (typeof value !== "string" || value.length > longest)
            errors.push(field);
        else
            text[field] = value.replaceAll("\u0000", "").trim();
    }
    if (!errors.includes("callId") && !text.callId)
        errors.push("callId");
    if (!errors.includes("startedAt") && Number.isNaN(Date.parse(text.startedAt)))
        errors.push("startedAt");
    for (const field of ["phone", "callBackNumber"])
        if (!errors.includes(field) && !/^(\+\d{8,15})?$/.test(text[field]))
            errors.push(field);
    if (!errors.includes("whatsapp") && !["", "yes", "no"].includes(text.whatsapp))
        errors.push("whatsapp");
    const { seconds, technicalProblem } = given;
    if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0 || seconds > 86_400)
        errors.push("seconds");
    if (typeof technicalProblem !== "boolean")
        errors.push("technicalProblem");
    if (errors.length)
        return { ok: false, errors };
    return {
        ok: true,
        call: { ...text, startedAt: new Date(text.startedAt).toISOString(), seconds: Math.round(seconds), technicalProblem: technicalProblem },
    };
}
const kindOf = (kind) => (Object.hasOwn(CALL_KINDS, kind) ? CALL_KINDS[kind] : CALL_KINDS["not clear"]);
function languageOf(language) {
    if (!language || language === "not noted")
        return null;
    return (CALL_LANGUAGES.includes(language) ? language : "Other").toUpperCase();
}
const callPhone = (phone) => (/^\+91\d{10}$/.test(phone) ? phoneValue(phone) : { primaryPhoneNumber: phone });
function callName(call) {
    const who = call.company || call.name || call.phone || "Hidden number";
    const [, label] = kindOf(call.kind);
    return `${who} · ${call.kind === "wants workers" && call.requirement ? call.requirement : label}`.slice(0, 200);
}
async function recordCall(crm, call) {
    const [opportunity] = call.caseId ? await crm.find("opportunities", eq("caseId", call.caseId)) : [];
    let personId = typeof opportunity?.pointOfContactId === "string" ? opportunity.pointOfContactId : null;
    for (const phone of [call.phone, call.callBackNumber]) {
        if (!personId && phone)
            personId = (await crm.find("people", eq("phones.primaryPhoneNumber", phoneDigits(phone))))[0]?.id ?? null;
    }
    const links = { ...(opportunity ? { opportunityId: opportunity.id } : {}), ...(personId ? { personId } : {}) };
    const linked = !call.caseId || Boolean(opportunity);
    const [existing] = await crm.find("phoneCalls", eq("callId", call.callId));
    if (existing) {
        const missing = Object.fromEntries(Object.entries(links).filter(([field]) => !existing[field]));
        if (Object.keys(missing).length)
            await crm.update("phoneCalls", existing.id, missing);
        return { phoneCallId: existing.id, linked };
    }
    const created = await crm.create("phoneCalls", "PhoneCall", {
        name: callName(call),
        startedAt: call.startedAt,
        kind: kindOf(call.kind)[0],
        ...(call.phone ? { phone: callPhone(call.phone) } : {}),
        ...(call.callBackNumber && call.callBackNumber !== call.phone ? { callBackPhone: callPhone(call.callBackNumber) } : {}),
        callerName: call.name,
        callerCompany: call.company,
        requirement: call.requirement,
        city: call.city,
        language: languageOf(call.language),
        seconds: call.seconds,
        transcript: call.transcript,
        technicalProblem: call.technicalProblem,
        ...(call.whatsapp === "no" ? { whatsapp: "SAID_NO" } : {}),
        caseId: call.caseId,
        callId: call.callId,
        ...links,
    });
    return { phoneCallId: created.id, linked };
}
  return { CALL_KINDS, CALL_LANGUAGES, CALL_WHATSAPP, checkCall, callName, recordCall };
})();

// integrations/windmill/talent/lib/crew-templates.ts
const { CREW_KINDS, templateKey, CREW_LOCALES, CREW_TEMPLATE_TEXT, CREW_TEMPLATES, templateText, STAY_TEXT, crewLocale, variableValue, renderTemplate, variableCount } = (() => {
const CREW_KINDS = ["offer", "confirmed", "reminder", "not_needed"];
const templateKey = (kind, stay = false) => (kind === "offer" && stay ? "offer_stay" : kind);
const CREW_LOCALES = ["en-IN", "hi-IN", "hi-Latn-IN"];
const hinglish = (name) => `${name}_hinglish`;
const INVITE = {
    "en-IN": {
        head: "Update on your job application {{1}} with Vayasya Seva.\n\nYou are shortlisted for an interview for this job:\nJob: {{2}}\nPlace: {{3}}\nStarts: {{4}}",
        stay: "\nStay and food: {{5}}",
        tail: "\n\nTap \"Yes\" if you want the interview. Our team will call you to fix the time.\nVayasya Seva never charges a fee. If anyone asks you for money, tell us here.",
        buttons: ["Yes, I'm interested", "No"],
        example: ["VS-J-ABC234", "Packing helper", "SIDCUL, Haridwar", "Wednesday, 25 November", "Room and food given"],
    },
    "hi-IN": {
        head: "Vayasya Seva में आपके नौकरी के आवेदन {{1}} पर अपडेट।\n\nइस काम के इंटरव्यू के लिए आपका नाम चुना गया है:\nकाम: {{2}}\nजगह: {{3}}\nशुरू: {{4}}",
        stay: "\nरहना और खाना: {{5}}",
        tail: "\n\nइंटरव्यू देना है तो \"हाँ\" दबाएँ। हमारी टीम कॉल करके समय तय करेगी।\nVayasya Seva कोई फ़ीस नहीं लेती। कोई पैसे माँगे तो हमें यहीं बताएँ।",
        buttons: ["हाँ, इंटरव्यू देना है", "नहीं"],
        example: ["VS-J-ABC234", "Packing helper", "SIDCUL, हरिद्वार", "बुधवार, 25 नवंबर", "कमरा और खाना मिलेगा"],
    },
    "hi-Latn-IN": {
        head: "Vayasya Seva mein aapke job application {{1}} par update.\n\nIs kaam ke interview ke liye aapka naam chuna gaya hai:\nKaam: {{2}}\nJagah: {{3}}\nShuru: {{4}}",
        stay: "\nRehna aur khana: {{5}}",
        tail: "\n\nInterview dena hai to \"Haan\" dabayein. Hamari team call karke samay tay karegi.\nVayasya Seva koi fees nahi leti. Koi paise maange to humein yahin batayein.",
        buttons: ["Haan, interview dena hai", "Nahi"],
        example: ["VS-J-ABC234", "Packing helper", "SIDCUL, Haridwar", "Wednesday, 25 November", "Kamra aur khana milega"],
    },
};
const invite = (locale, stay) => {
    const w = INVITE[locale];
    const base = stay ? "vspl_interview_invite_stay" : "vspl_interview_invite";
    return {
        kind: "offer",
        ...(stay ? { stay: true } : {}),
        locale,
        name: locale === "hi-Latn-IN" ? hinglish(base) : base,
        language: locale === "en-IN" ? "en" : "hi",
        text: w.head + (stay ? w.stay : "") + w.tail,
        buttons: w.buttons,
        example: stay ? w.example : w.example.slice(0, 4),
    };
};
const CREW_TEMPLATE_TEXT = [
    ...CREW_LOCALES.flatMap((locale) => [invite(locale, false), invite(locale, true)]),
    {
        kind: "confirmed",
        locale: "en-IN",
        name: "vspl_interview_details",
        language: "en",
        text: "Your interview with Vayasya Seva is fixed.\n\nWhere: {{1}}\nWhen: {{2}}\nAsk for: {{3}}\n\n" +
            "Bring your Aadhaar card, bank passbook, 2 photos, and your PF UAN number if you have one.\nIf you cannot come, tell us here before the day.",
        example: ["Gate 2, Plot 12, Sector 4, SIDCUL Haridwar (map: https://maps.app.goo.gl/abc)", "Wednesday, 25 November, 8:00 am", "Ramesh, 98765 43210"],
    },
    {
        kind: "confirmed",
        locale: "hi-IN",
        name: "vspl_interview_details",
        language: "hi",
        text: "Vayasya Seva के साथ आपका इंटरव्यू तय हुआ।\n\nकहाँ आना है: {{1}}\nकब: {{2}}\nकिससे मिलना है: {{3}}\n\n" +
            "साथ लाएँ: आधार कार्ड, बैंक पासबुक, 2 फ़ोटो। PF का UAN नंबर हो तो वह भी।\nनहीं आ पाएँ तो पहले यहीं बता दें।",
        example: ["गेट 2, प्लॉट 12, सेक्टर 4, SIDCUL हरिद्वार (map: https://maps.app.goo.gl/abc)", "बुधवार, 25 नवंबर, सुबह 8:00 बजे", "रमेश, 98765 43210"],
    },
    {
        kind: "confirmed",
        locale: "hi-Latn-IN",
        name: hinglish("vspl_interview_details"),
        language: "hi",
        text: "Vayasya Seva ke saath aapka interview tay hua.\n\nKahan aana hai: {{1}}\nKab: {{2}}\nKisse milna hai: {{3}}\n\n" +
            "Saath laayein: Aadhaar card, bank passbook, 2 photo. PF ka UAN number ho to woh bhi.\nNahi aa paayein to pehle yahin bata dein.",
        example: ["Gate 2, Plot 12, Sector 4, SIDCUL Haridwar (map: https://maps.app.goo.gl/abc)", "Wednesday, 25 November, subah 8:00 baje", "Ramesh, 98765 43210"],
    },
    {
        kind: "reminder",
        locale: "en-IN",
        name: "vspl_interview_reminder",
        language: "en",
        text: "A reminder from Vayasya Seva: your interview is tomorrow at {{1}}, at {{2}}.\n\nAre you coming?",
        buttons: ["Yes, coming", "Can't come"],
        example: ["8:00 am", "Gate 2, Plot 12, Sector 4, SIDCUL Haridwar"],
    },
    {
        kind: "reminder",
        locale: "hi-IN",
        name: "vspl_interview_reminder",
        language: "hi",
        text: "Vayasya Seva से याद दिला रहे हैं: कल {{1}} आपका इंटरव्यू है, {{2}} पर।\n\nक्या आप आ रहे हैं?",
        buttons: ["हाँ, आ रहे हैं", "नहीं आ पाएँगे"],
        example: ["सुबह 8:00 बजे", "गेट 2, प्लॉट 12, सेक्टर 4, SIDCUL हरिद्वार"],
    },
    {
        kind: "reminder",
        locale: "hi-Latn-IN",
        name: hinglish("vspl_interview_reminder"),
        language: "hi",
        text: "Vayasya Seva se yaad dila rahe hain: kal {{1}} aapka interview hai, {{2}} par.\n\nKya aap aa rahe hain?",
        buttons: ["Haan, aa rahe hain", "Nahi aa paayenge"],
        example: ["subah 8:00 baje", "Gate 2, Plot 12, Sector 4, SIDCUL Haridwar"],
    },
    {
        kind: "not_needed",
        locale: "en-IN",
        name: "vspl_interview_full",
        language: "en",
        text: "Update on your job application {{1}} with Vayasya Seva.\n\nThe interviews for {{2}} are full, so we will not call you for this one. Your application stays open with us.",
        example: ["VS-J-ABC234", "Packing helper"],
    },
    {
        kind: "not_needed",
        locale: "hi-IN",
        name: "vspl_interview_full",
        language: "hi",
        text: "Vayasya Seva में आपके नौकरी के आवेदन {{1}} पर अपडेट।\n\n{{2}} के इंटरव्यू पूरे हो गए हैं, इसलिए इसके लिए हम आपको कॉल नहीं करेंगे। आपका आवेदन हमारे पास खुला रहेगा।",
        example: ["VS-J-ABC234", "Packing helper"],
    },
    {
        kind: "not_needed",
        locale: "hi-Latn-IN",
        name: hinglish("vspl_interview_full"),
        language: "hi",
        text: "Vayasya Seva mein aapke job application {{1}} par update.\n\n{{2}} ke interview poore ho gaye hain, isliye iske liye hum aapko call nahi karenge. Aapka application hamare paas khula rahega.",
        example: ["VS-J-ABC234", "Packing helper"],
    },
];
const CREW_TEMPLATES = {
    offer: { "en-IN": 46026, "hi-IN": 46028, "hi-Latn-IN": 46030 },
    offer_stay: { "en-IN": 46027, "hi-IN": 46029, "hi-Latn-IN": 46031 },
    confirmed: { "en-IN": 46032, "hi-IN": 46033, "hi-Latn-IN": 46034 },
    reminder: { "en-IN": 46035, "hi-IN": 46036, "hi-Latn-IN": 46037 },
    not_needed: { "en-IN": 46038, "hi-IN": 46039, "hi-Latn-IN": 46040 },
};
function templateText(kind, locale, stay = false) {
    const withStay = kind === "offer" && stay;
    const t = CREW_TEMPLATE_TEXT.find((x) => x.kind === kind && x.locale === locale && Boolean(x.stay) === withStay);
    if (!t)
        throw new Error(`no ${kind}${withStay ? " (stay)" : ""} template for ${locale}`);
    return t;
}
const STAY_TEXT = {
    ROOM: { "en-IN": "Room given", "hi-IN": "कमरा मिलेगा", "hi-Latn-IN": "Kamra milega" },
    FOOD: { "en-IN": "Food given", "hi-IN": "खाना मिलेगा", "hi-Latn-IN": "Khana milega" },
    ROOM_AND_FOOD: { "en-IN": "Room and food given", "hi-IN": "कमरा और खाना मिलेगा", "hi-Latn-IN": "Kamra aur khana milega" },
};
function crewLocale(language) {
    switch (language) {
        case "EN":
        case "KN":
            return "en-IN";
        case "HI_LATN":
            return "hi-Latn-IN";
        default:
            return "hi-IN";
    }
}
function variableValue(value) {
    const v = value.replace(/[\r\n\t]+/g, " ").replace(/\|/g, "/").replace(/ {2,}/g, " ").trim();
    return (v || "-").slice(0, 200);
}
function renderTemplate(t, values) {
    const body = t.text.replace(/\{\{(\d+)\}\}/g, (_m, n) => values[Number(n) - 1] ?? "");
    return t.buttons ? `${body}\n[${t.buttons[0]}] [${t.buttons[1]}]` : body;
}
const variableCount = (t) => new Set(t.text.match(/\{\{\d+\}\}/g) ?? []).size;
  return { CREW_KINDS, templateKey, CREW_LOCALES, CREW_TEMPLATE_TEXT, CREW_TEMPLATES, templateText, STAY_TEXT, crewLocale, variableValue, renderTemplate, variableCount };
})();

// integrations/windmill/leads/lib/call-messages.ts
const { CALL_MESSAGE_KINDS, CALL_LOCALES, CALL_TEMPLATE_TEXT, CALL_TEMPLATES, callTemplate, renderCallMessage, callLocale, jobsPage, workPage, messageFor } = (() => {
const CALL_MESSAGE_KINDS = ["summary", "jobs"];
const CALL_LOCALES = ["en-IN", "hi-IN", "kn-IN", "te-IN"];
const SITE = "https://www.vayasyaseva.com";
const WORDS = {
    "en-IN": {
        summary: "Thank you for calling Vayasya Seva. This is what we noted on the call:\n\nWork: {{1}}\nPlace: {{2}}\nCompany: {{3}}\n\n" +
            "Our team will call you soon. If anything is not right, please tell us here.\n\n" +
            "To help us prepare, could you please send your company's GST certificate and the site's address here?\n\n" +
            `About this work: {{4}}\nOur company details: ${SITE}/en-in/about\n\nThis number takes messages only, not calls.`,
        jobs: "You called Vayasya Seva about a job. You can see the work and apply on this page:\n{{1}}\n\n" +
            "If you have a question, please ask it here. You can send a voice note too.\n\n" +
            "Vayasya Seva never charges a fee. If anyone asks you for money, please tell us here.\n\nThis number takes messages only, not calls.",
        later: "we will ask you on the call",
    },
    "hi-IN": {
        summary: "Vayasya Seva को कॉल करने के लिए धन्यवाद। कॉल पर हमने यह नोट किया है:\n\nकाम: {{1}}\nजगह: {{2}}\nकंपनी: {{3}}\n\n" +
            "हमारी टीम आपको जल्दी कॉल करेगी। कुछ ठीक न हो तो कृपया यहीं बता दीजिए।\n\n" +
            "हम तैयारी कर सकें, इसके लिए क्या आप अपनी कंपनी का GST certificate और काम की जगह का पता यहीं भेज सकते हैं?\n\n" +
            `इस काम के बारे में: {{4}}\nहमारी कंपनी की जानकारी: ${SITE}/en-in/about\n\nइस नंबर पर सिर्फ़ मैसेज आते हैं, कॉल नहीं।`,
        jobs: "आपने नौकरी के लिए Vayasya Seva को कॉल किया था। इस पेज पर आप काम देखकर आवेदन कर सकते हैं:\n{{1}}\n\n" +
            "कोई सवाल हो तो कृपया यहीं पूछिए। आप वॉइस नोट भी भेज सकते हैं।\n\n" +
            "Vayasya Seva कोई फ़ीस नहीं लेती। कोई पैसे माँगे तो कृपया हमें यहीं बताइए।\n\nइस नंबर पर सिर्फ़ मैसेज आते हैं, कॉल नहीं।",
        later: "कॉल पर पूछ लेंगे",
    },
    "kn-IN": {
        summary: "Vayasya Seva ಗೆ ಕರೆ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ಕರೆಯಲ್ಲಿ ನಾವು ಬರೆದುಕೊಂಡದ್ದು:\n\nಕೆಲಸ: {{1}}\nಸ್ಥಳ: {{2}}\nಕಂಪನಿ: {{3}}\n\n" +
            "ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಬೇಗ ಕರೆ ಮಾಡುತ್ತದೆ. ಏನಾದರೂ ಸರಿಯಿಲ್ಲದಿದ್ದರೆ ದಯವಿಟ್ಟು ಇಲ್ಲೇ ತಿಳಿಸಿ.\n\n" +
            "ನಾವು ಸಿದ್ಧತೆ ಮಾಡಿಕೊಳ್ಳಲು, ನಿಮ್ಮ ಕಂಪನಿಯ GST certificate ಮತ್ತು ಕೆಲಸದ ಸ್ಥಳದ ವಿಳಾಸವನ್ನು ದಯವಿಟ್ಟು ಇಲ್ಲಿ ಕಳುಹಿಸುತ್ತೀರಾ?\n\n" +
            `ಈ ಕೆಲಸದ ಬಗ್ಗೆ: {{4}}\nನಮ್ಮ ಕಂಪನಿಯ ವಿವರ: ${SITE}/en-in/about\n\nಈ ನಂಬರ್ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಕರೆಗಳನ್ನು ಅಲ್ಲ.`,
        jobs: "ನೀವು ಕೆಲಸಕ್ಕಾಗಿ Vayasya Seva ಗೆ ಕರೆ ಮಾಡಿದ್ದಿರಿ. ಈ ಪುಟದಲ್ಲಿ ಕೆಲಸಗಳನ್ನು ನೋಡಿ ಅರ್ಜಿ ಹಾಕಬಹುದು:\n{{1}}\n\n" +
            "ಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ದಯವಿಟ್ಟು ಇಲ್ಲೇ ಕೇಳಿ. ನೀವು ವಾಯ್ಸ್ ನೋಟ್ ಕೂಡ ಕಳುಹಿಸಬಹುದು.\n\n" +
            "Vayasya Seva ಯಾವುದೇ ಶುಲ್ಕ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ಯಾರಾದರೂ ಹಣ ಕೇಳಿದರೆ ದಯವಿಟ್ಟು ನಮಗೆ ಇಲ್ಲೇ ತಿಳಿಸಿ.\n\nಈ ನಂಬರ್ ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಕರೆಗಳನ್ನು ಅಲ್ಲ.",
        later: "ಕರೆಯಲ್ಲಿ ಕೇಳುತ್ತೇವೆ",
    },
    "te-IN": {
        summary: "Vayasya Seva కు కాల్ చేసినందుకు ధన్యవాదాలు. కాల్‌లో మేము రాసుకున్నది:\n\nపని: {{1}}\nస్థలం: {{2}}\nకంపెనీ: {{3}}\n\n" +
            "మా టీమ్ మీకు త్వరగా కాల్ చేస్తుంది. ఏదైనా సరిగ్గా లేకపోతే దయచేసి ఇక్కడే చెప్పండి.\n\n" +
            "మేము సిద్ధం కావడానికి, మీ కంపెనీ GST certificate మరియు పని జరిగే చోటు చిరునామా దయచేసి ఇక్కడ పంపగలరా?\n\n" +
            `ఈ పని గురించి: {{4}}\nమా కంపెనీ వివరాలు: ${SITE}/en-in/about\n\nఈ నంబర్‌కు మెసేజ్‌లు మాత్రమే వస్తాయి, కాల్స్ కాదు.`,
        jobs: "మీరు ఉద్యోగం కోసం Vayasya Seva కు కాల్ చేశారు. ఈ పేజీలో పనులు చూసి దరఖాస్తు చేయవచ్చు:\n{{1}}\n\n" +
            "ఏదైనా ప్రశ్న ఉంటే దయచేసి ఇక్కడే అడగండి. మీరు వాయిస్ నోట్ కూడా పంపవచ్చు.\n\n" +
            "Vayasya Seva ఎలాంటి ఫీజు తీసుకోదు. ఎవరైనా డబ్బు అడిగితే దయచేసి మాకు ఇక్కడే చెప్పండి.\n\nఈ నంబర్‌కు మెసేజ్‌లు మాత్రమే వస్తాయి, కాల్స్ కాదు.",
        later: "కాల్‌లో అడుగుతాము",
    },
};
const NAMES = { summary: "vspl_call_summary", jobs: "vspl_call_jobs_page" };
const CALL_TEMPLATE_TEXT = CALL_LOCALES.flatMap((locale) => CALL_MESSAGE_KINDS.map((kind) => ({
    kind,
    locale,
    name: NAMES[kind],
    language: locale.slice(0, 2),
    text: WORDS[locale][kind],
    example: kind === "summary"
        ? ["10 loaders and 5 packers", "Haridwar", "Example Plastics", `${SITE}/en-in/services/loading-unloading-labour`]
        : [locale === "hi-IN" ? `${SITE}/hi-in/jobs/haridwar` : locale === "kn-IN" ? `${SITE}/kn-in/jobs/bengaluru` : `${SITE}/en-in/jobs/haridwar`],
})));
const CALL_TEMPLATES = {
    summary: { "en-IN": 59103, "hi-IN": 59105 },
    jobs: { "en-IN": 59104, "hi-IN": 59106 },
};
function callTemplate(kind, locale) {
    return CALL_TEMPLATE_TEXT.find((t) => t.kind === kind && t.locale === locale);
}
const renderCallMessage = (kind, locale, values) => callTemplate(kind, locale).text.replace(/\{\{(\d+)\}\}/g, (_m, n) => values[Number(n) - 1] ?? "");
function callLocale(language) {
    return { English: "en-IN", Kannada: "kn-IN", Telugu: "te-IN" }[language] ?? "hi-IN";
}
const PLACES = [
    ["haridwar", /haridwar|sidcul|roorkee|bhagwanpur|bahadrabad/i],
    ["dehradun", /dehradun|selaqui/i],
    ["bengaluru", /bengaluru|bangalore|peenya|whitefield|bommasandra|jigani|hoskote|nelamangala|dabaspet|bidadi|devanahalli|doddaballapur/i],
    ["hyderabad", /hyderabad|secunderabad|patancheru|medchal|jeedimetla|cherlapally|shamshabad/i],
    ["visakhapatnam", /visakhapatnam|vishakhapatnam|vizag|gajuwaka|atchutapuram|parawada|duvvada/i],
    ["kapurthala", /kapurthala/i],
    ["jalandhar", /jalandhar|phagwara|goraya/i],
    ["delhi-ncr", /delhi|noida|gurugram|gurgaon|manesar|faridabad|ghaziabad/i],
    ["uttarakhand", /uttarakhand|rudrapur|pantnagar|kashipur/i],
    ["punjab", /punjab|ludhiana|amritsar|mohali/i],
    ["andhra-pradesh", /andhra|vijayawada|guntur|tirupati/i],
    ["telangana", /telangana|warangal/i],
];
const ROLES = [
    ["data-entry-operator", /data entry|computer|typing/i],
    ["forklift-operator", /forklift/i],
    ["electrician", /electric/i],
    ["welder", /weld/i],
    ["fitter", /fitter/i],
    ["iti-trades", /\biti\b|technician|mechanic/i],
    ["machine-operator", /machine|operator/i],
    ["housekeeping", /housekeep|clean|sweep/i],
    ["packing", /pack/i],
    ["warehouse", /warehouse|load|godown|picker/i],
    ["factory-helper", /helper|factory|labou?r|production/i],
];
const SERVICES = [
    ["housekeeping", /housekeep|clean|sweep/i],
    ["facility-management", /pantry|garden|facility|office boy/i],
    ["loading-unloading-labour", /load/i],
    ["factory-labour", /helper|pack|factory|machine|operator|production|labou?r|fitter|weld|electric|technician|forklift|warehouse/i],
];
const HOUSEKEEPING_PLACES = ["delhi-ncr", "bengaluru", "hyderabad", "dehradun"];
const NO_JOBS_PAGE = ["delhi-ncr"];
const LOCATION_PLACES = ["haridwar", "dehradun", "bengaluru", "hyderabad", "visakhapatnam", "jalandhar", "delhi-ncr", "uttarakhand"];
const match = (pairs, text) => pairs.find(([, words]) => words.test(text))?.[0] ?? null;
function jobsPage(city, work, locale) {
    const place = match(PLACES, city);
    const slug = place && !NO_JOBS_PAGE.includes(place) ? place : match(ROLES, work);
    const segment = locale === "hi-IN" ? "hi-in" : locale === "kn-IN" && (!slug || slug === "bengaluru") ? "kn-in" : "en-in";
    return `${SITE}/${segment}/jobs${slug ? `/${slug}` : ""}`;
}
function workPage(requirement, city) {
    const place = match(PLACES, city);
    const service = match(SERVICES, requirement);
    if (service === "housekeeping" && place && HOUSEKEEPING_PLACES.includes(place))
        return `${SITE}/en-in/services/housekeeping/${place}`;
    if (service)
        return `${SITE}/en-in/services/${service}`;
    return place && LOCATION_PLACES.includes(place) ? `${SITE}/en-in/locations/${place}` : `${SITE}/en-in/services`;
}
function messageFor(call) {
    if (call.whatsapp !== "yes" || !/^\+91[6-9]\d{9}$/.test(call.phone))
        return null;
    const locale = callLocale(call.language);
    const later = WORDS[locale].later;
    const said = (text) => variableValue(text || later);
    if (call.kind === "wants workers") {
        return { kind: "summary", phone: call.phone, locale, values: [said(call.requirement), said(call.city), said(call.company), workPage(call.requirement, call.city)] };
    }
    if (call.kind === "job seeker")
        return { kind: "jobs", phone: call.phone, locale, values: [jobsPage(call.city, call.requirement, locale)] };
    return null;
}
  return { CALL_MESSAGE_KINDS, CALL_LOCALES, CALL_TEMPLATE_TEXT, CALL_TEMPLATES, callTemplate, renderCallMessage, callLocale, jobsPage, workPage, messageFor };
})();

// integrations/windmill/leads/lib/run-calls.ts
const { saveCall, CALLS_BATCH, LINK_TRIES, runCallsSync } = (() => {
async function saveCall(query, call) {
    const created = (await query(CALL_SAVE, [call.callId, JSON.stringify(call)])).length > 0;
    const message = messageFor(call);
    if (message)
        await query(CALL_MESSAGE_PLAN, [call.callId, message.kind, message.phone, message.locale, JSON.stringify(message.values)]);
    return { created };
}
const CALLS_BATCH = 5;
const LINK_TRIES = 5;
async function runCallsSync(deps) {
    const log = deps.log ?? ((m) => console.error(m));
    const result = { recovered: 0, done: 0, retried: 0, dead: 0 };
    const [lock] = await deps.query(LEADS_SYNC_LOCK);
    if (!lock?.locked)
        return { ...result, skipped: "another sync is running" };
    result.recovered = (await deps.query(CALLS_RECOVER_STUCK)).length;
    for (let n = 0; n < CALLS_BATCH; n++) {
        const [claim] = await deps.query(CALLS_CLAIM);
        if (!claim)
            break;
        let error = null;
        let retry = false;
        try {
            const { linked } = await recordCall(deps.crm, claim.payload);
            retry = !linked && claim.attempts < LINK_TRIES;
            if (!linked)
                error = "In Twenty, without its crew request, which is not there";
        }
        catch (err) {
            retry = true;
            error = (err instanceof Error ? err.message : "unknown error").slice(0, 500);
            log(`call ${claim.payload.callId} not in Twenty yet: ${error}`);
        }
        const [finished] = await deps.query(CALLS_FINISH, [claim.id, retry ? "retry" : "done", error, leadBackoffSeconds(claim.attempts)]);
        if (finished?.status === "done")
            result.done++;
        else if (finished?.status === "dead")
            result.dead++;
        else
            result.retried++;
        if (error && /HTTP 429/.test(error))
            break;
    }
    return result;
}
  return { saveCall, CALLS_BATCH, LINK_TRIES, runCallsSync };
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

export async function main(lead_id) {
    const leadId = lead_id || null;
    return withDatabase("leads_pg_url", async (query) => {
        let mail;
        try {
            mail = await runLeadMail({
                query,
                send: leadMailer(await notifyConfig("resend_api_key").catch(() => "")),
                staffFrom: await config("lead_staff_email_from"),
                buyerFrom: await config("lead_buyer_email_from"),
                inbox: await config("lead_inbox_email"),
                notify: tryEmit,
            }, { leadId });
        }
        catch (err) {
            mail = { error: err instanceof Error ? err.name : "error" };
            console.error("lead emails not run:", mail.error);
        }
        const crm = await twentyFromConfig();
        const leads = await runLeadsSync({ query, crm, notify: tryEmit }, { leadId });
        const calls = leadId || leads.skipped || leads.rateLimited ? null : await runCallsSync({ query, crm });
        const recordings = calls && !calls.skipped
            ? await runCallRecordings({ crm, files: await twentyFilesFromConfig(), agent: phoneAgent(await config("call_webhook_secret")) })
            : null;
        if (recordings?.error)
            console.error("recordings:", recordings.error);
        return { ...leads, mail, calls, recordings };
    });
}

