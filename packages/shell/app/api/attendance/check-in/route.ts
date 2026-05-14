import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream, stripEmptyStringGpsFields } from '@etelios/shared'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()
const ATTENDANCE_BASE =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_ATTENDANCE_API_URL || process.env.ATTENDANCE_API_URL)?.trim()) || ''
const HRMS_URL = (process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:5002').replace(/\/+$/, '')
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

function appendCoords(target: Record<string, unknown>, latitude: unknown, longitude: unknown) {
  if (latitude != null && latitude !== '' && Number.isFinite(Number(latitude))) {
    target.latitude = Number(latitude)
  }
  if (longitude != null && longitude !== '' && Number.isFinite(Number(longitude))) {
    target.longitude = Number(longitude)
  }
}

/**
 * POST /api/attendance/check-in
 * Proxies to attendance-service; empty-string GPS fields are stripped so backend can apply policy.
 */
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json().catch(() => ({}))
    const body = stripEmptyStringGpsFields((raw || {}) as Record<string, unknown>)
    const {
      latitude,
      longitude,
      notes,
      timestamp,
      photo,
      accuracy,
      employeeId: bodyEmployeeId,
    } = body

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
    let tenantRaw =
      request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantRaw && token) tenantRaw = getTenantFromToken(token)
    const tenantNorm = tenantRaw ? normalizeTenantIdForUpstream(String(tenantRaw)) : ''

    const authHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantNorm ? { 'X-Tenant-Id': tenantNorm } : {}),
    }

    const employeeId =
      (bodyEmployeeId && String(bodyEmployeeId).trim()) ||
      (token ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null)

    const jsonBody: Record<string, unknown> = {
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
    }
    appendCoords(jsonBody, latitude, longitude)
    if (accuracy != null && accuracy !== '') {
      const a = Number(accuracy)
      if (Number.isFinite(a)) jsonBody.accuracy = a
    }
    if (photo && typeof photo === 'string') jsonBody.selfie = photo
    if (employeeId) jsonBody.employeeId = employeeId

    const backendBody: Record<string, unknown> = {
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
    }
    appendCoords(backendBody, latitude, longitude)
    if (accuracy != null && accuracy !== '') {
      const a = Number(accuracy)
      if (Number.isFinite(a)) backendBody.accuracy = a
    }
    if (photo && typeof photo === 'string') backendBody.selfie = photo

    let lastBackendProbe: { status?: number; message?: string; pathSuffix?: string } | null = null
    let lastBackendFetchError: string | null = null

    const hasBackend = BACKEND_API_URL.startsWith('http') || (ATTENDANCE_BASE && ATTENDANCE_BASE.startsWith('http'))
    if (hasBackend) {
      const baseApi = BACKEND_API_URL.startsWith('http') ? BACKEND_API_URL : API_BASE_URL ? `${API_BASE_URL}/api` : ''
      const attendanceApi = ATTENDANCE_BASE
        ? (ATTENDANCE_BASE.endsWith('/api') ? ATTENDANCE_BASE.replace(/\/+$/, '') : `${ATTENDANCE_BASE.replace(/\/+$/, '')}/api`)
        : ''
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
      const bases = [attendanceApi, BACKEND_API_URL, baseApi].filter((b) => b && b.startsWith('http'))
      const basesExpanded = bases.flatMap((b) => {
        const u = b.replace(/\/+$/, '')
        const variants = [u]
        if (u.endsWith('/v1')) variants.push(u.replace(/\/v1$/, ''))
        if (u.endsWith('/api')) variants.push(u.replace(/\/api$/, ''))
        return [...new Set(variants)]
      })
      const endpoints = [...new Set(basesExpanded.flatMap((b) => pathList.map((p) => `${b}${p}`)))]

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
          lastBackendFetchError = e instanceof Error ? e.message.slice(0, 200) : 'fetch failed'
          continue
        }
      }
    }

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
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Check-in failed',
        message:
          lastBackendProbe?.message ||
          lastBackendFetchError ||
          'Clock-in was not persisted. Configure attendance backend or provide coordinates if your policy requires GPS.',
        ...(lastBackendProbe && { probe: lastBackendProbe }),
        ...(hrmsFallbackStatus != null ? { hrmsFallbackStatus } : {}),
        ...(lastBackendFetchError && { fetchError: lastBackendFetchError }),
      },
      { status: 503 }
    )
  } catch (error) {
    const isAbort = error instanceof Error && (error.name === 'AbortError' || error.message?.includes('timeout'))
    return NextResponse.json(
      {
        success: false,
        error: isAbort ? 'Request timed out.' : 'Check-in failed',
        message: isAbort ? 'Request timed out.' : error instanceof Error ? error.message : 'Please try again later.',
      },
      { status: 500 }
    )
  }
}
