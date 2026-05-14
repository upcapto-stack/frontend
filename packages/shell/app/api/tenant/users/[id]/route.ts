import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * Decode tenantId from a JWT access token (fallback when client did not
 * forward X-Tenant-Id explicitly — e.g. when the page uses native fetch
 * instead of the apiUtils axios client which auto-adds the header).
 */
function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

/**
 * GET /api/tenant/users/[id] - Get tenant user by ID
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    const tenantId = request.headers.get('x-tenant-id') || getTenantFromToken(token)

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/users/${id}`,
      `${BACKEND_API_URL}/users/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/users/${id}`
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
      { success: false, error: 'Failed to fetch user from backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/tenant/users/[id] - Update tenant user
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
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

    const tenantId = request.headers.get('x-tenant-id') || getTenantFromToken(token)

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/users/${id}`,
      `${BACKEND_API_URL}/users/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/users/${id}`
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
      { success: false, error: 'Failed to update user in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update user', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/tenant/users/[id] - Delete tenant user
 */
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    const tenantId = request.headers.get('x-tenant-id') || getTenantFromToken(token)

    if (!tenantId) {
      return NextResponse.json(
        { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' },
        { status: 400 }
      )
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/users/${id}`,
      `${BACKEND_API_URL}/users/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/users/${id}`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'X-Tenant-Id': tenantId
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok || response.status === 204) {
          return NextResponse.json({ success: true, message: 'User deleted successfully' })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to delete user in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete user', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
