/**
 * Shared utility for redirecting to Shell login page
 * Used across all microservices when token validation fails or 401 errors occur
 *
 * PRODUCTION-SAFE: Edge Runtime compatible, never throws, always returns valid URLs
 */
/**
 * Get Shell login URL with return URL
 * ALWAYS returns absolute URL using new URL() for Edge Runtime compatibility
 * @param currentUrl - Current page URL to return to after login
 * @param requestUrl - Optional request URL (e.g. request.url in middleware) so redirect stays on custom domain when env has ALB
 * @returns Shell login URL with returnUrl parameter (absolute URL)
 */
export declare function getShellLoginUrl(currentUrl?: string, requestUrl?: string): string;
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
 * PRODUCTION-SAFE: Uses single endpoint, never throws, handles errors gracefully
 * @param token - JWT token to validate
 * @returns User object if valid, null otherwise
 */
export declare function validateJWTToken(token: string): Promise<any>;
