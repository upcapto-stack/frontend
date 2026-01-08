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
declare class TokenBroadcastChannel {
    private channel;
    private listeners;
    constructor();
    /**
     * Broadcast token to all tabs/windows
     */
    broadcastToken(token: string, user?: any, refreshToken?: string): void;
    /**
     * Listen for token transfers
     */
    onToken(callback: (token: string, user?: any, refreshToken?: string) => void): () => void;
    /**
     * Close the channel
     */
    close(): void;
}
export declare function getTokenBroadcastChannel(): TokenBroadcastChannel;
/**
 * Transfer token to another micro-frontend
 * Uses multiple strategies for maximum reliability
 */
export declare function transferTokenToMFE(token: string, targetOrigin: string, user?: any, refreshToken?: string): void;
/**
 * Receive token from another micro-frontend
 * Checks multiple sources in priority order
 */
export declare function receiveTokenFromMFE(): {
    token: string | null;
    user: any | null;
    refreshToken: string | null;
};
export {};
