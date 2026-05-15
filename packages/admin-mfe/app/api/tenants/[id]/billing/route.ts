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

const EMPTY_PAGINATION = { page: 1, per_page: 25, total: 0, total_pages: 0 }

async function safeFetch(url: string, token: string, tenantId: string | null): Promise<Response | null> {
  try {
    return await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(3000),
    })
  } catch {
    return null
  }
}

/**
 * GET /api/tenants/[id]/billing - per-tenant billing history.
 *
 * Consumer is `getTenantBilling()` typed as
 * `Promise<{ data: BillingRecord[]; pagination: Pagination }>` — so we
 * return `{ data: <array>, pagination: <obj> }` at the top level (no
 * envelope-wrap of the typed payload, just an additional `success` field
 * alongside for clients that read it).
 *
 * Tries /tenants/:id/billing first; falls back to the platform-wide
 * billing/transactions endpoint filtered by tenantId. Both miss → empty
 * array so the UI renders the zero-state instead of erroring out.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const token = getToken(request)
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
      { status: 401 }
    )
  }
  const tenantId = getTenantFromToken(token)

  // Primary: dedicated per-tenant billing endpoint.
  const primary = await safeFetch(`${BACKEND}/tenants/${encodeURIComponent(id)}/billing`, token, tenantId)
  if (primary?.ok) {
    const body = await primary.json().catch(() => ({}))
    const list = Array.isArray(body?.data) ? body.data : Array.isArray(body) ? body : []
    return NextResponse.json({
      success: true,
      data: list,
      pagination: body?.pagination ?? { ...EMPTY_PAGINATION, total: list.length },
    })
  }

  // Fallback: platform billing transactions filtered by tenantId.
  const fallback = await safeFetch(
    `${BACKEND}/admin/v1/billing/transactions?tenantId=${encodeURIComponent(id)}`,
    token,
    tenantId,
  )
  if (fallback?.ok) {
    const body = await fallback.json().catch(() => ({}))
    const list = Array.isArray(body?.data) ? body.data : Array.isArray(body?.transactions) ? body.transactions : []
    return NextResponse.json({
      success: true,
      data: list,
      pagination: body?.pagination ?? { ...EMPTY_PAGINATION, total: list.length },
    })
  }

  // Both endpoints missing — return empty so the UI renders.
  return NextResponse.json({ success: true, data: [], pagination: EMPTY_PAGINATION })
}
