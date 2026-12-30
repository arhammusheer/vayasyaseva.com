/**
 * The sound of each call the phone assistant answered, from the assistant's
 * own volume into Twenty, as a file on the phone call (f/leads/sync_crm, after
 * the calls). The assistant deletes a recording once it is told it is here,
 * and by itself after a week.
 *
 * Replay-safe: a call that already has its file is not given another, and a
 * recording whose call is not in Twenty yet waits for the next run.
 */
import { eq, type Twenty, type TwentyFiles } from "../../talent/lib/twenty.ts";

/** Each takes about four requests of the 100 a minute Twenty allows, and leaves the calls their share. */
export const RECORDINGS_BATCH = 3;
/** The longest call is six minutes, at 350 KB a minute. */
export const RECORDING_MOST_BYTES = 5_000_000;

export interface Recordings {
  waiting(): Promise<string[]>;
  /** Null when it is gone. */
  fetch(callId: string): Promise<Blob | null>;
  taken(callId: string): Promise<void>;
  /** What the assistant remembers of a number, for erasure. */
  forget(phone: string): Promise<void>;
}

export const PHONE_AGENT_URL = "http://phone-agent.growth.svc.cluster.local";

export function phoneAgent(secret: string, fetchImpl: typeof fetch = fetch, base = PHONE_AGENT_URL): Recordings {
  async function ask(path: string, method = "GET", gone = false): Promise<Response | null> {
    const res = await fetchImpl(`${base}${path}`, { method, headers: { "x-vspl-call-secret": secret }, signal: AbortSignal.timeout(20_000) });
    if (gone && res.status === 404) return null;
    if (!res.ok) throw new Error(`Phone assistant ${method} /${path.split("/")[1]}: HTTP ${res.status}`);
    return res;
  }
  return {
    waiting: async () => ((await (await ask("/recordings"))!.json()) as { waiting: string[] }).waiting,
    fetch: async (callId) => (await ask(`/recordings/${encodeURIComponent(callId)}`, "GET", true))?.blob() ?? null,
    taken: async (callId) => void (await ask(`/recordings/${encodeURIComponent(callId)}`, "DELETE")),
    forget: async (phone) => void (await ask(`/callers/${phone.replace(/\D/g, "")}`, "DELETE")),
  };
}

export interface RecordingsResult {
  attached: number;
  waiting: number;
  error?: string;
}

export async function runCallRecordings(deps: { crm: Twenty; files: TwentyFiles; agent: Recordings }): Promise<RecordingsResult> {
  const result: RecordingsResult = { attached: 0, waiting: 0 };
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
        if (!sound) continue;
        if (sound.size > RECORDING_MOST_BYTES) throw new Error(`the recording of call ${callId} is too large (${sound.size} bytes)`);
        // An MP4 with only sound in it. Twenty plays that on the page, and offers an MP3 only as a download.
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
  } catch (err) {
    // The recording stays with the assistant for the next run. The call and its transcript are in Twenty already.
    result.error = (err instanceof Error ? err.message : "unknown error").slice(0, 300);
  }
  return result;
}
