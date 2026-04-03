import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * GET /api/tenant/branches/[id] - Get tenant branch by ID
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

    const tenantId = request.headers.get('x-tenant-id')

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/branches/${id}`,
      `${BACKEND_API_URL}/branches/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/branches/${id}`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            ...(tenantId && { 'X-Tenant-Id': tenantId })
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
      { success: false, error: 'Failed to fetch branch from backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch branch', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * PUT /api/tenant/branches/[id] - Update tenant branch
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

    const tenantId = request.headers.get('x-tenant-id')

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/branches/${id}`,
      `${BACKEND_API_URL}/branches/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/branches/${id}`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            ...(tenantId && { 'X-Tenant-Id': tenantId })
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
      { success: false, error: 'Failed to update branch in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update branch', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/tenant/branches/[id] - Delete tenant branch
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

    const tenantId = request.headers.get('x-tenant-id')

    const possibleEndpoints = [
      `${BACKEND_API_URL}/tenants/${tenantId}/branches/${id}`,
      `${BACKEND_API_URL}/branches/${id}`,
      `${API_BASE_URL}/api/tenants/${tenantId}/branches/${id}`
    ]

    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            ...(tenantId && { 'X-Tenant-Id': tenantId })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok || response.status === 204) {
          return NextResponse.json({ success: true, message: 'Branch deleted successfully' })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json(
      { success: false, error: 'Failed to delete branch in backend', message: 'Backend API is unavailable' },
      { status: 503 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete branch', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
