import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// POST /api/hr/leaves/bulk-action - Bulk approve/reject (Backend v3)
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json().catch(() => ({}))
    const requestIds = body.request_ids ?? body.requestIds ?? []
    const action = body.action === 'reject' ? 'reject' : 'approve'
    const reason = body.reason ?? body.rejection_reason ?? ''
    const comments = body.comments ?? body.comment ?? ''

    if (!Array.isArray(requestIds) || requestIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'request_ids array is required and must not be empty' },
        { status: 400 }
      )
    }
    if (action === 'reject' && !reason) {
      return NextResponse.json(
        { success: false, error: 'reason is required for reject action' },
        { status: 400 }
      )
    }

    const backendBody: Record<string, unknown> = {
      request_ids: requestIds,
      action,
      ...(comments && { comments }),
      ...(action === 'reject' && reason && { reason })
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leaves/bulk-action`,
      `${HRMS_API_URL}/leaves/bulk-action`,
      `${API_BASE_URL}/api/hr/leaves/bulk-action`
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
          signal: AbortSignal.timeout(20000)
        })

        const data = await response.json().catch(() => ({}))
        if (response.ok) {
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Bulk action completed'
          })
        }
        if (response.status === 400 || response.status === 403) {
          return NextResponse.json({
            success: false,
            error: data.error ?? data.message,
            message: data.message
          }, { status: response.status })
        }
      } catch (_) {
        continue
      }
    }

    return NextResponse.json(
      { success: false, error: 'Bulk action failed', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in bulk-action API:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
