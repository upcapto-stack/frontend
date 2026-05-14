import { NextRequest, NextResponse } from 'next/server'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/+$/, '')
const BACKEND = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`

const ALLOWED_ACTIONS = new Set(['approve', 'reject', 'activate', 'deactivate', 'suspend', 'reinstate'])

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
 * POST /api/store-approvals/[id]/[action] - approve/reject/suspend/reinstate a store
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string; action: string }> }
) {
  const { id, action } = await context.params
  if (!ALLOWED_ACTIONS.has(action)) {
    return NextResponse.json(
      { success: false, error: 'INVALID_ACTION', message: `Unknown action: ${action}` },
      { status: 400 }
    )
  }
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
    const res = await fetch(`${BACKEND}/admin/v1/stores/${encodeURIComponent(id)}/${encodeURIComponent(action)}`, {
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
    const inner = payload && typeof payload === 'object' && 'data' in payload && !('error' in payload) ? payload.data : payload
    return NextResponse.json({
      success: true,
      message: inner?.message ?? `Store ${action} successful`,
      store: inner?.store ?? inner ?? null,
    })
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, error: 'Backend unavailable', message: (err as Error).message },
      { status: 503 }
    )
  }
}
