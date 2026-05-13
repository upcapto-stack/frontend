import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

function authAndTenant(request: NextRequest): { token: string | null; tenantId: string | null } {
  const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
               request.cookies.get('auth-token')?.value ||
               request.cookies.get('access_token')?.value ||
               null
  const tenantId = request.headers.get('x-tenant-id') || null
  return { token, tenantId }
}

/**
 * GET /api/tenant/stores/:id - Get single tenant store
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { token, tenantId } = authAndTenant(request)
    if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    if (!tenantId) return NextResponse.json({ success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' }, { status: 400 })

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenant/stores/${id}`,
      `${BACKEND_API_URL}/tenants/${tenantId}/stores/${id}`,
      `${API_BASE_URL}/api/tenant/stores/${id}`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
        if (response.status === 404) {
          return NextResponse.json({ success: false, error: 'NOT_FOUND', message: 'Store not found' }, { status: 404 })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json({ success: false, error: 'Failed to fetch store', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch store', message: 'Internal server error' }, { status: 500 })
  }
}

/**
 * PUT /api/tenant/stores/:id - Update tenant store
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { token, tenantId } = authAndTenant(request)
    if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    if (!tenantId) return NextResponse.json({ success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' }, { status: 400 })

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenant/stores/${id}`,
      `${BACKEND_API_URL}/tenants/${tenantId}/stores/${id}`,
      `${API_BASE_URL}/api/tenant/stores/${id}`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json({ success: false, error: 'Failed to update store', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update store', message: 'Internal server error' }, { status: 500 })
  }
}

/**
 * DELETE /api/tenant/stores/:id - Delete (deactivate) tenant store
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { token, tenantId } = authAndTenant(request)
    if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    if (!tenantId) return NextResponse.json({ success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context is required' }, { status: 400 })

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenant/stores/${id}`,
      `${BACKEND_API_URL}/tenants/${tenantId}/stores/${id}`,
      `${API_BASE_URL}/api/tenant/stores/${id}`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
        })
        if (response.ok) {
          const data = await response.json().catch(() => ({}))
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json({ success: false, error: 'Failed to delete store', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete store', message: 'Internal server error' }, { status: 500 })
  }
}
