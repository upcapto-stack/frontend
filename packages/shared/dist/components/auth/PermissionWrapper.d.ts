/**
 * Renders children when effective permissions match `codes` (backend-driven).
 */
import React from 'react';
type PermissionWrapperProps = {
    children: React.ReactNode;
    /** Required: one or more permission codes from the backend. */
    codes: string[];
    fallback?: React.ReactNode;
    showError?: boolean;
};
export declare function PermissionWrapper(props: PermissionWrapperProps): import("react/jsx-runtime").JSX.Element;
export type { PermissionWrapperProps };
