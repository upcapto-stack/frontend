/**
 * Shell back-home / iframe referrer URLs from effective permission codes (aligned with post-login routing).
 */
export type BrowserStoredUser = {
    permissions?: unknown;
    role?: string | null;
};
export declare function hydrateUserPermissionsFromBrowserStorage(user: BrowserStoredUser | null): {
    permissions?: string[];
    role?: string | null;
} | null;
export declare function resolveShellReferrerUrl(shellBase: string, userLike: BrowserStoredUser | null): string;
export declare function resolveShellReferrerUrlFromBrowserStorage(shellBase: string): string;
