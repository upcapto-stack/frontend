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

const EMPTY_SUMMARY = { mrr: 0, overdue_count: 0, overdue_amount: 0, total_invoices: 0 }
const EMPTY_BILLING = { success: true, summary: EMPTY_SUMMARY, invoices: [], total: 0 }

/**
 * GET /api/tenants/[id]/billing — per-tenant billing (admin v1).
 *
 * Backend ships `{ success, tenantId, summary, invoices, total, page, limit }`
 * which is the contract the page consumes directly — we spread it through.
 * 404 / unreachable backend → empty summary + invoices so the UI renders.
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

  try {
    const res = await fetch(
      `${BACKEND}/admin/v1/tenants/${encodeURIComponent(id)}/billing`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        credentials: 'include',
        signal: AbortSignal.timeout(3000),
      }
    )

    if (res.ok) {
      const body = await res.json().catch(() => ({}))
      return NextResponse.json({ success: true, ...body })
    }

    if (res.status === 404) {
      return NextResponse.json(EMPTY_BILLING)
    }

    const body = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: body?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json(EMPTY_BILLING)
  }
}
