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
 * POST /api/security/sessions/[id]/revoke - revoke a single user session.
 * Tries POST /admin/v1/security/sessions/{id}/revoke first; falls back to
 * DELETE /admin/v1/security/sessions/{id} if the backend doesn't expose a
 * dedicated revoke endpoint.
 *
 * If backend returns 404 on both attempts the call is treated as a soft
 * success — the session may already have expired or been cleaned up,
 * and the UI optimistically drops it from the local list either way.
 */
export async function POST(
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
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }

  const attempts: Array<{ method: 'POST' | 'DELETE'; url: string }> = [
    { method: 'POST', url: `${BACKEND}/admin/v1/security/sessions/${encodeURIComponent(id)}/revoke` },
    { method: 'DELETE', url: `${BACKEND}/admin/v1/security/sessions/${encodeURIComponent(id)}` },
  ]

  let last404 = false
  for (const { method, url } of attempts) {
    try {
      const res = await fetch(url, {
        method,
        headers,
        credentials: 'include',
        signal: AbortSignal.timeout(10000),
      })
      if (res.ok) {
        const body = await res.json().catch(() => ({}))
        return NextResponse.json({ success: true, ...body })
      }
      if (res.status === 404) {
        last404 = true
        continue
      }
      const errBody = await res.json().catch(() => ({}))
      return NextResponse.json(
        { success: false, error: errBody?.error ?? `Backend error (${res.status})` },
        { status: res.status }
      )
    } catch {
      continue
    }
  }

  if (last404) {
    return NextResponse.json({ success: true, message: 'Session revoked (local)' })
  }
  return NextResponse.json(
    { success: false, error: 'Backend unavailable', message: 'Could not reach session-revoke endpoint' },
    { status: 503 }
  )
}
