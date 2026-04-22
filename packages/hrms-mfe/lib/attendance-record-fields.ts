/**
 * Normalize attendance API rows for UI: GPS, selfie (punch-in), status strings.
 */

import { parseLatLngString } from './reverse-geocode'

export function extractLatLngFromRecord(record: Record<string, unknown>): { lat: number; lng: number } | null {
  const tryObj = (o: unknown): { lat: number; lng: number } | null => {
    if (!o || typeof o !== 'object') return null
    const x = o as Record<string, unknown>
    const la = x.latitude ?? x.lat
    const ln = x.longitude ?? x.lng ?? x.lon
    if (typeof la === 'number' && typeof ln === 'number' && Number.isFinite(la) && Number.isFinite(ln)) {
      return { lat: la, lng: ln }
    }
    return null
  }

  const top = tryObj(record.location)
  if (top) return top

  const cin = record.checkIn ?? record.check_in
  const cinObj = typeof cin === 'object' && cin !== null ? (cin as Record<string, unknown>) : null
  if (cinObj) {
    const fromCin = tryObj(cinObj.location ?? cinObj)
    if (fromCin) return fromCin
  }

  const cout = record.checkOut ?? record.check_out
  const coutObj = typeof cout === 'object' && cout !== null ? (cout as Record<string, unknown>) : null
  if (coutObj) {
    const fromCout = tryObj(coutObj.location ?? coutObj)
    if (fromCout) return fromCout
  }

  const str =
    typeof record.location === 'string'
      ? record.location
      : typeof cinObj?.location === 'string'
        ? (cinObj.location as string)
        : ''
  if (str) {
    return parseLatLngString(str)
  }

  return null
}

/** Turn API string into something <img src> can use (fixes duplicate `data:`, MIME, bare base64). */
export function normalizeImageSrcString(raw: string): string | null {
  let t = raw.trim()
  if (!t) return null

  if (t.includes('data:image')) {
    const idx = t.indexOf('data:image')
    t = t.slice(idx)
    return t
  }
  if (t.startsWith('http://') || t.startsWith('https://')) return t
  if (t.startsWith('//')) return `https:${t}`
  // Host-style S3 URLs without scheme (backend often sends "bucket.s3.region.amazonaws.com/key")
  if (!/^https?:\/\//i.test(t) && /\.amazonaws\.com\//i.test(t)) {
    return `https://${t.replace(/^\/+/, '')}`
  }
  if (t.startsWith('/')) return t

  const cleaned = t.replace(/\s/g, '')
  if (/^[A-Za-z0-9+/=]+$/.test(cleaned) && cleaned.length >= 80) {
    let mime = 'image/jpeg'
    if (cleaned.startsWith('iVBORw0KGgo')) mime = 'image/png'
    else if (cleaned.startsWith('UklGR')) mime = 'image/webp'
    return `data:${mime};base64,${cleaned}`
  }

  // Avoid turning "bucket.s3....amazonaws.com/key" into "/bucket..." (breaks loading)
  if (/\.(jpe?g|png|gif|webp)(\?[^/]*)?$/i.test(t) || (t.includes('/') && !/\.amazonaws\.com/i.test(t))) {
    return t.startsWith('/') ? t : `/${t.replace(/^\/+/, '')}`
  }

  return null
}

function coerceSelfieString(v: unknown): string | null {
  if (typeof v === 'string') return v
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    const u =
      o.url ??
      o.href ??
      o.src ??
      o.path ??
      o.fileUrl ??
      o.file_url ??
      o.publicUrl ??
      o.public_url ??
      o.signedUrl ??
      o.signed_url ??
      o.presignedUrl ??
      o.presigned_url ??
      o.storageUrl ??
      o.storage_url ??
      o.previewUrl ??
      o.preview_url ??
      o.thumbnailUrl ??
      o.thumbnail_url
    if (typeof u === 'string') return u
  }
  return null
}

/** Pull strings from one-level arrays often used for media (`photos`, `attachments`). */
function firstStringFromArray(arr: unknown): string | null {
  if (!Array.isArray(arr) || arr.length === 0) return null
  const first = arr[0]
  return coerceSelfieString(first) ?? (typeof first === 'string' ? first : null)
}

/** Punch-in selfie: data URL, same-origin path, or any http(s) image URL the API returns. */
export function extractPunchInSelfie(record: Record<string, unknown>): string | null {
  const cin = record.checkIn ?? record.check_in
  const cinObj = typeof cin === 'object' && cin !== null ? (cin as Record<string, unknown>) : null
  const punchIn = record.punchIn ?? record.punch_in
  const punchInObj = typeof punchIn === 'object' && punchIn !== null ? (punchIn as Record<string, unknown>) : null
  const media = record.media
  const mediaObj = typeof media === 'object' && media !== null ? (media as Record<string, unknown>) : null

  const candidates: unknown[] = [
    record.selfie,
    record.selfieUrl,
    record.selfie_url,
    record.selfieURL,
    record.punchInPhoto,
    record.punch_in_photo,
    record.checkInSelfie,
    record.check_in_selfie,
    record.checkInSelfieUrl,
    record.check_in_selfie_url,
    record.photo,
    record.photoUrl,
    record.photo_url,
    record.checkInPhoto,
    record.check_in_photo,
    record.checkInPhotoUrl,
    record.check_in_photo_url,
    record.punchInImage,
    record.punch_in_image,
    record.punchInPhotoUrl,
    record.punch_in_photo_url,
    record.imageUrl,
    record.image_url,
    record.image,
    record.thumbnailUrl,
    record.thumbnail_url,
    record.mediaUrl,
    record.media_url,
    record.fileUrl,
    record.file_url,
    cinObj?.selfie,
    cinObj?.photo,
    cinObj?.picture,
    cinObj?.imageUrl,
    cinObj?.image_url,
    cinObj?.selfieUrl,
    cinObj?.selfie_url,
    cinObj?.photoUrl,
    cinObj?.photo_url,
    cinObj?.image,
    cinObj?.thumbnail,
    cinObj?.thumb,
    cinObj?.media,
    punchInObj?.selfie,
    punchInObj?.photo,
    punchInObj?.imageUrl,
    punchInObj?.image_url,
    mediaObj?.url,
    mediaObj?.selfie,
    mediaObj?.photo,
    firstStringFromArray(record.selfieUrls),
    firstStringFromArray(record.selfie_urls),
    firstStringFromArray(record.photos),
    firstStringFromArray(record.images),
    firstStringFromArray(record.attachments),
    firstStringFromArray(cinObj?.photos as unknown),
    firstStringFromArray(cinObj?.images as unknown),
    firstStringFromArray(cinObj?.attachments as unknown),
  ]

  for (const c of candidates) {
    const s = coerceSelfieString(c) ?? (typeof c === 'string' ? c : null)
    if (!s) continue
    const n = normalizeImageSrcString(s)
    if (n) return n
  }

  return null
}

/** Punch-out selfie / photo (checkout capture). */
export function extractPunchOutSelfie(record: Record<string, unknown>): string | null {
  const cout = record.checkOut ?? record.check_out ?? record.clockOut ?? record.clock_out
  const coutObj = typeof cout === 'object' && cout !== null ? (cout as Record<string, unknown>) : null
  const punchOut = record.punchOut ?? record.punch_out

  const candidates: unknown[] = [
    record.checkOutSelfie,
    record.check_out_selfie,
    record.checkOutPhoto,
    record.check_out_photo,
    record.checkOutPhotoUrl,
    record.check_out_photo_url,
    coutObj?.selfie,
    coutObj?.photo,
    coutObj?.imageUrl,
    coutObj?.image_url,
    typeof punchOut === 'object' && punchOut !== null
      ? (punchOut as Record<string, unknown>).selfie ?? (punchOut as Record<string, unknown>).photo
      : null,
  ]

  for (const c of candidates) {
    const s = coerceSelfieString(c) ?? (typeof c === 'string' ? c : null)
    if (!s) continue
    const n = normalizeImageSrcString(s)
    if (n) return n
  }

  return null
}

export function normalizeAttendanceStatus(status: unknown): string {
  if (status == null) return '—'
  const s = String(status).trim()
  if (!s) return '—'
  const key = s.toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_')
  const map: Record<string, string> = {
    present: 'Present',
    absent: 'Absent',
    absence: 'Absent',
    late: 'Late',
    half_day: 'Half Day',
    halfday: 'Half Day',
    on_leave: 'On Leave',
    onleave: 'On Leave',
    leave: 'On Leave',
    holiday: 'Holiday',
    week_off: 'Week Off',
    work_from_home: 'WFH',
    wfh: 'WFH',
  }
  return map[key] ?? s
}
