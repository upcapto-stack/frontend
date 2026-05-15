import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

/**
 * GET /api/auth/tenant-lookup?email=… — resolves which tenant an email
 * belongs to so the login form can auto-populate tenantId. Public
 * endpoint (called pre-login); no auth header forwarded.
 *
 * Response: `{ success, found, tenantId }`. Network/backend failure
 * downgrades to `{ success: false, found: false }` so the form falls
 * back to URL/localStorage/subdomain inference instead of erroring.
 */
export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email')
  if (!email) {
    return NextResponse.json({ success: false, found: false })
  }
  try {
    const res = await fetch(
      `${BACKEND}/auth/tenant-lookup?email=${encodeURIComponent(email)}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(3000),
      }
    )
    if (!res.ok) {
      return NextResponse.json({ success: false, found: false })
    }
    const body = await res.json().catch(() => ({}))
    return NextResponse.json(body)
  } catch {
    return NextResponse.json({ success: false, found: false })
  }
}
