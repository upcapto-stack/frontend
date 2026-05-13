import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * POST /api/super-admin/store-approvals/:storeId/reject - Reject a pending store
 * Body: { reason: string }
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ storeId: string }> }
) {
  try {
    const { storeId } = await params
    const body = await request.json().catch(() => ({}))
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/super-admin/store-approvals/${storeId}/reject`,
      `${BACKEND_API_URL}/admin/store-approvals/${storeId}/reject`,
      `${API_BASE_URL}/api/super-admin/store-approvals/${storeId}/reject`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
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
    return NextResponse.json({ success: false, error: 'Failed to reject store', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to reject store', message: 'Internal server error' }, { status: 500 })
  }
}
