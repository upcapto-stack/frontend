/**
 * Unified RBAC (Role-Based Access Control) System
 * Centralized permission management
 */
export type PermissionAction = 'read' | 'write' | 'delete' | 'admin';
export type PermissionResource = 'attendance' | 'roster' | 'time-tracking' | 'payroll' | 'performance' | 'goals' | 'tasks' | 'leaves' | 'employees' | 'training' | 'benefits' | 'compliance' | 'reports' | 'settings';
export interface Permission {
    resource: PermissionResource;
    action: PermissionAction;
}
export type UserRole = 'super-admin' | 'tenant-admin' | 'admin' | 'hr' | 'manager' | 'employee' | 'moc' | 'module-owner';
export declare const ROLE_PERMISSIONS: Record<UserRole, Permission[]>;
/**
 * Check if a user role has permission for a resource and action
 */
export declare function hasPermission(role: UserRole, resource: PermissionResource, action: PermissionAction): boolean;
/**
 * Get all permissions for a role
 */
export declare function getPermissionsForRole(role: UserRole): Permission[];
/**
 * Check if user can perform action on resource
 */
export declare function canAccess(role: UserRole | null | undefined, resource: PermissionResource, action: PermissionAction): boolean;
