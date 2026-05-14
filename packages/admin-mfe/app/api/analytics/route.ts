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
 * Empty AnalyticsResponse — matches super-admin.types.ts AnalyticsResponse.
 * Fields are flat, so we spread at top level for the consumer to read.
 */
function buildEmptyAnalytics(range: string) {
  return {
    range,
    revenue_trend: [] as Array<{ date: string; value: number }>,
    tenant_growth: [] as Array<{ date: string; new_tenants: number; churned_tenants: number; total_active: number }>,
    api_health_trend: [] as Array<{ date: string; total_requests: number; error_rate: number; avg_latency_ms: number }>,
    top_tenants_by_revenue: [] as Array<{ tenant_id: string; tenant_name: string; mrr: number; user_count: number; request_count_24h: number; status: string }>,
    top_tenants_by_activity: [] as Array<{ tenant_id: string; tenant_name: string; mrr: number; user_count: number; request_count_24h: number; status: string }>,
    summary: {
      total_revenue_in_range: 0,
      net_tenant_growth: 0,
      avg_error_rate: 0,
      peak_requests_day: '',
    },
  }
}

/**
 * GET /api/analytics?range=30d - platform analytics for the given range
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
  const range = request.nextUrl.searchParams.get('range') || '30d'
  try {
    const res = await fetch(`${BACKEND}/admin/v1/analytics?range=${encodeURIComponent(range)}`, {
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
      return NextResponse.json({ success: true, ...inner })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, ...buildEmptyAnalytics(range) })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, ...buildEmptyAnalytics(range) })
  }
}
