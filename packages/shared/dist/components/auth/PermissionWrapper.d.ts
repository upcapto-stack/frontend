/**
 * Renders children when effective permissions (user.permissions / JWT) allow the gate.
 */
import React from 'react';
import { PermissionResource, PermissionAction } from '../../lib/rbac';
type BasePermissionWrapperProps = {
    children: React.ReactNode;
    fallback?: React.ReactNode;
    showError?: boolean;
};
/** Prefer `codes` from the backend; legacy `resource` + `action` remains for migration. */
export type PermissionWrapperProps = (BasePermissionWrapperProps & {
    codes: string[];
    resource?: never;
    action?: never;
}) | (BasePermissionWrapperProps & {
    resource: PermissionResource;
    action: PermissionAction;
    codes?: string[];
});
export declare function PermissionWrapper(props: PermissionWrapperProps): import("react/jsx-runtime").JSX.Element;
export {};
