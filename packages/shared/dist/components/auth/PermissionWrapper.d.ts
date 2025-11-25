/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
 */
import React from 'react';
import { PermissionResource, PermissionAction } from '../../lib/rbac';
interface PermissionWrapperProps {
    resource: PermissionResource;
    action: PermissionAction;
    children: React.ReactNode;
    fallback?: React.ReactNode;
    showError?: boolean;
}
export declare function PermissionWrapper({ resource, action, children, fallback, showError }: PermissionWrapperProps): import("react/jsx-runtime").JSX.Element;
export {};
