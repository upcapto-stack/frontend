import type { NextRequest } from 'next/server'

/**
 * Headers to forward from an incoming HRMS API request to another same-origin API route.
 */
export function forwardAuthHeadersFromRequest(request: NextRequest): Record<string, string> {
  let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
  const tokenFromCookie =
    request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
  const authHeader =
    request.headers.get('authorization') || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
  const jwtRaw = authHeader.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''

  if (!tenantId && jwtRaw) {
    try {
      const parts = jwtRaw.split('.')
      if (parts.length === 3) {
        const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString(
          'utf-8'
        )
        const p = JSON.parse(raw)
        tenantId =
          p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? p?.companyId ?? null
      }
    } catch {
      /* ignore */
    }
  }

  return {
    'Content-Type': 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': String(tenantId) } : {}),
  }
}

/** Absolute URL for calling this app's API from a Route Handler (Node fetch needs a full URL). */
export function internalHrmsApiUrl(request: NextRequest, apiPath: string): string {
  const bp = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')
  const p = apiPath.startsWith('/') ? apiPath : `/${apiPath}`
  return `${request.nextUrl.origin}${bp}${p}`
}
