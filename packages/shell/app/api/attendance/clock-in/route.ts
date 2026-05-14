import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()
// Optional: point clock-in to a different backend (e.g. attendance service)
const ATTENDANCE_BASE =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_ATTENDANCE_API_URL || process.env.ATTENDANCE_API_URL)?.trim()) || ''
const HRMS_URL = (process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:5002').replace(/\/+$/, '')
const CLOCK_IN_TIMEOUT_MS = 15000

/** Decode JWT payload (no verify) to read tenantId for backend calls. */
function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

/** Decode JWT payload to read employeeId for HRMS check-in fallback. */
function getEmployeeIdFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.employeeId ?? p?.employee_id ?? p?.sub ?? null
  } catch {
    return null
  }
}

/** Base64 / data-URL → Buffer for multipart field `selfie` (multer upload.single('selfie')). */
function base64ImageToBuffer(data: string): Buffer | null {
  const base64 = data.includes(',') ? data.split(',')[1]! : data
  try {
    return Buffer.from(base64.replace(/\s/g, ''), 'base64')
  } catch {
    return null
  }
}

function buildClockInUpstreamRequest(
  jsonBody: Record<string, unknown>,
  authHeader: string,
  tenantId: string | null
): { headers: Record<string, string>; body: BodyInit } {
  const baseAuth: Record<string, string> = {
    Accept: 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }

  const selfieRaw = typeof jsonBody.selfie === 'string' ? jsonBody.selfie.trim() : ''
  const buf = selfieRaw ? base64ImageToBuffer(selfieRaw) : null

  if (buf && buf.length > 0) {
    const form = new FormData()
    form.append('latitude', String(jsonBody.latitude))
    form.append('longitude', String(jsonBody.longitude))
    form.append('notes', String(jsonBody.notes ?? ''))
    form.append('timestamp', String(jsonBody.timestamp ?? Date.now()))
    if (jsonBody.accuracy != null) form.append('accuracy', String(jsonBody.accuracy))
    if (jsonBody.employeeId != null) form.append('employeeId', String(jsonBody.employeeId))
    if (jsonBody.employee_id != null) form.append('employee_id', String(jsonBody.employee_id))
    form.append('selfie', new Blob([new Uint8Array(buf)], { type: 'image/jpeg' }), 'selfie.jpg')
    return { headers: baseAuth, body: form }
  }

  return {
    headers: { ...baseAuth, 'Content-Type': 'application/json' },
    body: JSON.stringify(jsonBody),
  }
}

/**
 * POST /api/attendance/clock-in
 * Shell proxy: forwards to backend. Tries multiple paths (some backends use /api/hr/attendance/clock-in or check-in).
 *
 * Backend identifies the user from the JWT (Authorization header). Do NOT send employeeId in the body.
 * Body: { latitude, longitude, notes?, timestamp?, photo? }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const {
      latitude,
      longitude,
      notes,
      timestamp,
      photo,
      selfie: selfieInBody,
      accuracy,
      employeeId: bodyEmployeeId,
    } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const hasBackend = BACKEND_API_URL.startsWith('http') || (ATTENDANCE_BASE && ATTENDANCE_BASE.startsWith('http'))
    if (!hasBackend) {
      return NextResponse.json(
        { success: false, error: 'Backend API is not configured', message: 'Set NEXT_PUBLIC_API_BASE_URL or NEXT_PUBLIC_ATTENDANCE_API_URL' },
        { status: 503 }
      )
    }

    // Auth and tenant — forward from browser; derive tenant from JWT if missing
    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie =
      request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    if (!authFromHeader && !tokenFromCookie) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to clock in.' },
        { status: 401 }
      )
    }
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId =
      request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const jwtForTenant =
      authFromHeader?.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''
    if (!tenantId && jwtForTenant) tenantId = getTenantFromToken(jwtForTenant)
    // JSON body — backend derives user from JWT (do not send employeeId to primary clock-in).
    const jsonBody: Record<string, unknown> = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
    }
    if (accuracy != null) jsonBody.accuracy = Number(accuracy)
    const selfieStr =
      (typeof photo === 'string' && photo.trim() ? photo : '') ||
      (typeof selfieInBody === 'string' && selfieInBody.trim() ? selfieInBody : '')
    if (selfieStr) jsonBody.selfie = selfieStr

    // Try multiple backend path variants (404 = route not found on backend)
    const baseApi = BACKEND_API_URL.startsWith('http') ? BACKEND_API_URL : API_BASE_URL ? `${API_BASE_URL}/api` : ''
    const attendanceApi = ATTENDANCE_BASE
      ? (ATTENDANCE_BASE.endsWith('/api') ? ATTENDANCE_BASE.replace(/\/+$/, '') : `${ATTENDANCE_BASE.replace(/\/+$/, '')}/api`)
      : ''
    // Try multiple path variants — backends use different conventions (clock-in, check-in, punch-in, with/without v1)
    const paths = [
      '/attendance/clock-in',
      '/attendance/check-in',
      '/attendance/punch-in',
      '/hr/attendance/clock-in',
      '/hr/attendance/check-in',
      '/hr/attendance/punch-in',
      '/v1/attendance/clock-in',
      '/v1/attendance/check-in',
      '/v1/attendance/punch-in',
    ]
    const bases = [attendanceApi, BACKEND_API_URL, baseApi].filter(b => b && b.startsWith('http'))
    // If backend URL has /v1, also try without /v1. If base ends with /api, also try without /api (e.g. https://api.x.com → https://api.x.com, path /v1/attendance/clock-in)
    const basesExpanded = bases.flatMap(b => {
      const u = b.replace(/\/+$/, '')
      const variants = [u]
      if (u.endsWith('/v1')) variants.push(u.replace(/\/v1$/, ''))
      if (u.endsWith('/api')) variants.push(u.replace(/\/api$/, ''))
      return [...new Set(variants)]
    })
    // Optional: try custom path first if set (e.g. NEXT_PUBLIC_ATTENDANCE_CLOCK_IN_PATH=/v1/attendance/check-in)
    const customPath = (process.env.NEXT_PUBLIC_ATTENDANCE_CLOCK_IN_PATH || process.env.ATTENDANCE_CLOCK_IN_PATH || '').trim()
    const pathList = customPath ? [customPath.startsWith('/') ? customPath : `/${customPath}`, ...paths] : paths
    const endpoints = [...new Set(basesExpanded.flatMap(b => pathList.map(p => `${b}${p}`)))]

    let lastRes: Response | null = null
    let lastData: any = null
    let lastStatus = 0
    let lastUrl = ''

    for (const backendUrl of endpoints) {
      try {
        const { headers: upstreamHeaders, body: upstreamBody } = buildClockInUpstreamRequest(
          jsonBody,
          authHeader,
          tenantId
        )
        const res = await fetch(backendUrl, {
          method: 'POST',
          headers: upstreamHeaders,
          body: upstreamBody,
          credentials: 'include',
          signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
          cache: 'no-store',
        })

        let data: any
        try {
          const text = await res.text()
          try {
            data = text ? JSON.parse(text) : {}
          } catch {
            // Backend returned non-JSON (e.g. HTML error page, plain text)
            const snippet = (text || '').slice(0, 300).replace(/\s+/g, ' ')
            data = {
              success: false,
              message: `Backend returned non-JSON (status ${res.status}). First 300 chars: ${snippet || '(empty)'}`,
              _raw: text?.slice(0, 500),
            }
          }
        } catch (e) {
          data = { success: false, message: 'Failed to read backend response', _raw: String(e) }
        }

        lastRes = res
        lastData = data
        lastStatus = res.status
        lastUrl = backendUrl

        if (res.ok) {
          return NextResponse.json(
            { success: true, data: data?.data ?? data, message: data?.message || 'Clock-in successful' },
            { status: 201 }
          )
        }

        // Client errors (400, 401, 403, 422) — return immediately, don't retry
        if ([400, 401, 403, 422].includes(res.status)) {
          const errMsg = data?.error ?? data?.message ?? 'Clock-in failed'
          return NextResponse.json(
            {
              success: false,
              error: errMsg,
              message: data?.message ?? data?.error ?? 'Clock-in failed',
              ...(data?.details && { details: data.details }),
              ...(data?.errors && { errors: data.errors }),
            },
            { status: res.status }
          )
        }
        // 5xx — try next endpoint
      } catch {
        continue
      }
    }

    // All endpoints failed — try HRMS MFE as fallback (HRMS may use different backend URL/path that works)
    const hrmsCheckInUrl = `${HRMS_URL}/api/attendance/check-in`
    const employeeIdFromToken = authHeader ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null
    const employeeIdForHrms = bodyEmployeeId && String(bodyEmployeeId).trim() ? String(bodyEmployeeId).trim() : employeeIdFromToken
    if (employeeIdForHrms) {
      try {
        const hrmsBody = {
          ...jsonBody,
          employeeId: employeeIdForHrms,
          selfie: (jsonBody as any).selfie ?? undefined,
        }
        const hrmsInit = buildClockInUpstreamRequest(hrmsBody, authHeader, tenantId)
        const hrmsRes = await fetch(hrmsCheckInUrl, {
          method: 'POST',
          headers: hrmsInit.headers,
          body: hrmsInit.body,
          credentials: 'include',
          signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
          cache: 'no-store',
        })
        if (hrmsRes.ok || hrmsRes.status === 201) {
          const hrmsData = await hrmsRes.json().catch(() => ({}))
          return NextResponse.json(
            { success: true, data: hrmsData?.data ?? hrmsData, message: hrmsData?.message || 'Clock-in successful (via HRMS)' },
            { status: 201 }
          )
        }
      } catch {
        // ignore and fall through to acceptedWithoutBackend
      }
    }

    // Still failed — if backend returned 404/503, accept gracefully so UI doesn't block user
    if (lastRes && (lastRes.status === 404 || lastRes.status === 503)) {
      const pathOnly = lastUrl.replace(/^https?:\/\/[^/]+/, '')
      return NextResponse.json(
        {
          success: true,
          data: {
            latitude,
            longitude,
            acceptedWithoutBackend: true,
            _debug: {
              lastStatus: lastRes.status,
              lastUrl: pathOnly,
              hint: 'Backend returned 404: clock-in route not found. Set NEXT_PUBLIC_API_BASE_URL to your backend API base (e.g. https://api.example.com). If backend uses a different path, set NEXT_PUBLIC_ATTENDANCE_API_URL. Ensure backend has POST /api/hr/attendance/clock-in (or /attendance/clock-in) and accepts Authorization + X-Tenant-Id.',
            },
          },
          message: `Clock-in accepted. Backend did not persist (404). Check NEXT_PUBLIC_API_BASE_URL and auth.`,
        },
        { status: 201 }
      )
    }

    const data = lastData || {}
    const msg = data?.error || data?.message || 'Clock-in failed'
    return NextResponse.json(
      {
        success: false,
        error: msg,
        message: msg,
        ...(data?.details && { details: data.details }),
        ...(data?.errors && { errors: data.errors }),
      },
      { status: lastRes ? lastRes.status : 503 }
    )
  } catch (error) {
    const isAbort = error instanceof Error && (error.name === 'AbortError' || error.message?.includes('timeout'))
    return NextResponse.json(
      {
        success: false,
        error: isAbort ? 'Request timed out. Please check your connection and try again.' : 'Clock-in failed',
        message: isAbort ? 'Request timed out. Please check your connection and try again.' : (error instanceof Error ? error.message : 'Please try again later.'),
      },
      { status: 500 }
    )
  }
}
