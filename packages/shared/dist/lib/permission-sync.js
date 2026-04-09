/**
 * Hydrate user.permissions from GET /api/permission/user/:id (effective codes from backend).
 */
import { apiClient } from './api-client';
import { setUserDataJson } from './auth/tokenManager';
import { parseEffectiveCodesFromPermissionPayload } from './permissions';
import { useAuthStore } from '../stores/authStore';
export async function refreshEffectivePermissionsFromBackend() {
    const { user, token } = useAuthStore.getState();
    if (!user?.id || !token)
        return false;
    try {
        const id = encodeURIComponent(user.id.trim());
        const res = await apiClient.get(`/api/permission/user/${id}`);
        const codes = parseEffectiveCodesFromPermissionPayload(res.data);
        if (codes.length === 0)
            return false;
        const next = { ...user, permissions: codes };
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
