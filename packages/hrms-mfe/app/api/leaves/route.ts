import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/leaves?employeeId=&months=6
 * Used by: roster/unified page – employee profile leave summary (§3.15).
 * Forwards to backend; backend may support employee_id + months or date range.
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || ''
    const months = searchParams.get('months') || '6'

    const now = new Date()
    const dateTo = now.toISOString().slice(0, 10)
    const dateFrom = new Date(now.getFullYear(), now.getMonth() - parseInt(months, 10), now.getDate())
      .toISOString()
      .slice(0, 10)

    const params = new URLSearchParams()
    params.set('limit', '100')
    if (employeeId) params.set('employee_id', employeeId)
    params.set('dateFrom', dateFrom)
    params.set('dateTo', dateTo)
    if (!params.has('employee_id')) params.set('months', months)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave-requests?${params.toString()}`,
      `${BACKEND_API_URL}/hr/leaves?${params.toString()}`,
      `${HRMS_API_URL}/leaves?${params.toString()}`,
      `${API_BASE_URL}/api/hr/leaves?${params.toString()}`,
    ]

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          signal: AbortSignal.timeout(10000),
        })

        if (response.ok) {
          const contentType = response.headers.get('content-type')
          let data: unknown
          if (contentType?.includes('application/json')) {
            data = await response.json()
          } else {
            continue
          }
          const result = data as { data?: { requests?: unknown[] } | unknown[] }
          const list = (result.data && typeof result.data === 'object' && !Array.isArray(result.data))
            ? (result.data as { requests?: unknown[] }).requests
            : result.data
          const arr = Array.isArray(list) ? list : []
          return NextResponse.json({ success: true, data: arr })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: [] })
  } catch (error) {
    console.error('Error fetching leaves for roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leaves', data: [] },
      { status: 500 }
    )
  }
}
