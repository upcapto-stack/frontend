import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

export const dynamic = 'force-dynamic'

/** True when backend says the path/method is missing (try next URL), not "this id does not exist". */
function isBackendRouteNotFoundError(errData: Record<string, unknown> | null | undefined): boolean {
  const msg = String(errData?.message ?? errData?.error ?? errData?.hint ?? '').toLowerCase()
  if (msg.includes('route not found')) return true
  if (msg.includes('endpoint does not exist')) return true
  if (msg.includes('requested endpoint')) return true
  if (Array.isArray(errData?.availableEndpoints)) return true
  return false
}

function flattenAttendanceListPayload(body: unknown): any[] {
  if (body == null) return []
  if (Array.isArray(body)) return body
  if (typeof body === 'object') {
    const o = body as Record<string, unknown>
    const inner = o.data ?? o.records ?? o.attendance ?? o.items ?? o.list ?? o.results
    return Array.isArray(inner) ? inner : []
  }
  return []
}

function resolveProxyAuth(request: NextRequest): { authHeader: string; tenantId: string | null } {
  let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
  const tokenFromCookie =
    request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
  const authFromHeader =
    request.headers.get('authorization') || request.headers.get('Authorization')
  const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
  const token = bearerFromHeader || tokenFromCookie
  if (!tenantId && token) {
    try {
      const parts = token.split('.')
      if (parts.length === 3) {
        const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
        const p = JSON.parse(raw) as Record<string, unknown>
        tenantId =
          (p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id) as string | null
      }
    } catch {
      /* ignore */
    }
  }
  const authHeader =
    authFromHeader && bearerFromHeader ? authFromHeader.trim() : token ? `Bearer ${token}` : ''
  return { authHeader, tenantId }
}

/**
 * GET /api/attendance/[id] - Fetch single attendance record from backend
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Attendance ID required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { authHeader, tenantId } = resolveProxyAuth(request)
    const encId = encodeURIComponent(id)

    // Attendance service first (same as list GET). HR often has no GET /hr/attendance/:id → "Route not found".
    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/${encId}`,
      `${API_BASE_URL}/api/attendance/${encId}`,
      `${HR_API_URL}/attendance/${encId}`,
      `${BACKEND_API_URL}/hr/attendance/${encId}`,
      `${API_BASE_URL}/api/hr/attendance/${encId}`,
    ].filter(Boolean)

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
          cache: 'no-store',
        })

        if (res.ok) {
          const data = await res.json()
          const record = data?.data ?? data
          return NextResponse.json({
            success: true,
            data: record,
            message: data?.message ?? 'Attendance retrieved',
          })
        }

        const errData = (await res.json().catch(() => ({}))) as Record<string, unknown>

        if (res.status === 401 || res.status === 403) {
          return NextResponse.json(
            {
              success: false,
              error: String(errData?.error ?? (res.status === 401 ? 'Unauthorized' : 'Forbidden')),
              message: String(errData?.message ?? errData?.hint ?? 'Access denied'),
            },
            { status: res.status }
          )
        }

        if (res.status === 404) {
          if (isBackendRouteNotFoundError(errData)) {
            continue
          }
          return NextResponse.json(
            {
              success: false,
              error: String(errData?.error ?? 'Not found'),
              message: String(errData?.message ?? 'Record not found'),
            },
            { status: 404 }
          )
        }
      } catch {
        continue
      }
    }

    // Fallback: backend may not implement GET .../attendance/:id — find row in list by attendance _id / id (not employee code)
    try {
      const qs = new URLSearchParams({ page: '1', limit: '500' })
      const listUrls = [
        `${BACKEND_API_URL}/attendance?${qs.toString()}`,
        `${API_BASE_URL}/api/attendance?${qs.toString()}`,
      ].filter(Boolean)
      for (const listUrl of listUrls) {
        const listRes = await fetch(listUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
          cache: 'no-store',
        })
        if (!listRes.ok) continue
        const listBody = await listRes.json().catch(() => null)
        const rows = flattenAttendanceListPayload(listBody?.data ?? listBody)
        const found = rows.find(
          (r: any) =>
            String(r?._id ?? r?.id ?? '') === String(id) || String(r?.attendanceId ?? '') === String(id)
        )
        if (found) {
          return NextResponse.json({
            success: true,
            data: found,
            message: 'Attendance retrieved (from list)',
          })
        }
      }
    } catch {
      /* ignore */
    }

    return NextResponse.json(
      { success: false, error: 'Not found', message: 'Attendance record not found' },
      { status: 404 }
    )
  } catch (error) {
    console.error('[HRMS GET /api/attendance/[id]]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to fetch attendance' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/attendance/[id] - Edit attendance record (HR/Admin/Manager only)
 * Backend expects: notes?, status?, check_in_time?, check_out_time? (ISO strings)
 * status: 'present' | 'absent' | 'on_leave' | 'holiday' | 'half_day'
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Attendance ID required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const body = await request.json().catch(() => ({}))
    const notes = body.notes ?? body.hrComments
    const statusRaw = body.status ?? body.attendanceStatus
    const check_in_time = body.check_in_time ?? body.checkInTime ?? body.checkIn
    const check_out_time = body.check_out_time ?? body.checkOutTime ?? body.checkOut

    const ALLOWED_STATUS = new Set(['present', 'absent', 'on_leave', 'holiday', 'half_day'])
    const status =
      statusRaw === undefined || statusRaw === null
        ? undefined
        : String(statusRaw)
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '_')
            .replace(/-/g, '_')
    const statusNorm = status && ALLOWED_STATUS.has(status) ? status : undefined

    const trimTime = (v: unknown): string | null => {
      if (v === undefined || v === null) return null
      const s = String(v).trim()
      return s === '' ? null : s
    }
    const cin = trimTime(check_in_time)
    const cout = trimTime(check_out_time)

    const NO_CLOCK_STATUSES = new Set(['absent', 'on_leave', 'holiday'])
    const omitClocks = statusNorm !== undefined && NO_CLOCK_STATUSES.has(statusNorm)

    const backendBody: Record<string, unknown> = {}
    if (notes !== undefined && String(notes).trim() !== '') backendBody.notes = String(notes).trim()
    if (statusNorm !== undefined) backendBody.status = statusNorm

    // Gateway DTO: checkIn / checkOut must be strings (null is rejected — use "" when no clock).
    if (omitClocks) {
      backendBody.checkIn = ''
      backendBody.checkOut = ''
    } else {
      backendBody.checkIn = cin ?? ''
      backendBody.checkOut = cout ?? ''
      if (cin) backendBody.check_in_time = cin
      if (cout) backendBody.check_out_time = cout
    }

    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { authHeader, tenantId } = resolveProxyAuth(request)
    const encId = encodeURIComponent(id)

    if (Object.keys(backendBody).length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          message:
            'No valid fields to update. Send status (present|absent|on_leave|holiday|half_day), notes, check_in_time, or check_out_time.',
        },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/${encId}`,
      `${API_BASE_URL}/api/attendance/${encId}`,
      `${HR_API_URL}/attendance/${encId}`,
      `${BACKEND_API_URL}/hr/attendance/${encId}`,
      `${API_BASE_URL}/api/hr/attendance/${encId}`,
      `${BACKEND_API_URL}/attendance/records/${encId}`,
      `${API_BASE_URL}/api/attendance/records/${encId}`,
    ].filter(Boolean)

    const forward = async (method: 'PUT' | 'PATCH', url: string) => {
      return fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(authHeader ? { Authorization: authHeader } : {}),
          ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        body: JSON.stringify(backendBody),
        credentials: 'include',
        signal: AbortSignal.timeout(15000),
      })
    }

    const jsonErrorResponse = (
      status: number,
      errData: Record<string, unknown>
    ): NextResponse => {
      const hint =
        typeof errData?.hint === 'string'
          ? errData.hint
          : errData?.errors != null
            ? JSON.stringify(errData.errors)
            : ''
      const baseMsg = String(
        errData?.message ??
          (status === 403
            ? 'You do not have permission to edit this attendance'
            : status === 401
              ? 'Unauthorized'
              : 'Update failed')
      )
      const message = [baseMsg, hint].filter((s) => String(s).trim()).join(' — ')
      return NextResponse.json(
        {
          success: false,
          error: String(errData?.error ?? 'Request failed'),
          message: message || baseMsg,
        },
        { status }
      )
    }

    let lastUpstream: { status: number; errData: Record<string, unknown> } | null = null

    for (const url of possibleEndpoints) {
      try {
        let res = await forward('PUT', url)
        if (res.status === 400) {
          res = await forward('PATCH', url)
        }

        if (res.ok) {
          const data = await res.json().catch(() => ({}))
          const record = data?.data ?? data
          return NextResponse.json({
            success: true,
            data: record,
            message: data?.message ?? 'Attendance record updated successfully',
          })
        }

        const errData = (await res.json().catch(() => ({}))) as Record<string, unknown>

        if (res.status === 401) {
          return jsonErrorResponse(401, errData)
        }

        if (res.status === 404 && isBackendRouteNotFoundError(errData)) {
          continue
        }

        if ([400, 403, 404, 422].includes(res.status)) {
          return jsonErrorResponse(res.status, errData)
        }

        lastUpstream = { status: res.status, errData }
      } catch {
        continue
      }
    }

    if (lastUpstream) {
      const { status, errData } = lastUpstream
      const forwardStatus = status >= 500 ? 502 : status
      const merged: Record<string, unknown> = {
        ...errData,
        message:
          errData?.message ??
          (status >= 500
            ? `Upstream HTTP ${status} (no route matched with 2xx, or service error). Check gateway attendance PUT path.`
            : 'Update failed'),
      }
      return jsonErrorResponse(forwardStatus, merged)
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Backend unavailable',
        message:
          'Could not reach any attendance update endpoint. Check API_BASE_URL and that the gateway exposes PUT /api/attendance/:id.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('[HRMS PUT /api/attendance/[id]]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to update attendance' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/attendance/[id] - Delete attendance record (proxies to backend if supported)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Attendance ID required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const { authHeader, tenantId } = resolveProxyAuth(request)
    const encId = encodeURIComponent(id)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/${encId}`,
      `${API_BASE_URL}/api/attendance/${encId}`,
      `${HR_API_URL}/attendance/${encId}`,
      `${BACKEND_API_URL}/hr/attendance/${encId}`,
      `${API_BASE_URL}/api/hr/attendance/${encId}`,
    ].filter(Boolean)

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'DELETE',
          headers: {
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })

        if (res.ok) {
          const data = await res.json().catch(() => ({}))
          return NextResponse.json({
            success: true,
            data: data?.data ?? data,
            message: data?.message ?? 'Attendance record deleted',
          })
        }
        if (res.status === 404) {
          const errData = (await res.json().catch(() => ({}))) as Record<string, unknown>
          if (isBackendRouteNotFoundError(errData)) {
            continue
          }
          return NextResponse.json(
            {
              success: false,
              error: String(errData?.error ?? 'Not found'),
              message: String(errData?.message ?? 'Record not found'),
            },
            { status: 404 }
          )
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Not found', message: 'Could not delete attendance record' },
      { status: 404 }
    )
  } catch (error) {
    console.error('[HRMS DELETE /api/attendance/[id]]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to delete attendance' },
      { status: 500 }
    )
  }
}
