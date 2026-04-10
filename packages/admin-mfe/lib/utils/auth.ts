/**
 * Auth Utilities
 * 
 * Centralized authentication utilities for Platform Admin.
 * Platform Admin operates WITHOUT tenant context by default.
 * Tenant context should only be added explicitly when viewing a specific company (READ-ONLY).
 */
import {
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  parseEffectiveCodesFromJwtToken,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
} from '@etelios/shared'

function readAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
    return getAccessToken()
  } catch {
    return localStorage.getItem('auth-token') || localStorage.getItem('access_token')
  }
}

/**
 * Get authentication token from various sources
 * Priority: Authorization header > auth-token cookie > access_token cookie
 */
export function getAuthToken(request?: Request): string | null {
  if (request) {
    // Server-side: from headers or cookies
    return request.headers.get('authorization')?.replace('Bearer ', '') ||
           (request as any).cookies?.get('auth-token')?.value ||
           (request as any).cookies?.get('access_token')?.value ||
           null
  } else {
    // Client-side: from localStorage
    return readAccessToken()
  }
}

/**
 * Get user role from various sources
 * Normalizes role naming to 'super-admin' format (with hyphen)
 */
export function getUserRole(request?: Request): string | null {
  let role: string | null = null

  if (request) {
    // Server-side: from cookies
    role = (request as any).cookies?.get('userRole')?.value ||
           (request as any).cookies?.get('user_role')?.value ||
           null
  } else {
    // Client-side: from localStorage
    role = typeof window !== 'undefined'
      ? localStorage.getItem('userRole') || localStorage.getItem('user_role')
      : null
  }

  // Normalize role naming: use 'super-admin' (with hyphen) consistently
  if (role) {
    return role.toLowerCase().replace('_', '-')
  }

  return null
}

function platformSuperFromToken(token: string | null): boolean {
  if (!token || token.length < 20) return false
  const codes = parseEffectiveCodesFromJwtToken(token)
  if (!codes?.length) return false
  const synth = { permissions: codes }
  return (
    hasWildcard(effectivePermissionSet(synth)) ||
    hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])
  )
}

/**
 * Platform admin: JWT / stored user must include platform permission codes (no role-string gate).
 */
export function isPlatformAdmin(request?: Request): boolean {
  const token = getAuthToken(request)
  if (platformSuperFromToken(token)) return true

  if (!request && typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('user') || sessionStorage.getItem('user')
      if (raw) {
        const u = JSON.parse(raw) as { permissions?: string[] | null }
        if (hasAnyPermission(u, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) return true
      }
    } catch {
      /* ignore */
    }
    if (platformSuperFromToken(readAccessToken())) return true
  }

  return false
}

/**
 * Get tenant context (if viewing a specific company)
 * Platform Admin should NOT have tenant context by default
 * Only add tenantId when explicitly viewing a company (READ-ONLY)
 */
export function getTenantContext(request?: Request): string | null {
  // Platform Admin operates WITHOUT tenant context by default
  // Tenant context should only be added explicitly when viewing a specific company
  if (request) {
    // Server-side: from query params or headers (explicit context only)
    const url = new URL(request.url)
    const companyId = url.searchParams.get('companyId') || url.searchParams.get('tenantId')
    return companyId || request.headers.get('x-company-id') || request.headers.get('x-tenant-id') || null
  } else {
    // Client-side: from URL or explicit state (not from localStorage)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      const companyId = url.searchParams.get('companyId') || url.searchParams.get('tenantId')
      return companyId || null
    }
  }

  return null
}

/**
 * Build headers for API requests
 * Platform Admin should NOT include tenantId by default
 * Only add tenantId when explicitly viewing a specific company
 */
export function buildApiHeaders(request?: Request, explicitTenantId?: string): Record<string, string> {
  const token = getAuthToken(request)
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  // Only add tenantId if explicitly provided (when viewing a specific company)
  // Platform Admin operates WITHOUT tenant context by default
  if (explicitTenantId) {
    headers['X-Tenant-Id'] = explicitTenantId
    headers['X-Company-Id'] = explicitTenantId
  }

  return headers
}
