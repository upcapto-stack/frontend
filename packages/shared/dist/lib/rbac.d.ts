/**
 * RBAC types and legacy resource/action gates.
 * Effective permission codes live in user.permissions (JWT + GET /api/permission/user/:id).
 */
export type PermissionAction = 'read' | 'write' | 'delete' | 'admin';
export type PermissionResource = 'attendance' | 'roster' | 'time-tracking' | 'payroll' | 'performance' | 'goals' | 'tasks' | 'leaves' | 'employees' | 'training' | 'benefits' | 'compliance' | 'reports' | 'settings';
export interface Permission {
    resource: PermissionResource;
    action: PermissionAction;
}
export type UserRole = 'super-admin' | 'tenant-admin' | 'admin' | 'hr' | 'manager' | 'employee' | 'moc' | 'module-owner';
/**
 * @deprecated Backend no longer exposes a static role→permission map. Returns [].
 */
export declare function getPermissionsForRole(_role: UserRole): Permission[];
/**
 * Check access using effective permission codes on the user (not role matrix).
 */
export declare function canAccess(user: {
    permissions?: string[] | null;
    role?: string | null;
} | null | undefined, resource: PermissionResource, action: PermissionAction): boolean;
