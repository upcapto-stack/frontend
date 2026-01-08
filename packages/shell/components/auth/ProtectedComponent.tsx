"use client"

import { ReactNode, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Shield, Lock, ArrowLeft } from 'lucide-react'

interface ProtectedComponentProps {
  children: ReactNode
  requiredPermissions?: string[]
  userRole?: string
  userPermissions?: string[]
  fallback?: ReactNode
  redirectTo?: string
}

export default function ProtectedComponent({
  children,
  requiredPermissions,
  userRole,
  userPermissions = [],
  fallback,
  redirectTo = '/unauthorized'
}: ProtectedComponentProps) {
  const router = useRouter()

  // Check if user has required permissions
  const hasPermission = (permissions: string[], role?: string, userPerms?: string[]) => {
    // If no permissions required, allow access
    if (!permissions || permissions.length === 0) return true
    
    // SuperAdmin has all permissions
    if (role === 'SuperAdmin') return true
    
    // Check if user has any of the required permissions
    return permissions.some(permission => userPerms?.includes(permission))
  }

  // Track mount state to avoid SSR/CSR markup mismatch for full-screen fallbacks
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  // Check if user has permission - default to true if no permissions required
  const isAuthorized = !requiredPermissions || requiredPermissions.length === 0
    ? true
    : hasPermission(requiredPermissions, userRole, userPermissions)

  if (!isAuthorized) {
    if (fallback) {
      return <>{fallback}</>
    }

    // Only render the full-screen fallback after mount to avoid SSR/CSR mismatch
    if (!mounted) return null

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Access Denied
          </h2>
          
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You don't have the required permissions to access this resource.
              </p>
          
          <div className="space-y-3">
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="w-full"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
            
            <Button
              onClick={() => router.push('/dashboard')}
              className="w-full"
            >
              <Lock className="h-4 w-4 mr-2" />
              Return to Dashboard
            </Button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Required permissions: {requiredPermissions?.join(', ') || 'None'}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Your role: {userRole || 'Unknown'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Hook for checking permissions
export function usePermissions() {
  const checkPermission = (permissions: string[], role?: string, userPerms?: string[]) => {
    if (role === 'SuperAdmin') return true
    return permissions.some(permission => userPerms?.includes(permission))
  }

  const getUserPermissions = () => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        const user = JSON.parse(userData)
        return user.permissions || []
      }
    }
    return []
  }

  const getUserRole = () => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        const user = JSON.parse(userData)
        return user.role
      }
    }
    return null
  }

  return {
    checkPermission,
    getUserPermissions,
    getUserRole,
    hasPermission: (permissions: string[]) => checkPermission(permissions, getUserRole(), getUserPermissions())
  }
}
