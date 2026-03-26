/**
 * Shared utility for redirecting to Shell login page
 * Used across all microservices when token validation fails or 401 errors occur
 *
 * PRODUCTION-SAFE: Edge Runtime compatible, never throws, always returns valid URLs
 */
/**
 * Resolve env URL to custom domain when request is from app.etelios.com and env has ALB.
 * Use when building redirect URLs so URL bar stays on custom domain.
 * @param envUrl - e.g. process.env.NEXT_PUBLIC_SHELL_URL
 * @param requestOrOriginUrl - request.url (server) or window.location.origin (client)
 */
function resolveUrlToCustomDomain(envUrl, requestOrOriginUrl) {
    if (!envUrl?.trim() || (!envUrl.startsWith('http://') && !envUrl.startsWith('https://')))
        return envUrl || '';
    if (!requestOrOriginUrl)
        return envUrl.trim().replace(/\/+$/, '');
    try {
        const u = new URL(envUrl.trim());
        const isAlbHost = u.hostname.includes('elb.amazonaws.com');
        let host = '';
        let protocol = '';
        try {
            const req = new URL(requestOrOriginUrl);
            host = req.hostname;
            protocol = req.protocol.replace(':', '');
        }
        catch {
            return envUrl.trim().replace(/\/+$/, '');
        }
        const isCustomDomain = host.includes('etelios.com') || (protocol === 'https' && !host.includes('elb.amazonaws.com') && !host.includes('localhost'));
        if (isAlbHost && isCustomDomain && protocol) {
            const path = u.pathname.replace(/\/+$/, '') || '';
            const base = `${protocol === 'https' ? 'https' : 'http'}://${host}`;
            return path ? `${base}${path.startsWith('/') ? path : '/' + path}`.replace(/\/+$/, '') : base;
        }
    }
    catch {
        // ignore
    }
    return envUrl.trim().replace(/\/+$/, '');
}
/**
 * Safely get Shell URL from environment variable
 * When requestUrl is provided (e.g. from middleware), resolve ALB → custom domain so redirect stays on app.etelios.com
 * Returns absolute URL, never throws
 */
function getShellUrlBase(requestUrl) {
    const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL || '';
    if (!envShellUrl || envShellUrl.includes('$(') || envShellUrl.includes('${') || envShellUrl.trim() === '' ||
        (!envShellUrl.startsWith('http://') && !envShellUrl.startsWith('https://'))) {
        return 'http://localhost:3000';
    }
    const resolved = resolveUrlToCustomDomain(envShellUrl, requestUrl || (typeof window !== 'undefined' ? window.location.origin : undefined));
    return resolved.replace(/\/+$/, '') || envShellUrl.replace(/\/+$/, '');
}
/**
 * Get Shell login URL with return URL
 * ALWAYS returns absolute URL using new URL() for Edge Runtime compatibility
 * @param currentUrl - Current page URL to return to after login
 * @param requestUrl - Optional request URL (e.g. request.url in middleware) so redirect stays on custom domain when env has ALB
 * @returns Shell login URL with returnUrl parameter (absolute URL)
 */
export function getShellLoginUrl(currentUrl, requestUrl) {
    try {
        const shellBase = getShellUrlBase(requestUrl);
        // Build absolute URL using new URL() - required for Edge Runtime
        const loginPath = '/auth/login';
        const loginUrl = new URL(loginPath, shellBase);
        if (currentUrl) {
            // Validate currentUrl before encoding
            try {
                // If currentUrl is already absolute, use it directly
                // If relative, make it absolute using shellBase as base
                let absoluteCurrentUrl;
                try {
                    // Try to parse as absolute URL
                    new URL(currentUrl);
                    absoluteCurrentUrl = currentUrl;
                }
                catch {
                    // Relative URL - make it absolute
                    absoluteCurrentUrl = new URL(currentUrl, shellBase).toString();
                }
                loginUrl.searchParams.set('returnUrl', absoluteCurrentUrl);
            }
            catch (urlError) {
                // If URL construction fails, skip returnUrl parameter
                console.warn('⚠️ Failed to construct returnUrl, skipping:', urlError);
            }
        }
        return loginUrl.toString();
    }
    catch (error) {
        // Fallback: return basic login URL if URL construction fails
        console.error('❌ Error constructing Shell login URL:', error);
        const shellBase = getShellUrlBase(requestUrl);
        return `${shellBase}/auth/login`;
    }
}
/**
 * Redirect to Shell login page
 * Clears local auth data before redirecting
 * @param currentUrl - Optional current URL to return to after login
 */
export function redirectToShellLogin(currentUrl) {
    if (typeof window === 'undefined') {
        console.warn('⚠️ redirectToShellLogin called on server-side - skipping redirect');
        return;
    }
    // Clear all auth tokens
    const tokenKeys = [
        'access_token',
        'accessToken',
        'auth_token',
        'auth-token',
        'token',
        'refresh_token',
        'refreshToken'
    ];
    tokenKeys.forEach(key => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
    });
    // Clear user data
    localStorage.removeItem('user_data');
    localStorage.removeItem('userData');
    localStorage.removeItem('userRole');
    localStorage.removeItem('user_role');
    // Clear Zustand auth store if available (use logout; setAuth expects valid user)
    try {
        const { useAuthStore } = require('@etelios/shared/stores');
        const store = useAuthStore.getState();
        if (typeof store.logout === 'function') {
            store.logout();
        }
    }
    catch (e) {
        // Auth store not available, continue
    }
    // Get current URL if not provided
    const urlToReturn = currentUrl || window.location.href;
    const requestUrl = typeof window !== 'undefined' ? window.location.origin : undefined;
    const loginUrl = getShellLoginUrl(urlToReturn, requestUrl);
    console.log('🔐 Redirecting to Shell login:', loginUrl);
    window.location.href = loginUrl;
}
/**
 * Check if token is valid format (basic check)
 * @param token - Token to validate
 * @returns true if token looks valid
 */
export function isTokenFormatValid(token) {
    if (!token)
        return false;
    // Reject mock tokens
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
        return false;
    }
    // Check JWT format (3 parts separated by dots)
    const parts = token.split('.');
    if (parts.length !== 3)
        return false;
    // Check minimum length
    if (token.length < 20)
        return false;
    return true;
}
/**
 * Validate JWT token with backend
 * PRODUCTION-SAFE: Uses single endpoint, never throws, handles errors gracefully
 * @param token - JWT token to validate
 * @returns User object if valid, null otherwise
 */
export async function validateJWTToken(token) {
    try {
        // CRITICAL: Decode JWT to get actual user info (for fallback when backend unavailable)
        let decodedUser = null;
        try {
            const payload = token.split('.')[1];
            if (payload) {
                const decoded = JSON.parse(Buffer.from(payload, 'base64').toString());
                decodedUser = {
                    id: decoded.userId || decoded.id || 'dev-user',
                    role: decoded.role || 'admin',
                    email: decoded.email || 'dev@localhost',
                    employee_id: decoded.employee_id,
                    userRole: decoded.role
                };
            }
        }
        catch (decodeError) {
            console.warn('⚠️ Failed to decode JWT token:', decodeError);
        }
        // Edge Runtime: process.env is available
        const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';
        if (!apiBaseUrl || apiBaseUrl.trim() === '') {
            // No backend configured - fail safe
            const isProduction = process.env.NODE_ENV === 'production';
            if (!isProduction) {
                // Development: allow access with decoded user from JWT
                return decodedUser || { id: 'dev-user', role: 'admin', email: 'dev@localhost' };
            }
            // Production: deny access if backend not configured
            return null;
        }
        // Reject mock tokens
        if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
            console.error('❌ SECURITY: Mock tokens are not allowed');
            return null;
        }
        // Normalize API base URL: some envs provide host-only, others include /api
        // Backend auth profile lives under /api/auth/profile.
        const apiRoot = apiBaseUrl.replace(/\/$/, '');
        const apiWithApiPrefix = apiRoot.endsWith('/api') ? apiRoot : `${apiRoot}/api`;
        // Use SINGLE endpoint only - /auth/profile
        const authEndpoint = `${apiWithApiPrefix}/auth/profile`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
        try {
            const response = await fetch(authEndpoint, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                },
                signal: controller.signal,
            });
            if (response.ok) {
                clearTimeout(timeoutId);
                const result = await response.json();
                const user = result.data || result.user || result;
                return user || null;
            }
            // Non-200 response - token invalid or expired
            clearTimeout(timeoutId);
            return null;
        }
        catch (fetchError) {
            clearTimeout(timeoutId);
            // Network error or timeout - fail safe
            const isProduction = process.env.NODE_ENV === 'production';
            if (!isProduction && isTokenFormatValid(token)) {
                // Development: allow access with decoded user from JWT
                console.warn('⚠️ Backend unavailable, allowing access in development');
                return decodedUser || { id: 'dev-user', role: 'admin', email: 'dev@localhost' };
            }
            // Production: deny access on network errors
            return null;
        }
    }
    catch (error) {
        // Catch-all: never throw, always return null on error
        console.error('❌ JWT validation error:', error);
        return null;
    }
}
