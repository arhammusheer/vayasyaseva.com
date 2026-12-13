"use client";

import { useId, useRef, useState } from "react";
import { jobsLocale } from "@/lib/i18n";
import { FileText, ImageIcon, Paperclip, X } from "lucide-react";
import { track } from "@/lib/measurement/gateway";
import { jobsCopy } from "@/content/pages/jobs";
import type { Locale } from "@/lib/i18n";
import { ATTACHMENT_MIME, INTAKE_LIMITS, type AttachmentKind } from "@/lib/talent-intake/rules";
import type { JobsStartResponse } from "@/lib/talent-intake/contract";
import { prepareUpload } from "@/lib/prepare-upload";

/**
 * Photos and documents on the jobs forms (/jobs, the role pages and
 * /jobs/apply): picking, checking, and the direct upload to R2 after
 * /api/jobs/start hands out the upload URLs.
 */

export const MAX_FILES = INTAKE_LIMITS.maxAttachments;
const EXTENSION_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};
const FILE_ACCEPT = "image/jpeg,image/png,image/webp,application/pdf,.pdf,.doc,.docx,application/msword";

export interface PickedFile {
  file: File;
  kind: AttachmentKind;
  /** The type of `body`: image/jpeg once a photo has been shrunk. */
  mime: string;
  /** The exact bytes that will be uploaded (src/lib/prepare-upload.ts). */
  body: Blob;
  resized: boolean;
}

function classify(file: File): { kind: AttachmentKind; mime: string } | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = file.type || EXTENSION_TYPES[ext] || "";
  for (const kind of ["image", "document"] as const) {
    if (ATTACHMENT_MIME[kind].test(mime)) return { kind, mime };
  }
  return null;
}

/** What /api/jobs/start is told about each file, in upload order: the size of the bytes we send, never File.size. */
export function declareFiles(files: PickedFile[]) {
  return files.map((f) => ({ kind: f.kind, mime: f.mime, size: f.body.size, name: f.file.name.slice(0, 200) }));
}

/** PUT with progress (fetch can't report upload progress), three attempts. */
async function upload(url: string, headers: Record<string, string>, body: Blob, onProgress: (p: number) => void) {
  for (let attempt = 1; ; attempt++) {
    try {
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", url);
        for (const [k, v] of Object.entries(headers)) xhr.setRequestHeader(k, v);
        xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
        xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`upload ${xhr.status}`)));
        xhr.onerror = () => reject(new Error("network"));
        xhr.send(body);
      });
      return;
    } catch (error) {
      if (attempt >= 3) throw error;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
}

/** An upload that failed after its retries, with the kind of file (for job_form_error). */
export class UploadFailed extends Error {
  constructor(public kind: string) {
    super("upload_failed");
  }
}

/** Uploads each body to its URL from /api/jobs/start, one after another. */
export async function uploadAll(
  uploads: JobsStartResponse["uploads"],
  bodies: Blob[],
  kinds: string[],
  onProgress: (n: number, total: number, percent: number) => void,
) {
  for (const [i, target] of uploads.entries()) {
    try {
      await upload(target.url, target.headers, bodies[i], (percent) => onProgress(i + 1, uploads.length, percent));
    } catch {
      throw new UploadFailed(kinds[i] ?? "unknown");
    }
  }
}

/** The picked files and the message for any that were turned away. */
export function useJobFiles(locale: Locale, onAdd?: () => void) {
  const t = jobsCopy[jobsLocale(locale)].form;
  const [files, setFilesState] = useState<PickedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  // Names of files still being read or shrunk, shown greyed in the list.
  const [preparing, setPreparing] = useState<string[]>([]);
  // The latest list and the running preparation, for a send that starts mid-way.
  const latest = useRef<PickedFile[]>([]);
  const pending = useRef<Promise<void>>(Promise.resolve());

  function setFiles(next: PickedFile[]) {
    latest.current = next;
    setFilesState(next);
  }

  function reject(reason: "wrong_type" | "too_large" | "too_many" | "unreadable", kind: string) {
    track("job_form_error", { reason: "file_rejected", checks: reason, file_kind: kind });
  }

  function add(list: FileList | null) {
    onAdd?.();
    setError(null);
    if (!list) return;
    const picked = Array.from(list);
    setPreparing((p) => [...p, ...picked.map((f) => f.name)]);
    // One file at a time, after any earlier batch: a decoded camera photo is tens of MB.
    const run = pending.current.then(async () => {
      const problems: string[] = [];
      for (const file of picked) {
        try {
          const type = classify(file);
          if (!type) {
            reject("wrong_type", "unknown");
            problems.push(`${file.name} ${t.files.wrongType}`);
            continue;
          }
          if (latest.current.length >= MAX_FILES) {
            reject("too_many", type.kind);
            problems.push(t.files.tooMany);
            continue;
          }
          let ready: PickedFile;
          try {
            const prepared = await prepareUpload(file, type.kind, type.mime);
            ready = { file, kind: type.kind, ...prepared };
          } catch {
            reject("unreadable", type.kind);
            problems.push(`${file.name} ${t.files.unreadable}`);
            continue;
          }
          // The limit applies to what is sent: a big photo that shrank below it is fine.
          if (ready.body.size > INTAKE_LIMITS.maxBytes[ready.kind]) {
            reject("too_large", ready.kind);
            problems.push(`${file.name} ${t.files.tooLarge}`);
            continue;
          }
          setFiles([...latest.current, ready]);
        } finally {
          setPreparing((p) => {
            const i = p.indexOf(file.name);
            return i < 0 ? p : [...p.slice(0, i), ...p.slice(i + 1)];
          });
        }
      }
      if (problems.length) setError([...new Set(problems)].join(" "));
    });
    pending.current = run.catch(() => {});
  }

  return {
    files,
    error,
    preparing,
    add,
    /** The list once every picked file is ready: what a send must use. */
    settled: async () => {
      await pending.current;
      return latest.current;
    },
    remove: (index: number) => setFiles(latest.current.filter((_, j) => j !== index)),
    clear: () => setFiles([]),
  };
}

/**
 * Take a photo / Choose files, then the list of what was picked. `compact`:
 * one quiet button (a phone's file chooser offers the camera too), and the
 * Aadhaar warning only once a file is picked.
 */
export function JobFilePicker({
  locale,
  picker,
  disabled,
  compact = false,
  optionalLabel,
}: {
  locale: Locale;
  picker: ReturnType<typeof useJobFiles>;
  disabled: boolean;
  compact?: boolean;
  optionalLabel?: string;
}) {
  const t = jobsCopy[jobsLocale(locale)].form;
  const optionalId = useId();
  const list = (
    <>
      {picker.files.length > 0 && (
        <ul className="jobs-file-list">
          {picker.files.map((f, i) => (
            <li key={`${f.file.name}-${i}`}>
              <span className="truncate">
                {f.kind === "image" ? t.labels.photo : t.labels.document} · {f.file.name}
              </span>
              <button type="button" aria-label={`${t.files.remove} ${f.file.name}`} onClick={() => picker.remove(i)} disabled={disabled}>
                <X size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {picker.preparing.length > 0 && (
        <ul className="jobs-file-list opacity-60" aria-busy="true">
          {picker.preparing.map((name, i) => (
            <li key={`${name}-${i}`}>
              <span className="truncate">{name}</span>
            </li>
          ))}
        </ul>
      )}
      {picker.error && <p className="jobs-error">{picker.error}</p>}
    </>
  );
  if (compact) {
    return (
      <div className="mt-5">
        <label className="quick-attach">
          <Paperclip size={16} aria-hidden="true" className="shrink-0" />
          <span>{t.steps.files.title}</span>
          <input type="file" accept={FILE_ACCEPT} multiple className="sr-only" disabled={disabled} aria-describedby={optionalLabel ? optionalId : undefined} onChange={(e) => { picker.add(e.target.files); e.target.value = ""; }} />
        </label>
        {/* Its own line: wrapped next to the label it split into a column at 360px. */}
        {optionalLabel && <p id={optionalId} className="quick-attach-note">{optionalLabel}</p>}
        {list}
        {picker.files.length > 0 && <p className="mt-2 text-sm text-muted-foreground">{t.steps.files.warning}</p>}
      </div>
    );
  }
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-3">
        <label className="jobs-file-button">
          <ImageIcon size={18} aria-hidden="true" /> {t.files.camera}
          <input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" className="sr-only" disabled={disabled} onChange={(e) => { picker.add(e.target.files); e.target.value = ""; }} />
        </label>
        <label className="jobs-file-button">
          <FileText size={18} aria-hidden="true" /> {t.files.choose}
          <input type="file" accept={FILE_ACCEPT} multiple className="sr-only" disabled={disabled} onChange={(e) => { picker.add(e.target.files); e.target.value = ""; }} />
        </label>
      </div>
      {list}
    </>
  );
}
