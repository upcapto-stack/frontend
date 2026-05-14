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

const EMPTY_STATS = { total: 0, active: 0, pending: 0, inactive: 0 }

/**
 * GET /api/stores/stats - derived stats from /admin/v1/stores response.
 * Backend doesn't expose a dedicated stats endpoint yet; we aggregate from
 * the grouped-by-tenant response.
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
    const res = await fetch(`${BACKEND}/admin/v1/stores`, {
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
      const tenants = Array.isArray(inner?.tenants) ? inner.tenants : []
      const stats = { ...EMPTY_STATS, total: inner?.total ?? 0 }
      for (const t of tenants) {
        for (const s of (t?.stores ?? [])) {
          const status = String(s?.status ?? '').toLowerCase()
          if (status === 'active') stats.active += 1
          else if (status === 'pending_approval') stats.pending += 1
          else if (status === 'inactive') stats.inactive += 1
        }
      }
      // Trust backend total if it shipped one; otherwise sum what we counted.
      if (!stats.total) stats.total = stats.active + stats.pending + stats.inactive
      return NextResponse.json({ success: true, data: stats })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, data: EMPTY_STATS })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, data: EMPTY_STATS })
  }
}
