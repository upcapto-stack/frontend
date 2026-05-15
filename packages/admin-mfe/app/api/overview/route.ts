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
 * Empty-state fallback. Shape matches OverviewResponse in super-admin.types.ts
 * so OverviewTab can deep-read overview.billing.mrr / overview.security.open_alerts etc.
 * without crashing on undefined access.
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

/** Unwrap `{success, data: X}` envelope if present; else return body. */
function unwrap(body: unknown): Record<string, unknown> {
  if (body && typeof body === 'object') {
    const b = body as Record<string, unknown>
    if ('data' in b && b.data && !('error' in b)) {
      return (b.data as Record<string, unknown>) ?? {}
    }
    return b
  }
  return {}
}

// 3s per fan-out leg. With Promise.all, the dashboard's worst-case wait
// is bounded by the slowest fetch; individual timeouts >= 5s made the
// overview tab feel hung even though the per-source fallbacks were already
// in place.
const FAN_OUT_TIMEOUT_MS = 3000

async function safeFetch(url: string, token: string, tenantId: string | null): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(FAN_OUT_TIMEOUT_MS),
    })
    if (!res.ok) return null
    const body = await res.json().catch(() => null)
    if (!body) return null
    return unwrap(body)
  } catch {
    return null
  }
}

/**
 * GET /api/overview - platform overview aggregate.
 *
 * No single backend endpoint exposes the OverviewResponse shape, so this
 * BFF fans out to 5 supervision endpoints with Promise.allSettled and
 * stitches the response together. Each source independently null-fallbacks
 * so a single backend outage doesn't break the dashboard.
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

  const [analytics, billing, health, security, tenants] = await Promise.all([
    safeFetch(`${BACKEND}/admin/v1/analytics?range=30d`, token, tenantId),
    safeFetch(`${BACKEND}/admin/v1/billing/overview`, token, tenantId),
    safeFetch(`${BACKEND}/admin/v1/system/health`, token, tenantId),
    safeFetch(`${BACKEND}/admin/v1/security/alerts`, token, tenantId),
    safeFetch(`${BACKEND}/tenants`, token, tenantId),
  ])

  const tenantList: Array<Record<string, unknown>> = Array.isArray(tenants?.data)
    ? (tenants!.data as Array<Record<string, unknown>>)
    : Array.isArray(tenants)
      ? (tenants as unknown as Array<Record<string, unknown>>)
      : []
  const tenantTotal =
    typeof tenants?.total === 'number'
      ? tenants.total
      : tenantList.length

  const alertList: unknown[] = Array.isArray(security?.alerts)
    ? (security!.alerts as unknown[])
    : Array.isArray(security?.data)
      ? (security!.data as unknown[])
      : []

  const tenantGrowthList: Array<Record<string, unknown>> = Array.isArray(analytics?.tenant_growth)
    ? (analytics!.tenant_growth as Array<Record<string, unknown>>)
    : []

  const overview = {
    tenants: {
      total: tenantTotal,
      active: tenantList.filter(t => String(t?.status ?? '').toLowerCase() === 'active').length,
      suspended: tenantList.filter(t => String(t?.status ?? '').toLowerCase() === 'suspended').length,
      trial: tenantList.filter(t => String(t?.plan ?? t?.plan_type ?? '').toLowerCase() === 'trial').length,
    },
    billing: {
      mrr: typeof billing?.mrr === 'number' ? billing.mrr : 0,
      overdue_count: typeof billing?.overdue_count === 'number' ? billing.overdue_count : 0,
      overdue_amount: typeof billing?.overdue_amount === 'number' ? billing.overdue_amount : 0,
    },
    health: {
      status: typeof health?.status === 'string' ? health.status : EMPTY_OVERVIEW.health.status,
      error_rate_1h: typeof health?.error_rate_1h === 'number' ? health.error_rate_1h : 0,
      p95_latency_ms: typeof health?.p95_latency_ms === 'number' ? health.p95_latency_ms : 0,
    },
    security: {
      open_alerts: alertList.length,
      active_sessions: typeof security?.total === 'number' ? security.total : 0,
      failed_logins_1h: 0,
    },
    integrations: {
      error_count: 0,
      total_connections: 0,
    },
    recent_events: tenantGrowthList.slice(0, 5).map((t) => ({
      tenant_name: typeof t?.name === 'string' ? t.name : '',
      event_type: 'tenant_created',
      severity: 'info',
      createdAt: typeof t?.date === 'string' ? t.date : new Date().toISOString(),
    })),
  }

  // If literally every source failed, return the canonical empty so the UI
  // still renders the zero-state instead of a stuck spinner.
  const allEmpty = !analytics && !billing && !health && !security && !tenants
  if (allEmpty) {
    return NextResponse.json({ success: true, ...EMPTY_OVERVIEW })
  }

  return NextResponse.json({ success: true, ...overview })
}
