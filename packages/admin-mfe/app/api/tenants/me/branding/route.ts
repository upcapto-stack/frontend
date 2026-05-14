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
 * GET /api/tenants/me/branding - branding config for caller's own tenant
 * Note: `me` is a static segment that takes precedence over the [id] dynamic segment.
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
  if (!tenantId) {
    return NextResponse.json(
      { success: false, error: 'TENANT_CONTEXT_REQUIRED', message: 'Tenant context required' },
      { status: 400 }
    )
  }
  try {
    const res = await fetch(`${BACKEND}/tenants/${encodeURIComponent(tenantId)}/branding`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Id': tenantId,
      },
      credentials: 'include',
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) {
      const body = await res.json()
      return NextResponse.json({ success: true, data: body.data ?? body })
    }
    if (res.status === 404) {
      return NextResponse.json({ success: true, data: {} })
    }
    const errBody = await res.json().catch(() => ({}))
    return NextResponse.json(
      { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
      { status: res.status }
    )
  } catch {
    return NextResponse.json({ success: true, data: {} })
  }
}
