'use client'

import { ReactNode, useEffect, useState } from 'react'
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
  requiredPermissions = [],
  userRole: propUserRole,
  userPermissions: propUserPermissions = [],
  fallback,
  redirectTo = '/unauthorized'
}: ProtectedComponentProps) {
  const router = useRouter()
  const [userRole, setUserRole] = useState<string | undefined>(propUserRole)
  const [userPermissions, setUserPermissions] = useState<string[]>(propUserPermissions)

  // Try to get user data from localStorage or headers if not provided as props
  useEffect(() => {
    if (!propUserRole) {
      try {
        // Try localStorage first
        const storedUser = localStorage.getItem('user')
        const storedUserRole = localStorage.getItem('userRole')
        const storedPermissions = localStorage.getItem('userPermissions')
        
        if (storedUser) {
          const user = JSON.parse(storedUser)
          if (user.role) setUserRole(user.role)
          if (user.permissions) setUserPermissions(user.permissions)
        } else if (storedUserRole) {
          setUserRole(storedUserRole)
        }
        
        if (storedPermissions) {
          try {
            setUserPermissions(JSON.parse(storedPermissions))
          } catch {
            // If not JSON, treat as comma-separated string
            setUserPermissions(storedPermissions.split(',').map(p => p.trim()))
          }
        }
      } catch (error) {
        // If no user data available, allow access in development mode
        console.warn('Could not retrieve user data:', error)
      }
    }
  }, [propUserRole, propUserPermissions])

  // Check if user has required permissions
  const hasPermission = (permissions: string[], role?: string, userPerms?: string[]) => {
    // If no permissions required, allow access
    if (permissions.length === 0) return true
    
    // If no user role/permissions are available, allow access (development mode)
    if (!role && (!userPerms || userPerms.length === 0)) {
      return true
    }
    
    // SuperAdmin has all permissions
    if (role === 'SuperAdmin' || role === 'super-admin') return true
    
    // Check if user has any of the required permissions
    return permissions.some(permission => userPerms?.includes(permission))
  }

  // Check if user has permission
  const isAuthorized = hasPermission(requiredPermissions, userRole, userPermissions)

  if (!isAuthorized) {
    if (fallback) {
      return <>{fallback}</>
    }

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
            You don&apos;t have the required permissions to access this resource.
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
              Required permissions: {requiredPermissions.join(', ')}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Your role: {userRole || 'Not set (development mode)'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
