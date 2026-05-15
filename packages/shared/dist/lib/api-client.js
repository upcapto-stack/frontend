/**
 * Unified API Client
 * Centralized API communication with JWT authentication
 * Used across all micro-frontends
 */
import axios from 'axios';
import { useAuthStore } from '../stores/authStore';
import { normalizeTenantIdForUpstream, resolveTenantSafe } from './tenant-resolver';
import { getAccessToken, clearTokenKeysOnly } from './auth/tokenManager';
import { getHrmsAppBasePath } from './auth/hrmsAppBasePath';
import { refreshAccessTokenSingleFlight, logoutTriggered } from './auth/refreshManager';
import { redirectToShellLogin } from './auth-redirect';
// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'); // 30 seconds
const API_RETRY_ATTEMPTS = parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3');
// Log only when explicitly enabled (set NEXT_PUBLIC_DEBUG_API_CLIENT=true to debug requests)
const DEBUG_API = typeof process !== 'undefined' &&
    process.env.NODE_ENV === 'development' &&
    (process.env.NEXT_PUBLIC_DEBUG_API_CLIENT === 'true' || process.env.NEXT_PUBLIC_DEBUG_API === 'true');
// TEMP SAFEGUARD: keep session even if refresh fails with 401.
// Set NEXT_PUBLIC_DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE=false to restore strict behavior.
const DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE = typeof process !== 'undefined' &&
    process.env.NEXT_PUBLIC_DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE !== 'false';
// Helper function to get auth token from Zustand store (not localStorage)
function getAuthToken() {
    if (typeof window === 'undefined')
        return null;
    const store = useAuthStore.getState();
    return store.token;
}
// Helper function to get user from Zustand store (not localStorage)
function getUser() {
    if (typeof window === 'undefined')
        return null;
    const store = useAuthStore.getState();
    return store.user;
}
// Generate unique idempotency key
function generateIdempotencyKey() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
function hasNonExpiredAccessToken(token, skewSeconds = 60) {
    if (!token)
        return false;
    try {
        const payloadPart = token.split('.')[1];
        if (!payloadPart)
            return false;
        const payload = JSON.parse(atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/')));
        if (!payload.exp)
            return false;
        const now = Math.floor(Date.now() / 1000);
        return payload.exp > now + skewSeconds;
    }
    catch {
        return false;
    }
}
function decodeJwtIdentity(token) {
    if (!token)
        return null;
    try {
        const payloadPart = token.split('.')[1];
        if (!payloadPart)
            return null;
        const payload = JSON.parse(atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/')));
        return {
            userId: (typeof payload.userId === 'string' && payload.userId) ||
                (typeof payload.sub === 'string' && payload.sub) ||
                (typeof payload.id === 'string' && payload.id) ||
                undefined,
            role: (typeof payload.role === 'string' && payload.role) ||
                (typeof payload.userRole === 'string' && payload.userRole) ||
                undefined,
            tenantId: (typeof payload.tenantId === 'string' && payload.tenantId) ||
                (typeof payload.tenant_id === 'string' && payload.tenant_id) ||
                undefined,
        };
    }
    catch {
        return null;
    }
}
function readBrowserCookie(name) {
    if (typeof document === 'undefined')
        return null;
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const c of cookies) {
        if (!c.startsWith(`${name}=`))
            continue;
        const value = c.slice(name.length + 1);
        if (value)
            return decodeURIComponent(value);
    }
    return null;
}
function writeCookieBestEffort(name, value) {
    if (typeof document === 'undefined')
        return;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; SameSite=Lax${secure}`;
}
function clearCookieBestEffort(name) {
    if (typeof document === 'undefined')
        return;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}
function identitiesMismatch(a, b) {
    if (!a || !b)
        return false;
    const keys = ['userId', 'role', 'tenantId'];
    return keys.some((k) => {
        const av = String(a[k] ?? '').trim().toLowerCase();
        const bv = String(b[k] ?? '').trim().toLowerCase();
        return av && bv && av !== bv;
    });
}
// Create axios instance
// CRITICAL: baseURL is set to empty string to allow relative paths for Next.js API routes
// Next.js API routes will proxy to backend, so we use relative paths
// For direct backend calls, use full URL or override baseURL in request config
// NOTE: Even if NEXT_PUBLIC_API_BASE_URL is set, we use empty baseURL to go through Next.js API routes
const apiClient = axios.create({
    baseURL: '', // ALWAYS empty - forces relative paths to go through Next.js API routes
    timeout: API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
    // CRITICAL: Include cookies for cross-domain requests
    // This allows HttpOnly cookies to be sent to backend
    withCredentials: true, // Equivalent to fetch credentials: 'include'
});
// Request interceptor - Add auth token and tenant context
// PERFORMANCE: Optimistic execution - proceed if token exists, retry on 401
apiClient.interceptors.request.use(async (config) => {
    // CRITICAL: Ensure we're using relative paths, not full URLs
    // If config.url starts with http:// or https://, it means someone is passing a full URL
    // We should only use relative paths like /api/hr/departments
    if (config.url && (config.url.startsWith('http://') || config.url.startsWith('https://'))) {
        console.error('❌ [api-client] CRITICAL: Full URL detected in request!', {
            url: config.url,
            baseURL: config.baseURL,
            message: 'Requests should use relative paths (e.g., /api/hr/departments), not full URLs'
        });
        // Extract the path from the full URL
        try {
            const urlObj = new URL(config.url);
            config.url = urlObj.pathname + urlObj.search;
            console.warn('⚠️ [api-client] Converted full URL to relative path:', config.url);
        }
        catch (e) {
            console.error('❌ [api-client] Failed to parse URL:', config.url);
        }
    }
    // CRITICAL: Ensure baseURL is always empty for relative paths
    if (config.baseURL && config.baseURL !== '') {
        console.warn('⚠️ [api-client] baseURL override detected:', config.baseURL, '- forcing to empty for relative paths');
        config.baseURL = '';
    }
    // MFE under basePath (e.g. /hrms): Next.js API routes live at /hrms/api/..., not /api/...
    // Use getHrmsAppBasePath() so NEXT_PUBLIC_BASE_PATH works even before __BASE_PATH__ is set on window.
    if (typeof window !== 'undefined' && config.url?.startsWith('/api')) {
        const bp = getHrmsAppBasePath();
        if (bp && !config.url.startsWith(`${bp}/`)) {
            config.url = `${bp}${config.url}`;
        }
    }
    const store = useAuthStore.getState();
    // SIMPLIFIED TOKEN RETRIEVAL
    // Priority 1: Zustand store (most reliable, already validated)
    let token = store.token;
    // Priority 2: localStorage (fallback if store not ready or empty)
    if (!token && typeof window !== 'undefined') {
        token = getAccessToken();
        // Validate token
        if (token && (token.includes('mock') || token.startsWith('mock-') || token.length <= 20)) {
            token = null; // Invalid token
        }
        // If valid token found, sync to store
        if (token && store.setToken) {
            store.setToken(token);
            if (process.env.NODE_ENV === 'development') {
                console.log(`✅ [api-client] Token from localStorage, synced to store (${token.substring(0, 20)}...)`);
            }
        }
    }
    // If still no token, proceed without header (API route will check HttpOnly cookie as fallback)
    if (!token) {
        if (process.env.NODE_ENV === 'development') {
            console.warn('⚠️ [api-client] No token found - API route will check HttpOnly cookie');
        }
    }
    // CRITICAL: For cross-domain requests, we need BOTH:
    // 1. Authorization header (from localStorage/store) - for direct backend calls
    // 2. Cookies (withCredentials: true) - for same-domain or CORS-enabled requests
    // Add Authorization header if token exists
    if (token) {
        // Detect identity split-brain (Authorization token vs access_token cookie).
        // This prevents stale cookie identities from causing unpredictable RBAC on some services.
        if (typeof window !== 'undefined') {
            const cookieToken = readBrowserCookie('access_token');
            if (cookieToken) {
                const headerIdentity = decodeJwtIdentity(token);
                const cookieIdentity = decodeJwtIdentity(cookieToken);
                if (identitiesMismatch(headerIdentity, cookieIdentity)) {
                    console.warn('⚠️ [api-client] Session token mismatch detected. Preferring Authorization identity and resetting stale cookies.');
                    // Make cookies converge to the active bearer identity.
                    writeCookieBestEffort('access_token', token);
                    // Refresh token belongs to old identity often; clear to avoid refreshing wrong user.
                    clearCookieBestEffort('refresh_token');
                    clearTokenKeysOnly();
                    if (store.setToken)
                        store.setToken(token);
                }
            }
        }
        // CRITICAL: Ensure Authorization header is ALWAYS set
        if (!config.headers) {
            config.headers = {};
        }
        config.headers.Authorization = `Bearer ${token}`;
        if (DEBUG_API) {
            console.debug(`[api-client] Token set for ${config.url?.substring(0, 50)}...`);
        }
    }
    else {
        // NOTE: If no token found, API routes can still read from HttpOnly cookies (withCredentials: true)
        if (DEBUG_API) {
            console.warn('[api-client] No token for request:', config.url?.substring(0, 50));
        }
        if (DEBUG_API && typeof window !== 'undefined') {
            const allKeys = ['access_token', 'accessToken', 'token', 'refresh_token', 'refreshToken'];
            const foundKeys = allKeys.filter(key => localStorage.getItem(key) !== null);
            const authRelatedKeys = Object.keys(localStorage).filter(k => /token|auth|user|access|refresh/i.test(k));
            console.debug('[api-client] No token – debug:', { hasToken: !!store.token, foundKeys, allAuthKeys: authRelatedKeys });
        }
    }
    // IMPORTANT: when Authorization header is present, avoid also sending cookies.
    // This enforces a single identity source per request and prevents stale cookie RBAC bleed-through.
    // Keep cookies only for unauthenticated/refresh-style calls.
    config.withCredentials = !token;
    if (DEBUG_API) {
        const finalUrl = config.baseURL
            ? `${config.baseURL}${config.url?.startsWith('/') ? '' : '/'}${config.url || ''}`
            : (typeof window !== 'undefined' ? window.location.origin : '') + (config.url || '');
        console.debug('[api-client] Request:', config.method, config.url?.substring(0, 50), { hasToken: !!token });
    }
    // SECURITY: Enforce tenant context (FAIL-FAST)
    const user = store.user;
    const requestUrl = config.url || '';
    // Exempted endpoints (auth endpoints don't require tenant)
    const isExemptEndpoint = requestUrl.includes('/auth/login') ||
        requestUrl.includes('/auth/register') ||
        requestUrl.includes('/auth/refresh') ||
        requestUrl.includes('/auth/logout') ||
        requestUrl.includes('/auth/forgot-password') ||
        requestUrl.includes('/auth/reset-password');
    // CRITICAL: All non-exempt endpoints MUST have tenant context.
    // Prefer JWT tenant (matches gateway TENANT_MISMATCH rules); fallback to store after tenant pick (e.g. superadmin).
    if (!isExemptEndpoint) {
        let tenantId;
        if (store.token) {
            const fromJwt = resolveTenantSafe(store.token);
            if (fromJwt?.tenantId) {
                tenantId = normalizeTenantIdForUpstream(fromJwt.tenantId);
            }
        }
        if (!tenantId && user?.tenantId) {
            tenantId = normalizeTenantIdForUpstream(user.tenantId);
        }
        if (!tenantId) {
            console.error('❌ [api-client] SECURITY: API call blocked - no tenant context', {
                url: requestUrl,
                user: user ? `${user.email} (${user.id})` : 'null',
                tenantId: user?.tenantId || 'MISSING',
                token: store.token ? 'present' : 'missing',
            });
            throw new Error(`TENANT_REQUIRED: Cannot make API call without tenant context. ` +
                `URL: ${requestUrl}. ` +
                `This is a security error - all tenant-specific APIs require tenantId.`);
        }
        config.headers['X-Tenant-Id'] = tenantId;
    }
    // Add idempotency key for POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
        config.headers['Idempotency-Key'] = generateIdempotencyKey();
    }
    return config;
}, (error) => Promise.reject(error));
// Response interceptor - Handle token refresh and errors
apiClient.interceptors.response.use((response) => {
    return response;
}, async (error) => {
    const originalRequest = error.config;
    // Handle 401 Unauthorized - single path: refresh (single-flight) then retry once
    if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        if (DEBUG_API || process.env.NEXT_PUBLIC_DEBUG_AUTH === 'true') {
            // eslint-disable-next-line no-console
            console.warn('⚠️ [api-client] 401 detected – attempting refresh (single-flight)');
        }
        const requestUrl = (originalRequest.url || '');
        const method = (originalRequest?.method || 'get').toUpperCase();
        const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH';
        const isOnboardingOrEmployeeWrite = requestUrl.includes('auth/register') ||
            requestUrl.includes('hr/employees') ||
            requestUrl.includes('hr/onboarding') ||
            requestUrl.includes('documents/upload');
        const skipRedirectOn401 = isWrite && isOnboardingOrEmployeeWrite;
        const store = useAuthStore.getState();
        if (!store.isReady) {
            console.warn('⚠️ [api-client] 401 received but auth not ready, waiting...');
            await store.waitForAuth();
        }
        const refreshResult = await refreshAccessTokenSingleFlight();
        if (refreshResult.ok && refreshResult.accessToken) {
            const newToken = refreshResult.accessToken;
            const refreshedStore = useAuthStore.getState();
            let tenantId;
            const fromJwt = resolveTenantSafe(newToken);
            if (fromJwt?.tenantId) {
                tenantId = normalizeTenantIdForUpstream(fromJwt.tenantId);
            }
            if (!tenantId && refreshedStore.user?.tenantId) {
                tenantId = normalizeTenantIdForUpstream(refreshedStore.user.tenantId);
            }
            originalRequest.headers = {
                ...originalRequest.headers,
                Authorization: `Bearer ${newToken}`,
                ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
            };
            return apiClient(originalRequest);
        }
        if (!refreshResult.ok && refreshResult.reason === 'invalid_refresh') {
            logoutTriggered('refresh endpoint returned 400/401 (invalid refresh token)');
            const s2 = useAuthStore.getState();
            const accessStillValid = hasNonExpiredAccessToken(s2.token);
            if (s2.isReady &&
                s2.isAuthenticated &&
                !skipRedirectOn401 &&
                !accessStillValid &&
                !DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE) {
                s2.logout();
                redirectToShellLogin();
            }
            return Promise.reject(error);
        }
        // no_refresh_token, network, http_error, malformed_response → do not logout; surface 401 to caller
    }
    // Retry for 5xx and network errors (idempotent methods only)
    const retryCount = (originalRequest._retryCount ?? 0) + 1;
    const isRetryableStatus = error.response?.status != null && error.response.status >= 500 && error.response.status < 600;
    const isNetworkError = !error.response && error.request;
    const method = (originalRequest?.method ?? 'GET').toUpperCase();
    const isIdempotent = method === 'GET' || method === 'HEAD' || method === 'OPTIONS';
    if ((isRetryableStatus || isNetworkError) && isIdempotent && retryCount <= API_RETRY_ATTEMPTS) {
        originalRequest._retryCount = retryCount;
        const delayMs = Math.min(1000 * Math.pow(2, retryCount - 1), 10000);
        await new Promise((r) => setTimeout(r, delayMs));
        return apiClient(originalRequest);
    }
    // Handle other errors
    if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;
        const endpoint = originalRequest?.url || 'unknown endpoint';
        // Extract error message with fallbacks
        const message = responseData?.message || responseData?.error || responseData?.detail || 'An error occurred';
        switch (status) {
            case 400:
                console.error(`❌ Bad Request [${endpoint}]:`, message);
                break;
            case 403: {
                const req = responseData?.required ?? responseData?.requiredPermissions;
                const reqHint = req != null
                    ? ` required=${typeof req === 'string' ? req : JSON.stringify(req).slice(0, 200)}`
                    : '';
                const permHint = ' If an admin changed your permissions, sign out and sign in again to refresh your token.';
                const isPermissionDenied = /required permission|access denied|permission|forbidden/i.test(String(message));
                if (isPermissionDenied) {
                    // GET to optional read endpoints (e.g. time-tracking): log at debug so UI can show empty data without noisy console
                    const method = (originalRequest?.method || '').toLowerCase();
                    const url = String(endpoint);
                    const isOptionalRead = method === 'get' &&
                        (/\/api\/hr\/time-tracking|\/time-tracking\b/.test(url) ||
                            // Managers often cannot call GET /permission/user/:id (admin-only upstream); self-hydration is optional.
                            /\/api\/permission\/user\/[^/?]+\s*$/i.test(url.split('?')[0] || url));
                    if (isOptionalRead) {
                        console.debug(`Permission denied (optional read) [${endpoint}]:`, message, reqHint);
                    }
                    else {
                        console.warn(`⚠️ Permission denied [${endpoint}]:`, message + reqHint + permHint, '(User may not have this permission – UI will show empty/restricted data)');
                    }
                }
                else {
                    console.error(`❌ Forbidden [${endpoint}]:`, message + reqHint);
                }
                break;
            }
            case 404:
                console.error(`❌ Not Found [${endpoint}]:`, message);
                break;
            case 500: {
                const method = (originalRequest?.method || '').toLowerCase();
                const url = String(originalRequest?.url || '');
                const isOptionalTimeTracking = method === 'get' &&
                    /\/api\/hr\/time-tracking|\/time-tracking\b/.test(url);
                const isAttendancePatchWithFallback = method === 'patch' &&
                    /\/api\/attendance\/[^/]+$/.test(url);
                if (isOptionalTimeTracking) {
                    console.debug(`[${endpoint}] Backend returned 500 (optional); UI will show empty list.`, message);
                }
                else if (isAttendancePatchWithFallback) {
                    console.debug(`[${endpoint}] PATCH returned 500; UI will try POST check-out fallback.`, message);
                }
                else {
                    console.error(`❌ Server Error [${endpoint}]:`, message);
                }
                break;
            }
            case 503: {
                const isDashboardOrOptional = (originalRequest?.method || '').toLowerCase() === 'get' &&
                    /\/api\/dashboard\//.test(String(originalRequest?.url || ''));
                if (isDashboardOrOptional) {
                    if (process.env.NODE_ENV === 'development') {
                        console.debug(`[${endpoint}] Backend unavailable (503); UI will show empty data.`);
                    }
                }
                else {
                    console.warn(`⚠️ Service Unavailable [${endpoint}]:`, message);
                }
                break;
            }
            default:
                console.error(`❌ API Error [${endpoint}] (${status}):`, message);
        }
    }
    else if (error.request) {
        const endpoint = originalRequest?.url || 'unknown endpoint';
        console.error(`❌ Network Error [${endpoint}]: No response received from server.`);
    }
    else {
        const endpoint = originalRequest?.url || 'unknown endpoint';
        console.error(`❌ Request Error [${endpoint}]:`, error.message);
    }
    return Promise.reject(error);
});
// Export configured client (default and named for dynamic import: const { apiClient } = await import(...))
export default apiClient;
export { apiClient };
// Export utility functions
export const apiUtils = {
    /**
     * Make authenticated API request
     */
    async request(config) {
        const response = await apiClient(config);
        return response.data;
    },
    /**
     * GET request
     */
    async get(url, config) {
        return this.request({ ...config, method: 'GET', url });
    },
    /**
     * POST request
     */
    async post(url, data, config) {
        return this.request({ ...config, method: 'POST', url, data });
    },
    /**
     * PUT request
     */
    async put(url, data, config) {
        return this.request({ ...config, method: 'PUT', url, data });
    },
    /**
     * PATCH request
     */
    async patch(url, data, config) {
        return this.request({ ...config, method: 'PATCH', url, data });
    },
    /**
     * DELETE request
     */
    async delete(url, config) {
        return this.request({ ...config, method: 'DELETE', url });
    },
};
// Health check function
export async function checkAPIHealth() {
    try {
        const baseUrl = API_BASE_URL || '';
        const healthEndpoint = baseUrl.endsWith('/api') ? '/health' : '/api/health';
        const response = await apiClient.get(healthEndpoint);
        return response.status === 200;
    }
    catch (error) {
        console.error('API health check failed:', error);
        return false;
    }
}
