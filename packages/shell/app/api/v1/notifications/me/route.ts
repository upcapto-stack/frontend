import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value || null
}

const EMPTY = { success: true, data: [], total: 0, unread: 0 }

/**
 * GET /api/v1/notifications/me — current user's notifications.
 *
 * Missing token / backend error / network failure → graceful empty
 * payload (so the bell badge renders 0 instead of erroring). 3s
 * timeout — this is on every page render via the layout poll.
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json(EMPTY)

  const { searchParams } = new URL(request.url)
  const limit = searchParams.get('limit') || '50'

  try {
    const res = await fetch(`${BACKEND}/v1/notifications/me?limit=${limit}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const body = await res.json()
      return NextResponse.json(body)
    }
    return NextResponse.json(EMPTY)
  } catch {
    return NextResponse.json(EMPTY)
  }
}

/**
 * PATCH /api/v1/notifications/me — mark read / dismiss (body shape
 * passed through verbatim to the backend). Requires auth.
 */
export async function PATCH(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED' }, { status: 401 })
  try {
    const body = await request.json().catch(() => ({}))
    const res = await fetch(`${BACKEND}/v1/notifications/me`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(3000),
    })
    const data = await res.json().catch(() => ({}))
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ success: true })
  }
}
