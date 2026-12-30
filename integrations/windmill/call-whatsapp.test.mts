// The WhatsApp message after a phone call (f/leads/call_whatsapp): who gets
// one, with which page; sent once, followed, answered and erased, against
// PGlite, an in-memory Twenty and a fake Fast2SMS. Made-up data only: the
// repository is public.
import assert from "node:assert/strict";
import test from "node:test";
import { LEADS_SCHEMA, testDb } from "./test-db.mts";
import { checkCall, type PhoneCall } from "./leads/lib/call.ts";
import { CALL_LOCALES, CALL_TEMPLATE_TEXT, jobsPage, messageFor, renderCallMessage, workPage, type CallLocale } from "./leads/lib/call-messages.ts";
import { runLeadErasure } from "./leads/lib/erase.ts";
import { runCallMessages, type CallMessagesDeps } from "./leads/lib/run-call-messages.ts";
import { runCallsSync, saveCall } from "./leads/lib/run-calls.ts";
import { CALL_REPLY_SAVE } from "./leads/lib/sql.ts";
import type { Query } from "./talent/lib/db.ts";
import type { Twenty, TwentyRecord } from "./talent/lib/twenty.ts";
import type { WhatsAppReport, WhatsAppResponse } from "./talent/lib/whatsapp-ack.ts";
import { templateComponents, TEMPLATES } from "./whatsapp-templates.mts";
import { variableCount } from "./talent/lib/crew-templates.ts";

const PHONE = "+919876543210";
const call = (over: Partial<PhoneCall> = {}): PhoneCall => ({
  callId: "c-1", startedAt: "2026-12-30T11:37:12.000Z", seconds: 54, phone: PHONE, callBackNumber: "", kind: "wants workers", language: "Hindi",
  name: "Test Buyer", company: "Example Plastics", requirement: "10 loaders", city: "Haridwar", caseId: "VS-1", whatsapp: "yes",
  technicalProblem: false, transcript: "Agent: hello", ...over,
});
const TEMPLATE_IDS = { summary: { "en-IN": 1, "hi-IN": 2, "kn-IN": 3, "te-IN": 4 }, jobs: { "en-IN": 5, "hi-IN": 6, "kn-IN": 7, "te-IN": 8 } };

async function setup() {
  const { query } = await testDb(LEADS_SCHEMA);
  const plurals = ["people", "companies", "opportunities", "communications", "applications", "attachments", "noteTargets", "notes", "taskTargets", "tasks", "crewMembers", "phoneCalls"];
  const store: Record<string, TwentyRecord[]> = Object.fromEntries(plurals.map((p) => [p, []]));
  store.people.push({ id: "p1", phones: { primaryPhoneNumber: "9876543210" }, personType: "CLIENT_CONTACT" });
  store.opportunities.push({ id: "o1", caseId: "VS-1", pointOfContactId: "p1" });
  let n = 0;
  const get = (r: TwentyRecord, path: string) => path.split(".").reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], r);
  const crm: Twenty = {
    async find(plural, filter) {
      const trashed = filter.match(/^and\((.+),deletedAt\[is\]:NOT_NULL\)$/);
      const m = (trashed?.[1] ?? filter).match(/^(.+)\[eq\]:(".*")$/)!;
      return trashed ? [] : store[plural].filter((r) => get(r, m[1]) === JSON.parse(m[2]));
    },
    async create(plural, _singular, body) {
      const record = { id: `${plural}-${++n}`, ...body } as TwentyRecord;
      store[plural].push(record);
      return record;
    },
    async update(plural, id, body) { Object.assign(store[plural].find((x) => x.id === id)!, body); },
    async remove(plural, id) {
      const before = store[plural].length;
      store[plural] = store[plural].filter((x) => x.id !== id);
      return store[plural].length < before;
    },
  };
  const world = { sent: [] as { phone: string; values: string[]; template: number }[], notes: [] as Parameters<CallMessagesDeps["notify"]>[0][], report: null as WhatsAppReport | null, answer: undefined as WhatsAppResponse | undefined };
  const deps: CallMessagesDeps = {
    query, crm, templates: TEMPLATE_IDS, onlyPhones: null,
    async sendWhatsApp(m, template) {
      world.sent.push({ phone: m.phone, values: m.values, template });
      return world.answer ?? { statusCode: 200, body: { status: true, request_id: `r${world.sent.length}` } };
    },
    lookupWhatsApp: async () => world.report,
    notify: async (e) => { world.notes.push(e); return true; },
  };
  const run = (over: Partial<CallMessagesDeps> = {}) => runCallMessages({ ...deps, ...over });
  const sync = () => runCallsSync({ query, crm });
  return { query, crm, store, world, run, sync };
}
const later = (query: Query) => query("UPDATE call_messages SET checked_at = now() - interval '1 hour'");

test("only a caller who said yes, on an Indian mobile, about workers or a job", () => {
  assert.ok(messageFor(call()));
  for (const over of [{ whatsapp: "no" }, { whatsapp: "" }, { phone: "" }, { phone: "+911334123456" }, { phone: "+14155550100" },
    { kind: "injury" }, { kind: "client complaint" }, { kind: "sales call" }, { kind: "not clear" }]) {
    assert.equal(messageFor(call(over)), null, JSON.stringify(over));
  }
  const made = checkCall({ ...call(), whatsapp: "maybe" });
  assert.deepEqual(made.ok ? [] : made.errors, ["whatsapp"]);
});

test("the summary says what was noted, in the call's language, and what was not said is left for the call", () => {
  const m = messageFor(call({ language: "English", company: "", requirement: "10 loaders\nand | 5 packers" }))!;
  assert.deepEqual(m.values.slice(0, 3), ["10 loaders and / 5 packers", "Haridwar", "we will ask you on the call"]);
  const text = renderCallMessage(m.kind, m.locale, m.values);
  assert.match(text, /GST certificate/);
  assert.doesNotMatch(text, /\{\{/);
  for (const [language, locale] of [["Hindi", "hi-IN"], ["Kannada", "kn-IN"], ["Telugu", "te-IN"], ["", "hi-IN"], ["Other", "hi-IN"]]) {
    assert.equal(messageFor(call({ language }))!.locale, locale);
  }
});

test("the page that fits", () => {
  const jobs = (city: string, work: string, locale: CallLocale) => jobsPage(city, work, locale).replace("https://www.vayasyaseva.com", "");
  assert.equal(jobs("Haridwar", "helper", "hi-IN"), "/hi-in/jobs/haridwar");
  assert.equal(jobs("SIDCUL, Haridwar", "", "en-IN"), "/en-in/jobs/haridwar");
  assert.equal(jobs("Bangalore", "packing", "kn-IN"), "/kn-in/jobs/bengaluru");
  assert.equal(jobs("Visakhapatnam", "", "te-IN"), "/en-in/jobs/visakhapatnam");
  assert.equal(jobs("Noida", "forklift operator", "hi-IN"), "/hi-in/jobs/forklift-operator", "no jobs page for Delhi NCR: by the work");
  assert.equal(jobs("", "electrician", "kn-IN"), "/en-in/jobs/electrician");
  assert.equal(jobs("Pune", "any work", "kn-IN"), "/kn-in/jobs");
  const work = (requirement: string, city: string) => workPage(requirement, city).replace("https://www.vayasyaseva.com/en-in", "");
  assert.equal(work("6 housekeeping staff", "Whitefield, Bengaluru"), "/services/housekeeping/bengaluru");
  assert.equal(work("6 housekeeping staff", "Haridwar"), "/services/housekeeping");
  assert.equal(work("10 loaders and 5 packers", "Haridwar"), "/services/loading-unloading-labour");
  assert.equal(work("20 helpers", "Pune"), "/services/factory-labour");
  assert.equal(work("a team of 40", "Gurgaon"), "/locations/delhi-ncr");
  assert.equal(work("Asked for a call back", ""), "/services");
});

test("every template: its variables have examples, none starts or ends with one, no em dash, one name in every language", () => {
  assert.equal(CALL_TEMPLATE_TEXT.length, 2 * CALL_LOCALES.length);
  assert.equal(new Set(CALL_TEMPLATE_TEXT.map((t) => `${t.name}/${t.language}`)).size, CALL_TEMPLATE_TEXT.length);
  for (const t of CALL_TEMPLATE_TEXT) {
    assert.equal(variableCount(t), t.example.length, t.name);
    assert.doesNotMatch(t.text, /^\{\{|\}\}$|\u2014/, t.name);
    assert.ok(t.text.length <= 1024, "Meta's limit");
  }
  const submitted = TEMPLATES.filter((t) => t.group === "call");
  assert.equal(submitted.length, 8);
  assert.deepEqual(Object.keys(templateComponents(submitted[0])[0]), ["type", "text", "example"]);
});

test("sent once, followed to read, and shown on the call and its crew request", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call());
  await saveCall(query, call());
  await run();
  await run();
  assert.equal(world.sent.length, 1);
  assert.deepEqual([world.sent[0].phone, world.sent[0].template], [PHONE, 2]);
  assert.equal(store.communications.length, 0, "the call is not in Twenty yet");
  await sync();
  await run();
  assert.equal(store.phoneCalls[0].whatsapp, "SENT");
  const [comm] = store.communications;
  assert.deepEqual([comm.channel, comm.direction, comm.deliveryStatus, comm.opportunityId, comm.personId], ["WHATSAPP", "OUTBOUND", "SENT", "o1", "p1"]);
  assert.match(String(comm.body), /10 loaders/);
  for (const [outcome, shown] of [["delivered", "DELIVERED"], ["read", "READ"]] as const) {
    world.report = { outcome, detail: outcome, at: null };
    await later(query);
    await run();
    assert.equal(store.phoneCalls[0].whatsapp, shown);
  }
  assert.equal(store.communications.length, 1);
  assert.equal((await run()).crm, 0, "nothing is written twice");
});

test("a job seeker nobody knows in Twenty: the call shows it, without a loose Communication", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call({ kind: "job seeker", phone: "+919812345678", caseId: "", requirement: "helper" }));
  await sync();
  await run();
  assert.deepEqual(world.sent[0].values, ["https://www.vayasyaseva.com/hi-in/jobs/haridwar"]);
  assert.equal(store.phoneCalls[0].whatsapp, "SENT");
  assert.equal(store.communications.length, 0);
});

test("said no: nothing is planned, and the call says so", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call({ whatsapp: "no" }));
  await sync();
  await run();
  assert.equal(world.sent.length, 0);
  assert.equal(store.phoneCalls[0].whatsapp, "SAID_NO");
});

test("not sent: no approved template, not a test number, or two hours late; the call says so", async () => {
  for (const [over, make, why] of [
    [{ templates: { summary: {}, jobs: {} } }, null, /No approved/],
    [{ onlyPhones: new Set(["+919800000000"]) }, null, /Not a test number/],
    [{}, "UPDATE call_messages SET created_at = now() - interval '3 hours'", /two hours/],
  ] as const) {
    const { query, store, world, run, sync } = await setup();
    await saveCall(query, call());
    if (make) await query(make);
    await sync();
    await run(over);
    assert.equal(world.sent.length, 0);
    assert.equal(store.phoneCalls[0].whatsapp, "NOT_SENT");
    assert.match((await query<{ error: string }>("SELECT error FROM call_messages"))[0].error, why);
  }
});

test("a refusal shows Failed; an unclear answer is never sent again", async () => {
  const { query, store, world, run, sync } = await setup();
  world.answer = { statusCode: 400, body: { status: false, message: "not on WhatsApp" } };
  await saveCall(query, call());
  await sync();
  await run();
  assert.equal(store.phoneCalls[0].whatsapp, "FAILED");
  assert.match(String(store.communications[0].error), /not on WhatsApp/);
  world.answer = { error: "request failed" };
  await saveCall(query, call({ callId: "c-2", requirement: "12 loaders" }));
  await run();
  await run();
  assert.equal(world.sent.length, 2);
});

test("the same caller asking the same thing again that day gets one message; something new gets another", async () => {
  const { query, world, run } = await setup();
  await saveCall(query, call());
  await run();
  await saveCall(query, call({ callId: "c-2" }));
  await saveCall(query, call({ callId: "c-3", requirement: "20 packers" }));
  await run();
  assert.deepEqual(world.sent.map((m) => m.values[0]), ["10 loaders", "20 packers"]);
});

test("their papers come back: on the crew request, one notification, and the text is cleared here", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call());
  await sync();
  await run();
  const reply = (key: string, type: string, body: string | null, phone = PHONE) => query(CALL_REPLY_SAVE, [phone, key, type, body]);
  assert.equal((await reply("k1", "document", "gst.pdf")).length, 1);
  assert.equal((await reply("k1", "document", "gst.pdf")).length, 0, "the webhook sent it twice");
  await reply("k2", "text", "Plot 12, Sector 4");
  assert.equal((await reply("k3", "text", "hello", "+919811111111")).length, 0, "somebody we did not write to");
  await run();
  const inbound = store.communications.filter((c) => c.direction === "INBOUND");
  assert.deepEqual(inbound.map((c) => c.opportunityId), ["o1", "o1"]);
  assert.match(String(inbound[0].body), /Sent a file \(document\).*WhatsApp Business app/);
  assert.equal(store.phoneCalls[0].whatsapp, "REPLIED");
  assert.equal(new Set(world.notes.map((e) => e.dedupeKey)).size, 1);
  assert.doesNotMatch(world.notes[0].title + world.notes[0].summary, /Test Buyer|98765/, "who it is goes in pii only");
  assert.deepEqual(await query("SELECT count(*)::int AS n FROM call_replies WHERE body IS NOT NULL"), [{ n: 0 }]);
});

test("a later delivery report does not take Replied away, and old messages are forgotten", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call());
  await sync();
  await run();
  await query(CALL_REPLY_SAVE, [PHONE, "k1", "text", "yes"]);
  world.report = { outcome: "read", detail: "read", at: null };
  await later(query);
  await run();
  assert.equal(store.phoneCalls[0].whatsapp, "REPLIED");
  await query("UPDATE call_messages SET created_at = now() - interval '4 days'");
  await run();
  assert.deepEqual(await query("SELECT variables FROM call_messages"), [{ variables: null }]);
  await query("UPDATE call_messages SET created_at = now() - interval '15 days'");
  await run();
  assert.deepEqual(await query("SELECT id FROM call_messages"), []);
});

test("Twenty down: the message still goes, and Twenty catches up", async () => {
  const { query, store, world, run, sync } = await setup();
  await saveCall(query, call());
  await run({ crm: null });
  assert.equal(world.sent.length, 1);
  await sync();
  await run();
  assert.equal(store.phoneCalls[0].whatsapp, "SENT");
});

test("an erasure by phone takes the number's messages and replies here", async () => {
  const { query, crm, run, sync } = await setup();
  await saveCall(query, call());
  await saveCall(query, call({ callId: "c-9", phone: "+919811111111", caseId: "" }));
  await sync();
  await run();
  await query(CALL_REPLY_SAVE, [PHONE, "k1", "text", "yes"]);
  await query("INSERT INTO erasure_requests (phone) VALUES ($1)", ["98765 43210"]);
  await runLeadErasure({ query, crm });
  assert.deepEqual(await query("SELECT phone FROM call_messages"), [{ phone: "+919811111111" }]);
  assert.deepEqual(await query("SELECT key FROM call_replies"), []);
});
