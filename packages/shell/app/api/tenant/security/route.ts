import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * GET /api/tenant/security - Get tenant security settings
 */
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    const tenantId = request.headers.get('x-tenant-id')

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/security`,
      `${BACKEND_API_URL}/security?tenantId=${tenantId}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/security`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'X-Tenant-Id': tenantId
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to fetch security settings from backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch security settings', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/tenant/security - Update tenant security settings
 */
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    const tenantId = request.headers.get('x-tenant-id')

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/security`,
      `${BACKEND_API_URL}/security`,
      `${API_BASE_URL}/api/tenants/${tenantId}/security`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'X-Tenant-Id': tenantId
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to update security settings in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update security settings', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
