/**
 * Auth + tenant forwarding for sales BFF proxy (mirrors financial-mfe behaviour).
 */
import type { NextRequest } from 'next/server'
import { normalizeTenantIdForUpstream } from '@etelios/shared/lib/tenant-resolver'

export function getAuthHeader(request: NextRequest): string | null {
  let authHeader =
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    request.headers.get('AUTHORIZATION')

  if (!authHeader) {
    const accessToken = request.cookies.get('access_token')?.value
    if (
      accessToken &&
      accessToken.length > 20 &&
      !accessToken.includes('mock') &&
      !accessToken.startsWith('mock-')
    ) {
      authHeader = `Bearer ${accessToken}`
    }
  }

  if (!authHeader) {
    const refreshToken = request.cookies.get('refresh_token')?.value
    if (
      refreshToken &&
      refreshToken.length > 20 &&
      !refreshToken.includes('mock') &&
      !refreshToken.startsWith('mock-')
    ) {
      return null
    }
  }

  if (!authHeader) return null

  if (authHeader.startsWith('Bearer ')) return authHeader
  if (authHeader.startsWith('bearer ')) return `Bearer ${authHeader.substring(7)}`
  return `Bearer ${authHeader}`
}

const MONGO_OBJECT_ID_RE = /^[a-f0-9]{24}$/i

function decodeJwtPayloadRecord(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const json = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return null
  }
}

function jwtRoleLooksLikeMongoObjectId(role: unknown): boolean {
  return typeof role === 'string' && MONGO_OBJECT_ID_RE.test(role.trim())
}

export function resolveAuthorizationForUpstream(request: NextRequest): string | null {
  const rawHeader =
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    ''
  const headerToken = rawHeader.replace(/^Bearer\s+/i, '').trim()
  const cookieToken = request.cookies.get('access_token')?.value?.trim() || ''

  if (!headerToken && !cookieToken) return null

  if (headerToken && cookieToken && headerToken !== cookieToken) {
    const hp = decodeJwtPayloadRecord(headerToken)
    const cp = decodeJwtPayloadRecord(cookieToken)
    const hr = hp?.role ?? hp?.userRole ?? hp?.user_role
    const cr = cp?.role ?? cp?.userRole ?? cp?.user_role
    if (jwtRoleLooksLikeMongoObjectId(hr) && !jwtRoleLooksLikeMongoObjectId(cr)) {
      return `Bearer ${cookieToken}`
    }
  }

  if (headerToken) return `Bearer ${headerToken}`
  if (cookieToken) return `Bearer ${cookieToken}`
  return null
}

export function getTenantIdFromRequest(request: NextRequest): string | null {
  const fromHeader =
    request.headers.get('x-tenant-id') ||
    request.headers.get('X-Tenant-Id') ||
    request.headers.get('X-TENANT-ID')
  if (fromHeader) {
    const n = normalizeTenantIdForUpstream(fromHeader)
    return n || fromHeader.trim()
  }
  const authHeader = getAuthHeader(request)
  if (!authHeader) return null
  try {
    const token = authHeader.replace(/^Bearer\s+/i, '')
    const payloadBase64 = token.split('.')[1]
    if (!payloadBase64) return null
    const payloadStr = Buffer.from(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString()
    const payload = JSON.parse(payloadStr) as Record<string, unknown>
    return (
      (payload.tenantId as string) ??
      (payload.tenant_id as string) ??
      (payload.organizationId as string) ??
      (payload.companyId as string) ??
      null
    )
  } catch {
    return null
  }
}
