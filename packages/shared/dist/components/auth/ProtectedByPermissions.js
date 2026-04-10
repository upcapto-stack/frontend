'use client';
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { coalesceEffectivePermissionStrings, effectivePermissionSet, hasAnyPermission, hasWildcard, } from '../../lib/permissions';
function defaultHomeHref() {
    if (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SHELL_URL) {
        return process.env.NEXT_PUBLIC_SHELL_URL.replace(/\/+$/, '') + '/dashboard';
    }
    return '/dashboard';
}
/**
 * Canonical permission gate: **auth store** effective codes + optional `extraPermissionStrings`.
 * Use inside apps wrapped with **PermissionProvider** (or any app that syncs `@etelios/shared` auth store).
 */
export function ProtectedByPermissions({ children, requiredPermissions = [], extraPermissionStrings = [], fallback, dashboardHref, loading, }) {
    const user = useAuthStore((s) => s.user);
    const isReady = useAuthStore((s) => s.isReady);
    const strings = useMemo(() => {
        const fromUser = user ? coalesceEffectivePermissionStrings(user) : [];
        return [...new Set([...fromUser, ...extraPermissionStrings])];
    }, [user, extraPermissionStrings]);
    const synth = { permissions: strings };
    if (!isReady) {
        if (loading === null)
            return null;
        if (loading !== undefined)
            return _jsx(_Fragment, { children: loading });
        return (_jsx("div", { className: "flex min-h-[120px] items-center justify-center p-4 text-sm text-gray-500", children: "Loading\u2026" }));
    }
    const allowed = requiredPermissions.length === 0 ||
        hasWildcard(effectivePermissionSet(synth)) ||
        hasAnyPermission(synth, requiredPermissions);
    if (allowed)
        return _jsx(_Fragment, { children: children });
    if (fallback != null)
        return _jsx(_Fragment, { children: fallback });
    const home = dashboardHref ?? defaultHomeHref();
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-gray-50 p-6 dark:bg-gray-900", children: _jsxs("div", { className: "w-full max-w-md rounded-lg bg-white p-8 text-center shadow dark:bg-gray-800", children: [_jsx("h2", { className: "mb-2 text-xl font-semibold text-gray-900 dark:text-white", children: "Access denied" }), _jsx("p", { className: "mb-4 text-sm text-gray-600 dark:text-gray-400", children: "You don't have the required permissions for this page." }), _jsxs("p", { className: "mb-4 text-xs text-gray-500 dark:text-gray-500", children: ["Required: ", requiredPermissions.length ? requiredPermissions.join(', ') : '—'] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx("button", { type: "button", className: "rounded border border-gray-300 px-4 py-2 text-sm dark:border-gray-600", onClick: () => window.history.back(), children: "Go back" }), _jsx("a", { href: home, className: "rounded bg-blue-600 px-4 py-2 text-center text-sm text-white no-underline", children: "Home" })] })] }) }));
}
