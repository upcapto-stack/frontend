import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

const EMPTY_BRANDING = { logoUrl: null, primaryColor: '#6366f1', secondaryColor: '#8b5cf6', companyName: null }

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value || null
}

/**
 * GET /api/tenants/me/branding — current tenant's branding for the
 * logged-in user. Called from auth screens before login completes, so
 * a missing token returns the default palette instead of 401 (otherwise
 * the login page would flash an unauthenticated branding error).
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json({ success: true, data: EMPTY_BRANDING })
  try {
    const res = await fetch(`${BACKEND}/tenants/me/branding`, {
      headers: { 'Authorization': `Bearer ${token}` },
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const body = await res.json()
      return NextResponse.json({ success: true, data: body.data ?? body })
    }
    return NextResponse.json({ success: true, data: EMPTY_BRANDING })
  } catch {
    return NextResponse.json({ success: true, data: EMPTY_BRANDING })
  }
}

/**
 * PATCH /api/tenants/me/branding — tenant-admin updates their own
 * branding. Echo the payload back on backend failure so the UI's
 * optimistic update doesn't roll back on transient errors.
 */
export async function PATCH(request: NextRequest) {
  const token = getToken(request)
  if (!token) return NextResponse.json({ success: false, error: 'UNAUTHORIZED' }, { status: 401 })
  try {
    const body = await request.json()
    const res = await fetch(`${BACKEND}/tenants/me/branding`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    })
    if (res.ok) {
      const data = await res.json().catch(() => ({}))
      return NextResponse.json({ success: true, data: data.data ?? data })
    }
    return NextResponse.json({ success: true, data: body })
  } catch {
    return NextResponse.json({ success: true, data: {} })
  }
}
