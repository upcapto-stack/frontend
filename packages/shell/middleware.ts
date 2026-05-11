import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Shell middleware — authentication only (no permission / role route ACL).
 * Route and feature access is enforced client-side via hasPermission() + backend APIs.
 */

class BackendUnreachableError extends Error {
  constructor() {
    super('Backend auth service is unreachable')
    this.name = 'BackendUnreachableError'
  }
}

function decodeJWT(token: string): any {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = parts[1]

    let decoded: string
    try {
      if (typeof Buffer !== 'undefined') {
        decoded = Buffer.from(payload, 'base64').toString('utf-8')
      } else {
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
        decoded = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
      }
    } catch (decodeError) {
      console.warn('⚠️ JWT decode error:', decodeError)
      return null
    }

    return JSON.parse(decoded)
  } catch (parseError) {
    console.warn('⚠️ JWT parse error:', parseError)
    return null
  }
}

function pickRoleFromJwtPayload(payload: Record<string, unknown> | null | undefined): unknown {
  if (!payload || typeof payload !== 'object') return undefined
  const realm = payload.realm_access
  if (realm && typeof realm === 'object' && !Array.isArray(realm)) {
    const rr = (realm as Record<string, unknown>).roles
    if (Array.isArray(rr) && rr.length > 0 && typeof rr[0] === 'string' && rr[0].trim()) {
      return rr[0]
    }
  }
  const direct =
    payload.role ??
    payload.userRole ??
    payload.user_role ??
    payload.roleName ??
    payload.role_name
  if (direct != null && String(direct).trim() !== '') {
    if (typeof direct === 'object' && direct !== null && !Array.isArray(direct)) {
      const o = direct as Record<string, unknown>
      const nested = o.name ?? o.role ?? o.slug ?? o.key
      if (nested != null) return nested
      return undefined
    }
    return direct
  }
  const roles = payload.roles
  if (Array.isArray(roles) && roles.length > 0) {
    for (const item of roles) {
      if (typeof item === 'string' && item.trim()) return item
      if (typeof item === 'object' && item !== null) {
        const o = item as Record<string, unknown>
        const v = o.name ?? o.role ?? o.authority ?? o.slug
        if (v != null) return v
      }
    }
  }
  const authorities = payload.authorities
  if (Array.isArray(authorities) && authorities.length > 0) {
    return authorities[0]
  }
  return undefined
}

function normalizeUserRoleField(user: Record<string, unknown> | null | undefined): void {
  if (!user) return
  const roleVal = user.role
  const missingOrEmpty = roleVal == null || (typeof roleVal === 'string' && roleVal.trim() === '')

  if (missingOrEmpty) {
    const rolesArr = user.roles
    if (Array.isArray(rolesArr) && rolesArr.length > 0) {
      const first = rolesArr[0]
      if (typeof first === 'string' && first.trim()) {
        user.role = first
        return
      }
      if (typeof first === 'object' && first !== null) {
        const o = first as Record<string, unknown>
        const v = o.name ?? o.role ?? o.slug ?? o.key ?? o.id
        if (v != null) {
          user.role = String(v)
          return
        }
      }
    }
    const rn = user.roleName ?? user.primaryRole ?? user.userRole
    if (rn != null) {
      if (typeof rn === 'string' && rn.trim()) {
        user.role = rn
        return
      }
      if (typeof rn === 'object' && rn !== null) {
        const o = rn as Record<string, unknown>
        const v = o.name ?? o.role ?? o.slug
        if (v != null) {
          user.role = String(v)
          return
        }
      }
    }
    return
  }
  if (typeof roleVal === 'string') return
  if (Array.isArray(roleVal) && roleVal.length > 0) {
    user.role = String(roleVal[0])
    return
  }
  if (typeof roleVal === 'object' && roleVal !== null) {
    const o = roleVal as Record<string, unknown>
    user.role = String(o.name ?? o.role ?? o.key ?? o.id ?? 'employee')
  }
}

function pickUserFromProfileResponse(result: Record<string, unknown> | null | undefined): Record<string, unknown> | null {
  if (!result || typeof result !== 'object') return null
  const d = result.data as Record<string, unknown> | undefined
  if (d && typeof d === 'object') {
    const u = d.user as Record<string, unknown> | undefined
    if (u && typeof u === 'object') return u
    if (typeof d.role === 'string' || d.email || d.id) return d
  }
  const u = result.user as Record<string, unknown> | undefined
  if (u && typeof u === 'object') return u
  if (typeof result.role === 'string' || result.email || result.id) return result as Record<string, unknown>
  return null
}

function jwtPayloadHasUserIdentity(p: Record<string, unknown>): boolean {
  const keys = [
    'sub',
    'userId',
    'user_id',
    'uid',
    'email',
    'preferred_username',
    'unique_name',
    'emailOrEmployeeId',
    'employeeId',
    'employee_id',
  ]
  for (const k of keys) {
    const v = p[k]
    if (v != null && String(v).trim() !== '') return true
  }
  return false
}

function pickIdFromJwtPayload(p: Record<string, unknown>): string {
  const raw =
    p.userId ??
    p.user_id ??
    p.sub ??
    p.uid ??
    p.id ??
    p.employeeId ??
    p.employee_id
  return raw != null && String(raw).trim() !== '' ? String(raw) : 'unknown'
}

function pickEmailFromJwtPayload(p: Record<string, unknown>): string {
  const raw = p.email ?? p.emailOrEmployeeId ?? p.preferred_username ?? p.unique_name ?? p.upn
  return raw != null ? String(raw) : ''
}

const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/change-password',
  '/login',
  '/reset-password',
  '/test-login',
  '/access-denied',
  '/api/health',
  '/manifest.json',
]

function buildAuthBaseCandidates(): string[] {
  const apiBaseRaw = process.env.NEXT_PUBLIC_API_BASE_URL || ''
  const apiBase = apiBaseRaw.replace(/\/+$/, '')
  if (!apiBase) return []
  const backendApi = apiBase.endsWith('/api') ? apiBase : `${apiBase}/api`
  return [...new Set([`${backendApi}/auth/refresh-token`, `${backendApi}/auth/refresh`])]
}

async function refreshAccessTokenViaRefreshToken(refreshToken: string): Promise<{
  accessToken: string
  refreshToken?: string
} | null> {
  const endpoints = buildAuthBaseCandidates()
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          refreshToken,
          refresh_token: refreshToken,
        }),
        signal: AbortSignal.timeout(8000),
      })
      if (!response.ok) continue
      const result = (await response.json()) as Record<string, unknown>
      const data =
        (result.data && typeof result.data === 'object' ? result.data : result) as Record<string, unknown>
      const accessToken = (data.accessToken ?? data.access_token) as string | undefined
      const nextRefreshToken = (data.refreshToken ?? data.refresh_token) as string | undefined
      if (typeof accessToken === 'string' && accessToken.trim() !== '') {
        return {
          accessToken: accessToken.trim(),
          refreshToken:
            typeof nextRefreshToken === 'string' && nextRefreshToken.trim() !== ''
              ? nextRefreshToken.trim()
              : undefined,
        }
      }
    } catch {
      continue
    }
  }
  return null
}

async function validateJWTToken(token: string): Promise<any> {
  try {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || ''

    if (!apiBaseUrl || apiBaseUrl.trim() === '') {
      throw new BackendUnreachableError()
    }

    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      console.error('❌ SECURITY: Mock tokens are not allowed')
      return null
    }

    const apiRoot = apiBaseUrl.replace(/\/$/, '')
    const apiWithApiPrefix = apiRoot.endsWith('/api') ? apiRoot : `${apiRoot}/api`

    const authProfileEndpoints = [
      `${apiWithApiPrefix}/auth/profile`,
      `${apiWithApiPrefix}/auth/me`,
      ...(apiRoot.endsWith('/api')
        ? [`${apiRoot}/v1/auth/profile`, `${apiRoot}/v1/auth/me`]
        : [`${apiRoot}/api/v1/auth/profile`, `${apiRoot}/api/v1/auth/me`]),
    ]
    const seen = new Set<string>()
    const uniqueAuthUrls = authProfileEndpoints.filter((u) => {
      if (seen.has(u)) return false
      seen.add(u)
      return true
    })

    const jwtPayload = decodeJWT(token)
    const rawTenant =
      jwtPayload && typeof jwtPayload === 'object'
        ? (jwtPayload as Record<string, unknown>).tenantId ||
          (jwtPayload as Record<string, unknown>).tenant_id ||
          (jwtPayload as Record<string, unknown>).organizationId ||
          (jwtPayload as Record<string, unknown>).companyId
        : null
    const tenantHeader = typeof rawTenant === 'string' && rawTenant.trim() ? rawTenant.trim() : ''

    let reachedBackend = false
    for (const authEndpoint of uniqueAuthUrls) {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)
      try {
        const response = await fetch(authEndpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            ...(tenantHeader ? { 'X-Tenant-Id': tenantHeader.toLowerCase() } : {}),
          },
          signal: controller.signal,
        })

        clearTimeout(timeoutId)
        reachedBackend = true

        if (response.ok) {
          const result = (await response.json()) as Record<string, unknown>
          const picked = pickUserFromProfileResponse(result)
          if (picked) return picked
          return (result.data || result.user || result) as Record<string, unknown> | null
        }
      } catch {
        clearTimeout(timeoutId)
        continue
      }
    }

    if (!reachedBackend) {
      throw new BackendUnreachableError()
    }
    return null
  } catch (error) {
    if (error instanceof BackendUnreachableError) throw error
    console.error('❌ JWT validation error:', error)
    return null
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname === '/favicon.ico' ||
    pathname === '/sw.js' ||
    pathname === '/manifest.json' ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif|woff|woff2|ttf|eot|css|js)$/i)
  ) {
    return NextResponse.next()
  }

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  let accessToken = request.cookies.get('access_token')?.value
  const refreshToken = request.cookies.get('refresh_token')?.value
  let refreshedTokens: { accessToken: string; refreshToken?: string } | null = null

  if (!accessToken && refreshToken) {
    refreshedTokens = await refreshAccessTokenViaRefreshToken(refreshToken)
    if (refreshedTokens?.accessToken) {
      accessToken = refreshedTokens.accessToken
    }
  }

  if (!accessToken && refreshToken) {
    // Avoid login redirect loop when access_token cookie gets dropped (commonly oversized cookie on localhost).
    // Client-side refresh flow can still recover a valid access token using refresh_token.
    const response = NextResponse.next()
    response.headers.set('x-auth-needs-refresh', '1')
    return response
  }

  if (!accessToken) {
    const loginUrl = new URL('/auth/login', request.url)
    if (pathname !== '/auth/login') {
      loginUrl.searchParams.set('returnUrl', request.url)
    }
    return NextResponse.redirect(loginUrl)
  }

  if (accessToken.startsWith('mock_access_token_')) {
    console.error('❌ SECURITY: Mock tokens are not allowed')
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  try {
    let user = (await validateJWTToken(accessToken)) as Record<string, unknown> | null
    if (user) {
      normalizeUserRoleField(user)
    }

    const payloadRaw = decodeJWT(accessToken)
    const payload = payloadRaw && typeof payloadRaw === 'object' ? (payloadRaw as Record<string, unknown>) : null

    if (!user && payload && jwtPayloadHasUserIdentity(payload)) {
      const rr = pickRoleFromJwtPayload(payload)
      user = {
        id: pickIdFromJwtPayload(payload),
        email: pickEmailFromJwtPayload(payload),
        role: rr != null ? String(rr) : 'employee',
      }
      console.log('🔍 [Middleware] Profile unavailable — minimal user from JWT (auth only, no route ACL)')
    }

    if (!user) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    if (payload) {
      const jwtMustChange = !!(
        payload.mustChangePassword ||
        payload.force_change_password ||
        payload.force_change_on_first_login ||
        payload.passwordTemporary ||
        payload.password_temporary ||
        payload.isFirstLogin
      )
      if (jwtMustChange) {
        user.mustChangePassword = true
        user.passwordTemporary = true
      }
    }

    const mustChangePassword = !!(
      user.force_change_on_first_login ||
      user.forceChange ||
      user.mustChangePassword ||
      user.force_change ||
      user.force_change_password ||
      user.passwordTemporary ||
      user.password_temporary ||
      user.isFirstLogin === true
    )

    const changePasswordPaths = ['/auth/change-password', '/auth/login', '/auth/logout']
    if (mustChangePassword) {
      const isOnChangePasswordPath = changePasswordPaths.some((p) => pathname === p || pathname.startsWith(p + '/'))
      const isApiChangePassword = pathname.startsWith('/api/auth/change-password')
      if (!isOnChangePasswordPath && !isApiChangePassword) {
        const redirectUrl = new URL('/auth/change-password', request.url)
        redirectUrl.searchParams.set('returnUrl', request.url)
        return NextResponse.redirect(redirectUrl)
      }
    }

    const response = NextResponse.next()
    if (refreshedTokens?.accessToken) {
      const host = request.headers.get('host') || ''
      const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
      const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
      const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
      const sameSite: 'lax' | 'strict' = isLocalhost ? 'lax' : 'strict'
      response.cookies.set('access_token', refreshedTokens.accessToken, {
        path: '/',
        httpOnly: true,
        secure: isSecure,
        sameSite,
        maxAge: 7 * 24 * 60 * 60,
      })
      if (refreshedTokens.refreshToken) {
        response.cookies.set('refresh_token', refreshedTokens.refreshToken, {
          path: '/',
          httpOnly: true,
          secure: isSecure,
          sameSite,
          maxAge: 30 * 24 * 60 * 60,
        })
      }
    }
    response.headers.set('x-user-id', String(user.id ?? ''))
    response.headers.set('x-user-role', String(user.role ?? ''))
    response.headers.set('x-user-email', String(user.email ?? ''))
    return response
  } catch (error) {
    if (error instanceof BackendUnreachableError) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('error', 'service_unavailable')
      return NextResponse.redirect(loginUrl)
    }
    console.error('❌ Middleware error:', error)
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
}

export const config = {
  matcher: ['/:path*'],
}
