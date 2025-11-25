/**
 * Permission Wrapper Component
 * Conditionally renders children based on user permissions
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
}

export function PermissionWrapper({
  resource,
  action,
  children,
  fallback = null,
  showError = false
}: PermissionWrapperProps) {
  const { user } = useAuthStore()
  const hasAccess = canAccess(user?.role as any, resource, action)

  if (!hasAccess) {
    if (showError) {
      return (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            You don't have permission to access this resource.
          </p>
        </div>
      )
    }
    return <>{fallback}</>
  }

  return <>{children}</>
}

