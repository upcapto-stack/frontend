/**
 * Renders children when effective permissions (user.permissions / JWT) allow the gate.
 */
import React from 'react';
import { PermissionResource, PermissionAction } from '../../lib/rbac';
interface PermissionWrapperProps {
    resource: PermissionResource;
    action: PermissionAction;
    /** Optional: any of these codes grants access (in addition to resource/action aliases). */
    codes?: string[];
    children: React.ReactNode;
    fallback?: React.ReactNode;
    showError?: boolean;
}
export declare function PermissionWrapper({ resource, action, codes, children, fallback, showError, }: PermissionWrapperProps): import("react/jsx-runtime").JSX.Element;
export {};
