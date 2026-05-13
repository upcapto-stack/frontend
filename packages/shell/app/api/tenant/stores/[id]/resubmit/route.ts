import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * POST /api/tenant/stores/:id/resubmit - Resubmit a rejected store for approval
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json().catch(() => ({}))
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
      `${BACKEND_API_URL}/tenant/stores/${id}/resubmit`,
      `${BACKEND_API_URL}/tenants/${tenantId}/stores/${id}/resubmit`,
      `${API_BASE_URL}/api/tenant/stores/${id}/resubmit`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, 'X-Tenant-Id': tenantId },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })
        if (response.ok) {
          const data = await response.json().catch(() => ({}))
          return NextResponse.json({ success: true, data: data.data || data })
        }
      } catch (error) {
        continue
      }
    }
    return NextResponse.json({ success: false, error: 'Failed to resubmit store', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to resubmit store', message: 'Internal server error' }, { status: 500 })
  }
}
