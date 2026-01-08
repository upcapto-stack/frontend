/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
 * Uses RBAC system with optional role-based access for backward compatibility
 */

'use client'

import React from 'react'
import { useAuthStore } from '../../stores/authStore'
import { canAccess, PermissionResource, PermissionAction } from '../../lib/rbac'

interface PermissionWrapperProps {
  resource: PermissionResource
  action: PermissionAction
  children: React.ReactNode
  fallback?: React.ReactNode
  showError?: boolean
  allowedRoles?: string[]  // NEW: For backward compatibility with role-based checks
}

export function PermissionWrapper({
  resource,
  action,
  children,
  fallback = null,
  showError = false,
  allowedRoles,  // NEW
}: PermissionWrapperProps) {
  const { user, isReady, normalizeRole } = useAuthStore()
  
  // Wait for auth to be ready (hydration complete)
  if (!isReady) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    )
  }
  
  // Check RBAC permission
  const hasRBACAccess = canAccess(user?.role as any, resource, action)
  
  // Check allowed roles (if provided) - case-insensitive
  const hasRoleAccess = allowedRoles && allowedRoles.length > 0
    ? allowedRoles.some(role => 
        normalizeRole(user?.role) === normalizeRole(role)
      )
    : true
  
  const hasAccess = hasRBACAccess && hasRoleAccess

  if (!hasAccess) {
    if (showError) {
      return (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            You don't have permission to access this resource.
            {allowedRoles && allowedRoles.length > 0 && (
              <span className="block mt-1 text-xs">
                Required roles: {allowedRoles.join(', ')}
              </span>
            )}
          </p>
        </div>
      )
    }
    return <>{fallback}</>
  }

  return <>{children}</>
}

