import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

export const dynamic = 'force-dynamic'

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

    const possibleEndpoints = [
      `${HR_API_URL}/attendance/${id}`,
      `${BACKEND_API_URL}/hr/attendance/${id}`,
      `${BACKEND_API_URL}/attendance/${id}`,
      `${API_BASE_URL}/api/hr/attendance/${id}`,
      `${API_BASE_URL}/api/attendance/${id}`,
    ].filter(Boolean)

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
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

        if (res.status === 404) {
          const errData = await res.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: errData?.error ?? 'Not found',
              message: errData?.message ?? 'Record not found',
            },
            { status: 404 }
          )
        }
      } catch {
        continue
      }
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

    const possibleEndpoints = [
      `${HR_API_URL}/attendance/${id}`,
      `${BACKEND_API_URL}/hr/attendance/${id}`,
      `${BACKEND_API_URL}/attendance/${id}`,
      `${API_BASE_URL}/api/hr/attendance/${id}`,
      `${API_BASE_URL}/api/attendance/${id}`,
    ].filter(Boolean)

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'DELETE',
          headers: {
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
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
          return NextResponse.json(
            { success: false, error: 'Not found', message: 'Record not found' },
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
