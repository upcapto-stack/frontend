'use client'

import { useState, useEffect } from 'react'
import { useAuthStore } from '@etelios/shared/stores'
import type { User } from '@etelios/shared/stores'
import { UserRole, Permission, Module, ROLE_HIERARCHY, ROLE_PERMISSIONS, MODULE_ACCESS } from '../types/roles'


interface RoleAccessState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  hasPermission: (permission: string) => boolean
  hasModuleAccess: (moduleId: string) => boolean
  canManageUser: (targetUserRole: UserRole) => boolean
  canAccessModule: (moduleId: string) => boolean
  getAccessibleModules: () => Module[]
  getManageableRoles: () => UserRole[]
}

export function useRoleAccess(): RoleAccessState {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      try {
        const store = useAuthStore.getState()
        if (store.isAuthenticated && store.user) {
          setUser(store.user)
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
          setUser(null)
        }
      } catch (error) {
        console.error('Error checking authentication:', error)
        setIsAuthenticated(false)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
    
    // Subscribe to auth store changes
    const unsubscribe = useAuthStore.subscribe((state) => {
      if (state.isAuthenticated && state.user) {
        setUser(state.user)
        setIsAuthenticated(true)
      } else {
        setIsAuthenticated(false)
        setUser(null)
      }
    })
    
    return unsubscribe
  }, [])

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    
    // Super admin has all permissions (check both formats)
    if (user.role === 'super-admin' || user.role === 'super_admin') return true
    
    // Check if user has specific permission
    const permissions = user.permissions || []
    return permissions.some((p: any) => {
      if (typeof p === 'string') return p === permission
      return p.id === permission || p === permission
    })
  }

  const hasModuleAccess = (moduleId: string): boolean => {
    if (!user) return false
    
    // Super admin has access to all modules (check both formats)
    if (user.role === 'super-admin' || user.role === 'super_admin') return true
    
    // Check if user has access to specific module
    const modules = user.modules || []
    return modules.some((m: any) => {
      if (typeof m === 'string') return m === moduleId
      return m.id === moduleId || m === moduleId
    })
  }

  const canManageUser = (targetUserRole: UserRole): boolean => {
    if (!user) return false
    
    // Super admin can manage everyone (check both formats)
    if (user.role === 'super-admin' || user.role === 'super_admin') return true
    
    // Check role hierarchy
    const userRole = user.role as UserRole
    const userLevel = ROLE_HIERARCHY[userRole]
    const targetLevel = ROLE_HIERARCHY[targetUserRole]
    
    // Can only manage users with lower hierarchy
    if (userLevel === undefined || targetLevel === undefined) return false
    return userLevel > targetLevel
  }

  const canAccessModule = (moduleId: string): boolean => {
    if (!user) return false
    
    // Super admin can access all modules (check both formats)
    if (user.role === 'super-admin' || user.role === 'super_admin') return true
    
    // Check if user has access to module
    return hasModuleAccess(moduleId)
  }

  const getAccessibleModules = (): Module[] => {
    if (!user) return []
    
    // Super admin gets all modules (check both formats)
    if (user.role === 'super-admin' || user.role === 'super_admin') {
      return [
        { id: 'hr_module', name: 'HR Management', description: 'Human resource management', price: 0, features: ['Employee Management', 'Payroll', 'Attendance'], isActive: true, category: 'hr' },
        { id: 'finance_module', name: 'Finance', description: 'Financial management', price: 0, features: ['Accounting', 'Invoicing', 'Budgeting'], isActive: true, category: 'finance' },
        { id: 'inventory_module', name: 'Inventory', description: 'Inventory management', price: 0, features: ['Stock Management', 'Warehouse', 'Procurement'], isActive: true, category: 'inventory' },
        { id: 'project_module', name: 'Project Management', description: 'Project oversight', price: 0, features: ['Task Management', 'Timeline', 'Resources'], isActive: true, category: 'project' },
        { id: 'analytics_module', name: 'Analytics', description: 'Business analytics', price: 0, features: ['Reports', 'Dashboards', 'Insights'], isActive: true, category: 'analytics' }
      ]
    }
    
    // Return user's accessible modules if available
    const userWithModules = user as any
    return userWithModules.modules || []
  }

  const getManageableRoles = (): UserRole[] => {
    if (!user) return []
    
    const userRole = user.role as UserRole
    const userLevel = ROLE_HIERARCHY[userRole]
    
    if (userLevel === undefined) return []
    
    // Return roles that user can manage (lower hierarchy)
    return Object.entries(ROLE_HIERARCHY)
      .filter(([_, level]) => level < userLevel)
      .map(([role, _]) => role as UserRole)
  }

  return {
    user,
    isAuthenticated,
    loading,
    hasPermission,
    hasModuleAccess,
    canManageUser,
    canAccessModule,
    getAccessibleModules,
    getManageableRoles
  }
}
