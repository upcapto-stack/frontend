/**
 * Single-flight refresh: one /api/auth/refresh at a time; concurrent callers await the same promise.
 * Controlled logout: only treat refresh 400/401 as invalid session.
 */
export type RefreshFailureReason = 'no_refresh_token' | 'network' | 'invalid_refresh' | 'malformed_response' | 'http_error';
export type RefreshResult = {
    ok: true;
    accessToken: string;
    refreshToken?: string | null;
} | {
    ok: false;
    reason: RefreshFailureReason;
    status?: number;
};
/** Extract access token from multiple backend shapes; fail only if all missing. */
export declare function extractAccessTokenFromRefreshPayload(data: unknown): string | null;
export declare function extractRefreshTokenFromRefreshPayload(data: unknown): string | null;
/**
 * Single-flight refresh. Concurrent callers share one in-flight request.
 */
export declare function refreshAccessTokenSingleFlight(): Promise<RefreshResult>;
export declare function logoutTriggered(reason: string): void;
