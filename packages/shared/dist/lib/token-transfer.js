/**
 * Token Transfer Utilities
 * Handles secure token transfer across micro-frontends
 *
 * Strategy:
 * 1. URL params (for redirects) - already implemented
 * 2. BroadcastChannel (for cross-tab/origin communication)
 * 3. localStorage (for persistence) - already implemented
 */
/**
 * BroadcastChannel for cross-tab/origin token transfer
 * Works within same browser session across different tabs/windows
 */
class TokenBroadcastChannel {
    constructor() {
        this.channel = null;
        this.listeners = new Set();
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
            try {
                this.channel = new BroadcastChannel('etelios-auth-token');
                this.channel.onmessage = (event) => {
                    if (event.data.type === 'token-transfer' && event.data.token) {
                        const token = event.data.token;
                        const user = event.data.user;
                        const refreshToken = event.data.refreshToken;
                        // Validate token
                        if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
                            this.listeners.forEach(listener => listener(token, user, refreshToken));
                        }
                    }
                };
            }
            catch (error) {
                console.warn('[TokenBroadcastChannel] Failed to create channel:', error);
            }
        }
    }
    /**
     * Broadcast token to all tabs/windows
     */
    broadcastToken(token, user, refreshToken) {
        if (!this.channel)
            return;
        try {
            this.channel.postMessage({
                type: 'token-transfer',
                token,
                user,
                refreshToken,
                timestamp: Date.now(),
                origin: window.location.origin
            });
        }
        catch (error) {
            console.warn('[TokenBroadcastChannel] Failed to broadcast token:', error);
        }
    }
    /**
     * Listen for token transfers
     */
    onToken(callback) {
        const listener = (token, user, refreshToken) => {
            callback(token, user, refreshToken);
        };
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        };
    }
    /**
     * Close the channel
     */
    close() {
        if (this.channel) {
            this.channel.close();
            this.channel = null;
        }
        this.listeners.clear();
    }
}
// Singleton instance
let tokenBroadcastChannel = null;
export function getTokenBroadcastChannel() {
    if (!tokenBroadcastChannel) {
        tokenBroadcastChannel = new TokenBroadcastChannel();
    }
    return tokenBroadcastChannel;
}
/**
 * Transfer token to another micro-frontend
 * Uses multiple strategies for maximum reliability
 */
export function transferTokenToMFE(token, targetOrigin, user, refreshToken) {
    if (typeof window === 'undefined')
        return;
    // Strategy 1: URL params (for redirects)
    // This is handled by the login page redirect logic
    // Not applicable here (this is for direct navigation)
    // Strategy 2: BroadcastChannel (for cross-tab communication)
    const channel = getTokenBroadcastChannel();
    channel.broadcastToken(token, user, refreshToken);
    // Strategy 3: localStorage (already done by login page)
    // This persists across page refreshes
    // Strategy 4: sessionStorage (for same-origin tabs)
    // Not applicable for cross-origin, but useful for same-origin
    if (window.location.origin === new URL(targetOrigin).origin) {
        sessionStorage.setItem('auth_token_transfer', JSON.stringify({
            token,
            user,
            refreshToken,
            timestamp: Date.now()
        }));
    }
}
/**
 * Receive token from another micro-frontend
 * Checks multiple sources in priority order
 */
export function receiveTokenFromMFE() {
    if (typeof window === 'undefined') {
        return { token: null, user: null, refreshToken: null };
    }
    // Priority 1: URL params (from redirect)
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get('token');
    if (tokenFromUrl && tokenFromUrl.length > 20 && !tokenFromUrl.includes('mock') && !tokenFromUrl.startsWith('mock-')) {
        // Get user and refreshToken from localStorage (set by Shell)
        // Check both user_data (Zustand persist) and userData (legacy)
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData');
        const refreshToken = localStorage.getItem('refresh_token');
        try {
            return {
                token: tokenFromUrl,
                user: userData ? JSON.parse(userData) : null,
                refreshToken: refreshToken || null
            };
        }
        catch (e) {
            console.error('[token-transfer] Error parsing userData:', e);
            return {
                token: tokenFromUrl,
                user: null,
                refreshToken: refreshToken || null
            };
        }
    }
    // Priority 2: localStorage (from previous transfer)
    const tokenFromStorage = localStorage.getItem('access_token') ||
        localStorage.getItem('accessToken') ||
        localStorage.getItem('token');
    if (tokenFromStorage && tokenFromStorage.length > 20 && !tokenFromStorage.includes('mock') && !tokenFromStorage.startsWith('mock-')) {
        // Check both user_data (Zustand persist) and userData (legacy)
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData');
        const refreshToken = localStorage.getItem('refresh_token');
        try {
            return {
                token: tokenFromStorage,
                user: userData ? JSON.parse(userData) : null,
                refreshToken: refreshToken || null
            };
        }
        catch (e) {
            console.error('[token-transfer] Error parsing userData:', e);
            return {
                token: tokenFromStorage,
                user: null,
                refreshToken: refreshToken || null
            };
        }
    }
    // Priority 3: sessionStorage (for same-origin)
    const transferData = sessionStorage.getItem('auth_token_transfer');
    if (transferData) {
        try {
            const data = JSON.parse(transferData);
            // Check if data is recent (within 5 minutes)
            if (data.timestamp && Date.now() - data.timestamp < 5 * 60 * 1000) {
                return {
                    token: data.token,
                    user: data.user,
                    refreshToken: data.refreshToken
                };
            }
        }
        catch (e) {
            // Invalid JSON, ignore
        }
    }
    return { token: null, user: null, refreshToken: null };
}
