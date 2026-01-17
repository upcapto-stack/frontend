/**
 * Shared utility for redirecting to Shell login page
 * Used across all microservices when token validation fails or 401 errors occur
 */
/**
 * Get Shell login URL with return URL
 * @param currentUrl - Current page URL to return to after login
 * @returns Shell login URL with returnUrl parameter
 */
export declare function getShellLoginUrl(currentUrl?: string): string;
/**
 * Redirect to Shell login page
 * Clears local auth data before redirecting
 * @param currentUrl - Optional current URL to return to after login
 */
export declare function redirectToShellLogin(currentUrl?: string): void;
/**
 * Check if token is valid format (basic check)
 * @param token - Token to validate
 * @returns true if token looks valid
 */
export declare function isTokenFormatValid(token: string | null): boolean;
/**
 * Validate JWT token with backend
 * @param token - JWT token to validate
 * @returns User object if valid, null otherwise
 */
export declare function validateJWTToken(token: string): Promise<any>;
