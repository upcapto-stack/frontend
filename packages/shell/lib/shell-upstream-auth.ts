/**
 * Shell API routes → backend: normalize Bearer + X-Tenant-Id (header or JWT).
 */
import { NextRequest } from 'next/server'

export function getTenantFromJwt(jwt: string): string | null {
  try {
    const parts = jwt.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return (
      p?.tenantId ??
      p?.tenant_id ??
      p?.organizationId ??
      p?.organization_id ??
      p?.companyId ??
      null
    )
  } catch {
    return null
  }
}

export function buildShellUpstreamAuth(request: NextRequest): {
  authHeader: string
  tenantId: string | null
} {
  const authFromHeader = request.headers.get('authorization')
  const tokenFromCookie =
    request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
  const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
  let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
  const jwtRaw =
    authFromHeader?.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''
  if (!tenantId && jwtRaw) {
    tenantId = getTenantFromJwt(jwtRaw)
  }
  if (tenantId) {
    tenantId = String(tenantId).trim().toLowerCase()
  }
  return { authHeader, tenantId }
}

export function shellJsonUpstreamHeaders(
  request: NextRequest,
  extra?: Record<string, string>
): Record<string, string> {
  const { authHeader, tenantId } = buildShellUpstreamAuth(request)
  const tid = tenantId ? String(tenantId).trim().toLowerCase() : null
  return {
    'Content-Type': 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tid ? { 'X-Tenant-Id': tid } : {}),
    ...extra,
  }
}
