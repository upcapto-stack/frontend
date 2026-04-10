/**
 * Renders children when effective permissions match `codes` (backend-driven).
 */
'use client';
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useAuthStore } from '../../stores/authStore';
import { hasAnyPermission } from '../../lib/permissions';
export function PermissionWrapper(props) {
    const { children, codes, fallback = null, showError = false } = props;
    const { user, isReady } = useAuthStore();
    if (!isReady) {
        return (_jsx("div", { className: "flex items-center justify-center p-4", children: _jsx("div", { className: "text-sm text-gray-500", children: "Loading..." }) }));
    }
    const hasAccess = Array.isArray(codes) && codes.length > 0 && hasAnyPermission(user, codes);
    if (!hasAccess) {
        if (showError) {
            return (_jsx("div", { className: "p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg", children: _jsx("p", { className: "text-sm text-yellow-800 dark:text-yellow-200", children: "You don't have permission to access this resource." }) }));
        }
        return _jsx(_Fragment, { children: fallback });
    }
    return _jsx(_Fragment, { children: children });
}
