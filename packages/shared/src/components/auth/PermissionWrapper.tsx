/**
 * Renders children when effective permissions (user.permissions / JWT) allow the gate.
 */

'use client'

import React from 'react'
import { useAuthStore } from '../../stores/authStore'
import { canAccess, PermissionResource, PermissionAction } from '../../lib/rbac'
import { hasAnyPermission } from '../../lib/permissions'

interface PermissionWrapperProps {
  resource: PermissionResource
  action: PermissionAction
  /** Optional: any of these codes grants access (in addition to resource/action aliases). */
  codes?: string[]
  children: React.ReactNode
  fallback?: React.ReactNode
  showError?: boolean
}

export function PermissionWrapper({
  resource,
  action,
  codes,
  children,
  fallback = null,
  showError = false,
}: PermissionWrapperProps) {
  const { user, isReady } = useAuthStore()

  if (!isReady) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    )
  }

  const legacyGate = canAccess(user, resource, action)
  const codesGate = codes?.length ? hasAnyPermission(user, codes) : false
  const hasAccess = legacyGate || codesGate

  if (!hasAccess) {
    if (showError) {
      return (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            You don&apos;t have permission to access this resource.
          </p>
        </div>
      )
    }
    return <>{fallback}</>
  }

  return <>{children}</>
}

