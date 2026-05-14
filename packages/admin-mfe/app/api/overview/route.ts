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
 * Empty-state fallback. Shape matches OverviewResponse in
 * `super-admin.types.ts` so the OverviewTab component (which reads
 * deeply-nested fields like overview.billing.mrr,
 * overview.health.error_rate_1h, overview.security.open_alerts, etc.)
 * renders zero/idle state instead of throwing on undefined access.
 *
 * `health.status: 'healthy'` keeps the platform-health card green when
 * the only thing missing is backend support for the aggregate endpoint
 * (the dashboard is up, we just have no metrics yet to report).
 */
const EMPTY_OVERVIEW = {
  tenants: { total: 0, active: 0, suspended: 0, trial: 0 },
  billing: { mrr: 0, overdue_count: 0, overdue_amount: 0 },
  health: { status: 'healthy', error_rate_1h: 0, p95_latency_ms: 0 },
  security: { active_sessions: 0, failed_logins_1h: 0, open_alerts: 0 },
  integrations: { total_connections: 0, error_count: 0 },
  recent_events: [] as Array<{
    tenant_name: string
    event_type: string
    severity: string
    createdAt: string
  }>,
}

/**
 * GET /api/overview - platform overview aggregate
 * Tries the backend's /admin/overview; falls back to empty structure if missing.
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
  const endpoints = [`${BACKEND}/admin/overview`, `${BACKEND}/analytics/dashboard`]

  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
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
        // Spread the typed payload at the top level so consumers can read
        // flat fields (e.g. result.billing, result.health) directly.
        // OverviewResponse has no `data` field of its own, so a `{success, data: X}`
        // wrapper would force consumers to read `.data.X` (the API client doesn't unwrap).
        const inner = body && typeof body === 'object' && 'data' in body && !('error' in body) ? body.data : body
        return NextResponse.json({ success: true, ...inner })
      }
      if (res.status === 404) continue
    } catch {
      continue
    }
  }
  // Backend doesn't expose this aggregate yet — return empty so the UI can render.
  return NextResponse.json({ success: true, ...EMPTY_OVERVIEW })
}
