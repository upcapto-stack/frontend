/**
 * Backend-driven effective permissions only. No role→permission matrix.
 * Codes come from JWT claims and/or GET /api/permission/user/:id (merged into user.permissions).
 */
/** Collect permission code strings from API / JWT shapes (not effective computation — passthrough). */
export declare function parseEffectiveCodesFromPermissionPayload(raw: unknown): string[];
/** Parse permRev / permissionsRevision from GET /api/permission/user/:id (or JWT-shaped body). */
export declare function parsePermRevFromPermissionPayload(raw: unknown): number | undefined;
/** Merge permission codes from JWT into user.permissions (union). */
export declare function mergePermissionsFromJwtPayload<T extends {
    permissions?: string[];
}>(user: T, accessToken: string | null | undefined): T;
export declare function effectivePermissionSet(user: {
    permissions?: string[] | null;
} | null | undefined): Set<string>;
export declare function hasWildcard(set: Set<string>): boolean;
/** True if the effective set includes this exact code (or wildcard). */
export declare function hasPermission(user: {
    permissions?: string[] | null;
} | null | undefined, code: string): boolean;
export declare function hasAnyPermission(user: {
    permissions?: string[] | null;
} | null | undefined, codes: readonly string[]): boolean;
/**
 * Aliases for legacy UI gates (resource + action → strings the backend may emit).
 * Does not infer effective permissions — only matches alternate encodings of the same capability.
 */
export declare function legacyResourceActionPermissionAliases(resource: string, action: string): string[];
/** Gate UI that used canAccess(role, resource, action) — now checks effective codes on user. */
export declare function userCanAccessResourceAction(user: {
    permissions?: string[] | null;
    role?: string | null;
} | null | undefined, resource: string, action: string): boolean;
/** Flatten JWT/API permission strings and structured { module, resource, actions } rows into code strings. */
export declare function coalesceEffectivePermissionStrings(user: {
    permissions?: unknown;
} | null | undefined): string[];
/** Aliases for shell module/resource/action checks (backend may emit any of these). */
export declare function moduleResourceActionPermissionAliases(module: string, resource: string, action: string): string[];
/** Normalize path like shell routeAccess (prefix strip, query/hash). */
export declare function normalizeRoutePathForRbac(path: string): string;
/** Permission codes that unlock a route (backend should include these or `*`). */
export declare function routePermissionAliasesForPath(normalizedPath: string): string[];
export declare function userCanAccessRouteByPermissions(user: {
    permissions?: string[] | null;
} | null | undefined, path: string): boolean;
/**
 * Route gate: `*` / `route:*` from backend; if JWT includes any `route:` code, only those match paths;
 * otherwise fall back to role-based route lists (navigation until backend emits route: codes).
 */
export declare function canAccessRouteWithUserPermissions(user: {
    role?: string | null;
    permissions?: unknown;
} | null | undefined, path: string, canAccessRouteByRole: (role: string | null | undefined, path: string) => boolean): boolean;
/** Permission hints for tenant-admin / admin dashboard (backend may emit any of these). */
export declare const TENANT_ADMIN_AREA_PERMISSION_CODES: readonly ["route:/tenant-admin", "route:/admin", "view_admin_dashboard", "view_tenant_admin", "manage_permission_matrix", "admin_settings"];
/**
 * Tenant-admin shell area: effective permissions first, then role (temporary migration fallback).
 */
export declare function canAccessTenantAdminArea(user: {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined): boolean;
/**
 * Default shell path after login (excludes external super-admin MFE — handle that in login UI).
 */
export declare function resolvePostLoginShellPath(user: {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined): string;
