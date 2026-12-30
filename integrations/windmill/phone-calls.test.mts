// Phone calls end to end (f/leads/call_intake, f/leads/sync_crm): a call the
// phone assistant sent is checked, saved in PGlite and filed in an in-memory
// Twenty, linked to its crew request and person, and erased on request.
// Made-up data only: the repository is public.
import assert from "node:assert/strict";
import test from "node:test";
import { LEADS_SCHEMA, testDb } from "./test-db.mts";
import { callName, checkCall, type PhoneCall } from "./leads/lib/call.ts";
import { phoneAgent, RECORDINGS_BATCH, runCallRecordings, type Recordings } from "./leads/lib/call-recordings.ts";
import { runLeadErasure } from "./leads/lib/erase.ts";
import { CALLS_BATCH, LINK_TRIES, runCallsSync, saveCall } from "./leads/lib/run-calls.ts";
import { main, preprocessor } from "./leads/scripts/call_intake.ts";
import { runHealth } from "./platform/lib/run-health.ts";
import { setConfigForTests } from "./talent/lib/config.ts";
import { erasePerson } from "./talent/lib/crm.ts";
import type { Twenty, TwentyFiles, TwentyRecord } from "./talent/lib/twenty.ts";
import type { Query } from "./talent/lib/db.ts";

const sent = (over: Partial<PhoneCall> = {}): PhoneCall => ({
  callId: "0a1b2c3d-0000-4000-8000-000000000001",
  startedAt: "2026-12-30T11:37:12+00:00",
  seconds: 54,
  phone: "+919876543210",
  callBackNumber: "",
  kind: "wants workers",
  language: "Hindi",
  name: "Test Buyer",
  company: "Example Plastics",
  requirement: "20 helpers",
  city: "Haridwar",
  caseId: "",
  whatsapp: "",
  technicalProblem: false,
  transcript: "Agent: क्या मैं आपका नाम जान सकती हूँ?\nCaller: Test Buyer",
  ...over,
});

const PLURALS = ["people", "companies", "opportunities", "communications", "applications", "attachments", "noteTargets", "notes", "taskTargets", "tasks", "crewMembers", "phoneCalls"];

function fakeTwenty(seed: Record<string, TwentyRecord[]> = {}) {
  const store: Record<string, TwentyRecord[]> = Object.fromEntries(PLURALS.map((p) => [p, seed[p] ?? []]));
  let n = 0;
  const state = { failing: null as string | null };
  const get = (r: TwentyRecord, path: string) => path.split(".").reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], r);
  const crm: Twenty = {
    async find(plural, filter) {
      if (state.failing) throw new Error(state.failing);
      const trashed = filter.match(/^and\((.+),deletedAt\[is\]:NOT_NULL\)$/);
      const m = (trashed?.[1] ?? filter).match(/^(.+)\[eq\]:(".*")$/)!;
      return store[plural].filter((r) => get(r, m[1]) === JSON.parse(m[2]) && Boolean(r.deletedAt) === Boolean(trashed));
    },
    async create(plural, _singular, body) {
      const record = { id: `${plural}-${++n}`, ...body } as TwentyRecord;
      store[plural].push(record);
      return record;
    },
    async update(plural, id, body) {
      Object.assign(store[plural].find((x) => x.id === id)!, body);
    },
    async remove(plural, id) {
      const before = store[plural].length;
      store[plural] = store[plural].filter((x) => x.id !== id);
      return store[plural].length < before;
    },
  };
  return { crm, store, state };
}

const person = (id: string, digits: string, over: Record<string, unknown> = {}): TwentyRecord => ({ id, phones: { primaryPhoneNumber: digits }, ...over });
const due = (query: Query) => query(`UPDATE phone_calls SET next_attempt_at = now() WHERE status = 'pending'`);
const row = async (query: Query) => (await query<{ status: string; attempts: number; payload: unknown; last_error: string | null }>(`SELECT status, attempts, payload, last_error FROM phone_calls`))[0];
const quiet = () => {};

async function save(query: Query, over: Partial<PhoneCall> = {}) {
  const checked = checkCall(sent(over));
  assert.ok(checked.ok);
  return saveCall(query, checked.call);
}

test("a call is filed once with everything the assistant noted, and the inbox forgets what was said", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty({ people: [person("p1", "9876543210")] });
  assert.deepEqual(await save(query), { created: true });
  assert.deepEqual(await save(query), { created: false }, "sent again");
  assert.deepEqual(await runCallsSync({ query, crm: t.crm }), { recovered: 0, done: 1, retried: 0, dead: 0 });
  const [{ id, ...record }] = t.store.phoneCalls;
  assert.ok(id);
  assert.deepEqual(record, {
    name: "Example Plastics · 20 helpers", startedAt: "2026-12-30T11:37:12.000Z", kind: "WANTS_WORKERS",
    phone: { primaryPhoneNumber: "9876543210", primaryPhoneCountryCode: "IN", primaryPhoneCallingCode: "+91" },
    callerName: "Test Buyer", callerCompany: "Example Plastics", requirement: "20 helpers", city: "Haridwar", language: "HINDI", seconds: 54,
    transcript: sent().transcript, technicalProblem: false, caseId: "", callId: sent().callId, personId: "p1",
  });
  assert.deepEqual(await row(query), { status: "done", attempts: 1, payload: null, last_error: null });
  await save(query);
  await runCallsSync({ query, crm: t.crm });
  assert.equal(t.store.phoneCalls.length, 1, "sent again later: still one");
});

test("its crew request comes later: the call is there at once and linked afterwards", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty();
  await save(query, { caseId: "REQ-20261230-0A1B2C3D" });
  assert.equal((await runCallsSync({ query, crm: t.crm })).retried, 1);
  assert.equal(t.store.phoneCalls.length, 1);
  t.store.opportunities.push({ id: "o1", caseId: "REQ-20261230-0A1B2C3D", pointOfContactId: "p1" });
  await due(query);
  assert.equal((await runCallsSync({ query, crm: t.crm })).done, 1);
  assert.deepEqual(t.store.phoneCalls.map((c) => [c.opportunityId, c.personId]), [["o1", "p1"]]);
});

test("its crew request never comes: the call stays, unlinked, and nothing keeps retrying", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty();
  await save(query, { caseId: "REQ-20261230-0A1B2C3D" });
  for (let i = 0; i < LINK_TRIES; i++) {
    await runCallsSync({ query, crm: t.crm });
    await due(query);
  }
  assert.equal((await row(query)).status, "done");
  assert.equal(t.store.phoneCalls.length, 1);
});

test("Twenty down: the call waits, then is reported dead at the cap, by call ID only", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty();
  t.state.failing = "Twenty GET /people: HTTP 502 ";
  await save(query);
  const logged: string[] = [];
  for (let i = 0; i < 8; i++) {
    await runCallsSync({ query, crm: t.crm, log: (m) => logged.push(m) });
    await due(query);
  }
  assert.equal((await row(query)).status, "dead");
  assert.ok(logged.every((l) => !l.includes("Buyer") && !l.includes("98765")));
  const health = await runHealth({ talent: async () => ({ dead: {}, unknown: {}, stuck: {}, overdue: {}, oldest: null, erasureFailed: 0 }) as never, leads: (fn) => fn(query) });
  assert.deepEqual([health.ok, health.leads?.dead], [false, { phone_call: 1 }]);
});

test("a batch at a time, and a slowed-down Twenty ends the run", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty();
  for (let i = 0; i < CALLS_BATCH + 2; i++) await save(query, { callId: `call-${i}` });
  assert.equal((await runCallsSync({ query, crm: t.crm })).done, CALLS_BATCH);
  t.state.failing = "Twenty GET /people: HTTP 429 Limit reached";
  assert.equal((await runCallsSync({ query, crm: t.crm, log: quiet })).retried, 1);
});

test("what cannot be a call is refused; a hidden number, a foreign one and a new kind are not", () => {
  const refused = (over: Record<string, unknown>) => {
    const r = checkCall({ ...sent(), ...over });
    return r.ok ? [] : r.errors;
  };
  assert.deepEqual(refused({}), []);
  assert.deepEqual(refused({ phone: "", kind: "something new", language: "" }), []);
  assert.deepEqual(refused({ phone: "+14155550123" }), []);
  assert.deepEqual(refused({ callId: " " }), ["callId"]);
  assert.deepEqual(refused({ phone: "98765 43210" }), ["phone"]);
  assert.deepEqual(refused({ startedAt: "yesterday", seconds: -1, technicalProblem: "no" }), ["startedAt", "seconds", "technicalProblem"]);
  assert.deepEqual(refused({ transcript: "x".repeat(60_001) }), ["transcript"]);
  for (const body of [null, [], "x"]) assert.equal(checkCall(body).ok, false);
});

test("the name says who called and what about", () => {
  assert.equal(callName(sent()), "Example Plastics · 20 helpers");
  assert.equal(callName(sent({ company: "", kind: "injury" })), "Test Buyer · Injury");
  assert.equal(callName(sent({ company: "", name: "", kind: "hung up at the menu" })), "+919876543210 · Hung up at the menu");
  assert.equal(callName(sent({ company: "", name: "", phone: "", kind: "said nothing" })), "Hidden number · Said nothing");
  assert.equal(callName(sent({ kind: "toString" })), "Example Plastics · Not clear");
});

test("an enquiry erasure takes the number's calls, from Twenty and those still waiting; another number's stay", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty();
  await save(query, { callId: "a" });
  await save(query, { callId: "b", phone: "+919123456789", callBackNumber: "+919876543210" });
  await save(query, { callId: "c", phone: "+919123456789" });
  await runCallsSync({ query, crm: t.crm });
  await save(query, { callId: "waiting" });
  await save(query, { callId: "waiting-other", phone: "+919123456789" });
  await query(`INSERT INTO erasure_requests (phone) VALUES ('098765 43210')`);
  assert.equal((await runLeadErasure({ query, crm: t.crm })).erased?.phoneCalls, 2);
  assert.deepEqual(t.store.phoneCalls.map((c) => c.callId), ["c"]);
  assert.deepEqual((await query<{ call_id: string }>(`SELECT call_id FROM phone_calls WHERE payload IS NOT NULL`)).map((r) => r.call_id), ["waiting-other"]);
  assert.deepEqual(await query(`SELECT removed_calls, phone FROM erasure_requests`), [{ removed_calls: 2, phone: null }]);
});

test("an enquiry erasure by case ID takes that case's call only", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty({ opportunities: [{ id: "o1", caseId: "REQ-20261230-0A1B2C3D" }] });
  await query(`INSERT INTO leads (case_id, type, channel, payload, received_at) VALUES ('REQ-20261230-0A1B2C3D', 'business_enquiry.v1', 'agent', '{"phone":"+919876543210"}', now())`);
  await save(query, { callId: "a", caseId: "REQ-20261230-0A1B2C3D" });
  await save(query, { callId: "b" });
  await runCallsSync({ query, crm: t.crm });
  await query(`INSERT INTO erasure_requests (case_id) VALUES ('REQ-20261230-0A1B2C3D')`);
  await runLeadErasure({ query, crm: t.crm });
  assert.deepEqual(t.store.phoneCalls.map((c) => c.callId), ["b"]);
});

test("an applicant's erasure takes their calls, but not one that became a crew request", async () => {
  const t = fakeTwenty({
    phoneCalls: [
      { id: "1", callId: "job", phone: { primaryPhoneNumber: "9876543210" } },
      { id: "2", callId: "crew", phone: { primaryPhoneNumber: "9876543210" }, opportunityId: "o1" },
    ],
  });
  await erasePerson(t.crm, "+919876543210");
  assert.deepEqual(t.store.phoneCalls.map((c) => c.callId), ["crew"]);
});

test("the route: a wrong secret is refused and its body dropped; an invalid call says which fields, never their values", async () => {
  setConfigForTests({ call_webhook_secret: "s3cret" });
  try {
    assert.deepEqual(await preprocessor({ headers: { "X-VSPL-Call-Secret": "s3cret" }, body: { callId: "x" } }), { authorized: true, body: { callId: "x" } });
    assert.deepEqual(await preprocessor({ headers: { "x-vspl-call-secret": "nope" }, body: { callId: "x" } }), { authorized: false, body: null });
    assert.deepEqual(await preprocessor({ body: { callId: "x" } }), { authorized: false, body: null });
  } finally {
    setConfigForTests(null);
  }
  assert.equal((await main(false, null)).wm_status_code, 403);
  const invalid = await main(true, sent({ phone: "98765 43210" }));
  assert.equal(invalid.wm_status_code, 400);
  assert.deepEqual(invalid.result, { ok: false, error: "Invalid call: phone" });
});

function fakeAgent(sounds: Record<string, Blob | null>) {
  const taken: string[] = [];
  const forgotten: string[] = [];
  const agent: Recordings = {
    waiting: async () => Object.keys(sounds).filter((id) => !taken.includes(id)),
    fetch: async (id) => sounds[id],
    taken: async (id) => void taken.push(id),
    forget: async (phone) => void forgotten.push(phone),
  };
  return { agent, taken, forgotten };
}

function fakeFiles() {
  const put: number[] = [];
  const state = { failing: false };
  const files: TwentyFiles = {
    attachmentFileFieldId: async () => "field",
    createFileUpload: async (_name: string, _size: number, fieldId: string) => {
      assert.equal(fieldId, "field");
      if (state.failing) throw new Error("Twenty createFileUpload: HTTP 503");
      return { fileId: `file-${put.length + 1}`, uploadUrl: "https://twenty.example/upload" };
    },
    put: async (_url: string, body: Blob) => void put.push(body.size),
    completeFileUpload: async () => undefined,
  } as unknown as TwentyFiles;
  return { files, put, state };
}

test("a call's recording is attached to it once, and only then let go by the assistant", async () => {
  const t = fakeTwenty({ phoneCalls: [{ id: "call-1", callId: "a" }] });
  const f = fakeFiles();
  const a = fakeAgent({ a: new Blob(["sound"], { type: "video/mp4" }), "not-in-twenty-yet": new Blob(["sound"]) });

  f.state.failing = true;
  assert.match((await runCallRecordings({ crm: t.crm, files: f.files, agent: a.agent })).error!, /503/);
  assert.deepEqual([a.taken, t.store.attachments], [[], []], "a failed upload loses nothing");

  f.state.failing = false;
  assert.deepEqual(await runCallRecordings({ crm: t.crm, files: f.files, agent: a.agent }), { attached: 1, waiting: 1 });
  assert.deepEqual(a.taken, ["a"]);
  assert.partialDeepStrictEqual(t.store.attachments, [{ name: "call-a.mp4", fileCategory: "AUDIO", targetPhoneCallId: "call-1", file: [{ fileId: "file-1", label: "call-a.mp4" }] }]);

  // The assistant was not told: the second run finds the file and only tells it.
  a.taken.length = 0;
  assert.equal((await runCallRecordings({ crm: t.crm, files: f.files, agent: a.agent })).attached, 0);
  assert.deepEqual([a.taken, f.put.length, t.store.attachments.length], [["a"], 1, 1]);
});

test("a call that has its recording as an MP3 from before is not given another", async () => {
  const t = fakeTwenty({ phoneCalls: [{ id: "call-1", callId: "a" }], attachments: [{ id: "old", name: "call-a.mp3", targetPhoneCallId: "call-1" }] });
  const a = fakeAgent({ a: new Blob(["sound"], { type: "video/mp4" }) });
  assert.equal((await runCallRecordings({ crm: t.crm, files: fakeFiles().files, agent: a.agent })).attached, 0);
  assert.deepEqual([a.taken, t.store.attachments.length], [["a"], 1]);
});

test("a recording that is gone stops nothing, and one run takes only a few", async () => {
  const ids = Array.from({ length: RECORDINGS_BATCH + 2 }, (_, i) => `r${i}`);
  const t = fakeTwenty({ phoneCalls: ids.map((id) => ({ id: `call-${id}`, callId: id })) });
  const a = fakeAgent({ ...Object.fromEntries(ids.map((id) => [id, new Blob(["x"])])), r0: null });
  assert.deepEqual(await runCallRecordings({ crm: t.crm, files: fakeFiles().files, agent: a.agent }), { attached: RECORDINGS_BATCH - 1, waiting: 2 });
});

test("the assistant is asked with the shared secret", async () => {
  const asked: string[] = [];
  const agent = phoneAgent("made-up", (async (url: string, init: RequestInit) => {
    assert.equal((init.headers as Record<string, string>)["x-vspl-call-secret"], "made-up");
    asked.push(`${init.method} ${new URL(url).pathname}`);
    return url.endsWith("/recordings") ? Response.json({ waiting: ["a"] }) : new Response(null, { status: url.endsWith("/gone") ? 404 : 200 });
  }) as typeof fetch);
  assert.deepEqual(await agent.waiting(), ["a"]);
  assert.equal(await agent.fetch("gone"), null);
  await agent.taken("a");
  await agent.forget("+91 98765 43210");
  assert.deepEqual(asked, ["GET /recordings", "GET /recordings/gone", "DELETE /recordings/a", "DELETE /callers/919876543210"]);
});

test("erasing a caller takes the recordings and what the assistant remembers too", async () => {
  const { query } = await testDb(LEADS_SCHEMA);
  const t = fakeTwenty({
    phoneCalls: [{ id: "call-1", callId: "a", phone: { primaryPhoneNumber: "9876543210" } }],
    attachments: [{ id: "sound-1", targetPhoneCallId: "call-1" }, { id: "sound-2", targetPhoneCallId: "call-2" }],
  });
  const a = fakeAgent({});
  await query(`INSERT INTO erasure_requests (phone) VALUES ('+919876543210')`);
  assert.equal((await runLeadErasure({ query, crm: t.crm, agent: a.agent })).erased?.phoneCalls, 1);
  assert.deepEqual(t.store.attachments.map((x) => x.id), ["sound-2"]);
  assert.deepEqual(a.forgotten, ["+919876543210"]);
});
