/**
 * Enquiry photo validation (issue #168).
 *
 * ⚠️ SERVER-ONLY: this module imports `sharp` (a native server dependency).
 * Never import it from a client component.
 *
 * The browser's `File.type`, file name and extension are attacker-controlled.
 * `submitEnquiry` used to keep any upload whose declared MIME type started
 * with `image/`, so HTML, script or SVG bytes labelled `image/png` could be
 * stored in the private bucket and attached to the office email. This helper
 * decides from the BYTES instead:
 *
 *   1. The file must start with a real JPEG, PNG or WebP signature.
 *   2. `sharp` must read metadata for that same format, and successfully
 *      decode the pixels (`stats()`), which rejects truncated/corrupt files
 *      and caps decompression-bomb dimensions via `limitInputPixels`.
 *
 * Only then is the buffer returned with a fixed, verified MIME type and
 * extension for storage and email. A file that fails any check returns `null`
 * and is dropped by the caller — photos are optional, so a bad file must never
 * cost the lead (D-85, D-150).
 */

import sharp from 'sharp'

export type VerifiedPhotoMime = 'image/jpeg' | 'image/png' | 'image/webp'
export type VerifiedPhotoExtension = 'jpg' | 'png' | 'webp'

export type VerifiedPhoto = {
  /** The original bytes that passed validation, read once. */
  buffer: Buffer
  /** Fixed by the detected file signature, never by the client. */
  mime: VerifiedPhotoMime
  /** Fixed by the detected file signature, never by the client. */
  extension: VerifiedPhotoExtension
}

export type EnquiryPhotoLimits = {
  maxPhotos: number
  maxBytes: number
}

type DetectedPhotoType = {
  format: 'jpeg' | 'png' | 'webp'
  mime: VerifiedPhotoMime
  extension: VerifiedPhotoExtension
}

/**
 * A 2MB file can still claim enormous dimensions and expand to gigabytes when
 * decoded (a "decompression bomb"). The browser resizes photos to 1920px on
 * the long edge before sending; 50 megapixels leaves ample headroom for a
 * legitimate direct upload while keeping a decode bounded.
 */
const MAX_PHOTO_PIXELS = 50_000_000

const SHARP_DECODE_OPTIONS = {
  /* Sharp's recommended setting for untrusted input: abort on any invalid pixel data. */
  failOn: 'warning' as const,
  limitInputPixels: MAX_PHOTO_PIXELS,
}

function matchesAt(buffer: Uint8Array, offset: number, signature: readonly number[]): boolean {
  if (buffer.byteLength < offset + signature.length) return false
  for (let index = 0; index < signature.length; index += 1) {
    if (buffer[offset + index] !== signature[index]) return false
  }
  return true
}

/** Detects an allowed format from its magic bytes alone. */
function detectPhotoType(buffer: Uint8Array): DetectedPhotoType | null {
  // JPEG: FF D8 FF
  if (matchesAt(buffer, 0, [0xff, 0xd8, 0xff])) {
    return { format: 'jpeg', mime: 'image/jpeg', extension: 'jpg' }
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (matchesAt(buffer, 0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { format: 'png', mime: 'image/png', extension: 'png' }
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    matchesAt(buffer, 0, [0x52, 0x49, 0x46, 0x46]) &&
    matchesAt(buffer, 8, [0x57, 0x45, 0x42, 0x50])
  ) {
    return { format: 'webp', mime: 'image/webp', extension: 'webp' }
  }

  return null
}

/**
 * Returns the verified bytes plus their fixed MIME type/extension, or `null`
 * when the bytes are not a real JPEG, PNG or WebP. Never throws: a decode
 * failure simply means "drop this optional photo".
 */
export async function verifyEnquiryPhoto(buffer: Buffer): Promise<VerifiedPhoto | null> {
  const detected = detectPhotoType(buffer)
  if (!detected) return null

  try {
    const metadata = await sharp(buffer, SHARP_DECODE_OPTIONS).metadata()
    if (metadata.format !== detected.format) return null

    // `metadata()` only parses the header. Decoding the pixels rejects truncated
    // files whose header still looks valid, and enforces the pixel cap.
    await sharp(buffer, SHARP_DECODE_OPTIONS).stats()
  } catch {
    return null
  }

  return { buffer, mime: detected.mime, extension: detected.extension }
}

/**
 * Pulls up to `limits.maxPhotos` files out of `formData.getAll('photos')`,
 * skipping anything that is not a real JPEG/PNG/WebP within `limits.maxBytes`.
 * The declared `File.type`, name and extension are ignored entirely. Invalid
 * entries are dropped, not rejected: photos are an enhancement, so a bad file
 * must not block a real enquiry (D-85, D-150).
 */
export async function extractValidEnquiryPhotos(
  formData: FormData,
  limits: EnquiryPhotoLimits
): Promise<VerifiedPhoto[]> {
  if (limits.maxPhotos <= 0) return []

  const photos: VerifiedPhoto[] = []

  for (const entry of formData.getAll('photos')) {
    if (photos.length >= limits.maxPhotos) break
    if (!(entry instanceof File) || entry.size <= 0 || entry.size > limits.maxBytes) {
      continue
    }

    let buffer: Buffer
    try {
      buffer = Buffer.from(await entry.arrayBuffer())
    } catch {
      continue
    }

    // Re-check the actual bytes, not the File metadata.
    if (buffer.byteLength === 0 || buffer.byteLength > limits.maxBytes) continue

    const verified = await verifyEnquiryPhoto(buffer)
    if (verified) photos.push(verified)
  }

  return photos
}
