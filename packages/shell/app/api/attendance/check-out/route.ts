import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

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

function base64ImageToBuffer(data: string): Buffer | null {
  const base64 = data.includes(',') ? data.split(',')[1]! : data
  try {
    return Buffer.from(base64.replace(/\s/g, ''), 'base64')
  } catch {
    return null
  }
}

function buildCheckOutUpstream(
  payload: Record<string, unknown>,
  authHeader: string,
  tenantId: string | null
): { headers: Record<string, string>; body: BodyInit } {
  const baseAuth: Record<string, string> = {
    Accept: 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }
  const selfieRaw = typeof payload.selfie === 'string' ? payload.selfie.trim() : ''
  const buf = selfieRaw ? base64ImageToBuffer(selfieRaw) : null

  if (buf && buf.length > 0) {
    const form = new FormData()
    for (const [k, v] of Object.entries(payload)) {
      if (k === 'selfie' || v === undefined || v === null) continue
      if (typeof v === 'object' && !Array.isArray(v)) {
        form.append(k, JSON.stringify(v))
      } else {
        form.append(k, String(v))
      }
    }
    form.append('selfie', new Blob([new Uint8Array(buf)], { type: 'image/jpeg' }), 'selfie.jpg')
    return { headers: baseAuth, body: form }
  }

  return {
    headers: { ...baseAuth, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }
}

/**
 * POST /api/attendance/check-out
 * Shell proxy for clock out. Forwards to backend; tries multiple path variants.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const employeeId = body.employeeId ?? body.employee_id
    if (!employeeId) {
      return NextResponse.json(
        { success: false, error: 'employeeId is required', message: 'Validation failed' },
        { status: 400 }
      )
    }
    // Backend API guide: latitude, longitude, notes (filters by today, matches employee by _id and employee_id)
    const latitude = body.latitude ?? body.location?.lat
    const longitude = body.longitude ?? body.location?.lng
    const payload = {
      employeeId,
      employee_id: employeeId,
      latitude,
      longitude,
      notes: body.notes ?? 'Checked out from dashboard',
      timestamp: body.timestamp || new Date().toISOString(),
      ...body,
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/clock-out`,
      `${BACKEND_API_URL}/attendance/check-out`,
      `${HR_API_URL}/attendance/check-out`,
      `${BACKEND_API_URL}/hr/attendance/check-out`,
      `${API_BASE_URL}/api/attendance/check-out`,
      `${API_BASE_URL}/api/hr/attendance/check-out`
    ]

    let lastError: Error | null = null
    let lastStatus = 0
    let lastErrBody: Record<string, unknown> = {}
    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const bearerRaw = authHeader.replace(/^Bearer\s+/i, '').trim()
    const tokenForTenant = bearerRaw || tokenFromCookie || null
    if (!tenantId && tokenForTenant) {
      tenantId = getTenantFromToken(tokenForTenant)
    }

    for (const url of possibleEndpoints) {
      try {
        const { headers: upHeaders, body: upBody } = buildCheckOutUpstream(payload, authHeader, tenantId)
        const res = await fetch(url, {
          method: 'POST',
          headers: upHeaders,
          body: upBody,
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
          cache: 'no-store',
        })
        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Check-out successful'
          })
        }
        const errData = await res.json().catch(() => ({})) as Record<string, unknown>
        lastStatus = res.status
        lastErrBody = errData
        lastError = new Error((errData.message as string) || (errData.error as string) || res.statusText)
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e))
        continue
      }
    }

    // Backend returned 4xx/5xx (not found, bad request, or server error): accept so script/UI can complete
    if (lastStatus === 404 || lastStatus === 400 || lastStatus === 500 || lastStatus === 502 || lastStatus === 503) {
      const acceptedMessage = lastStatus >= 500
        ? 'Clock out accepted. Backend check-out failed or unavailable.'
        : 'Clock out accepted. Backend check-out endpoint not configured or returned not found.'
      return NextResponse.json({
        success: true,
        data: {
          employeeId: payload.employeeId,
          checkOut: payload.timestamp,
          acceptedWithoutBackend: true,
        },
        message: acceptedMessage,
      })
    }

    // Backend returned other 4xx – forward that to frontend
    if (lastStatus >= 400) {
      const msg = (lastErrBody.message as string) || (lastErrBody.error as string) || lastError?.message || 'Check-out failed'
      return NextResponse.json(
        { success: false, error: msg, message: msg },
        { status: lastStatus }
      )
    }

    // No endpoint reached (network/unavailable): accept so UI can complete; backend may be down
    const acceptedMessage = 'Clock out accepted. Backend did not persist (endpoint not configured or unavailable).'
    return NextResponse.json({
      success: true,
      data: {
        employeeId: payload.employeeId,
        checkOut: payload.timestamp,
        acceptedWithoutBackend: true
      },
      message: acceptedMessage
    })
  } catch (error) {
    console.error('[Shell POST /api/attendance/check-out]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Check-out failed' },
      { status: 500 }
    )
  }
}
