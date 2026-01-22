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
    tenantId: string;
    isSuperAdmin: boolean;
    userId: string;
    userEmail: string;
}
export declare enum TenantResolutionError {
    MISSING_TOKEN = "MISSING_TOKEN",
    INVALID_TOKEN = "INVALID_TOKEN",
    TOKEN_EXPIRED = "TOKEN_EXPIRED",
    MISSING_TENANT_CLAIM = "MISSING_TENANT_CLAIM",
    INVALID_PAYLOAD = "INVALID_PAYLOAD"
}
export declare class TenantResolverError extends Error {
    code: TenantResolutionError;
    constructor(code: TenantResolutionError, message: string);
}
/**
 * Resolve tenant information from JWT token
 *
 * @param token - JWT access token
 * @param requireTenant - Whether to throw if tenantId is missing (default: true for non-super-admin)
 * @returns TenantInfo object
 * @throws TenantResolverError on validation failure
 */
export declare function resolveTenantFromToken(token: string | null | undefined, options?: {
    allowSuperAdminWithoutTenant?: boolean;
}): TenantInfo;
/**
 * Safe tenant resolution that returns null instead of throwing
 * Use only for non-critical flows
 */
export declare function resolveTenantSafe(token: string | null | undefined): TenantInfo | null;
