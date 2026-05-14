/**
 * Shared helpers for Next.js API routes
 * Use these functions in all API route handlers
 */

import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream } from '@etelios/shared'

/**
 * Extract and normalize Authorization header from request
 * Handles case-insensitive header names and ensures Bearer prefix
 * Also checks cookies for access_token (HttpOnly cookie from Shell service)
 * 
 * @param request - Next.js request object
 * @returns Normalized Authorization header or null
 */
export function getAuthHeader(request: NextRequest): string | null {
  // PRIORITY 1: Authorization header (from client-side apiClient)
  // This is the primary method - client sends token in header
  let authHeader =
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    request.headers.get('AUTHORIZATION')

  // PRIORITY 2: HttpOnly cookie (from login - server-side only)
  // This is the fallback when client doesn't send header (e.g., different port)
  if (!authHeader) {
    const accessToken =
      request.cookies.get('access_token')?.value ||
      request.cookies.get('auth-token')?.value ||
      request.cookies.get('auth_token')?.value ||
      request.cookies.get('token')?.value
    if (accessToken &&
      accessToken.length > 20 &&
      !accessToken.includes('mock') &&
      !accessToken.startsWith('mock-')) {
      authHeader = `Bearer ${accessToken}`
      if (process.env.NODE_ENV === 'development') {
        console.log('🔑 [getAuthHeader] Using access_token from HttpOnly cookie')
      }
    }
  }

  // PRIORITY 3: Check refresh token (access token may have expired)
  if (!authHeader) {
    const refreshToken = request.cookies.get('refresh_token')?.value
    if (refreshToken &&
      refreshToken.length > 20 &&
      !refreshToken.includes('mock') &&
      !refreshToken.startsWith('mock-')) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('⚠️ [getAuthHeader] access_token missing but refresh_token present - token may have expired')
        console.warn('⚠️ [getAuthHeader] Returning null to trigger 401 and client-side token refresh')
      }
      // Return null to trigger 401 - client-side will handle refresh
      return null
    }
  }

  if (!authHeader) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('⚠️ [getAuthHeader] No auth token found in headers or cookies')
    }
    return null
  }

  // Ensure Bearer prefix is present
  if (authHeader.startsWith('Bearer ')) {
    return authHeader
  } else if (authHeader.startsWith('bearer ')) {
    return 'Bearer ' + authHeader.substring(7)
  } else {
    // Add Bearer prefix if missing
    return `Bearer ${authHeader}`
  }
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

/**
 * Bearer token to forward to backend (JTS, HR, etc.).
 * When the browser sends Authorization from stale localStorage whose JWT has `role` as a MongoDB
 * ObjectId (profile ref) but HttpOnly `access_token` cookie has a string role (e.g. manager),
 * prefer the cookie — fixes INSUFFICIENT_ROLE / wrong `current` on upstream.
 */
export function resolveAuthorizationForUpstream(request: NextRequest): string | null {
  const rawHeader =
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    ''
  const headerToken = rawHeader.replace(/^Bearer\s+/i, '').trim()
  const cookieToken =
    request.cookies.get('access_token')?.value?.trim() ||
    request.cookies.get('auth-token')?.value?.trim() ||
    request.cookies.get('auth_token')?.value?.trim() ||
    request.cookies.get('token')?.value?.trim() ||
    ''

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

/**
 * Get tenant ID from request (header or JWT payload).
 * Used by routes that need to forward tenant to backend (e.g. register, document upload).
 */
export function getTenantIdFromRequest(request: NextRequest): string | null {
  const fromHeader =
    request.headers.get('x-tenant-id') ||
    request.headers.get('X-Tenant-Id') ||
    request.headers.get('X-TENANT-ID')
  if (fromHeader) {
    const n = normalizeTenantIdForUpstream(fromHeader)
    return n || null
  }
  const fromCookie =
    request.cookies.get('tenant_id')?.value ||
    request.cookies.get('tenantId')?.value ||
    request.cookies.get('x-tenant-id')?.value ||
    request.cookies.get('X-Tenant-Id')?.value
  if (fromCookie) {
    const n = normalizeTenantIdForUpstream(fromCookie)
    return n || null
  }
  const authHeader = getAuthHeader(request)
  if (!authHeader) return null
  try {
    const token = authHeader.replace(/^Bearer\s+/i, '')
    const payloadBase64 = token.split('.')[1]
    if (!payloadBase64) return null
    const payloadStr = Buffer.from(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString()
    const payload = JSON.parse(payloadStr)
    const raw =
      payload.tenantId ?? payload.tenant_id ?? payload.organizationId ?? payload.companyId ?? null
    if (raw == null) return null
    const n = normalizeTenantIdForUpstream(String(raw))
    return n || null
  } catch {
    return null
  }
}

/**
 * SECURITY: Validate tenant header presence
 * Rejects requests without tenant context to prevent data leaks
 * 
 * @param request - The incoming Next.js request
 * @param options - Validation options
 * @returns Error response if validation fails, null if passes
 */
export function validateTenantHeader(
  request: NextRequest,
  options: {
    requireTenant?: boolean
    allowSuperAdminWithoutTenant?: boolean
  } = { requireTenant: true, allowSuperAdminWithoutTenant: false }
): NextResponse | null {
  // Header first, then JWT payload (same as getTenantIdFromRequest / backend forwarding)
  const effectiveTenantId = getTenantIdFromRequest(request)

  if (options.requireTenant && !effectiveTenantId) {
    if (!options.allowSuperAdminWithoutTenant) {
      console.error('❌ [API Route] SECURITY: Request blocked - no tenant (header or JWT tenantId)')
      return NextResponse.json(
        {
          error: 'TENANT_REQUIRED',
          message:
            'Tenant context is required: send X-Tenant-Id header or use a Bearer token that includes tenantId.'
        },
        { status: 400 }
      )
    }
  }

  return null
}

/**
 * Create fetch options with auth header and timeout
 * SECURITY-HARDENED: Enforces tenant context
 * 
 * @param request - Next.js request object
 * @param options - Additional fetch options
 * @returns Fetch options with auth header, tenant context, and timeout
 */
export function createFetchOptions(
  request: NextRequest,
  options: RequestInit = {}
): RequestInit {
  const authHeader = getAuthHeader(request)

  if (!authHeader) {
    console.warn('[API Route] No Authorization header found in request')
  }

  // CRITICAL: Extract X-Tenant-Id from incoming request
  let tenantId = request.headers.get('x-tenant-id') ||
    request.headers.get('X-Tenant-Id') ||
    request.headers.get('X-TENANT-ID')

  // FALLBACK: Extract tenantId from Authorization header if missing
  if (!tenantId && authHeader) {
    try {
      // Decode JWT safely to extract tenantId
      const token = authHeader.replace(/^Bearer\s+/i, '')
      const payloadBase64 = token.split('.')[1]
      if (payloadBase64) {
        const payloadStr = Buffer.from(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString()
        const payload = JSON.parse(payloadStr)

        tenantId = payload.tenantId ||
          payload.tenant_id ||
          payload.organizationId ||
          payload.companyId

        if (tenantId && process.env.NODE_ENV === 'development') {
          console.log(`[API Route] Extracted tenantId ${tenantId} from token payload`)
        }
      }
    } catch (err) {
      console.error('[API Route] Failed to parse tenantId from token:', err)
    }
  }

  // SECURITY: Tenant header MUST be present (validated by caller via validateTenantHeader)
  if (!tenantId) {
    throw new Error('SECURITY: X-Tenant-Id header missing - request should have been blocked by validateTenantHeader')
  }

  const tenantNormalized = normalizeTenantIdForUpstream(String(tenantId))

  return {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Host': (() => { try { return new URL(process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').host } catch { return 'localhost:4000' } })(),
      ...(authHeader ? { 'Authorization': authHeader } : {}),
      'X-Tenant-Id': tenantNormalized || String(tenantId).trim().toLowerCase(),
      ...options.headers,
    },
    credentials: 'include',
    // 25s so we respond before client timeout (30s) and return 504 JSON instead of "No response received"
    signal: AbortSignal.timeout(25000),
  }
}

/**
 * Handle API errors with proper status codes
 * Uses error classifier to prevent false 503 errors
 * 
 * @param error - Error object
 * @param response - Optional Response object if available
 * @returns NextResponse with appropriate error status
 */
export function handleApiError(error: any, response?: Response): { status: number; response: any } {
  // Try to import error classifier (may not be available in all contexts)
  let classified: { type: string; status: number; message: string; retryable: boolean } | null = null

  try {
    // Dynamic import to avoid circular dependencies
    const { classifyError } = require('@etelios/shared')
    classified = classifyError(error, response)
  } catch {
    // Fallback to manual classification if import fails
    classified = {
      type: 'unknown',
      status: 500,
      message: error.message || 'An unexpected error occurred',
      retryable: false,
    }
  }

  // Use classified error safely
  const errorObj = classified || {
    type: 'unknown',
    status: 500,
    message: error.message || 'An unexpected error occurred',
    retryable: false,
  }

  return {
    status: errorObj.status,
    response: {
      success: false,
      error: errorObj.type === 'network' ? 'Network Error'
        : errorObj.type === 'auth' ? 'Authentication Error'
          : errorObj.type === 'backend' ? 'Backend Error'
            : 'Error',
      message: errorObj.message,
      type: errorObj.type,
      retryable: errorObj.retryable,
      code: error.code,
      name: error.name
    }
  }
}
