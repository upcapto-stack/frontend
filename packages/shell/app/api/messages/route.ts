import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

function getToken(r: NextRequest): string | null {
  return r.cookies.get('access_token')?.value || r.cookies.get('auth-token')?.value || null
}

const EMPTY = { success: true, data: [], total: 0, unread: 0 }

/**
 * GET /api/messages — inbox list. Missing token / backend error /
 * network failure → graceful empty payload so the messages UI renders
 * its zero-state instead of an error.
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json(EMPTY)

  const { searchParams } = new URL(request.url)
  const qs = searchParams.toString()
  try {
    const res = await fetch(`${BACKEND}/messages${qs ? `?${qs}` : ''}`, {
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) return NextResponse.json(await res.json())
    return NextResponse.json(EMPTY)
  } catch {
    return NextResponse.json(EMPTY)
  }
}

/**
 * POST /api/messages — send a new message. Requires auth; backend
 * response (body + status) is passed through verbatim.
 */
export async function POST(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED' }, { status: 401 })
  try {
    const body = await request.json()
    const res = await fetch(`${BACKEND}/messages`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    })
    const data = await res.json().catch(() => ({}))
    return NextResponse.json(data, { status: res.status })
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 503 })
  }
}
