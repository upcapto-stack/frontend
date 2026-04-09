/**
 * Browser-only: Authorization + X-Tenant-Id for same-origin /api/* (gateway contract).
 * Used by HRMS MFE, shell, and any MFE calling Next API routes directly via fetch.
 */
import { getAccessToken } from './auth/tokenManager';
import { useAuthStore } from '../stores/authStore';
import { resolveTenantSafe } from './tenant-resolver';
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
    try {
        const tid = useAuthStore.getState().user?.tenantId?.trim();
        if (tid)
            headers['X-Tenant-Id'] = tid;
    }
    catch {
        /* ignore */
    }
    if (!headers['X-Tenant-Id']) {
        try {
            const t = resolveTenantSafe(token);
            if (t?.tenantId)
                headers['X-Tenant-Id'] = t.tenantId;
        }
        catch {
            /* ignore */
        }
    }
    return headers;
}
