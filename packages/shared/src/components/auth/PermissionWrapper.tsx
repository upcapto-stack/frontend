/**
 * Renders children when effective permissions match `codes` (backend-driven).
 */

'use client'

import React from 'react'
import { useAuthStore } from '../../stores/authStore'
import { hasAnyPermission } from '../../lib/permissions'

type PermissionWrapperProps = {
  children: React.ReactNode
  /** Required: one or more permission codes from the backend. */
  codes: string[]
  fallback?: React.ReactNode
  showError?: boolean
}

export function PermissionWrapper(props: PermissionWrapperProps) {
  const { children, codes, fallback = null, showError = false } = props
  const { user, isReady } = useAuthStore()

  if (!isReady) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-gray-500">Loading...</div>
      </div>
    )
  }

  const hasAccess = Array.isArray(codes) && codes.length > 0 && hasAnyPermission(user, codes)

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

export type { PermissionWrapperProps }
