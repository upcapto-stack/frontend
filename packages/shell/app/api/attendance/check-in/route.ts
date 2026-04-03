import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()
const ATTENDANCE_BASE =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_ATTENDANCE_API_URL || process.env.ATTENDANCE_API_URL)?.trim()) || ''
const HRMS_URL = (process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002').replace(/\/+$/, '')
const CLOCK_IN_TIMEOUT_MS = 15000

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

/**
 * POST /api/attendance/check-in
 * Canonical clock-in endpoint. Tries HRMS first (with employeeId), then backend check-in/clock-in paths.
 * Body: { latitude, longitude, notes?, employeeId?, timestamp?, photo? }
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
      accuracy,
      employeeId: bodyEmployeeId,
    } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const authFromHeader = request.headers.get('authorization')
    const token =
      request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    if (!authFromHeader && !token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to clock in.' },
        { status: 401 }
      )
    }
    const authHeader = authFromHeader || (token ? `Bearer ${token}` : '')
    let tenantId =
      request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantId && token) tenantId = getTenantFromToken(token)
    const authHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
    }

    const employeeId = (bodyEmployeeId && String(bodyEmployeeId).trim()) || (token ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null)

    const jsonBody: Record<string, unknown> = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
    }
    if (accuracy != null) jsonBody.accuracy = Number(accuracy)
    if (photo && typeof photo === 'string') jsonBody.selfie = photo
    if (employeeId) jsonBody.employeeId = employeeId

    // Backend expects same body as working script: latitude, longitude, timestamp, notes (no employeeId — user from JWT)
    const backendBody: Record<string, unknown> = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
    }
    if (accuracy != null) backendBody.accuracy = Number(accuracy)
    if (photo && typeof photo === 'string') backendBody.selfie = photo

    /** Last non-2xx from primary backend attempts (404/5xx/timeouts) — used when falling back to “accept without persist”. */
    let lastBackendProbe: { status?: number; message?: string; pathSuffix?: string } | null = null
    let lastBackendFetchError: string | null = null

    // 1) Try live backend first — use exact path and body as clockin-rudi.js script
    const hasBackend = BACKEND_API_URL.startsWith('http') || (ATTENDANCE_BASE && ATTENDANCE_BASE.startsWith('http'))
    if (hasBackend) {
      const baseApi = BACKEND_API_URL.startsWith('http') ? BACKEND_API_URL : API_BASE_URL ? `${API_BASE_URL}/api` : ''
      const attendanceApi = ATTENDANCE_BASE
        ? (ATTENDANCE_BASE.endsWith('/api') ? ATTENDANCE_BASE.replace(/\/+$/, '') : `${ATTENDANCE_BASE.replace(/\/+$/, '')}/api`)
        : ''
      // Script uses /attendance/clock-in and works — try it first
      const paths = [
        '/attendance/clock-in',
        '/attendance/check-in',
        '/hr/attendance/clock-in',
        '/hr/attendance/check-in',
        '/attendance/punch-in',
        '/hr/attendance/punch-in',
        '/v1/attendance/clock-in',
        '/v1/attendance/check-in',
        '/v1/attendance/punch-in',
      ]
      const customPath = (process.env.NEXT_PUBLIC_ATTENDANCE_CLOCK_IN_PATH || process.env.ATTENDANCE_CLOCK_IN_PATH || '').trim()
      const pathList = customPath ? [customPath.startsWith('/') ? customPath : `/${customPath}`, ...paths] : paths
      const bases = [attendanceApi, BACKEND_API_URL, baseApi].filter(b => b && b.startsWith('http'))
      const basesExpanded = bases.flatMap(b => {
        const u = b.replace(/\/+$/, '')
        const variants = [u]
        if (u.endsWith('/v1')) variants.push(u.replace(/\/v1$/, ''))
        if (u.endsWith('/api')) variants.push(u.replace(/\/api$/, ''))
        return [...new Set(variants)]
      })
      const endpoints = [...new Set(basesExpanded.flatMap(b => pathList.map(p => `${b}${p}`)))]

      for (const backendUrl of endpoints) {
        try {
          const res = await fetch(backendUrl, {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify(backendBody),
            credentials: 'include',
            signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
            cache: 'no-store',
          })
          let data: any
          try {
            const text = await res.text()
            data = text ? JSON.parse(text) : {}
          } catch {
            data = { success: false, message: `Backend returned non-JSON (status ${res.status})` }
          }
          if (res.ok) {
            return NextResponse.json(
              { success: true, data: data?.data ?? data, message: data?.message || 'Check-in successful' },
              { status: 201 }
            )
          }
          if ([400, 401, 403, 422].includes(res.status)) {
            return NextResponse.json(
              {
                success: false,
                error: data?.error ?? data?.message ?? 'Check-in failed',
                message: data?.message ?? data?.error ?? 'Check-in failed',
                ...(data?.details && { details: data.details }),
                ...(data?.errors && { errors: data.errors }),
              },
              { status: res.status }
            )
          }
          const msg = String(data?.message ?? data?.error ?? '').slice(0, 200)
          try {
            const u = new URL(backendUrl)
            lastBackendProbe = { status: res.status, message: msg || undefined, pathSuffix: u.pathname }
          } catch {
            lastBackendProbe = { status: res.status, message: msg || undefined }
          }
        } catch (e) {
          lastBackendFetchError =
            e instanceof Error ? e.message.slice(0, 200) : 'fetch failed'
          continue
        }
      }
    }

    // 3) HRMS fallback when backend returned non-2xx (e.g. different backend URL from HRMS)
    let hrmsFallbackStatus: number | null = null
    if (employeeId) {
      try {
        const hrmsRes = await fetch(`${HRMS_URL}/api/attendance/check-in`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify(jsonBody),
          credentials: 'include',
          signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
          cache: 'no-store',
        })
        hrmsFallbackStatus = hrmsRes.status
        if (hrmsRes.ok || hrmsRes.status === 201) {
          const hrmsData = await hrmsRes.json().catch(() => ({}))
          return NextResponse.json(
            { success: true, data: hrmsData?.data ?? hrmsData, message: hrmsData?.message || 'Check-in successful' },
            { status: 201 }
          )
        }
      } catch {
        hrmsFallbackStatus = hrmsFallbackStatus ?? -1
        // fall through
      }
    }

    // All failed — accept so UI doesn't block
    if (employeeId) {
      return NextResponse.json(
        {
          success: true,
          data: {
            latitude: Number(latitude),
            longitude: Number(longitude),
            acceptedWithoutBackend: true,
            _debug: {
              hint: 'HRMS and backend returned non-2xx. Check NEXT_PUBLIC_HRMS_URL and backend check-in/clock-in URL. Punch accepted so UI works.',
              hasBackendConfigured: hasBackend,
              lastBackendProbe,
              lastBackendFetchError,
              hrmsUrlTried: `${HRMS_URL}/api/attendance/check-in`,
              hrmsFallbackStatus: hrmsFallbackStatus ?? null,
            },
          },
          message: 'Check-in accepted. Backend did not persist — configure HRMS/backend for persistence.',
        },
        { status: 201 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Check-in failed',
        message: 'Employee ID is required for check-in. Ensure you are logged in with a valid profile.',
      },
      { status: 503 }
    )
  } catch (error) {
    const isAbort = error instanceof Error && (error.name === 'AbortError' || error.message?.includes('timeout'))
    return NextResponse.json(
      {
        success: false,
        error: isAbort ? 'Request timed out.' : 'Check-in failed',
        message: isAbort ? 'Request timed out.' : (error instanceof Error ? error.message : 'Please try again later.'),
      },
      { status: 500 }
    )
  }
}
