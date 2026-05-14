import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

function getToken(request: NextRequest): string | null {
  return request.cookies.get('access_token')?.value ||
         request.cookies.get('auth-token')?.value ||
         request.headers.get('authorization')?.replace('Bearer ', '') ||
         null
}

function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

/**
 * GET /api/store-approvals - pending stores queue.
 * Backend: GET /admin/v1/stores/pending → { stores: [...], total }
 */
export async function GET(request: NextRequest) {
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  const tenantId = getTenantFromToken(token)
  try {
    const res = await fetch(`${BACKEND}/admin/v1/stores/pending`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) {
      const body = await res.json()
      const inner = body && typeof body === 'object' && 'data' in body && !('error' in body) ? body.data : body
      const stores = Array.isArray(inner) ? inner : Array.isArray(inner?.stores) ? inner.stores : []
      return NextResponse.json({
        success: true,
        stores,
        total: inner?.total ?? stores.length,
      })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, stores: [], total: 0 })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, stores: [], total: 0 })
  }
}

/**
 * POST /api/store-approvals - bulk approve (legacy passthrough).
 */
export async function POST(request: NextRequest) {
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  const tenantId = getTenantFromToken(token)
  const body = await request.json().catch(() => ({}))
  try {
    const res = await fetch(`${BACKEND}/admin/v1/stores/approve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      body: JSON.stringify(body),
      credentials: 'include',
      signal: AbortSignal.timeout(15000),
    })
    const payload = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: payload?.error ?? `Backend error (${res.status})` },
        { status: res.status }
      )
    }
    return NextResponse.json({ success: true, ...payload })
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, error: 'Backend unavailable', message: (err as Error).message },
      { status: 503 }
    )
  }
}
