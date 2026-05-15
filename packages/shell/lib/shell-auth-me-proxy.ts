import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

export function resolveShellAuthApiBaseUrls(): { authApiUrl: string; backendApiUrl: string; apiBaseUrl: string } {
  return { authApiUrl: AUTH_API_URL, backendApiUrl: BACKEND_API_URL, apiBaseUrl: API_BASE_URL }
}

export function resolveAccessTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
  const bearerFromHeader = authHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
  const cookieToken = request.cookies.get('access_token')?.value
  return bearerFromHeader || cookieToken || null
}

export function isMockAccessToken(accessToken: string): boolean {
  return accessToken.startsWith('mock_access_token_')
}

export function resolveAuthMeCandidateUrls(): string[] {
  const { authApiUrl, backendApiUrl, apiBaseUrl } = resolveShellAuthApiBaseUrls()
  return [
    `${authApiUrl}/profile`,
    `${backendApiUrl}/auth/profile`,
    `${apiBaseUrl}/api/auth/profile`,
    `${authApiUrl}/me`,
    `${backendApiUrl}/auth/me`,
  ].filter((url) => url && url !== '/profile' && url !== '/auth/profile' && url !== '/api/auth/profile')
}

export function resolveTenantIdForUpstream(request: NextRequest, accessToken: string): string {
  const fromHeader = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
  if (fromHeader.trim()) return fromHeader.trim()
  try {
    const parts = accessToken.split('.')
    if (parts.length !== 3) return ''
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw) as Record<string, unknown>
    const t = p.tenantId ?? p.tenant_id ?? p.organizationId ?? p.organization_id
    if (typeof t === 'string' && t.trim()) return t.trim()
  } catch {
    /* ignore */
  }
  return ''
}

/**
 * Proxies GET /api/auth/me to configured backend profile endpoints (first success wins).
 */
export async function proxyShellAuthMeGet(request: NextRequest): Promise<NextResponse> {
  const accessToken = resolveAccessTokenFromRequest(request)
  if (!accessToken) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
  if (isMockAccessToken(accessToken)) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
  const { apiBaseUrl } = resolveShellAuthApiBaseUrls()
  if (!apiBaseUrl) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const possibleEndpoints = resolveAuthMeCandidateUrls()
  if (possibleEndpoints.length === 0) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const tenantId = resolveTenantIdForUpstream(request, accessToken)

  for (const backendUrl of possibleEndpoints) {
    try {
      const response = await fetch(backendUrl, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        credentials: 'include',
        signal: AbortSignal.timeout(10_000),
      })

      if (response.ok) {
        const result = await response.json()
        const user = result.data || result.user || result
        return NextResponse.json(
          { success: true, message: result.message || 'Profile retrieved', data: user },
          { status: 200 }
        )
      }
    } catch {
      continue
    }
  }

  return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
}
