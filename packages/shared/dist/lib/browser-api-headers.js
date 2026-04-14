/**
 * Browser-only: Authorization + X-Tenant-Id for same-origin /api/* (gateway contract).
 * Used by HRMS MFE, shell, and any MFE calling Next API routes directly via fetch.
 */
import { getAccessToken } from './auth/tokenManager';
import { useAuthStore } from '../stores/authStore';
import { normalizeTenantIdForUpstream, resolveTenantSafe } from './tenant-resolver';
function getTokenFromDocumentCookie() {
    if (typeof document === 'undefined')
        return '';
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'auth_token' || name === 'token' || name === 'access_token') {
            return decodeURIComponent(value || '');
        }
    }
    return '';
}
export function getBrowserApiHeaders() {
    if (typeof window === 'undefined')
        return {};
    const token = getAccessToken() || getTokenFromDocumentCookie();
    if (!token)
        return {};
    const headers = {
        Authorization: `Bearer ${token}`,
    };
    /** JWT tenant first — matches gateway filter; store/header can be stale (e.g. "lenstrack."). */
    let tid = '';
    try {
        const fromJwt = resolveTenantSafe(token);
        if (fromJwt?.tenantId)
            tid = normalizeTenantIdForUpstream(fromJwt.tenantId);
    }
    catch {
        /* ignore */
    }
    if (!tid) {
        try {
            const s = useAuthStore.getState().user?.tenantId;
            if (s)
                tid = normalizeTenantIdForUpstream(s);
        }
        catch {
            /* ignore */
        }
    }
    if (tid)
        headers['X-Tenant-Id'] = tid;
    return headers;
}
