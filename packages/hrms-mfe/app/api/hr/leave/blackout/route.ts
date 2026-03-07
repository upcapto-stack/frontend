import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/hr/leave/blackout (§9.3.3) – optional year, leaveType
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year') || ''
    const leaveType = searchParams.get('leaveType') || ''

    const params = new URLSearchParams()
    if (year) params.set('year', year)
    if (leaveType) params.set('leaveType', leaveType)
    const qs = params.toString()

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/blackout${qs ? `?${qs}` : ''}`,
      `${BACKEND_API_URL}/hr/holidays/blackout${qs ? `?${qs}` : ''}`,
      `${HRMS_API_URL}/leave/blackout${qs ? `?${qs}` : ''}`,
      `${API_BASE_URL}/api/hr/leave/blackout${qs ? `?${qs}` : ''}`,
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
          signal: AbortSignal.timeout(10000),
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
      { success: false, error: 'Failed to fetch blackout periods', message: 'Backend unavailable' },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching blackout periods:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blackout periods' },
      { status: 500 }
    )
  }
}
