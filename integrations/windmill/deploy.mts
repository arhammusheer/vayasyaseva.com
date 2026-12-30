/**
 * Deploys the talent scripts to the growth cluster's Windmill (workspace
 * `vspl`), over its API through a kubectl port-forward.
 *
 *   pnpm windmill:build && pnpm windmill:deploy [--dry-run] [--enable-schedules] [--enable-retention]
 *                                               [--enable-notify] [--reset-notify-policy] [--enable-crew] [--enable-call-whatsapp] [--enable-jobs]
 *
 * Needs kubectl access to the cluster (WARP on). Idempotent; a re-run
 * updates in place. Nothing secret is printed or written locally: secrets
 * are read from the cluster into memory and sent to Windmill's API.
 *
 * 1. Reads the secrets from the cluster: the talent database password
 *    (data/pg-main-talent), the R2 keys, webhook secret and Fast2SMS key
 *    (growth/windmill-talent, vayasya-infra
 *    apps/windmill/overlays/growth/secrets-talent.sops.yaml; --secrets-from
 *    to read another Secret with the same keys). The API token is SUPERADMIN_SECRET in
 *    growth/windmill-env (Windmill accepts it as a bearer token).
 *    The notification hub's (docs/notification-hub.md): the notify database
 *    password (data/pg-main-notify) and growth/windmill-notify
 *    (vayasya-infra apps/windmill/overlays/growth/secrets-notify.sops.yaml).
 * 2. Ensures the workspace `vspl` and folders `talent`, `leads`, `platform`, `notify`.
 * 3. Upserts the f/talent/* variables (config.ts VARIABLES: which are secret;
 *    a "kept" one, such as crew_test_phones, is created once and left to hand edits)
 *    and the f/notify/* ones (notify/lib/config.ts). f/notify/policy is
 *    created from DEFAULT_POLICY once and then left to hand edits;
 *    --reset-notify-policy writes the default again.
 * 4. Pushes each script in f/talent/ as a new version only if its content
 *    or metadata changed (parent_hash = the current version's hash).
 * 5. Runs f/talent/setup, f/leads/setup and f/notify/setup (schemas) and waits for them.
 * 6. Creates or updates the schedules and the HTTP routes. Schedules are
 *    created disabled: --enable-schedules turns f/talent/dispatch and
 *    f/leads/sync_crm on, --enable-retention turns retention and f/leads/erase on (after a
 *    hand-run check, as with n8n), --enable-notify turns f/notify/dispatch,
 *    digest and f/platform/health (every 15 minutes, into the hub) on (after
 *    the owner has set NTFY_TOKEN and RESEND_NOTIFY_API_KEY;
 *    --enable-schedules never turns them on), --enable-crew turns f/talent/crew
 *    on (it sends WhatsApp messages to workers), --enable-jobs turns
 *    f/jobs/publish on (it publishes job postings and tells Google). A re-run without the flags
 *    leaves them as they are. The schedules the dispatcher replaced
 *    (acknowledge, sync_crm, delivery_check) are turned off; the
 *    scripts stay, for hand runs. RETIRED's schedules, routes, scripts and
 *    variables are removed.
 * 7. Warms the route (the first call after a new version installs
 *    dependencies, ~7.5 s) with a wrong secret, expecting 403.
 *
 * Windmill API (v1.822.0, backend/windmill-api/openapi.yaml), all under /api:
 *   POST /workspaces/exists {id} -> bool          POST /workspaces/create {id, name}
 *   GET  /w/{ws}/folders/exists/{name} -> bool    POST /w/{ws}/folders/create {name, owners, extra_perms}
 *   GET  /w/{ws}/variables/exists/{path} -> bool
 *   POST /w/{ws}/variables/create  CreateVariable {path, value, is_secret, description}
 *   POST /w/{ws}/variables/update/{path}  EditVariable {value, is_secret, description}
 *   GET  /w/{ws}/scripts/exists/p/{path} -> bool  GET /w/{ws}/scripts/get/p/{path} -> Script {hash, content, summary, schema...}
 *   POST /w/{ws}/scripts/create  NewScript {path, parent_hash?, summary, description, content, schema, language, kind, has_preprocessor}
 *   POST /w/{ws}/jobs/run_wait_result/p/{path}  args -> result
 *   GET  /w/{ws}/schedules/exists/{path} -> bool
 *   POST /w/{ws}/schedules/create  NewSchedule {path, schedule, timezone, script_path, is_flow, args, enabled, summary}
 *   POST /w/{ws}/schedules/update/{path}  EditSchedule {schedule, timezone, args, summary}
 *   POST /w/{ws}/schedules/setenabled/{path} {enabled}
 *   GET  /w/{ws}/http_triggers/exists/{path} -> bool
 *   POST /w/{ws}/http_triggers/create|update/{path}  NewHttpTrigger/EditHttpTrigger
 *   Routes are served at /api/r/{route_path} (workspaced_route false).
 */
import { execFileSync, spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, resolve } from "node:path";
import { FOLDER, FOLDERS, SCRIPTS, TIMEZONE, WORKSPACE, specPath, type ScriptSpec } from "./scripts.mts";
import { VARIABLES, isKept, variablePath, type ConfigName } from "./talent/lib/config.ts";
import { NOTIFY_VARIABLES, OWNER_PLACEHOLDER, notifyVariablePath, type NotifyConfigName } from "./notify/lib/config.ts";
import { DEFAULT_POLICY } from "./notify/lib/policy.ts";
import { parseWatchRecipients } from "./notify/lib/watch.ts";
import { metadata } from "./build.mts";

const here = dirname(new URL(import.meta.url).pathname);
const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const ENABLE_SCHEDULES = args.includes("--enable-schedules");
const ENABLE_RETENTION = args.includes("--enable-retention");
const ENABLE_NOTIFY = args.includes("--enable-notify");
/** f/talent/crew messages workers: its schedule goes on only when asked for by name, never with --enable-schedules. */
const ENABLE_CREW = args.includes("--enable-crew");
/** f/leads/call_whatsapp messages callers: on only when asked for by name. */
const ENABLE_CALL_WHATSAPP = args.includes("--enable-call-whatsapp");
/** f/jobs/publish puts job postings on the website and tells Google: on only when asked for by name (docs/job-postings.md). */
const ENABLE_JOBS = args.includes("--enable-jobs");
const RESET_NOTIFY_POLICY = args.includes("--reset-notify-policy");
/** A JSON file of who follows each watch (notify/lib/watch.ts), kept outside this public repo. Without it the variable is left alone. */
const WATCH_RECIPIENTS_FILE = args.find((a) => a.startsWith("--watch-recipients="))?.split("=")[1];
const SECRETS_FROM = args.find((a) => a.startsWith("--secrets-from="))?.split("=")[1] ?? "windmill-talent";
const BASE_URL_ARG = args.find((a) => a.startsWith("--base-url="))?.split("=")[1];

const R2_ENDPOINT = "https://3f03827748ac33418f1176adaa436f26.r2.cloudflarestorage.com";
const R2_BUCKET = "vayasya-talent-intake";
const TALENT_DB_HOST = "pg-main-rw.data.svc.cluster.local";
const NOTIFY_SECRET = "windmill-notify";
const NTFY_BASE_URL = "http://ntfy.growth.svc.cluster.local";
const NOTIFY_EMAIL_FROM = "VSPL notifications <notify@notify.vayasyaseva.com>";
// The public rate alerts: the same verified Resend domain as the hub, their own sender; replies go to the shared inbox.
const ALERTS_EMAIL_FROM = "Vayasya Seva <alerts@notify.vayasyaseva.com>";
const ALERTS_REPLY_TO = "help@vayasyaseva.com";
// The contact forms' emails (leads/lib/lead-mail.ts): the same verified domain; every enquiry to the shared inbox.
const LEAD_STAFF_EMAIL_FROM = "Vayasya Seva website <website@notify.vayasyaseva.com>";
const LEAD_BUYER_EMAIL_FROM = "Vayasya Seva <enquiries@notify.vayasyaseva.com>";
const LEAD_INBOX_EMAIL = "help@vayasyaseva.com";
// Job postings (docs/job-postings.md): the CDN bucket and the website the feed is for, and Google's keyless access.
const CDN_BUCKET = "cdn-vspl";
const SITE_BASE_URL = "https://www.vayasyaseva.com";
const GOOGLE_WIF_AUDIENCE = "//iam.googleapis.com/projects/327384568608/locations/global/workloadIdentityPools/vayasya-cluster/providers/kubernetes";
const GOOGLE_INDEXING_ACCOUNT = "jobs-indexing@vayasya-ads.iam.gserviceaccount.com";

function step(message: string) {
  console.log(`${DRY_RUN ? "[dry run] " : ""}- ${message}`);
}

function kubectl(argv: string[]): string {
  return execFileSync("kubectl", ["--request-timeout=180s", ...argv], { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
}

function secretValue(namespace: string, secret: string, key: string): string {
  const b64 = kubectl(["-n", namespace, "get", "secret", secret, "-o", `jsonpath={.data.${key}}`]);
  if (!b64) throw new Error(`secret ${namespace}/${secret} has no ${key}`);
  return Buffer.from(b64, "base64").toString("utf8");
}

// --- 1. Values from the cluster ---------------------------------------------------

/**
 * The WhatsApp webhook's secret (f/talent/whatsapp_inbound): FAST2SMS_WA_SECRET
 * in growth/windmill-fast2sms, else that Secret's delivery report secret, so
 * the route works before its own value is added.
 */
function whatsAppSecret(): string {
  try {
    return secretValue("growth", "windmill-fast2sms", "FAST2SMS_WA_SECRET");
  } catch {
    step("growth/windmill-fast2sms has no FAST2SMS_WA_SECRET: the WhatsApp webhook uses FAST2SMS_DLR_SECRET");
    return secretValue("growth", "windmill-fast2sms", "FAST2SMS_DLR_SECRET");
  }
}

function readValues(): Record<ConfigName, string> {
  step("reading secrets from the cluster");
  const talentPassword = secretValue("data", "pg-main-talent", "password");
  // The lead inbox (vayasya-infra apps/pg-main, role leads): needed before this deploy.
  const leadsPassword = secretValue("data", "pg-main-leads", "password");
  const fromEnv = (key: string) => secretValue("growth", SECRETS_FROM, key);
  return {
    talent_pg_url: `postgres://talent:${encodeURIComponent(talentPassword)}@${TALENT_DB_HOST}:5432/talent`,
    fast2sms_api_key: fromEnv("FAST2SMS_API_KEY"),
    intake_webhook_secret: fromEnv("TALENT_INTAKE_WEBHOOK_SECRET"),
    r2_read_key_id: fromEnv("TALENT_R2_ACCESS_KEY_ID"),
    r2_read_secret: fromEnv("TALENT_R2_SECRET_ACCESS_KEY"),
    r2_erase_key_id: fromEnv("TALENT_R2_ERASE_ACCESS_KEY_ID"),
    r2_erase_secret: fromEnv("TALENT_R2_ERASE_SECRET_ACCESS_KEY"),
    r2_endpoint: R2_ENDPOINT,
    r2_bucket: R2_BUCKET,
    twenty_base_url: "http://twenty.growth.svc.cluster.local",
    twenty_api_key: secretValue("growth", "twenty-api", "TWENTY_API_KEY"),
    lead_webhook_secret: secretValue("growth", "windmill-leads", "LEAD_WEBHOOK_SECRET"),
    call_webhook_secret: secretOrRefuseAll("windmill-leads", "CALL_WEBHOOK_SECRET", "the phone call route"),
    fast2sms_dlr_secret: secretValue("growth", "windmill-fast2sms", "FAST2SMS_DLR_SECRET"),
    fast2sms_whatsapp_secret: whatsAppSecret(),
    // Hand-edited in Windmill after the first deploy (config.ts): "-" is none.
    crew_test_phones: "-",
    call_whatsapp_to: "test numbers",
    leads_pg_url: `postgres://leads:${encodeURIComponent(leadsPassword)}@${TALENT_DB_HOST}:5432/leads`,
    submission_signing_secret: secretOrRefuseAll("windmill-submission", "SUBMISSION_SIGNING_SECRET", "the signed routes"),
    alerts_email_from: ALERTS_EMAIL_FROM,
    alerts_reply_to: ALERTS_REPLY_TO,
    lead_staff_email_from: LEAD_STAFF_EMAIL_FROM,
    lead_buyer_email_from: LEAD_BUYER_EMAIL_FROM,
    lead_inbox_email: LEAD_INBOX_EMAIL,
    // The compliance monitor's R2 key, scoped to cdn-vspl (vayasya-infra RUNBOOK "Compliance monitor archive").
    cdn_r2_key_id: secretValue("growth", "compliance-monitor", "R2_ARCHIVE_ACCESS_KEY_ID"),
    cdn_r2_secret: secretValue("growth", "compliance-monitor", "R2_ARCHIVE_SECRET_ACCESS_KEY"),
    cdn_r2_bucket: CDN_BUCKET,
    site_base_url: SITE_BASE_URL,
    google_wif_audience: GOOGLE_WIF_AUDIENCE,
    google_indexing_account: GOOGLE_INDEXING_ACCOUNT,
  };
}

/**
 * A webhook's secret from a growth Secret. Until the owner adds it, a random
 * value nobody knows: the routes then refuse every request (the site keeps
 * using the older routes without SUBMISSION_SIGNING_SECRET, and the phone
 * assistant keeps its calls in files). Only a missing Secret or key falls
 * back: any other kubectl failure (a timeout, RBAC) stops the deploy, since a
 * random value would make a route refuse the sender, which has the real one.
 */
function secretOrRefuseAll(secret: string, key: string, routes: string): string {
  try {
    return secretValue("growth", secret, key);
  } catch (error) {
    const stderr = String((error as { stderr?: unknown }).stderr ?? "");
    const missing = /\(NotFound\)/.test(stderr) || (error as Error).message.includes(`has no ${key}`);
    if (!missing) throw error;
    step(`growth/${secret} has no ${key}: ${routes} will refuse everything until it exists`);
    return randomBytes(32).toString("base64url");
  }
}

/** The hub's variables, except the policy (deploy creates it once; see step 3). */
function readNotifyValues(): Record<Exclude<NotifyConfigName, "policy" | "watch_recipients">, string> {
  step(`reading the notification hub's secrets (data/pg-main-notify, growth/${NOTIFY_SECRET})`);
  const fromNotify = (key: string) => secretValue("growth", NOTIFY_SECRET, key);
  const values = {
    notify_pg_url: `postgres://notify:${encodeURIComponent(secretValue("data", "pg-main-notify", "password"))}@${TALENT_DB_HOST}:5432/notify`,
    ingest_secret: fromNotify("NOTIFY_INGEST_SECRET"),
    alertmanager_secret: fromNotify("NOTIFY_ALERTMANAGER_SECRET"),
    ntfy_token: fromNotify("NTFY_TOKEN"),
    ntfy_base_url: NTFY_BASE_URL,
    resend_api_key: fromNotify("RESEND_NOTIFY_API_KEY"),
    email_from: NOTIFY_EMAIL_FROM,
    email_to: fromNotify("NOTIFY_EMAIL_TO"),
  };
  // Names only, never values.
  for (const [name, value] of Object.entries(values)) {
    if (value === OWNER_PLACEHOLDER) step(`WARNING: ${name} is still "${OWNER_PLACEHOLDER}": dispatch refuses to run until the owner sets it (sops edit, then deploy again)`);
  }
  return values;
}

// --- Windmill API ----------------------------------------------------------------

async function freePort(): Promise<number> {
  return new Promise((ok, fail) => {
    const s = createServer();
    s.listen(0, () => {
      const { port } = s.address() as { port: number };
      s.close(() => ok(port));
    });
    s.on("error", fail);
  });
}

async function portForward(): Promise<{ base: string; stop: () => void }> {
  if (BASE_URL_ARG) return { base: BASE_URL_ARG.replace(/\/$/, ""), stop: () => {} };
  const port = await freePort();
  const child = spawn("kubectl", ["-n", "growth", "port-forward", "svc/windmill", `${port}:8000`], { stdio: "ignore" });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${base}/api/version`)).ok) return { base, stop: () => child.kill() };
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  child.kill();
  throw new Error("could not reach Windmill through kubectl port-forward");
}

function api(base: string, token: string) {
  const ws = WORKSPACE.id;
  async function call(method: "GET" | "POST" | "DELETE", path: string, body?: unknown): Promise<string> {
    const res = await fetch(`${base}/api${path.replace("{ws}", ws)}`, {
      method,
      headers: { authorization: `Bearer ${token}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(180_000),
    });
    const text = await res.text();
    // Never echo request bodies: they carry secrets. Windmill's error text is safe to show.
    if (!res.ok) throw new Error(`${method} ${path}: HTTP ${res.status} ${text.slice(0, 300)}`);
    return text;
  }
  const exists = async (path: string, body?: unknown) => (await call(body === undefined ? "GET" : "POST", path, body)).trim() === "true";
  const write = async (path: string, body: unknown, what: string) => {
    step(what);
    if (!DRY_RUN) await call("POST", path, body);
  };
  const remove = async (method: "POST" | "DELETE", path: string, what: string) => {
    step(what);
    if (!DRY_RUN) await call(method, path);
  };
  return { call, exists, write, remove };
}

/**
 * Removed from SCRIPTS, so deploy takes them out of Windmill too: the
 * schedule and route first, then the script, then its variables. The
 * WhatsApp apply chat (19 Oct 2026) went the same day; acknowledgements go
 * out on WhatsApp instead. Chatwoot's deliver script and variables went with
 * Chatwoot (24 Oct 2026). The apply chat's webhook secret
 * (f/talent/fast2sms_whatsapp_secret) is in use again since 19 Nov 2026, by
 * f/talent/whatsapp_inbound (crew replies).
 */
const RETIRED = {
  schedules: ["f/talent/deliver"],
  routes: ["f/talent/whatsapp"],
  scripts: ["f/talent/whatsapp", "f/talent/deliver"],
  variables: [
    "f/talent/chatwoot_admin_token",
    "f/talent/chatwoot_inbox_identifier",
    "f/talent/chatwoot_base_url",
    "f/talent/chatwoot_account_id",
  ],
};

/**
 * Owns the schedules and the route. Windmill runs them as their owner and
 * refuses the superadmin secret's built-in identity there, so they belong to
 * a service user, admin of the workspace, whose random password nobody
 * keeps; this script acts as it through a short-lived impersonation token.
 * Shared with nevaehfirstsource.com integrations/windmill.
 */
const SERVICE_USER = "automation@vayasyaseva.com";

// --- deploy ------------------------------------------------------------------------

async function main() {
  const values = readValues();
  const notifyValues = readNotifyValues();
  const token = secretValue("growth", "windmill-env", "SUPERADMIN_SECRET");
  const { base, stop } = await portForward();
  try {
    const w = api(base, token);

    // 2. Workspace and folder
    if (!(await w.exists("/workspaces/exists", { id: WORKSPACE.id }))) {
      await w.write("/workspaces/create", { id: WORKSPACE.id, name: WORKSPACE.name }, `creating workspace ${WORKSPACE.id}`);
    }
    if (DRY_RUN && !(await w.exists("/workspaces/exists", { id: WORKSPACE.id }))) {
      step("(workspace does not exist yet: the rest of the dry run assumes it would be empty)");
    }
    const wsReady = !DRY_RUN || (await w.exists("/workspaces/exists", { id: WORKSPACE.id }));
    const exists = async (path: string) => (wsReady ? w.exists(path) : false);
    for (const folder of FOLDERS) {
      if (!(await exists(`/w/{ws}/folders/exists/${folder}`))) {
        await w.write("/w/{ws}/folders/create", { name: folder, owners: [], extra_perms: {} }, `creating folder ${folder}`);
      }
    }

    // Service user (see SERVICE_USER)
    if (!(await w.exists(`/users/exists/${encodeURIComponent(SERVICE_USER)}`))) {
      await w.write(
        "/users/create",
        { email: SERVICE_USER, password: randomBytes(32).toString("hex"), super_admin: false, name: "Automation", skip_email: true },
        `creating service user ${SERVICE_USER}`,
      );
    }
    const members: { email: string }[] = wsReady ? JSON.parse(await w.call("GET", "/w/{ws}/users/list")) : [];
    if (!members.some((m) => m.email === SERVICE_USER)) {
      await w.write("/w/{ws}/workspaces/add_user", { email: SERVICE_USER, is_admin: true, operator: false }, `adding ${SERVICE_USER} to ${WORKSPACE.id} as admin`);
    }
    const asService = DRY_RUN
      ? w
      : api(
          base,
          await w.call("POST", "/users/tokens/impersonate", {
            impersonate_email: SERVICE_USER,
            label: "deploy (vayasyaseva.com integrations/windmill)",
            expiration: new Date(Date.now() + 30 * 60_000).toISOString(),
            workspace_id: WORKSPACE.id,
          }),
        );

    // 3. Variables
    for (const [name, { secret }] of Object.entries(VARIABLES) as [ConfigName, { secret: boolean }][]) {
      const path = variablePath(name);
      const description = `Talent scripts (integrations/windmill). Set by deploy.mts${secret ? "; secret" : ""}.`;
      const present = await exists(`/w/{ws}/variables/exists/${path}`);
      if (isKept(name)) {
        if (!present) await w.write("/w/{ws}/variables/create", { path, value: values[name], is_secret: secret, description: "Talent scripts (integrations/windmill/talent/lib/config.ts). Created by deploy.mts, then edited by hand; deploy never overwrites it." }, `creating variable ${path}`);
        else step(`variable ${path} kept (hand edits stay)`);
        continue;
      }
      if (present) {
        await w.write(`/w/{ws}/variables/update/${path}`, { value: values[name], is_secret: secret, description }, `updating variable ${path}`);
      } else {
        await w.write("/w/{ws}/variables/create", { path, value: values[name], is_secret: secret, description }, `creating variable ${path}`);
      }
    }

    for (const [name, { secret }] of Object.entries(NOTIFY_VARIABLES) as [NotifyConfigName, { secret: boolean }][]) {
      const path = notifyVariablePath(name);
      const present = await exists(`/w/{ws}/variables/exists/${path}`);
      if (name === "policy") {
        // Editable without code: created once; only --reset-notify-policy overwrites it.
        const value = JSON.stringify(DEFAULT_POLICY, null, 2);
        const description = "Notification routing policy, JSON (integrations/windmill/notify/lib/policy.ts, docs/notification-hub.md). Edit here; an invalid policy falls back to the default.";
        if (!present) await w.write("/w/{ws}/variables/create", { path, value, is_secret: false, description }, `creating variable ${path} (default policy)`);
        else if (RESET_NOTIFY_POLICY) await w.write(`/w/{ws}/variables/update/${path}`, { value, is_secret: false, description }, `resetting variable ${path} to the default policy`);
        else step(`variable ${path} kept (hand edits stay; --reset-notify-policy replaces it)`);
        continue;
      }
      if (name === "watch_recipients") {
        // Set only from a file named on the command line; the log says which watches, never who.
        const description = "Who follows each watch, JSON (integrations/windmill/notify/lib/watch.ts, docs/wage-monitor.md). Set by deploy.mts --watch-recipients=<file>; secret.";
        const value = WATCH_RECIPIENTS_FILE ? readFileSync(resolve(WATCH_RECIPIENTS_FILE), "utf8") : null;
        const watches = value ? Object.keys(parseWatchRecipients(value)).join(", ") : "nobody yet";
        if (!present) await w.write("/w/{ws}/variables/create", { path, value: value ?? "{}", is_secret: secret, description }, `creating variable ${path} (${watches})`);
        else if (value) await w.write(`/w/{ws}/variables/update/${path}`, { value, is_secret: secret, description }, `updating variable ${path} (${watches})`);
        else step(`variable ${path} kept (--watch-recipients=<file> replaces it)`);
        continue;
      }
      const value = notifyValues[name];
      const description = `Notification hub (integrations/windmill/notify). Set by deploy.mts${secret ? "; secret" : ""}.`;
      if (present) {
        await w.write(`/w/{ws}/variables/update/${path}`, { value, is_secret: secret, description }, `updating variable ${path}`);
      } else {
        await w.write("/w/{ws}/variables/create", { path, value, is_secret: secret, description }, `creating variable ${path}`);
      }
    }

    // 4. Scripts
    for (const spec of SCRIPTS) {
      const path = specPath(spec);
      const content = readFileSync(resolve(here, `${path}.ts`), "utf8");
      const meta = metadata(spec);
      let parent: { hash: string; content: string; summary: string; description?: string; schema?: unknown } | null = null;
      if (await exists(`/w/{ws}/scripts/exists/p/${path}`)) parent = JSON.parse(await w.call("GET", `/w/{ws}/scripts/get/p/${path}`));
      const unchanged =
        parent && parent.content === content && parent.summary === meta.summary && (parent.description ?? "") === meta.description
        && JSON.stringify(parent.schema ?? null) === JSON.stringify(meta.schema);
      if (unchanged) {
        step(`script ${path} unchanged`);
        continue;
      }
      await w.write(
        "/w/{ws}/scripts/create",
        {
          path,
          ...(parent ? { parent_hash: parent.hash } : {}),
          summary: meta.summary,
          description: meta.description,
          content,
          schema: meta.schema,
          language: "bun",
          kind: "script",
          ...(spec.hasPreprocessor ? { has_preprocessor: true } : {}),
        },
        `${parent ? "new version of" : "creating"} script ${path}`,
      );
    }

    // 5. Schemas: the talent database, the lead inbox and the notify database
    for (const spec of SCRIPTS.filter((s) => s.name === "setup")) {
      const path = specPath(spec);
      step(`running ${path}`);
      if (DRY_RUN) continue;
      const out = await w.call("POST", `/w/{ws}/jobs/run_wait_result/p/${path}`, {});
      if (!/"ok"\s*:\s*true/.test(out)) throw new Error(`${path} did not report ok: ${out.slice(0, 300)}`);
    }

    // 6. Schedules and the HTTP route
    // The dispatcher and the lead sync take over from the schedules they replace: if those were on,
    // the new ones are turned on in the same deploy, so deliveries never stop in between.
    const replacedWereOn = await anyEnabled(w, exists, SCRIPTS.filter((spec) => spec.retiredSchedule));
    if (replacedWereOn) step("the replaced schedules were on: f/talent/dispatch and f/leads/sync_crm will be on too");
    for (const spec of SCRIPTS) await schedule(asService, exists, spec, replacedWereOn);
    for (const spec of SCRIPTS) await route(asService, exists, spec);
    for (const path of RETIRED.schedules) {
      if (await exists(`/w/{ws}/schedules/exists/${path}`)) await asService.remove("DELETE", `/w/{ws}/schedules/delete/${path}`, `removing the retired schedule ${path}`);
    }
    for (const path of RETIRED.routes) {
      if (await exists(`/w/{ws}/http_triggers/exists/${path}`)) await asService.remove("DELETE", `/w/{ws}/http_triggers/delete/${path}`, `removing the retired route of ${path}`);
    }
    for (const path of RETIRED.scripts) {
      if (await exists(`/w/{ws}/scripts/exists/p/${path}`)) await w.remove("POST", `/w/{ws}/scripts/delete/p/${path}`, `removing the retired script ${path}`);
    }
    for (const path of RETIRED.variables) {
      if (await exists(`/w/{ws}/variables/exists/${path}`)) await w.remove("DELETE", `/w/{ws}/variables/delete/${path}`, `removing the retired variable ${path}`);
    }

    // 7. Warm the route: a wrong secret must answer 403
    for (const spec of SCRIPTS.filter((s) => s.route)) {
      step(`warming /api/r/${spec.route!.path} (expect 403)`);
      if (DRY_RUN) continue;
      // A new route takes a few seconds to be served (404 until then).
      let res: Response | undefined;
      for (let i = 0; i < 30; i++) {
        res = await fetch(`${base}/api/r/${spec.route!.path}`, {
          method: "POST",
          headers: { "content-type": "application/json", [spec.route!.secretHeader]: "deploy-warm-up" },
          body: "{}",
          signal: AbortSignal.timeout(120_000),
        });
        if (res.status !== 404) break;
        await new Promise((r) => setTimeout(r, 2000));
      }
      if (!res || res.status !== 403) throw new Error(`route /api/r/${spec.route!.path} answered ${res?.status}, expected 403`);
    }
    console.log("done");
  } finally {
    stop();
  }
}

type Api = ReturnType<typeof api>;

/** Whether any of these scripts' schedules exists and is enabled. */
async function anyEnabled(w: Api, exists: (path: string) => Promise<boolean>, specs: ScriptSpec[]): Promise<boolean> {
  for (const spec of specs) {
    const path = specPath(spec);
    if (!(await exists(`/w/{ws}/schedules/exists/${path}`))) continue;
    const current = JSON.parse(await w.call("GET", `/w/{ws}/schedules/get/${path}`)) as { enabled?: boolean };
    if (current.enabled) return true;
  }
  return false;
}

/** The schedules that replace the retired ones (roadmap 1F). */
const REPLACEMENTS = new Set(["talent/dispatch", "leads/sync_crm"]);

async function schedule(w: Api, exists: (path: string) => Promise<boolean>, spec: ScriptSpec, replacedWereOn = false) {
  const path = specPath(spec);
  if (spec.retiredSchedule) {
    // The dispatcher does this work now: turn the old schedule off (kept, so it can be turned back on by hand).
    if (await exists(`/w/{ws}/schedules/exists/${path}`)) {
      await w.write(`/w/{ws}/schedules/setenabled/${path}`, { enabled: false }, `disabling schedule ${path} (replaced by the dispatcher)`);
    }
    return;
  }
  if (!spec.schedule) return;
  // Notify schedules only with --enable-notify: never --enable-schedules, never the dispatcher swap.
  const enable =
    spec.folder === "notify" || spec.notifySchedule
      ? ENABLE_NOTIFY
      : spec.messagesWorkers
        ? ENABLE_CREW
        : spec.messagesCallers
        ? ENABLE_CALL_WHATSAPP
        : spec.publishesJobs
          ? ENABLE_JOBS
          : spec.name === "retention" || (spec.folder === "leads" && spec.name === "erase")
          ? ENABLE_RETENTION
          : ENABLE_SCHEDULES || (replacedWereOn && REPLACEMENTS.has(`${spec.folder ?? FOLDER}/${spec.name}`));
  const body = { schedule: spec.schedule.cron, timezone: TIMEZONE, args: {}, summary: spec.schedule.summary };
  if (await exists(`/w/{ws}/schedules/exists/${path}`)) {
    await w.write(`/w/{ws}/schedules/update/${path}`, body, `updating schedule ${path} (${spec.schedule.cron})`);
    if (enable) await w.write(`/w/{ws}/schedules/setenabled/${path}`, { enabled: true }, `enabling schedule ${path}`);
  } else {
    await w.write(
      "/w/{ws}/schedules/create",
      { path, script_path: path, is_flow: false, enabled: enable, ...body },
      `creating schedule ${path} (${spec.schedule.cron}, ${enable ? "enabled" : "disabled"})`,
    );
  }
}

async function route(w: Api, exists: (path: string) => Promise<boolean>, spec: ScriptSpec) {
  if (!spec.route) return;
  const path = specPath(spec);
  const body = {
    path,
    script_path: path,
    route_path: spec.route.path,
    workspaced_route: false,
    is_flow: false,
    http_method: spec.route.method,
    request_type: "sync",
    authentication_method: "none",
    is_static_website: false,
    wrap_body: false,
    raw_string: spec.route.rawBody ?? false,
    summary: spec.summary,
  };
  if (await exists(`/w/{ws}/http_triggers/exists/${path}`)) {
    await w.write(`/w/{ws}/http_triggers/update/${path}`, body, `updating route /api/r/${spec.route.path}`);
  } else {
    await w.write("/w/{ws}/http_triggers/create", body, `creating route /api/r/${spec.route.path}`);
  }
}

await main();
