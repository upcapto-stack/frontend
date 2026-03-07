import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// POST /api/hr/leave/mark-today - Mark leave for today (Backend v3)
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json().catch(() => ({}))
    const leaveType = body.leave_type ?? body.leaveType
    const reason = body.reason ?? ''

    if (!leaveType || !reason) {
      return NextResponse.json(
        { success: false, error: 'leave_type and reason are required' },
        { status: 400 }
      )
    }

    const backendBody = {
      leave_type: leaveType,
      reason
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/mark-today`,
      `${HRMS_API_URL}/leave/mark-today`,
      `${API_BASE_URL}/api/hr/leave/mark-today`
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }),
            ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id') || '' })
          },
          body: JSON.stringify(backendBody),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        const data = await response.json().catch(() => ({}))
        if (response.ok) {
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Leave marked for today successfully'
          }, { status: 201 })
        }
        if (response.status === 400 || response.status === 409) {
          return NextResponse.json({
            success: false,
            error: data.error ?? data.message ?? 'Request failed',
            message: data.message
          }, { status: response.status })
        }
      } catch (_) {
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Failed to mark leave for today', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in mark-today API:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
