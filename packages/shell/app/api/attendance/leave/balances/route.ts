import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

function getToken(r: NextRequest): string | null {
  return r.cookies.get('access_token')?.value ||
         r.cookies.get('auth-token')?.value || null
}

const EMPTY = { success: true, balances: [] }

/**
 * GET /api/attendance/leave/balances — per-user leave balances by type.
 * Sole caller today is the in-app /api-tester dev tool; created so it
 * doesn't 404 in the console. Missing token / backend error / network
 * failure → empty `balances: []` payload.
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json(EMPTY)
  try {
    const res = await fetch(`${BACKEND}/attendance/leave/balances`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const body = await res.json().catch(() => ({}))
      return NextResponse.json(body)
    }
    return NextResponse.json(EMPTY)
  } catch {
    return NextResponse.json(EMPTY)
  }
}
