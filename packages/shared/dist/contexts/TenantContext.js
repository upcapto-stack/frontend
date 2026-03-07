'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
import { createContext, useContext, useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { resolveTenantFromToken, TenantResolverError, TenantResolutionError, } from '../lib/tenant-resolver';
import { redirectToShellLogin } from '../lib/auth-redirect';
const TenantContext = createContext(undefined);
export function TenantProvider({ children, allowSuperAdminWithoutTenant = false, }) {
    const [tenantInfo, setTenantInfo] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [shouldRedirectToLogin, setShouldRedirectToLogin] = useState(false);
    const lastTokenRef = useRef(null);
    const lastTenantIdRef = useRef(null);
    /**
     * Check if current route is public (doesn't require tenant)
     */
    const isPublicRoute = () => {
        if (typeof window === 'undefined')
            return false;
        const pathname = window.location.pathname;
        return pathname === '/' || pathname.startsWith('/auth/') || pathname === '/auth';
    };
    /**
     * Resolve tenant from current token (stable callback to avoid context churn)
     */
    const resolveTenant = useCallback(() => {
        try {
            setIsLoading(true);
            setError(null);
            const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
            if (!token) {
                if (typeof window !== 'undefined') {
                    const pathname = window.location.pathname;
                    if (pathname === '/' || pathname.startsWith('/auth/') || pathname === '/auth') {
                        setIsLoading(false);
                        setTenantInfo(null);
                        return;
                    }
                }
                throw new TenantResolverError(TenantResolutionError.MISSING_TOKEN, 'No authentication token found');
            }
            const resolved = resolveTenantFromToken(token, {
                allowSuperAdminWithoutTenant,
            });
            setTenantInfo(resolved);
            lastTokenRef.current = token;
            lastTenantIdRef.current = resolved.tenantId;
            setIsLoading(false);
        }
        catch (err) {
            if (err instanceof TenantResolverError && err.code === TenantResolutionError.TOKEN_EXPIRED) {
                const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null;
                if (refreshToken && refreshToken.length > 20 && !refreshToken.startsWith('mock')) {
                    const apiBase = typeof window !== 'undefined' ? window.__BASE_PATH__ || '' : '';
                    const refreshUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}${apiBase}/api/auth/refresh`;
                    fetch(refreshUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ refreshToken }),
                    })
                        .then((res) => res.json())
                        .then((data) => {
                        const newToken = data?.data?.accessToken ?? data?.data?.access_token;
                        if (data?.success && newToken) {
                            localStorage.setItem('access_token', newToken);
                            setError(null);
                            setIsLoading(true);
                            try {
                                const token = localStorage.getItem('access_token');
                                if (token) {
                                    const resolved = resolveTenantFromToken(token, { allowSuperAdminWithoutTenant });
                                    setTenantInfo(resolved);
                                    lastTokenRef.current = token;
                                    lastTenantIdRef.current = resolved.tenantId;
                                }
                            }
                            catch (e) {
                                setError(err instanceof TenantResolverError ? err : new TenantResolverError(TenantResolutionError.INVALID_TOKEN, 'Failed to resolve tenant'));
                            }
                        }
                        else {
                            setError(err);
                            setTenantInfo(null);
                        }
                        setIsLoading(false);
                    })
                        .catch(() => {
                        setError(err);
                        setTenantInfo(null);
                        setIsLoading(false);
                    });
                    return;
                }
            }
            if (err instanceof TenantResolverError) {
                setError(err);
                setTenantInfo(null);
            }
            else {
                setError(new TenantResolverError(TenantResolutionError.INVALID_TOKEN, 'Failed to resolve tenant'));
                setTenantInfo(null);
            }
            setIsLoading(false);
        }
    }, [allowSuperAdminWithoutTenant]);
    /**
     * Initial tenant resolution
     * Skip for public routes if no token
     */
    useEffect(() => {
        // For public routes without token, skip tenant resolution
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('access_token');
            if (!token && isPublicRoute()) {
                // Public route without token - skip tenant resolution
                setIsLoading(false);
                setTenantInfo(null);
                return;
            }
        }
        // For protected routes or routes with token, resolve tenant
        resolveTenant();
    }, []);
    /**
     * SECURITY: Multi-tab tenant consistency check
     * Detects when token changes in another tab
     */
    useEffect(() => {
        const handleStorageChange = (e) => {
            // Token changed
            if (e.key === 'access_token') {
                const newToken = e.newValue;
                // Token removed or changed
                if (newToken !== lastTokenRef.current) {
                    console.warn('[TenantContext] Token changed in another tab - reloading');
                    window.location.reload();
                }
            }
            // User data changed (shouldn't happen but detect it)
            if (e.key === 'user_data') {
                console.warn('[TenantContext] User data changed in another tab - reloading');
                window.location.reload();
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);
    /**
     * SECURITY: Periodic token validation
     * Re-validates token every 30 seconds to detect:
     * - Token expiry
     * - Tenant changes
     * - Token tampering
     */
    useEffect(() => {
        const interval = setInterval(() => {
            const currentToken = localStorage.getItem('access_token');
            // Token removed - redirect to Shell login (not MFE login)
            if (!currentToken && lastTokenRef.current) {
                console.warn('[TenantContext] Token removed - forcing logout');
                redirectToShellLogin();
                return;
            }
            // Token changed (e.g. after refresh) – revalidate tenant
            if (currentToken !== lastTokenRef.current) {
                if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
                    console.debug('[TenantContext] Token updated - revalidating');
                }
                resolveTenant();
                return;
            }
            // Re-validate existing token (check expiry)
            if (currentToken) {
                try {
                    const resolved = resolveTenantFromToken(currentToken, {
                        allowSuperAdminWithoutTenant,
                    });
                    // Tenant changed (should never happen but detect it)
                    if (resolved.tenantId !== lastTenantIdRef.current) {
                        console.error('[TenantContext] SECURITY: Tenant changed - forcing reload');
                        window.location.reload();
                    }
                }
                catch (err) {
                    if (err instanceof TenantResolverError) {
                        if (err.code === TenantResolutionError.TOKEN_EXPIRED) {
                            console.warn('[TenantContext] Token expired - forcing logout');
                            redirectToShellLogin();
                        }
                    }
                }
            }
        }, 30000); // Every 30 seconds
        return () => clearInterval(interval);
    }, [allowSuperAdminWithoutTenant]);
    /**
     * Handle missing token during loading - redirect to login
     * MUST be called before any conditional returns to follow Rules of Hooks
     */
    useEffect(() => {
        if (isLoading && typeof window !== 'undefined') {
            const token = localStorage.getItem('access_token');
            if (!token) {
                // No token - check if this is a public route
                const pathname = window.location.pathname;
                const isAuthPage = pathname.startsWith('/auth/') || pathname === '/auth';
                const isPublicRoute = pathname === '/' || isAuthPage;
                // For public routes (like root page), allow rendering without tenant
                if (!isPublicRoute) {
                    // Not a public route - redirect to Shell login (not MFE login)
                    redirectToShellLogin();
                }
                else {
                    // Public route - stop loading and allow render
                    setIsLoading(false);
                }
            }
        }
    }, [isLoading]);
    /**
     * Client-only: check token and set redirect state in effect (MUST be before any conditional return - Rules of Hooks)
     */
    useEffect(() => {
        if (typeof window === 'undefined')
            return;
        if (isPublicRoute())
            return;
        const token = localStorage.getItem('access_token');
        if (!token)
            setShouldRedirectToLogin(true);
    }, [isLoading]);
    useEffect(() => {
        if (shouldRedirectToLogin && typeof window !== 'undefined') {
            redirectToShellLogin();
        }
    }, [shouldRedirectToLogin]);
    /**
     * Single return path to avoid "Rendered fewer hooks than expected".
     * Always return Provider; decide content inside.
     */
    const isAuthPage = typeof window !== 'undefined' &&
        (window.location.pathname.startsWith('/auth/') || window.location.pathname === '/auth');
    const isPublicRoutePage = typeof window !== 'undefined' &&
        (window.location.pathname === '/' || window.location.pathname.startsWith('/auth/') || window.location.pathname === '/auth');
    let content = children;
    const providerValue = useMemo(() => ({
        tenantInfo,
        isLoading,
        error,
        refetchTenant: resolveTenant,
    }), [tenantInfo, isLoading, error, resolveTenant]);
    if (error) {
        if (isAuthPage) {
            content = children;
        }
        else if (error.code === TenantResolutionError.MISSING_TOKEN) {
            if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/auth/')) {
                redirectToShellLogin();
                content = (_jsx("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }, children: _jsx("div", { children: "Redirecting to login..." }) }));
            }
            else {
                content = children;
            }
        }
        else {
            content = (_jsx("div", { style: {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
                    padding: '2rem',
                    fontFamily: 'system-ui, sans-serif',
                }, children: _jsxs("div", { style: {
                        maxWidth: '500px',
                        padding: '2rem',
                        border: '2px solid #ef4444',
                        borderRadius: '8px',
                        backgroundColor: '#fef2f2',
                    }, children: [_jsx("h1", { style: { color: '#991b1b', marginBottom: '1rem' }, children: "Tenant Context Error" }), _jsxs("p", { style: { color: '#7f1d1d', marginBottom: '1rem' }, children: [_jsx("strong", { children: "Code:" }), " ", error.code] }), _jsx("p", { style: { color: '#7f1d1d', marginBottom: '1.5rem' }, children: error.message }), _jsx("button", { onClick: () => {
                                localStorage.clear();
                                redirectToShellLogin();
                            }, style: {
                                padding: '0.5rem 1rem',
                                backgroundColor: '#dc2626',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                            }, children: "Clear Session & Login" })] }) }));
        }
    }
    else if (isLoading) {
        if (typeof window !== 'undefined' && isPublicRoutePage) {
            content = children;
        }
        else if (typeof window !== 'undefined' && shouldRedirectToLogin) {
            content = null;
        }
        else {
            content = children;
        }
    }
    return _jsx(TenantContext.Provider, { value: providerValue, children: content });
}
/**
 * CRITICAL: Hook to access tenant context
 * THROWS if used outside TenantProvider
 */
export function useTenantContext() {
    const context = useContext(TenantContext);
    if (context === undefined) {
        throw new Error('useTenantContext must be used within TenantProvider. ' +
            'This is a SECURITY ERROR - app should be wrapped in TenantProvider.');
    }
    return context;
}
/**
 * Convenience hook to get tenantId directly
 * THROWS if tenant is missing (fail-fast)
 */
export function useTenantId() {
    const { tenantInfo } = useTenantContext();
    if (!tenantInfo?.tenantId) {
        throw new Error('useTenantId: Tenant ID is not available. ' +
            'This should not happen if TenantProvider is configured correctly.');
    }
    return tenantInfo.tenantId;
}
/**
 * Safe version that returns null instead of throwing
 */
export function useTenantIdSafe() {
    try {
        const { tenantInfo } = useTenantContext();
        return tenantInfo?.tenantId || null;
    }
    catch {
        return null;
    }
}
