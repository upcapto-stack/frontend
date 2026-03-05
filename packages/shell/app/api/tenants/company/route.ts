import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

const BACKEND_API_URL = getBackendApiUrl()

/**
 * GET /api/tenants/company - Get current company (per API guide; plural "tenants")
 * Proxies to backend /api/tenants/company
 */
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value
    if (!token) {
      return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    }
    const tenantId = request.headers.get('x-tenant-id')
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' }, { status: 400 })
    }

    const backendUrl = `${BACKEND_API_URL}/tenants/company`
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Id': tenantId,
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
    return NextResponse.json({ success: false, error: 'Failed to fetch company', message: 'Backend API is unavailable' }, { status: 503 })
  }
}

/**
 * PUT /api/tenants/company - Update current company
 */
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value
    if (!token) {
      return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    }
    const tenantId = request.headers.get('x-tenant-id')
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' }, { status: 400 })
    }

    const backendUrl = `${BACKEND_API_URL}/tenants/company`
    const response = await fetch(backendUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Id': tenantId,
      },
      body: JSON.stringify(body),
      credentials: 'include',
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      return NextResponse.json(err, { status: response.status })
    }
    const data = await response.json()
    return NextResponse.json({ success: true, data: data.data ?? data })
  } catch (error) {
    console.error('PUT /api/tenants/company error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update company', message: 'Backend API is unavailable' }, { status: 503 })
  }
}
