import { NextRequest, NextResponse } from 'next/server'

import { getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/leaves/balance?employeeId= – Leave balance for employee (self if omitted).
 * Used by: Apply Leave page dropdown, Shell dashboard. Same contract as §3.1.
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const employeeId = request.nextUrl.searchParams.get('employeeId') || ''
    const params = new URLSearchParams()
    if (employeeId) params.set('employee_id', employeeId)
    const qs = params.toString()
    const suffix = qs ? `?${qs}` : ''

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leaves/balance${suffix}`,
      `${BACKEND_API_URL}/leaves/balance${suffix}`,
      `${HRMS_API_URL}/leaves/balance${suffix}`,
    ]

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')

    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          signal: AbortSignal.timeout(10000),
        })
        if (res.ok) {
          const result = await res.json()
          const data = result?.data ?? result
          return NextResponse.json({ success: true, data })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({ success: true, data: { balance: [], total: 0 } })
  } catch (error) {
    console.error('Error in leaves/balance API:', error)
    return NextResponse.json({ success: true, data: { balance: [], total: 0 } })
  }
}
