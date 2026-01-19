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
export declare function exchangeCodeForTokens(code: string, shellApiUrl?: string): Promise<{
    token: string;
    refreshToken?: string;
    user?: any;
} | null>;
/**
 * Check if URL contains exchange code parameter
 */
export declare function hasExchangeCode(): boolean;
/**
 * Get exchange code from URL
 */
export declare function getExchangeCode(): string | null;
/**
 * Remove exchange code from URL (after successful exchange)
 * Uses history.replaceState to avoid creating new history entry
 */
export declare function removeExchangeCodeFromUrl(): void;
