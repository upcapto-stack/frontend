/**
 * Secure Token Transfer Utilities
 *
 * SECURITY: Prevents token exposure in URLs by using one-time codes
 *
 * Strategy:
 * 1. Generate a short-lived one-time code
 * 2. Store token in sessionStorage with that code
 * 3. Pass only the code in URL (not the actual token)
 * 4. Exchange code for token immediately
 * 5. Remove code from URL
 */
const CODE_PREFIX = 'etelios_auth_';
const CODE_EXPIRY_MS = 60 * 1000; // 1 minute expiry
const STORAGE_KEY_PREFIX = 'auth_code_';
/**
 * Generate a secure random code
 */
function generateCode() {
    const randomBytes = new Uint8Array(16);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(randomBytes);
    }
    else {
        // Fallback for older browsers
        for (let i = 0; i < randomBytes.length; i++) {
            randomBytes[i] = Math.floor(Math.random() * 256);
        }
    }
    return Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('');
}
/**
 * Store token data with a one-time code
 * Returns the code to be passed in URL
 */
export function storeTokenWithCode(token, user, refreshToken) {
    if (typeof window === 'undefined') {
        throw new Error('storeTokenWithCode can only be called on client-side');
    }
    const code = `${CODE_PREFIX}${generateCode()}`;
    const storageKey = `${STORAGE_KEY_PREFIX}${code}`;
    const tokenData = {
        token,
        user,
        refreshToken,
        timestamp: Date.now(),
        expiresAt: Date.now() + CODE_EXPIRY_MS
    };
    // Store in sessionStorage (cleared when tab closes)
    sessionStorage.setItem(storageKey, JSON.stringify(tokenData));
    // Cleanup expired codes
    cleanupExpiredCodes();
    console.log('🔐 [SecureTokenTransfer] Token stored with code, code will expire in 1 minute');
    return code;
}
/**
 * Exchange code for token data
 * Removes the code from storage after retrieval
 */
export function exchangeCodeForToken(code) {
    if (typeof window === 'undefined') {
        return { token: null, user: null, refreshToken: null };
    }
    if (!code || !code.startsWith(CODE_PREFIX)) {
        return { token: null, user: null, refreshToken: null };
    }
    const storageKey = `${STORAGE_KEY_PREFIX}${code}`;
    const storedData = sessionStorage.getItem(storageKey);
    if (!storedData) {
        console.warn('⚠️ [SecureTokenTransfer] Code not found or already used:', code.substring(0, 20) + '...');
        return { token: null, user: null, refreshToken: null };
    }
    try {
        const tokenData = JSON.parse(storedData);
        // Check expiry
        if (tokenData.expiresAt && Date.now() > tokenData.expiresAt) {
            console.warn('⚠️ [SecureTokenTransfer] Code expired:', code.substring(0, 20) + '...');
            sessionStorage.removeItem(storageKey);
            return { token: null, user: null, refreshToken: null };
        }
        // Remove code immediately (one-time use)
        sessionStorage.removeItem(storageKey);
        console.log('✅ [SecureTokenTransfer] Code exchanged successfully, code removed from storage');
        return {
            token: tokenData.token || null,
            user: tokenData.user || null,
            refreshToken: tokenData.refreshToken || null
        };
    }
    catch (error) {
        console.error('❌ [SecureTokenTransfer] Error parsing token data:', error);
        sessionStorage.removeItem(storageKey);
        return { token: null, user: null, refreshToken: null };
    }
}
/**
 * Cleanup expired codes from sessionStorage
 */
function cleanupExpiredCodes() {
    if (typeof window === 'undefined')
        return;
    const now = Date.now();
    const keysToRemove = [];
    for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
            try {
                const data = JSON.parse(sessionStorage.getItem(key) || '{}');
                if (data.expiresAt && now > data.expiresAt) {
                    keysToRemove.push(key);
                }
            }
            catch (e) {
                // Invalid data, remove it
                keysToRemove.push(key);
            }
        }
    }
    keysToRemove.forEach(key => sessionStorage.removeItem(key));
    if (keysToRemove.length > 0) {
        console.log(`🧹 [SecureTokenTransfer] Cleaned up ${keysToRemove.length} expired codes`);
    }
}
/**
 * Normalize pathname to remove duplicate consecutive segments (e.g. /hrms/hrms → /hrms)
 * Prevents 404s when Shell redirects with an extra /hrms and Next.js then fetches RSC for that URL
 */
function normalizePathname(pathname) {
    const segments = pathname.replace(/\/$/, '').split('/').filter(Boolean);
    const deduped = [];
    for (const seg of segments) {
        if (deduped.length > 0 && deduped[deduped.length - 1] === seg)
            continue;
        deduped.push(seg);
    }
    return deduped.length ? '/' + deduped.join('/') + (pathname.endsWith('/') ? '/' : '') : '/';
}
/**
 * Remove code from URL without page reload
 */
export function removeCodeFromUrl() {
    if (typeof window === 'undefined')
        return;
    const url = new URL(window.location.href);
    const codeParam = url.searchParams.get('code');
    if (codeParam && codeParam.startsWith(CODE_PREFIX)) {
        url.searchParams.delete('code');
        const pathname = normalizePathname(url.pathname);
        const newUrl = pathname + (url.search ? url.search : '') + url.hash;
        window.history.replaceState({}, '', newUrl);
        console.log('🔒 [SecureTokenTransfer] Code removed from URL');
    }
}
/**
 * Check if URL contains a code parameter
 */
export function hasCodeInUrl() {
    if (typeof window === 'undefined')
        return false;
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    return !!(code && code.startsWith(CODE_PREFIX));
}
/**
 * Get code from URL
 */
export function getCodeFromUrl() {
    if (typeof window === 'undefined')
        return null;
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    return (code && code.startsWith(CODE_PREFIX)) ? code : null;
}
