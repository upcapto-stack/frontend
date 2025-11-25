/**
 * Unified RBAC (Role-Based Access Control) System
 * Centralized permission management
 */
// Role-based permissions mapping
export const ROLE_PERMISSIONS = {
    'super-admin': [
        // Super admin has all permissions
        { resource: 'attendance', action: 'admin' },
        { resource: 'roster', action: 'admin' },
        { resource: 'time-tracking', action: 'admin' },
        { resource: 'payroll', action: 'admin' },
        { resource: 'performance', action: 'admin' },
        { resource: 'goals', action: 'admin' },
        { resource: 'tasks', action: 'admin' },
        { resource: 'leaves', action: 'admin' },
        { resource: 'employees', action: 'admin' },
        { resource: 'training', action: 'admin' },
        { resource: 'benefits', action: 'admin' },
        { resource: 'compliance', action: 'admin' },
        { resource: 'reports', action: 'admin' },
        { resource: 'settings', action: 'admin' },
    ],
    'tenant-admin': [
        { resource: 'attendance', action: 'admin' },
        { resource: 'roster', action: 'admin' },
        { resource: 'time-tracking', action: 'admin' },
        { resource: 'payroll', action: 'admin' },
        { resource: 'performance', action: 'admin' },
        { resource: 'goals', action: 'admin' },
        { resource: 'tasks', action: 'admin' },
        { resource: 'leaves', action: 'admin' },
        { resource: 'employees', action: 'admin' },
        { resource: 'training', action: 'admin' },
        { resource: 'benefits', action: 'admin' },
        { resource: 'compliance', action: 'admin' },
        { resource: 'reports', action: 'admin' },
        { resource: 'settings', action: 'admin' },
    ],
    'admin': [
        { resource: 'attendance', action: 'write' },
        { resource: 'roster', action: 'write' },
        { resource: 'time-tracking', action: 'write' },
        { resource: 'payroll', action: 'write' },
        { resource: 'performance', action: 'write' },
        { resource: 'goals', action: 'write' },
        { resource: 'tasks', action: 'write' },
        { resource: 'leaves', action: 'write' },
        { resource: 'employees', action: 'write' },
        { resource: 'training', action: 'write' },
        { resource: 'benefits', action: 'write' },
        { resource: 'compliance', action: 'write' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
    'hr': [
        { resource: 'attendance', action: 'write' },
        { resource: 'roster', action: 'write' },
        { resource: 'time-tracking', action: 'read' },
        { resource: 'payroll', action: 'write' },
        { resource: 'performance', action: 'write' },
        { resource: 'goals', action: 'write' },
        { resource: 'tasks', action: 'read' },
        { resource: 'leaves', action: 'write' },
        { resource: 'employees', action: 'write' },
        { resource: 'training', action: 'write' },
        { resource: 'benefits', action: 'write' },
        { resource: 'compliance', action: 'write' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
    'manager': [
        { resource: 'attendance', action: 'read' },
        { resource: 'roster', action: 'write' },
        { resource: 'time-tracking', action: 'read' },
        { resource: 'payroll', action: 'read' },
        { resource: 'performance', action: 'write' },
        { resource: 'goals', action: 'write' },
        { resource: 'tasks', action: 'write' },
        { resource: 'leaves', action: 'write' },
        { resource: 'employees', action: 'read' },
        { resource: 'training', action: 'read' },
        { resource: 'benefits', action: 'read' },
        { resource: 'compliance', action: 'read' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
    'employee': [
        { resource: 'attendance', action: 'write' }, // Can mark own attendance
        { resource: 'roster', action: 'read' },
        { resource: 'time-tracking', action: 'write' }, // Can track own time
        { resource: 'payroll', action: 'read' },
        { resource: 'performance', action: 'read' },
        { resource: 'goals', action: 'write' }, // Can set own goals
        { resource: 'tasks', action: 'write' },
        { resource: 'leaves', action: 'write' }, // Can apply for leave
        { resource: 'employees', action: 'read' },
        { resource: 'training', action: 'read' },
        { resource: 'benefits', action: 'read' },
        { resource: 'compliance', action: 'read' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
    'moc': [
        { resource: 'attendance', action: 'read' },
        { resource: 'roster', action: 'read' },
        { resource: 'time-tracking', action: 'read' },
        { resource: 'payroll', action: 'read' },
        { resource: 'performance', action: 'read' },
        { resource: 'goals', action: 'read' },
        { resource: 'tasks', action: 'read' },
        { resource: 'leaves', action: 'read' },
        { resource: 'employees', action: 'read' },
        { resource: 'training', action: 'read' },
        { resource: 'benefits', action: 'read' },
        { resource: 'compliance', action: 'read' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
    'module-owner': [
        { resource: 'attendance', action: 'read' },
        { resource: 'roster', action: 'read' },
        { resource: 'time-tracking', action: 'read' },
        { resource: 'payroll', action: 'read' },
        { resource: 'performance', action: 'read' },
        { resource: 'goals', action: 'read' },
        { resource: 'tasks', action: 'read' },
        { resource: 'leaves', action: 'read' },
        { resource: 'employees', action: 'read' },
        { resource: 'training', action: 'read' },
        { resource: 'benefits', action: 'read' },
        { resource: 'compliance', action: 'read' },
        { resource: 'reports', action: 'read' },
        { resource: 'settings', action: 'read' },
    ],
};
/**
 * Check if a user role has permission for a resource and action
 */
export function hasPermission(role, resource, action) {
    const permissions = ROLE_PERMISSIONS[role] || [];
    // Check for exact match
    const exactMatch = permissions.find(p => p.resource === resource && p.action === action);
    if (exactMatch)
        return true;
    // Check for admin permission (admin implies all actions)
    const adminPermission = permissions.find(p => p.resource === resource && p.action === 'admin');
    if (adminPermission)
        return true;
    // Check hierarchy: admin > write > read
    if (action === 'read') {
        const writePermission = permissions.find(p => p.resource === resource && (p.action === 'write' || p.action === 'admin'));
        if (writePermission)
            return true;
    }
    return false;
}
/**
 * Get all permissions for a role
 */
export function getPermissionsForRole(role) {
    return ROLE_PERMISSIONS[role] || [];
}
/**
 * Check if user can perform action on resource
 */
export function canAccess(role, resource, action) {
    if (!role)
        return false;
    return hasPermission(role, resource, action);
}
