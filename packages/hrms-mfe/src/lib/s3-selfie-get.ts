import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3'

/**
 * Parse virtual-hosted–style S3 URL:
 * https://bucket.s3.region.amazonaws.com/key/parts
 */
export function parseVirtualHostedS3Url(input: string): { bucket: string; key: string; region: string } | null {
  let u: URL
  try {
    u = new URL(input)
  } catch {
    return null
  }
  if (u.protocol !== 'https:') return null
  const m = u.hostname.match(/^(.+)\.s3\.([a-z0-9-]+)\.amazonaws\.com$/i)
  if (!m) return null
  const bucket = m[1]
  const region = m[2]
  const key = u.pathname.replace(/^\//, '')
  if (!key) return null
  return { bucket, region, key }
}

/** Opt out with ATTENDANCE_SELFIE_S3_GET_ENABLED=false (e.g. no AWS keys on this deploy). */
export function isS3SelfieSdkDisabled(): boolean {
  return process.env.ATTENDANCE_SELFIE_S3_GET_ENABLED === 'false'
}

/**
 * When backend presign is not available, Next can read the object with IAM (ECS task role, env keys, or SSO profile in dev).
 *
 * By default this runs (unless ATTENDANCE_SELFIE_S3_GET_ENABLED=false). Without AWS credentials it will throw — handle in route.
 * Optional: ATTENDANCE_SELFIE_S3_BUCKET_ALLOWLIST=etelios-prod-storage,bucket2
 * Optional: ATTENDANCE_SELFIE_S3_KEY_PREFIX=attendance/selfies/ (default)
 */
export async function getSelfieViaS3Sdk(
  decodedHttpsUrl: string
): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  if (isS3SelfieSdkDisabled()) {
    return null
  }

  const parsed = parseVirtualHostedS3Url(decodedHttpsUrl)
  if (!parsed) return null

  const allow = process.env.ATTENDANCE_SELFIE_S3_BUCKET_ALLOWLIST?.trim()
  if (allow) {
    const set = new Set(allow.split(',').map((s) => s.trim()).filter(Boolean))
    if (!set.has(parsed.bucket)) return null
  }

  const keyPrefix = process.env.ATTENDANCE_SELFIE_S3_KEY_PREFIX?.trim() || 'attendance/selfies/'
  if (!parsed.key.startsWith(keyPrefix)) return null

  const region =
    process.env.AWS_REGION?.trim() ||
    process.env.AWS_DEFAULT_REGION?.trim() ||
    parsed.region

  const client = new S3Client({ region })
  const out = await client.send(
    new GetObjectCommand({
      Bucket: parsed.bucket,
      Key: parsed.key,
    })
  )

  if (!out.Body) return null
  const bytes = await out.Body.transformToByteArray()
  const contentType = (out.ContentType || 'image/jpeg').split(';')[0].trim()
  return { bytes, contentType }
}
