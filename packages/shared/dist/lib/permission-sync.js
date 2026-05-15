/**
 * Hydrate user.permissions from JWT and/or GET /api/permission/user/:id (backend source of truth).
 */
import { apiClient } from './api-client';
import { setUserDataJson } from './auth/tokenManager';
import { mergePermissionsFromJwtPayload, parseEffectiveCodesFromJwtToken, parseEffectiveCodesFromPermissionPayload, parsePermRevFromPermissionPayload, } from './permissions';
import { useAuthStore } from '../stores/authStore';
function collectDenialCodesFromState(root) {
    const out = new Set();
    const add = (arr) => {
        if (!Array.isArray(arr))
            return;
        for (const x of arr) {
            if (typeof x === 'string' && x.trim())
                out.add(x.trim());
        }
    };
    add(root.permission_denials);
    add(root.permissionDenials);
    return out;
}
function stripDeniedPermissions(codes, deny) {
    if (deny.size === 0)
        return codes;
    return codes.filter((c) => typeof c === 'string' && c.trim() && !deny.has(c.trim()));
}
export async function refreshEffectivePermissionsFromBackend() {
    const { user, token } = useAuthStore.getState();
    if (!user?.id || !token)
        return false;
    try {
        const id = encodeURIComponent(user.id.trim());
        const res = await apiClient.get(`/api/permission/user/${id}`);
        const pack = res.data;
        const inner = pack?.data ?? pack ?? {};
        const st = inner.state ?? inner;
        const deny = collectDenialCodesFromState(st && typeof st === 'object' ? st : {});
        let codes = parseEffectiveCodesFromPermissionPayload(res.data);
        if (codes !== null) {
            codes = stripDeniedPermissions(codes, deny);
        }
        const permRev = parsePermRevFromPermissionPayload(res.data);
        if (codes === null) {
            const nextPartial = {
                ...user,
                ...(permRev != null ? { permRev } : {}),
            };
            useAuthStore.setState({ user: nextPartial });
            if (typeof window !== 'undefined') {
                try {
                    setUserDataJson(JSON.stringify(nextPartial));
                }
                catch {
                    /* ignore */
                }
            }
            return true;
        }
        const next = {
            ...user,
            permissions: codes,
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
    let u = useAuthStore.getState().user;
    if (!u)
        return false;
    const denyOnUser = collectDenialCodesFromState(u);
    if (denyOnUser.size > 0 && Array.isArray(u.permissions) && u.permissions.length > 0) {
        const filtered = stripDeniedPermissions(u.permissions, denyOnUser);
        if (filtered.length !== u.permissions.length) {
            const next = { ...u, permissions: filtered };
            useAuthStore.setState({ user: next });
            if (typeof window !== 'undefined') {
                try {
                    setUserDataJson(JSON.stringify(next));
                }
                catch {
                    /* ignore */
                }
            }
            u = next;
        }
    }
    const jwtExplicitList = parseEffectiveCodesFromJwtToken(token);
    // Only skip GET /api/permission/user when JWT already has a non-empty effective list.
    // If JWT has `permissions: []` or no list key, load from backend (source of truth).
    if (jwtExplicitList !== null && jwtExplicitList.length > 0) {
        return true;
    }
    if (Array.isArray(u.permissions) && u.permissions.length > 0) {
        return true;
    }
    return refreshEffectivePermissionsFromBackend();
}
