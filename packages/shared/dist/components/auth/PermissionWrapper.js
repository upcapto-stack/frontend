/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
 */
'use client';
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useAuthStore } from '../../stores/authStore';
import { canAccess } from '../../lib/rbac';
export function PermissionWrapper({ resource, action, children, fallback = null, showError = false }) {
    const { user } = useAuthStore();
    const hasAccess = canAccess(user?.role, resource, action);
    if (!hasAccess) {
        if (showError) {
            return (_jsx("div", { className: "p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg", children: _jsx("p", { className: "text-sm text-yellow-800 dark:text-yellow-200", children: "You don't have permission to access this resource." }) }));
        }
        return _jsx(_Fragment, { children: fallback });
    }
    return _jsx(_Fragment, { children: children });
}
