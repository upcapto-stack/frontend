import { Buffer } from 'node:buffer'

import { NextRequest, NextResponse } from 'next/server'

import { getAttendanceApiUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getSelfieViaS3Sdk, isS3SelfieSdkDisabled } from '@/lib/s3-selfie-get'

export const dynamic = 'force-dynamic'

const TIMEOUT_MS = 20000

/** Only proxy HTTPS URLs to our S3-style hosts (SSRF protection). */
function isAllowedS3HttpsUrl(urlStr: string): boolean {
  try {
    const u = new URL(urlStr)
    if (u.protocol !== 'https:') return false
    const h = u.hostname.toLowerCase()
    if (h.includes('.s3.') && h.endsWith('.amazonaws.com')) return true
    if (h.startsWith('s3.') && h.endsWith('.amazonaws.com')) return true
    return false
  } catch {
    return false
  }
}

function pickPresignedUrlFromJson(j: Record<string, unknown>): string | null {
  const direct =
    (typeof j.url === 'string' && j.url) ||
    (typeof j.presignedUrl === 'string' && j.presignedUrl) ||
    (typeof j.presigned_url === 'string' && j.presigned_url) ||
    (typeof j.downloadUrl === 'string' && j.downloadUrl) ||
    (typeof j.download_url === 'string' && j.download_url) ||
    (typeof j.signedUrl === 'string' && j.signedUrl)
  if (direct) return direct
  const data = j.data
  if (data && typeof data === 'object') {
    const d = data as Record<string, unknown>
    return (
      (typeof d.url === 'string' && d.url) ||
      (typeof d.downloadUrl === 'string' && d.downloadUrl) ||
      (typeof d.presignedUrl === 'string' && d.presignedUrl) ||
      null
    )
  }
  return null
}

/**
 * GET /api/attendance/selfie-image?u=<encoded https S3 URL>
 * Authenticated proxy: private buckets return 403 to the browser; we ask the backend for a presigned URL
 * or raw bytes, then stream to the client.
 *
 * Backend teams can implement any of the candidate paths below, or set ATTENDANCE_SELFIE_PRESIGN_URL_TEMPLATE
 * (e.g. `https://api.example.com/api/attendance/selfie/presign?url={{url}}`).
 */
export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('u')
  if (!raw) {
    return NextResponse.json({ error: 'missing u' }, { status: 400 })
  }
  let decoded: string
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    return NextResponse.json({ error: 'bad u' }, { status: 400 })
  }

  if (!isAllowedS3HttpsUrl(decoded)) {
    return NextResponse.json({ error: 'URL not allowed' }, { status: 400 })
  }

  const authFromHeader = request.headers.get('authorization') || request.headers.get('Authorization')
  const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
  const cookieToken =
    request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
  const token = bearerFromHeader || cookieToken
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const authHeader = authFromHeader?.trim() || `Bearer ${token}`

  // Same as GET /api/attendance: header first, then JWT claims (browser fetch often omits X-Tenant-Id).
  let tenantId: string | null =
    request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
  const tokenForClaims = bearerFromHeader || cookieToken
  if (tokenForClaims && !tenantId) {
    try {
      const parts = tokenForClaims.split('.')
      if (parts.length === 3) {
        const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
        const p = JSON.parse(raw) as Record<string, unknown>
        const t =
          p.tenantId ?? p.tenant_id ?? p.organizationId ?? p.organization_id ?? null
        tenantId = typeof t === 'string' && t.trim() ? t.trim() : null
      }
    } catch {
      /* ignore */
    }
  }

  // Direct S3 GetObject (default on unless ATTENDANCE_SELFIE_S3_GET_ENABLED=false). Needs IAM / AWS env / ECS role.
  let s3Error: string | null = null
  if (!isS3SelfieSdkDisabled()) {
    try {
      const direct = await getSelfieViaS3Sdk(decoded)
      if (direct) {
        return new NextResponse(Buffer.from(direct.bytes), {
          status: 200,
          headers: {
            'Content-Type': direct.contentType,
            'Cache-Control': 'private, max-age=300',
          },
        })
      }
    } catch (e) {
      s3Error = e instanceof Error ? e.message : String(e)
      console.warn('[selfie-image] S3 SDK get failed', e)
    }
  }

  const BACKEND = getBackendApiUrl()
  const HR = getHrApiUrl()
  const ATT = getAttendanceApiUrl()
  const encoded = encodeURIComponent(decoded)

  const template = process.env.ATTENDANCE_SELFIE_PRESIGN_URL_TEMPLATE?.trim()
  const candidateApis: string[] = []
  if (template) {
    candidateApis.push(template.replace(/\{\{url\}\}/g, encoded).replace(/\{\{u\}\}/g, encoded))
  }
  candidateApis.push(
    `${ATT}/selfie/presign?url=${encoded}`,
    `${ATT}/media/presign?url=${encoded}`,
    `${ATT}/files/presign?url=${encoded}`,
    `${ATT}/selfie/view?url=${encoded}`,
    `${HR}/attendance/selfie/presign?url=${encoded}`,
    `${HR}/storage/presign?s3Url=${encoded}`,
    `${BACKEND}/attendance/selfie/presign?url=${encoded}`,
    `${BACKEND}/hr/attendance/selfie/presign?url=${encoded}`
  )

  const withTenantQuery = (url: string): string => {
    if (!tenantId) return url
    const sep = url.includes('?') ? '&' : '?'
    return `${url}${sep}tenantId=${encodeURIComponent(tenantId)}&tenant_id=${encodeURIComponent(tenantId)}`
  }

  const forwardHeaders: Record<string, string> = {
    Authorization: authHeader,
    Accept: 'application/json, image/*, */*',
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }

  for (const apiUrl of candidateApis) {
    if (!apiUrl.startsWith('http')) continue
    const url = withTenantQuery(apiUrl)
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: forwardHeaders,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (!res.ok) continue

      const ct = (res.headers.get('content-type') || '').toLowerCase()

      if (ct.includes('application/json')) {
        const j = (await res.json()) as Record<string, unknown>
        const presigned = pickPresignedUrlFromJson(j)
        if (presigned && /^https?:\/\//i.test(presigned)) {
          const img = await fetch(presigned, { signal: AbortSignal.timeout(TIMEOUT_MS) })
          if (!img.ok) continue
          const buf = await img.arrayBuffer()
          const outCt = img.headers.get('content-type') || 'image/jpeg'
          return new NextResponse(buf, {
            status: 200,
            headers: {
              'Content-Type': outCt.split(';')[0].trim(),
              'Cache-Control': 'private, max-age=300',
            },
          })
        }
        continue
      }

      if (ct.startsWith('image/') || ct.includes('octet-stream')) {
        const buf = await res.arrayBuffer()
        return new NextResponse(buf, {
          status: 200,
          headers: {
            'Content-Type': ct.split(';')[0].trim() || 'image/jpeg',
            'Cache-Control': 'private, max-age=300',
          },
        })
      }
    } catch {
      continue
    }
  }

  return NextResponse.json(
    {
      error: 'Selfie proxy unavailable',
      hint:
        'Needs AWS: set AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY + AWS_REGION (or ECS task role) with s3:GetObject on the bucket; or set ATTENDANCE_SELFIE_PRESIGN_URL_TEMPLATE / backend presign. Use ATTENDANCE_SELFIE_S3_GET_ENABLED=false to skip S3 SDK.',
      ...(process.env.NODE_ENV === 'development'
        ? {
            _debug: {
              tenantForwarded: Boolean(tenantId),
              backendBase: getBackendApiUrl() || '(empty)',
              s3SdkDisabled: isS3SelfieSdkDisabled(),
              s3Error,
            },
          }
        : {}),
    },
    { status: 502 }
  )
}
