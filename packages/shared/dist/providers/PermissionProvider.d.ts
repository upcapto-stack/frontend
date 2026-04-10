import { type ReactNode } from 'react';
/**
 * 1) Re-hydrates auth from `user_data` + token if the store bootstrapped too early.
 * 2) Loads effective permissions: JWT merge + optional GET /api/permission/user/:id.
 *
 * Wrap the root of **shell**, **HRMS**, and every MFE that uses `@etelios/shared` auth or `ProtectedByPermissions`.
 */
export declare function PermissionProvider({ children }: {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
