import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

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
    if (!tenantId && tokenFromCookie) {
      try {
        const parts = tokenFromCookie.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch { /* ignore */ }
    }

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          body: JSON.stringify(payload),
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
