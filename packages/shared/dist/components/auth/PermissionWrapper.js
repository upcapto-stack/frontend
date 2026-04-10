/**
 * Renders children when effective permissions (user.permissions / JWT) allow the gate.
 */
'use client';
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { useAuthStore } from '../../stores/authStore';
import { canAccess } from '../../lib/rbac';
import { hasAnyPermission } from '../../lib/permissions';
export function PermissionWrapper(props) {
    const { children, fallback = null, showError = false } = props;
    const { user, isReady } = useAuthStore();
    if (!isReady) {
        return (_jsx("div", { className: "flex items-center justify-center p-4", children: _jsx("div", { className: "text-sm text-gray-500", children: "Loading..." }) }));
    }
    const codesOnly = 'codes' in props &&
        Array.isArray(props.codes) &&
        props.codes.length > 0 &&
        !('resource' in props);
    const legacyProps = props;
    const hasAccess = codesOnly
        ? hasAnyPermission(user, props.codes)
        : 'resource' in props && 'action' in props && props.resource != null && props.action != null
            ? canAccess(user, legacyProps.resource, legacyProps.action) ||
                (!!legacyProps.codes?.length && hasAnyPermission(user, legacyProps.codes))
            : false;
    if (!hasAccess) {
        if (showError) {
            return (_jsx("div", { className: "p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg", children: _jsx("p", { className: "text-sm text-yellow-800 dark:text-yellow-200", children: "You don't have permission to access this resource." }) }));
        }
        return _jsx(_Fragment, { children: fallback });
    }
    return _jsx(_Fragment, { children: children });
}
