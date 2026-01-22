/**
 * TENANT CONTEXT PROVIDER (SECURITY-CRITICAL)
 *
 * App-level guard that enforces tenant isolation.
 *
 * GUARANTEES:
 * - App only renders with valid tenant context
 * - Tenant is derived from JWT token only
 * - Multi-tab tenant changes trigger reload
 * - Token changes are detected and validated
 * - Accessing context outside provider crashes app
 *
 * USAGE:
 * - Shell: <TenantProvider allowSuperAdminWithoutTenant={true}>
 * - MFEs: <TenantProvider allowSuperAdminWithoutTenant={false}>
 */
import React from 'react';
import { TenantInfo, TenantResolverError } from '../lib/tenant-resolver';
interface TenantContextValue {
    tenantInfo: TenantInfo | null;
    isLoading: boolean;
    error: TenantResolverError | null;
    refetchTenant: () => void;
}
interface TenantProviderProps {
    children: React.ReactNode;
    allowSuperAdminWithoutTenant?: boolean;
}
export declare function TenantProvider({ children, allowSuperAdminWithoutTenant, }: TenantProviderProps): import("react/jsx-runtime").JSX.Element;
/**
 * CRITICAL: Hook to access tenant context
 * THROWS if used outside TenantProvider
 */
export declare function useTenantContext(): TenantContextValue;
/**
 * Convenience hook to get tenantId directly
 * THROWS if tenant is missing (fail-fast)
 */
export declare function useTenantId(): string;
/**
 * Safe version that returns null instead of throwing
 */
export declare function useTenantIdSafe(): string | null;
export {};
