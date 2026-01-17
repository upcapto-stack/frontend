import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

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

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/organizations`,
      `${BACKEND_API_URL}/organizations?tenantId=${tenantId}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/organizations`
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to fetch organizations', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch organizations', message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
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

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/organizations`,
      `${BACKEND_API_URL}/organizations`,
      `${API_BASE_URL}/api/tenants/${tenantId}/organizations`
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          body: JSON.stringify({ ...body, tenantId }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok || response.status === 201) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data }, { status: 201 })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to create organization', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create organization', message: 'Internal server error' }, { status: 500 })
  }
}
