/**
 * Backend-driven effective permissions only. No role→permission matrix.
 * Codes come from JWT claims and/or GET /api/permission/user/:id (authoritative replace, not role matrix).
 */
/**
 * Passthrough of backend/JWT effective codes. Returns `null` when no known list property exists.
 * Empty array is valid (explicit “no permissions”).
 */
export declare function parseEffectiveCodesFromPermissionPayload(raw: unknown): string[] | null;
/** Parse permRev / permissionsRevision from GET /api/permission/user/:id (or JWT-shaped body). */
export declare function parsePermRevFromPermissionPayload(raw: unknown): number | undefined;
/** Convenience: JWT string → same rules as API payload. */
export declare function parseEffectiveCodesFromJwtToken(accessToken: string | null | undefined): string[] | null;
/**
 * Apply JWT permission claims when present: **replaces** `user.permissions` with the JWT list
 * (including `[]`). If the JWT has no explicit list property, leaves `permissions` unchanged.
 */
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
 * Route gate: wildcard or `route:*` / `route:/path` codes from the backend only (no role map).
 * @deprecated Third parameter ignored; kept for call-site compatibility.
 */
export declare function canAccessRouteWithUserPermissions(user: {
    role?: string | null;
    permissions?: unknown;
} | null | undefined, path: string, _canAccessRouteByRole?: (role: string | null | undefined, path: string) => boolean): boolean;
/** Permission hints for tenant-admin / admin dashboard (backend may emit any of these). */
export declare const TENANT_ADMIN_AREA_PERMISSION_CODES: readonly ["route:/tenant-admin", "route:/admin", "view_admin_dashboard", "view_tenant_admin", "manage_permission_matrix", "admin_settings"];
/** Platform / cross-tenant super-admin MFE (backend must grant one of these). */
export declare const PLATFORM_SUPER_ADMIN_PERMISSION_CODES: readonly ["platform:super_admin", "super_admin", "admin:platform", "route:/admin/super-admin", "route:/super-admin"];
/**
 * Etelios **platform operator** identity only — not `route:*` strings.
 * Tenants often receive `route:/admin/super-admin` for shell navigation; that must NOT
 * trigger Admin MFE redirect, “all tenants” navbar, or platform-only shell routes.
 */
export declare const PLATFORM_SUPER_ADMIN_IDENTITY_CODES: readonly ["platform:super_admin", "admin:platform"];
/**
 * Validates auth-service `defaultLandingPath`: path only, app-root-relative.
 */
export declare function parseDefaultLandingPath(raw: unknown): string | null;
/**
 * Canonical first path from backend `user.role` when it matches a known product role.
 * Aligns with HR `getRedirectUrlForRole` intent — **before** wildcard / permission fallbacks.
 * Returns `null` to continue with {@link resolvePostLoginShellPath} permission logic.
 */
export declare function explicitShellPathFromRole(role: unknown): string | null;
/**
 * Tenant-admin shell area — matches {@link resolvePostLoginShellPath}: permissions first, then admin role fallback.
 */
export declare function canAccessTenantAdminArea(user: {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined): boolean;
/**
 * Default shell path after login. Auth-service often omits `redirectUrl` — this is the FE contract.
 * Order: **explicit role map** (superadmin → `/admin/super-admin`, admin → `/tenant-admin`, …) →
 * wildcard / platform identity / tenant-area permissions → role heuristics → `/dashboard`.
 * External Admin MFE URL for platform identity is applied in shell `LoginForm` / `/api/auth/login`, not always here.
 */
export declare function resolvePostLoginShellPath(user: {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined): string;
/** Shell store dashboard — backend may emit route or capability hints. */
export declare const STORE_DASHBOARD_ROUTE_PERMISSION_CODES: readonly ["route:/store-dashboard", "view_store_dashboard", "manage_store", "store_manager", "store_staff"];
/**
 * Store dashboard page: store-facing roles **or** admins with wildcard / tenant / platform access.
 */
export declare function canAccessStoreDashboard(user: {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined): boolean;
