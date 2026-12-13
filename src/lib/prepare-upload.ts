/**
 * Gets a picked file ready to upload, in the browser, before /api/jobs/start
 * is told its size.
 *
 * Two jobs:
 * 1. Exact bytes. Some Android pickers report a `File.size` that differs
 *    from the bytes they hand over (cloud photos, on-the-fly conversions).
 *    The submit route checks the stored object against the declared size,
 *    so a wrong size lost an applicant from the Haridwar ads (13 Dec 2026:
 *    four 413s in a row). Reading the file into memory first makes the
 *    declared size the size of the bytes we actually send.
 * 2. Smaller photos. A camera photo (12–50 MP, 3–15 MB) is scaled to at most
 *    MAX_EDGE px on its long side and re-encoded as JPEG. It still reads as a
 *    document, uploads in seconds on a weak connection, and a photo above
 *    the 10 MB limit is shrunk instead of turned away. Re-encoding also drops
 *    the photo's metadata (location, device).
 *
 * Documents (PDF, Word) are never changed, only read into memory.
 */

/** Long side, in pixels, of a re-encoded photo: certificates and ID text stay readable. */
export const MAX_EDGE = 2560;
/** Photos at or under this size and edge are sent as they are. */
const KEEP_UNDER_BYTES = 1.5 * 1024 * 1024;
const JPEG_QUALITY = 0.85;

export type Prepared = { body: Blob; mime: string; resized: boolean };

/** The file could not be read at all (a cloud photo that failed to download, a revoked picker grant). */
export class UnreadableFile extends Error {
  constructor() {
    super("unreadable");
  }
}

async function bytesOf(file: File, mime: string): Promise<Blob> {
  try {
    return new Blob([await file.arrayBuffer()], { type: mime });
  } catch {
    throw new UnreadableFile();
  }
}

async function encodeJpeg(source: ImageBitmap, width: number, height: number): Promise<Blob | null> {
  if (typeof OffscreenCanvas !== "undefined") {
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    // JPEG has no transparency: a transparent PNG goes on white, not black.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(source, 0, 0, width, height);
    return canvas.convertToBlob({ type: "image/jpeg", quality: JPEG_QUALITY });
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(source, 0, 0, width, height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY));
}

/** A smaller JPEG of the photo, or null when the browser can't decode it or the result isn't smaller. */
async function shrink(file: File, original: Blob): Promise<Blob | null> {
  if (typeof createImageBitmap !== "function") return null;
  let bitmap: ImageBitmap | null = null;
  try {
    // Decoding applies the photo's EXIF rotation, so the JPEG comes out upright.
    bitmap = await createImageBitmap(original);
    const long = Math.max(bitmap.width, bitmap.height);
    if (!long) return null;
    if (long <= MAX_EDGE && file.size <= KEEP_UNDER_BYTES && original.size <= KEEP_UNDER_BYTES) return null;
    const scale = Math.min(1, MAX_EDGE / long);
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const jpeg = await encodeJpeg(bitmap, width, height);
    return jpeg && jpeg.size > 0 && jpeg.size < original.size ? jpeg : null;
  } catch {
    return null;
  } finally {
    bitmap?.close();
  }
}

/** The exact bytes to upload for a picked file, a photo shrunk when that helps. */
export async function prepareUpload(file: File, kind: "image" | "document", mime: string): Promise<Prepared> {
  const original = await bytesOf(file, mime);
  if (original.size === 0) throw new UnreadableFile();
  if (kind !== "image") return { body: original, mime, resized: false };
  const jpeg = await shrink(file, original);
  return jpeg ? { body: jpeg, mime: "image/jpeg", resized: true } : { body: original, mime, resized: false };
}
