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
 * Empty-state fallback. Shape matches BillingOverview in super-admin.types.ts
 * so BillingTab can safely call .toFixed() on churn_rate_30d and read
 * overdue_count / new_subscriptions_30d without undefined crashes.
 */
const EMPTY_BILLING = {
  mrr: 0,
  arr: 0,
  total_revenue_all_time: 0,
  active_subscriptions: 0,
  overdue_count: 0,
  overdue_amount: 0,
  churn_rate_30d: 0,
  new_subscriptions_30d: 0,
  currency: 'INR',
}

/**
 * GET /api/billing/overview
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
    const res = await fetch(`${BACKEND}/admin/v1/billing/overview`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      // 3s — keeps the billing tab from feeling hung when backend has no
      // /admin/v1/billing/overview endpoint. Empty fallback kicks in after.
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const body = await res.json()
      const inner = body && typeof body === 'object' && 'data' in body && !('error' in body) ? body.data : body
      // Spread the flat BillingOverview at top level so consumers read overview.mrr directly.
      return NextResponse.json({ success: true, ...inner })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, ...EMPTY_BILLING })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, ...EMPTY_BILLING })
  }
}
