/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
 * Uses RBAC system with optional role-based access for backward compatibility
 */
import React from 'react';
import { PermissionResource, PermissionAction } from '../../lib/rbac';
interface PermissionWrapperProps {
    resource: PermissionResource;
    action: PermissionAction;
    children: React.ReactNode;
    fallback?: React.ReactNode;
    showError?: boolean;
    allowedRoles?: string[];
}
export declare function PermissionWrapper({ resource, action, children, fallback, showError, allowedRoles, }: PermissionWrapperProps): import("react/jsx-runtime").JSX.Element;
export {};
