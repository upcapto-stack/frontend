import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/hr/leave/reports?reportType=&period=&department= (§9.5)
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('reportType') || 'monthly-utilization'
    const period = searchParams.get('period') || ''
    const department = searchParams.get('department') || ''

    const params = new URLSearchParams()
    params.set('reportType', reportType)
    if (period) params.set('period', period)
    if (department) params.set('department', department)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/reports?${params.toString()}`,
      `${HRMS_API_URL}/leave/reports?${params.toString()}`,
      `${API_BASE_URL}/api/hr/leave/reports?${params.toString()}`,
    ]

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(request.headers.get('x-tenant-id') && {
        'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
      }),
    }

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })
        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data ?? result,
            message: result.message,
          })
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reports', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching leave reports:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reports' },
      { status: 500 }
    )
  }
}
