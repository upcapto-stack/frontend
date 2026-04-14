/**
 * TENANT RESOLVER (SECURITY-CRITICAL)
 * 
 * Single source of truth for tenant identification.
 * Derives tenant ONLY from decoded JWT token.
 * 
 * FORBIDDEN:
 * - Email-based tenant inference
 * - localStorage-based tenant lookup
 * - URL/subdomain-based tenant
 * - Last-used tenant fallback
 * 
 * FAIL-FAST:
 * - Throws on missing token
 * - Throws on invalid token
 * - Throws on missing tenantId (non-super-admin)
 * - Throws on expired token
 */

export interface TenantInfo {
  tenantId: string
  isSuperAdmin: boolean
  userId: string
  userEmail: string
}

export enum TenantResolutionError {
  MISSING_TOKEN = 'MISSING_TOKEN',
  INVALID_TOKEN = 'INVALID_TOKEN',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  MISSING_TENANT_CLAIM = 'MISSING_TENANT_CLAIM',
  INVALID_PAYLOAD = 'INVALID_PAYLOAD',
}

export class TenantResolverError extends Error {
  constructor(
    public code: TenantResolutionError,
    message: string
  ) {
    super(message)
    this.name = 'TenantResolverError'
  }
}

/**
 * Decode JWT token (client-side safe)
 * Does NOT verify signature (backend's job)
 */
function decodeJWT(token: string): Record<string, any> {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) {
      throw new Error('Invalid token format')
    }

    const payload = parts[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch (error) {
    throw new TenantResolverError(
      TenantResolutionError.INVALID_TOKEN,
      'Failed to decode JWT token'
    )
  }
}

/**
 * Check if user is super-admin based on role
 */
function isSuperAdminRole(role: string | undefined): boolean {
  if (!role) return false
  const normalizedRole = role.toLowerCase().replace(/[_-]/g, '')
  return normalizedRole === 'superadmin' || normalizedRole === 'platformowner'
}

/** Normalize a single claim value to a non-empty tenant id string. */
export function normalizeTenantIdValue(raw: unknown): string | undefined {
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (typeof raw === 'number' && Number.isFinite(raw)) return String(raw)
  return undefined
}

const TENANT_CLAIM_KEYS: readonly string[] = [
  'tenantId',
  'tenant_id',
  'organizationId',
  'organization_id',
  'companyId',
  'company_id',
  'orgId',
  'org_id',
  'tid',
  'tenant_slug',
  'tenantSlug',
]

function tenantIdFromNestedOrgShape(obj: Record<string, unknown>): string | undefined {
  for (const k of ['tenantId', 'tenant_id', 'id', 'slug', 'organizationId', 'companyId'] as const) {
    const v = normalizeTenantIdValue(obj[k])
    if (v) return v
  }
  return undefined
}

/**
 * Extract tenant id from JWT payload or any API/user object that mirrors claim shapes.
 * Handles nested `tenant` / `organization` / `company` objects (common in login JSON).
 */
export function extractTenantIdFromClaims(payload: Record<string, unknown> | null | undefined): string | undefined {
  if (!payload || typeof payload !== 'object') return undefined

  const flatKeys = [...TENANT_CLAIM_KEYS, 'tenant'] as const
  for (const key of flatKeys) {
    if (!Object.prototype.hasOwnProperty.call(payload, key)) continue
    const raw = payload[key as keyof typeof payload]
    const v = normalizeTenantIdValue(raw)
    if (v) return v
    if (raw && typeof raw === 'object') {
      const nested = tenantIdFromNestedOrgShape(raw as Record<string, unknown>)
      if (nested) return nested
    }
  }

  for (const nestKey of ['organization', 'company', 'org'] as const) {
    const block = payload[nestKey]
    if (block && typeof block === 'object') {
      const fromBlock = tenantIdFromNestedOrgShape(block as Record<string, unknown>)
      if (fromBlock) return fromBlock
    }
  }

  return undefined
}

/**
 * Resolve tenant information from JWT token
 * 
 * @param token - JWT access token
 * @param requireTenant - Whether to throw if tenantId is missing (default: true for non-super-admin)
 * @returns TenantInfo object
 * @throws TenantResolverError on validation failure
 */
export function resolveTenantFromToken(
  token: string | null | undefined,
  options: { allowSuperAdminWithoutTenant?: boolean } = {}
): TenantInfo {
  // Validation: Token must exist
  if (!token || typeof token !== 'string' || token.trim().length === 0) {
    throw new TenantResolverError(
      TenantResolutionError.MISSING_TOKEN,
      'No authentication token provided'
    )
  }

  // Decode token
  const payload = decodeJWT(token)

  // Validation: Payload must be an object
  if (!payload || typeof payload !== 'object') {
    throw new TenantResolverError(
      TenantResolutionError.INVALID_PAYLOAD,
      'Token payload is invalid'
    )
  }

  // Validation: Check token expiry
  if (payload.exp) {
    const now = Math.floor(Date.now() / 1000)
    if (payload.exp < now) {
      throw new TenantResolverError(
        TenantResolutionError.TOKEN_EXPIRED,
        'Token has expired'
      )
    }
  }

  // Extract user info
  const userId = payload.sub || payload.userId || payload.id
  const userEmailRaw =
    payload.email ||
    payload.preferred_username ||
    payload.username ||
    payload.upn ||
    payload.unique_name
  const userEmail = typeof userEmailRaw === 'string' ? userEmailRaw : ''
  const userRole = payload.role

  if (!userId) {
    throw new TenantResolverError(
      TenantResolutionError.INVALID_PAYLOAD,
      'Token missing required user id claim'
    )
  }

  // Determine if user is super-admin
  const isSuperAdmin = isSuperAdminRole(userRole)

  // Extract tenantId from token claims (flat + nested tenant/org shapes)
  const tenantId = extractTenantIdFromClaims(payload as Record<string, unknown>)

  if (!userEmail && !isSuperAdmin && !tenantId) {
    throw new TenantResolverError(
      TenantResolutionError.INVALID_PAYLOAD,
      'Token missing email (or tenant) claims needed to resolve context'
    )
  }

  // CRITICAL: Non-super-admin MUST have tenantId
  if (!isSuperAdmin && !tenantId) {
    throw new TenantResolverError(
      TenantResolutionError.MISSING_TENANT_CLAIM,
      'Token missing tenantId claim. Backend must include tenantId in JWT for tenant users.'
    )
  }

  // Super-admin without tenant
  if (isSuperAdmin && !tenantId) {
    if (!options.allowSuperAdminWithoutTenant) {
      throw new TenantResolverError(
        TenantResolutionError.MISSING_TENANT_CLAIM,
        'Super-admin must select a tenant before accessing this area'
      )
    }
  }

  return {
    tenantId: tenantId || '', // Empty string for super-admin without tenant
    isSuperAdmin,
    userId,
    userEmail,
  }
}

/**
 * Safe tenant resolution that returns null instead of throwing
 * Use only for non-critical flows
 */
export function resolveTenantSafe(token: string | null | undefined): TenantInfo | null {
  try {
    return resolveTenantFromToken(token, { allowSuperAdminWithoutTenant: true })
  } catch (error) {
    return null
  }
}

/**
 * Gateway expects lowercase tenant slugs; strip accidental trailing punctuation
 * (e.g. "acme." pasted from a sentence). Prefer this before sending X-Tenant-Id.
 */
export function normalizeTenantIdForUpstream(raw: string | null | undefined): string {
  if (raw == null) return ''
  return String(raw)
    .trim()
    .toLowerCase()
    .replace(/[.\s\u3002]+$/u, '')
}
