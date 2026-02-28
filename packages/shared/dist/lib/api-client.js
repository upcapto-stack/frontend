/**
 * Unified API Client
 * Centralized API communication with JWT authentication
 * Used across all micro-frontends
 */
import axios from 'axios';
import { useAuthStore } from '../stores/authStore';
import { resolveTenantSafe } from './tenant-resolver';
// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'); // 30 seconds
const API_RETRY_ATTEMPTS = parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3');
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
// Helper function to refresh token (uses Zustand store)
async function refreshToken() {
    if (typeof window === 'undefined')
        return null;
    try {
        const store = useAuthStore.getState();
        const refreshTokenValue = store.refreshToken;
        if (!refreshTokenValue)
            return null;
        const refreshEndpoint = API_BASE_URL.includes('/api')
            ? `${API_BASE_URL}/auth/refresh`
            : `${API_BASE_URL}/api/auth/refresh`;
        const response = await fetch(refreshEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refreshToken: refreshTokenValue }),
            // CRITICAL: Include credentials to send cookies with refresh request
            // This ensures HttpOnly cookies are sent if backend requires them
            credentials: 'include',
        });
        if (!response.ok) {
            // Clear auth on refresh failure; redirect to Shell login (not MFE login)
            if (store.isReady && store.isAuthenticated && typeof window !== 'undefined') {
                const { redirectToShellLogin } = require('./auth-redirect');
                redirectToShellLogin();
            }
            return null;
        }
        const data = await response.json();
        if (data.accessToken) {
            // Update store with new token
            store.setToken(data.accessToken);
            return data.accessToken;
        }
        return null;
    }
    catch (error) {
        console.error('Token refresh error:', error);
        return null;
    }
}
// Generate unique idempotency key
function generateIdempotencyKey() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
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
    const store = useAuthStore.getState();
    // SIMPLIFIED TOKEN RETRIEVAL
    // Priority 1: Zustand store (most reliable, already validated)
    let token = store.token;
    // Priority 2: localStorage (fallback if store not ready or empty)
    if (!token && typeof window !== 'undefined') {
        token = localStorage.getItem('access_token') ||
            localStorage.getItem('accessToken');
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
        // CRITICAL: Ensure Authorization header is ALWAYS set
        if (!config.headers) {
            config.headers = {};
        }
        config.headers.Authorization = `Bearer ${token}`;
        // Debug: Log token presence (first 20 chars only for security)
        if (process.env.NODE_ENV === 'development') {
            console.log(`✅ [api-client] Token found for ${config.url?.substring(0, 50)}... (${token.substring(0, 20)}...)`);
            console.log(`🔑 [api-client] Authorization header set:`, {
                hasHeader: !!config.headers.Authorization,
                headerLength: config.headers.Authorization?.length || 0,
                headerPreview: config.headers.Authorization?.substring(0, 30) || 'missing'
            });
        }
    }
    else {
        // NOTE: If no token found, but cookies are enabled, API routes can still read from HttpOnly cookies
        // This is not necessarily an error - it's a warning
        // API routes use getAuthHeader() which reads from cookies if Authorization header is missing
        if (process.env.NODE_ENV === 'development') {
            console.warn('⚠️ [api-client] No auth token in localStorage for request:', config.url);
            console.warn('⚠️ [api-client] Request will proceed with cookies only (withCredentials: true)');
            console.warn('⚠️ [api-client] API routes can read HttpOnly cookies if Authorization header is missing');
        }
        if (typeof window !== 'undefined') {
            // Check all possible token storage locations (including invalid ones for debugging)
            const allKeys = ['access_token', 'accessToken', 'token', 'refresh_token', 'refreshToken'];
            const foundKeys = allKeys.filter(key => {
                const value = localStorage.getItem(key);
                return value !== null; // Check all keys, even invalid ones
            });
            // Get actual values (first 30 chars only for security) - including invalid ones
            const tokenValues = foundKeys.reduce((acc, key) => {
                const value = localStorage.getItem(key);
                if (value) {
                    const isValid = value.length > 20 && !value.includes('mock') && !value.startsWith('mock-');
                    acc[key] = {
                        value: `${value.substring(0, 30)}...`,
                        length: value.length,
                        isValid,
                        reason: !isValid ? (value.length <= 20 ? 'too short' : value.includes('mock') ? 'mock token' : 'unknown') : 'valid'
                    };
                }
                return acc;
            }, {});
            // Check ALL localStorage keys for debugging
            const allLocalStorageKeys = Object.keys(localStorage);
            const authRelatedKeys = allLocalStorageKeys.filter(k => k.toLowerCase().includes('token') ||
                k.toLowerCase().includes('auth') ||
                k.toLowerCase().includes('user') ||
                k.toLowerCase().includes('access') ||
                k.toLowerCase().includes('refresh'));
            console.error('❌ [api-client] Debugging info:', {
                storeState: {
                    hasToken: !!store.token,
                    tokenPreview: store.token ? `${store.token.substring(0, 30)}...` : 'null',
                    tokenLength: store.token?.length || 0,
                    isReady: store.isReady,
                    isAuthenticated: store.isAuthenticated,
                    userEmail: store.user?.email || 'null',
                    userId: store.user?.id || 'null'
                },
                localStorage: {
                    foundKeys,
                    tokenValues,
                    allAuthKeys: authRelatedKeys,
                    totalKeys: allLocalStorageKeys.length
                },
                cookies: {
                    cookieString: document.cookie,
                    cookieCount: document.cookie.split(';').filter(c => c.trim()).length,
                    note: 'HttpOnly cookies (access_token) will NOT appear in document.cookie (this is expected and secure)'
                },
                recommendation: 'Please check if token was stored after login. Try logging in again. If token exists but is invalid, it will be shown above.'
            });
        }
    }
    // CRITICAL: Ensure withCredentials is ALWAYS true for cookie support
    // This must be set even if it was set in axios.create, as some configs might override it
    config.withCredentials = true;
    // Debug: Log request config (first 50 chars of URL only)
    if (process.env.NODE_ENV === 'development') {
        const finalUrl = config.baseURL
            ? `${config.baseURL}${config.url?.startsWith('/') ? '' : '/'}${config.url || ''}`
            : (typeof window !== 'undefined' ? window.location.origin : '') + (config.url || '');
        const expectedOrigin = typeof window !== 'undefined' ? window.location.origin : '';
        const isDirectBackend = API_BASE_URL && (finalUrl.startsWith(API_BASE_URL) || (typeof window !== 'undefined' && !finalUrl.startsWith(window.location.origin)));
        if (isDirectBackend) {
            console.warn('⚠️ [api-client] Request may be going directly to backend; prefer relative paths for Next.js API routes.', { url: config.url?.substring(0, 50) });
        }
        console.log(`🔍 [api-client] Request config:`, {
            url: config.url?.substring(0, 50),
            method: config.method,
            hasToken: !!token,
            withCredentials: config.withCredentials,
            baseURL: config.baseURL || 'empty (relative)',
            finalUrl: finalUrl.substring(0, 80),
            hasAuthHeader: !!config.headers?.Authorization,
        });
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
    // CRITICAL: All non-exempt endpoints MUST have tenant context
    if (!isExemptEndpoint) {
        let tenantId = user?.tenantId;
        if (!tenantId && store.token) {
            const tenantInfo = resolveTenantSafe(store.token);
            if (tenantInfo?.tenantId)
                tenantId = tenantInfo.tenantId;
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
    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        // CRITICAL FIX: Don't logout if auth store is not ready yet
        const store = useAuthStore.getState();
        if (!store.isReady) {
            console.warn('⚠️ [api-client] 401 received but auth not ready, waiting...');
            await store.waitForAuth();
        }
        try {
            const newToken = await refreshToken();
            if (newToken) {
                // Retry original request with new token
                originalRequest.headers = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${newToken}`,
                };
                return apiClient(originalRequest);
            }
            else {
                // Refresh failed, redirect to Shell login
                // CRITICAL: Only logout if auth is ready (prevents race condition)
                if (store.isReady && store.isAuthenticated) {
                    const { redirectToShellLogin } = require('./auth-redirect');
                    redirectToShellLogin();
                }
            }
        }
        catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            // CRITICAL: Only logout if auth is ready AND explicitly authenticated
            // Rule: Logout ONLY when auth state is explicitly unauthenticated
            if (store.isReady && store.isAuthenticated) {
                const { redirectToShellLogin } = require('./auth-redirect');
                redirectToShellLogin();
            }
        }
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
                const isPermissionDenied = /required permission|access denied|permission|forbidden/i.test(String(message));
                if (isPermissionDenied) {
                    // GET to optional read endpoints (e.g. time-tracking): log at debug so UI can show empty data without noisy console
                    const method = (originalRequest?.method || '').toLowerCase();
                    const isOptionalRead = method === 'get' && /\/api\/hr\/time-tracking|\/time-tracking\b/.test(String(endpoint));
                    if (isOptionalRead) {
                        console.debug(`Permission denied (optional read) [${endpoint}]:`, message);
                    }
                    else {
                        console.warn(`⚠️ Permission denied [${endpoint}]:`, message, '(User may not have this permission – UI will show empty/restricted data)');
                    }
                }
                else {
                    console.error(`❌ Forbidden [${endpoint}]:`, message);
                }
                break;
            }
            case 404:
                console.error(`❌ Not Found [${endpoint}]:`, message);
                break;
            case 500: {
                const isOptionalTimeTracking = (originalRequest?.method || '').toLowerCase() === 'get' &&
                    /\/api\/hr\/time-tracking|\/time-tracking\b/.test(String(originalRequest?.url || ''));
                if (isOptionalTimeTracking) {
                    console.debug(`[${endpoint}] Backend returned 500 (optional); UI will show empty list.`, message);
                }
                else {
                    console.error(`❌ Server Error [${endpoint}]:`, message);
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
        try {
            const response = await apiClient(config);
            return response.data;
        }
        catch (error) {
            throw error;
        }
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
