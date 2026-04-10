import { type ReactNode } from 'react';
export type ProtectedByPermissionsProps = {
    children: ReactNode;
    /** Empty or omitted = allow all (no gate). */
    requiredPermissions?: string[];
    /** Union with effective permissions from the auth store (legacy prop pass-through). */
    extraPermissionStrings?: string[];
    fallback?: ReactNode;
    /** Default dashboard / home link for built-in denial UI. */
    dashboardHref?: string;
    /**
     * While auth is not ready: `undefined` = small loading text; `null` = render nothing (SSR-friendly).
     */
    loading?: ReactNode | null;
};
/**
 * Canonical permission gate: **auth store** effective codes + optional `extraPermissionStrings`.
 * Use inside apps wrapped with **PermissionProvider** (or any app that syncs `@etelios/shared` auth store).
 */
export declare function ProtectedByPermissions({ children, requiredPermissions, extraPermissionStrings, fallback, dashboardHref, loading, }: ProtectedByPermissionsProps): import("react/jsx-runtime").JSX.Element | null;
