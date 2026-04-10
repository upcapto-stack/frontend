/**
 * Backend-driven effective permissions only. No role→permission matrix.
 * Codes come from JWT claims and/or GET /api/permission/user/:id (merged into user.permissions).
 */
function unwrapData(raw) {
    if (raw && typeof raw === 'object' && 'data' in raw) {
        return raw.data;
    }
    return raw;
}
/** Collect permission code strings from API / JWT shapes (not effective computation — passthrough). */
export function parseEffectiveCodesFromPermissionPayload(raw) {
    const body = unwrapData(raw);
    const candidates = [
        body.effectivePermissions,
        body.effective_permissions,
        body.permissions,
        body.grantedPermissions,
        body.granted_permissions,
    ];
    for (const c of candidates) {
        if (Array.isArray(c) && c.length > 0) {
            return [...new Set(c.map(String).filter(Boolean))];
        }
    }
    return [];
}
/** Parse permRev / permissionsRevision from GET /api/permission/user/:id (or JWT-shaped body). */
export function parsePermRevFromPermissionPayload(raw) {
    const body = unwrapData(raw);
    const rev = body.permRev ??
        body.permissionsRevision ??
        body.permissions_revision ??
        body.permission_revision;
    if (typeof rev === 'number' && Number.isFinite(rev))
        return rev;
    if (rev != null && String(rev).trim() !== '') {
        const n = Number(rev);
        return Number.isFinite(n) ? n : undefined;
    }
    return undefined;
}
function decodeJwtPayload(token) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3)
            return null;
        const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(json);
    }
    catch {
        return null;
    }
}
/** Merge permission codes from JWT into user.permissions (union). */
export function mergePermissionsFromJwtPayload(user, accessToken) {
    if (!accessToken)
        return user;
    const payload = decodeJwtPayload(accessToken);
    if (!payload)
        return user;
    const fromJwt = parseEffectiveCodesFromPermissionPayload(payload);
    const permRev = parsePermRevFromPermissionPayload(payload);
    const existing = Array.isArray(user.permissions) ? user.permissions : [];
    const merged = fromJwt.length > 0 ? [...new Set([...existing, ...fromJwt])] : existing;
    if (fromJwt.length === 0 && permRev == null)
        return user;
    return {
        ...user,
        ...(fromJwt.length > 0 ? { permissions: merged } : {}),
        ...(permRev != null ? { permRev } : {}),
    };
}
export function effectivePermissionSet(user) {
    const list = user?.permissions;
    if (!Array.isArray(list))
        return new Set();
    return new Set(list.map(String).filter(Boolean));
}
export function hasWildcard(set) {
    return set.has('*') || set.has('**') || set.has('ALL');
}
/** True if the effective set includes this exact code (or wildcard). */
export function hasPermission(user, code) {
    const set = effectivePermissionSet(user);
    if (hasWildcard(set))
        return true;
    return set.has(code);
}
export function hasAnyPermission(user, codes) {
    if (!codes.length)
        return false;
    const set = effectivePermissionSet(user);
    if (hasWildcard(set))
        return true;
    return codes.some((c) => set.has(c));
}
/**
 * Aliases for legacy UI gates (resource + action → strings the backend may emit).
 * Does not infer effective permissions — only matches alternate encodings of the same capability.
 */
export function legacyResourceActionPermissionAliases(resource, action) {
    const r = String(resource);
    const a = String(action);
    const seg = r.replace(/-/g, '_');
    return [...new Set([`${a}_${seg}`, `${r}:${a}`, `${r}/${a}`, `${a}:${r}`])];
}
/** Gate UI that used canAccess(role, resource, action) — now checks effective codes on user. */
export function userCanAccessResourceAction(user, resource, action) {
    if (!user)
        return false;
    const aliases = legacyResourceActionPermissionAliases(resource, action);
    return hasAnyPermission(user, aliases);
}
/** Flatten JWT/API permission strings and structured { module, resource, actions } rows into code strings. */
export function coalesceEffectivePermissionStrings(user) {
    if (!user?.permissions || !Array.isArray(user.permissions))
        return [];
    const out = [];
    for (const p of user.permissions) {
        if (typeof p === 'string' && p.trim()) {
            out.push(p.trim());
            continue;
        }
        if (!p || typeof p !== 'object')
            continue;
        const o = p;
        if (typeof o.id === 'string' && o.id.trim() && typeof o.module !== 'string') {
            out.push(o.id.trim());
            continue;
        }
        const module = o.module;
        const resource = o.resource;
        if (typeof module !== 'string' || typeof resource !== 'string')
            continue;
        const actions = o.actions;
        if (Array.isArray(actions)) {
            for (const a of actions) {
                if (typeof a === 'string') {
                    out.push(...moduleResourceActionPermissionAliases(module, resource, a));
                }
            }
        }
        else if (typeof o.action === 'string') {
            out.push(...moduleResourceActionPermissionAliases(module, resource, o.action));
        }
    }
    return [...new Set(out)];
}
/** Aliases for shell module/resource/action checks (backend may emit any of these). */
export function moduleResourceActionPermissionAliases(module, resource, action) {
    const m = String(module).replace(/-/g, '_');
    const r = String(resource).replace(/-/g, '_');
    const a = String(action);
    return [
        ...new Set([
            `${a}_${m}_${r}`,
            `${module}:${resource}:${a}`,
            `${module}/${resource}/${a}`,
            `${a}:${m}:${r}`,
        ]),
    ];
}
/** Normalize path like shell routeAccess (prefix strip, query/hash). */
export function normalizeRoutePathForRbac(path) {
    let routePath = path;
    if (path.startsWith('http://') || path.startsWith('https://')) {
        try {
            routePath = new URL(path).pathname;
        }
        catch {
            routePath = path;
        }
    }
    try {
        routePath = routePath.split('?')[0].split('#')[0];
        const modulePrefixes = ['/hrms', '/crm', '/sales', '/inventory', '/financial'];
        for (const prefix of modulePrefixes) {
            if (routePath === prefix) {
                routePath = '/';
                break;
            }
            if (routePath.startsWith(prefix + '/')) {
                routePath = routePath.slice(prefix.length) || '/';
                break;
            }
        }
    }
    catch {
        /* keep */
    }
    return routePath || '/';
}
/** Permission codes that unlock a route (backend should include these or `*`). */
export function routePermissionAliasesForPath(normalizedPath) {
    const path = normalizedPath || '/';
    const aliases = new Set();
    aliases.add(`route:${path}`);
    if (path !== '/') {
        const parts = path.split('/').filter(Boolean);
        let acc = '';
        for (const segment of parts) {
            acc += '/' + segment;
            aliases.add(`route:${acc}`);
        }
    }
    return [...aliases];
}
export function userCanAccessRouteByPermissions(user, path) {
    const norm = normalizeRoutePathForRbac(path);
    return hasAnyPermission(user, routePermissionAliasesForPath(norm));
}
/**
 * Route gate: `*` / `route:*` from backend; if JWT includes any `route:` code, only those match paths;
 * otherwise fall back to role-based route lists (navigation until backend emits route: codes).
 */
export function canAccessRouteWithUserPermissions(user, path, canAccessRouteByRole) {
    if (!user)
        return false;
    const strings = coalesceEffectivePermissionStrings(user);
    const synth = { permissions: strings };
    if (hasWildcard(effectivePermissionSet(synth)))
        return true;
    if (strings.some((s) => s.startsWith('route:'))) {
        return userCanAccessRouteByPermissions(synth, path);
    }
    return canAccessRouteByRole(user.role ?? null, path);
}
/** Permission hints for tenant-admin / admin dashboard (backend may emit any of these). */
export const TENANT_ADMIN_AREA_PERMISSION_CODES = [
    'route:/tenant-admin',
    'route:/admin',
    'view_admin_dashboard',
    'view_tenant_admin',
    'manage_permission_matrix',
    'admin_settings',
];
function isTenantAdminRoleString(role) {
    if (role == null)
        return false;
    const r = String(role).toLowerCase().replace(/[_\s]/g, '-');
    if (r === 'superadmin' ||
        r === 'super-admin' ||
        r === 'admin' ||
        r === 'tenant-admin' ||
        r === 'tenantadmin' ||
        r === 'moc' ||
        r === 'module-owner' ||
        r === 'moduleowner') {
        return true;
    }
    if (r.includes('tenant') && r.includes('admin'))
        return true;
    if (r.includes('super') && r.includes('admin'))
        return true;
    return false;
}
/**
 * Tenant-admin shell area: effective permissions first, then role (temporary migration fallback).
 */
export function canAccessTenantAdminArea(user) {
    if (!user)
        return false;
    if (hasWildcard(effectivePermissionSet(user)))
        return true;
    if (hasAnyPermission(user, [...TENANT_ADMIN_AREA_PERMISSION_CODES]))
        return true;
    return isTenantAdminRoleString(user.role);
}
/**
 * Default shell path after login (excludes external super-admin MFE — handle that in login UI).
 */
export function resolvePostLoginShellPath(user) {
    if (!user)
        return '/dashboard';
    if (hasWildcard(effectivePermissionSet(user)))
        return '/tenant-admin';
    if (hasAnyPermission(user, [...TENANT_ADMIN_AREA_PERMISSION_CODES]))
        return '/tenant-admin';
    if (isTenantAdminRoleString(user.role))
        return '/tenant-admin';
    return '/dashboard';
}
