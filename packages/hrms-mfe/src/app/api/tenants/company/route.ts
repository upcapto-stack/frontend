import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, getTenantIdFromRequest } from '@/lib/api-route-helpers'

/**
 * GET /api/tenants/company - Get current company (per API guide; plural "tenants")
 * Proxies to backend /api/tenants/company
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const backendUrl = `${BACKEND_API_URL}/tenants/company`
    const authHeader = getAuthHeader(request)
    const tenantId = getTenantIdFromRequest(request)

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader && { Authorization: authHeader }),
        ...(tenantId && { 'X-Tenant-Id': tenantId }),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      return NextResponse.json(err, { status: response.status })
    }
    const data = await response.json()
    return NextResponse.json({ success: true, data: data.data ?? data })
  } catch (error) {
    console.error('GET /api/tenants/company error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch company', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  }
}
