/**
 * Shell back-home / iframe referrer URLs from effective permission codes (aligned with post-login routing).
 */
import { hasAnyPermission, mergePermissionsFromJwtPayload, PLATFORM_SUPER_ADMIN_IDENTITY_CODES, resolvePostLoginShellPath, } from './permissions';
function readAccessTokenFromBrowser() {
    if (typeof window === 'undefined')
        return null;
    return (localStorage.getItem('access_token') ||
        localStorage.getItem('auth-token') ||
        localStorage.getItem('accessToken') ||
        sessionStorage.getItem('access_token') ||
        null);
}
function isResolvedAdminMfeUrl(raw) {
    if (!raw?.trim())
        return false;
    if (raw.includes('$(') || raw.includes('${'))
        return false;
    return true;
}
export function hydrateUserPermissionsFromBrowserStorage(user) {
    if (!user)
        return null;
    const token = readAccessTokenFromBrowser();
    const perms = Array.isArray(user.permissions) ? user.permissions : [];
    return mergePermissionsFromJwtPayload({ ...user, permissions: perms }, token);
}
export function resolveShellReferrerUrl(shellBase, userLike) {
    const base = shellBase.replace(/\/+$/, '');
    const u = hydrateUserPermissionsFromBrowserStorage(userLike);
    if (!u) {
        return base + '/dashboard';
    }
    const adminMfe = process.env.NEXT_PUBLIC_ADMIN_MFE_URL;
    if (isResolvedAdminMfeUrl(adminMfe) && hasAnyPermission(u, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
        const m = adminMfe.replace(/\/+$/, '');
        return m + '/super-admin';
    }
    const path = resolvePostLoginShellPath(u);
    const suffix = path.startsWith('/') ? path : '/' + path;
    return base + suffix;
}
export function resolveShellReferrerUrlFromBrowserStorage(shellBase) {
    const base = shellBase.replace(/\/+$/, '');
    if (typeof window === 'undefined') {
        return `${base}/dashboard`;
    }
    const raw = localStorage.getItem('user_data') ||
        localStorage.getItem('user') ||
        sessionStorage.getItem('user') ||
        null;
    let userLike = null;
    if (raw) {
        try {
            userLike = JSON.parse(raw);
        }
        catch {
            userLike = null;
        }
    }
    return resolveShellReferrerUrl(shellBase, userLike);
}
