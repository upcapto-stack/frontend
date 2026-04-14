/**
 * Shell API routes → backend: normalize Bearer + X-Tenant-Id (header or JWT).
 */
import { NextRequest } from 'next/server'
import { normalizeTenantIdForUpstream } from '@etelios/shared'

function readTenantClaim(p: Record<string, unknown>): string | null {
  const candidates: unknown[] = [
    p.tenantId,
    p.tenant_id,
    p.organizationId,
    p.organization_id,
    p.companyId,
    p.company_id,
    p.orgId,
    p.org_id,
    p.tid,
    p.tenant,
  ]
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) return c.trim()
  }
  return null
}

export function getTenantFromJwt(jwt: string): string | null {
  try {
    const parts = jwt.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw) as Record<string, unknown>
    return readTenantClaim(p)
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
  const jwtRaw =
    authFromHeader?.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''

  const headerRaw = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
  const fromHeader = normalizeTenantIdForUpstream(headerRaw) || null
  const fromJwt = jwtRaw
    ? normalizeTenantIdForUpstream(getTenantFromJwt(jwtRaw) || '') || null
    : null

  /** Prefer JWT tenant when present so gateway filters match signed-in user (header can be wrong/stale). */
  const tenantId = fromJwt ?? fromHeader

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
