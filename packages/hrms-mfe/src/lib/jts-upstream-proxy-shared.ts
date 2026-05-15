import type { NextRequest } from 'next/server'
import { resolveJtsBaseUrl } from '@etelios/shared/lib/jts'
import { getAuthHeader, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

/** Match forwarded Bearer token so JTS gets tenant when browser omits X-Tenant-Id header. */
export function resolveTenantForJtsProxy(request: NextRequest): string | null {
  const fromHeader =
    request.headers.get('x-tenant-id')?.trim() || request.headers.get('X-Tenant-Id')?.trim()
  if (fromHeader) return fromHeader

  const auth = resolveAuthorizationForUpstream(request) || getAuthHeader(request)
  if (!auth) return null
  try {
    const token = auth.replace(/^Bearer\s+/i, '')
    const payloadBase64 = token.split('.')[1]
    if (!payloadBase64) return null
    const payloadStr = Buffer.from(
      payloadBase64.replace(/-/g, '+').replace(/_/g, '/'),
      'base64'
    ).toString()
    const payload = JSON.parse(payloadStr) as Record<string, unknown>
    const tid =
      payload.tenantId ?? payload.tenant_id ?? payload.organizationId ?? payload.companyId
    return typeof tid === 'string' && tid.trim() ? tid.trim() : null
  } catch {
    return null
  }
}

export function jtsUpstreamHeaders(request: NextRequest): Record<string, string> {
  const authHeader = resolveAuthorizationForUpstream(request) || ''
  const tenantId = resolveTenantForJtsProxy(request)
  return {
    'Content-Type': 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }
}

/** Optional dedicated JTS upstream (when JTS is not on the same host as `API_BASE_URL`). */
export function getExplicitJtsUpstreamBases(): string[] {
  const raw =
    process.env.JTS_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_JTS_API_URL?.trim() ||
    ''
  if (!raw) return []
  const normalized = resolveJtsBaseUrl(raw).replace(/\/+$/, '')
  if (!normalized || normalized.includes('undefined')) return []
  const bases = new Set<string>([normalized])
  if (!normalized.endsWith('/api')) {
    bases.add(`${normalized}/api`)
  }
  return [...bases]
}
