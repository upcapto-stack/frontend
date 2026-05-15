import { NextRequest, NextResponse } from 'next/server'

import { getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/attendance/leave/balances?expiringWithin=30
 * Used by: hr/leave/expiring-balance page (§3.14).
 * Forwards to backend; backend should return list of balances expiring in the given days.
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const { searchParams } = new URL(request.url)
    const expiringWithin = searchParams.get('expiringWithin') || '30'

    const queryParams = new URLSearchParams()
    queryParams.set('expiringWithin', expiringWithin)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/balances?${queryParams.toString()}`,
      `${BACKEND_API_URL}/hr/leaves/balances?${queryParams.toString()}`,
      `${BACKEND_API_URL}/attendance/leave/balances?${queryParams.toString()}`,
      `${HRMS_API_URL}/leave/balances?${queryParams.toString()}`,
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
          const payload = data as { data?: unknown; success?: boolean }
          return NextResponse.json({
            success: true,
            data: payload.data ?? payload,
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: [] })
  } catch (error) {
    console.error('Error fetching expiring leave balances:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch expiring balances', data: [] },
      { status: 500 }
    )
  }
}
