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
/**
 * Store token data with a one-time code
 * Returns the code to be passed in URL
 */
export declare function storeTokenWithCode(token: string, user?: any, refreshToken?: string): string;
/**
 * Exchange code for token data
 * Removes the code from storage after retrieval
 */
export declare function exchangeCodeForToken(code: string): {
    token: string | null;
    user: any | null;
    refreshToken: string | null;
};
/**
 * Remove code from URL without page reload
 */
export declare function removeCodeFromUrl(): void;
/**
 * Check if URL contains a code parameter
 */
export declare function hasCodeInUrl(): boolean;
/**
 * Get code from URL
 */
export declare function getCodeFromUrl(): string | null;
