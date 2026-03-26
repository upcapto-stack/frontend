/**
 * Single source of truth for auth token storage keys (browser).
 * All API layers should read/write tokens through this module to avoid Shell/MFE drift.
 */
/** Exported for diagnostics / logging (same keys as getAccessToken scans) */
export declare const ACCESS_TOKEN_STORAGE_KEYS: readonly string[];
export declare function getAccessToken(): string | null;
export declare function setAccessToken(token: string): void;
export declare function getRefreshToken(): string | null;
export declare function setRefreshToken(token: string): void;
export declare function readUserDataJson(): string | null;
export declare function setUserDataJson(json: string): void;
/**
 * Clear all known auth token keys + session copies. Does NOT remove user_data by default
 * so tenant/profile can survive transient auth failures.
 */
export declare function clearTokenKeysOnly(): void;
/**
 * Full session wipe: tokens + user_data. Use for explicit logout or invalid refresh token.
 */
export declare function clearTokens(): void;
