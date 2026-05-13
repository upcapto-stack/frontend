import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/**
 * GET /api/super-admin/store-approvals/:storeId - Get pending store detail for approval review
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ storeId: string }> }
) {
  try {
    const { storeId } = await params
    const token = request.headers.get('authorization')?.replace('Bearer ', '') ||
                 request.cookies.get('auth-token')?.value ||
                 request.cookies.get('access_token')?.value

    if (!token) {
      return NextResponse.json({ success: false, error: 'UNAUTHORIZED', message: 'Authentication required' }, { status: 401 })
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/super-admin/store-approvals/${storeId}`,
      `${BACKEND_API_URL}/admin/store-approvals/${storeId}`,
      `${API_BASE_URL}/api/super-admin/store-approvals/${storeId}`,
    ]

    for (const backendUrl of possibleEndpoints) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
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
    return NextResponse.json({ success: false, error: 'Failed to fetch store detail', message: 'Backend API is unavailable' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch store detail', message: 'Internal server error' }, { status: 500 })
  }
}
