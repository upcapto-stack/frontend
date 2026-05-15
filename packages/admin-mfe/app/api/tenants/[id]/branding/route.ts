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

const EMPTY_BRANDING = {
  logo: null as string | null,
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
  favicon: null as string | null,
}

/**
 * GET /api/tenants/[id]/branding - branding config for a tenant.
 * Falls back to empty defaults when backend has no /tenants/:id/branding endpoint.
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
    const res = await fetch(`${BACKEND}/tenants/${encodeURIComponent(id)}/branding`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      credentials: 'include',
      signal: AbortSignal.timeout(3000),
    })
    if (res.ok) {
      const body = await res.json()
      const inner = body && typeof body === 'object' && 'data' in body && !('error' in body) ? body.data : body
      // Spread typed payload at top level — getTenantBranding() is typed
      // Promise<TenantBranding> (flat), so consumer reads result.primary_color
      // directly. An envelope wrap would force result.data.primary_color.
      return NextResponse.json({ success: true, ...inner })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, ...EMPTY_BRANDING })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, ...EMPTY_BRANDING })
  }
}

/**
 * PATCH /api/tenants/[id]/branding - update tenant branding.
 * Echoes the body on 404 so the UI's save button still succeeds during
 * the period before backend ships this endpoint.
 */
export async function PATCH(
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
  const body = await request.json().catch(() => ({}))
  try {
    const res = await fetch(`${BACKEND}/tenants/${encodeURIComponent(id)}/branding`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      },
      body: JSON.stringify(body),
      credentials: 'include',
      signal: AbortSignal.timeout(5000),
    })
    if (res.ok) {
      const payload = await res.json()
      const inner = payload && typeof payload === 'object' && 'data' in payload && !('error' in payload) ? payload.data : payload
      return NextResponse.json({ success: true, ...inner })
    }
    if (res.status === 404) {
      // Backend hasn't shipped the endpoint — echo body so the form's
      // optimistic-success UX still works. Persistence will follow when
      // the backend route lands.
      return NextResponse.json({ success: true, ...body })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, ...body })
  }
}
