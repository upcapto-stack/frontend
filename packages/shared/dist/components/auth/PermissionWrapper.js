/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
 * Uses RBAC system with optional role-based access for backward compatibility
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useAuthStore } from '../../stores/authStore';
import { canAccess } from '../../lib/rbac';
export function PermissionWrapper({ resource, action, children, fallback = null, showError = false, allowedRoles, // NEW
 }) {
    const { user, isReady, normalizeRole } = useAuthStore();
    // Wait for auth to be ready (hydration complete)
    if (!isReady) {
        return (_jsx("div", { className: "flex items-center justify-center p-4", children: _jsx("div", { className: "text-sm text-gray-500", children: "Loading..." }) }));
    }
    // Check RBAC permission
    const hasRBACAccess = canAccess(user?.role, resource, action);
    // Check allowed roles (if provided) - case-insensitive
    const hasRoleAccess = allowedRoles && allowedRoles.length > 0
        ? allowedRoles.some(role => normalizeRole(user?.role) === normalizeRole(role))
        : true;
    const hasAccess = hasRBACAccess && hasRoleAccess;
    if (!hasAccess) {
        if (showError) {
            return (_jsx("div", { className: "p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg", children: _jsxs("p", { className: "text-sm text-yellow-800 dark:text-yellow-200", children: ["You don't have permission to access this resource.", allowedRoles && allowedRoles.length > 0 && (_jsxs("span", { className: "block mt-1 text-xs", children: ["Required roles: ", allowedRoles.join(', ')] }))] }) }));
        }
        return _jsx(_Fragment, { children: fallback });
    }
    return _jsx(_Fragment, { children: children });
}
