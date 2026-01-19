/**
 * @file Backend Token Exchange - Secure Token Transfer
 * @purpose MFE-side client for secure token exchange API
 *
 * FORENSIC ANALYSIS FIX: Section 6 - Token Transfer & Security
 *
 * ADVANTAGES over URL params:
 * - NO tokens in URLs
 * - NO tokens in browser history
 * - NO tokens in server logs
 * - One-time use codes
 * - Server-side validation
 * - Automatic cleanup
 */
/**
 * Exchange code for authentication tokens
 * Called by MFE after receiving exchange_code param
 *
 * @param code - One-time exchange code from URL
 * @param shellApiUrl - Shell API base URL
 * @returns Token data or null if exchange fails
 */
export async function exchangeCodeForTokens(code, shellApiUrl) {
    if (!code) {
        console.warn('[BackendTokenExchange] No code provided');
        return null;
    }
    // Determine Shell API URL
    const apiUrl = shellApiUrl ||
        process.env.NEXT_PUBLIC_SHELL_URL ||
        'http://localhost:3000';
    try {
        const response = await fetch(`${apiUrl}/api/auth/exchange-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code }),
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            console.error('❌ [BackendTokenExchange] Exchange failed:', {
                status: response.status,
                error: error.error || 'Unknown error',
            });
            return null;
        }
        const data = await response.json();
        if (!data.token) {
            console.error('❌ [BackendTokenExchange] No token in response');
            return null;
        }
        console.log('✅ [BackendTokenExchange] Token exchange successful');
        return {
            token: data.token,
            refreshToken: data.refreshToken,
            user: data.user,
        };
    }
    catch (error) {
        console.error('❌ [BackendTokenExchange] Network error:', error);
        return null;
    }
}
/**
 * Check if URL contains exchange code parameter
 */
export function hasExchangeCode() {
    if (typeof window === 'undefined')
        return false;
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.has('exchange_code');
}
/**
 * Get exchange code from URL
 */
export function getExchangeCode() {
    if (typeof window === 'undefined')
        return null;
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('exchange_code');
}
/**
 * Remove exchange code from URL (after successful exchange)
 * Uses history.replaceState to avoid creating new history entry
 */
export function removeExchangeCodeFromUrl() {
    if (typeof window === 'undefined')
        return;
    try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('exchange_code')) {
            url.searchParams.delete('exchange_code');
            const newUrl = url.pathname + (url.search || '') + url.hash;
            window.history.replaceState(window.history.state, '', newUrl);
            console.log('🔒 [BackendTokenExchange] Exchange code removed from URL');
        }
    }
    catch (error) {
        console.error('❌ [BackendTokenExchange] Error cleaning URL:', error);
    }
}
