/**
 * Hydrate user.permissions from JWT and/or GET /api/permission/user/:id (backend source of truth).
 */
import { apiClient } from './api-client';
import { setUserDataJson } from './auth/tokenManager';
import { mergePermissionsFromJwtPayload, parseEffectiveCodesFromPermissionPayload, parsePermRevFromPermissionPayload, } from './permissions';
import { useAuthStore } from '../stores/authStore';
export async function refreshEffectivePermissionsFromBackend() {
    const { user, token } = useAuthStore.getState();
    if (!user?.id || !token)
        return false;
    try {
        const id = encodeURIComponent(user.id.trim());
        const res = await apiClient.get(`/api/permission/user/${id}`);
        const codes = parseEffectiveCodesFromPermissionPayload(res.data);
        const permRev = parsePermRevFromPermissionPayload(res.data);
        const existing = Array.isArray(user.permissions) ? user.permissions : [];
        const mergedCodes = codes.length > 0 ? [...new Set([...existing, ...codes])] : existing;
        const next = {
            ...user,
            permissions: mergedCodes,
            ...(permRev != null ? { permRev } : {}),
        };
        useAuthStore.setState({ user: next });
        if (typeof window !== 'undefined') {
            try {
                setUserDataJson(JSON.stringify(next));
            }
            catch {
                /* ignore */
            }
        }
        return true;
    }
    catch {
        return false;
    }
}
/**
 * Merge JWT permissions into the user, then if still no effective list, fetch from backend.
 * Safe to call on app mount after login.
 */
export async function ensureEffectivePermissionsLoaded() {
    const { user, token } = useAuthStore.getState();
    if (!user?.id || !token)
        return false;
    const merged = mergePermissionsFromJwtPayload(user, token);
    if (merged !== user) {
        useAuthStore.setState({ user: merged });
        if (typeof window !== 'undefined') {
            try {
                setUserDataJson(JSON.stringify(merged));
            }
            catch {
                /* ignore */
            }
        }
    }
    const u = useAuthStore.getState().user;
    if (!u)
        return false;
    const hasList = Array.isArray(u.permissions) && u.permissions.length > 0;
    if (hasList)
        return true;
    return refreshEffectivePermissionsFromBackend();
}
