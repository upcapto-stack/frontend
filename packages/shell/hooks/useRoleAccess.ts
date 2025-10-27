'use client'

import { useState, useEffect } from 'react'
import { User, UserRole, Permission, Module, ROLE_HIERARCHY, ROLE_PERMISSIONS, MODULE_ACCESS } from '../types/roles'
import { Check, Check as CheckIcon } from 'lucide-react'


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
        const userData = localStorage.getItem('user')
        if (userData) {
          const parsedUser = JSON.parse(userData)
          setUser(parsedUser)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('user')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    
    // Super admin has all permissions
    if (user.role === 'super_admin') return true
    
    // Check if user has specific permission
    return user.permissions.some(p => p.id === permission)
  }

  const hasModuleAccess = (moduleId: string): boolean => {
    if (!user) return false
    
    // Super admin has access to all modules
    if (user.role === 'super_admin') return true
    
    // Check if user has access to specific module
    return user.modules.some(m => m.id === moduleId)
  }

  const canManageUser = (targetUserRole: UserRole): boolean => {
    if (!user) return false
    
    // Super admin can manage everyone
    if (user.role === 'super_admin') return true
    
    // Check role hierarchy
    const userLevel = ROLE_HIERARCHY[user.role]
    const targetLevel = ROLE_HIERARCHY[targetUserRole]
    
    // Can only manage users with lower hierarchy
    return userLevel > targetLevel
  }

  const canAccessModule = (moduleId: string): boolean => {
    if (!user) return false
    
    // Super admin can access all modules
    if (user.role === 'super_admin') return true
    
    // Check if user has access to module
    return hasModuleAccess(moduleId)
  }

  const getAccessibleModules = (): Module[] => {
    if (!user) return []
    
    // Super admin gets all modules
    if (user.role === 'super_admin') {
      return [
        { id: 'hr_module', name: 'HR Management', description: 'Human resource management', price: 0, features: ['Employee Management', 'Payroll', 'Attendance'], isActive: true, category: 'hr' },
        { id: 'finance_module', name: 'Finance', description: 'Financial management', price: 0, features: ['Accounting', 'Invoicing', 'Budgeting'], isActive: true, category: 'finance' },
        { id: 'inventory_module', name: 'Inventory', description: 'Inventory management', price: 0, features: ['Stock Management', 'Warehouse', 'Procurement'], isActive: true, category: 'inventory' },
        { id: 'project_module', name: 'Project Management', description: 'Project oversight', price: 0, features: ['Task Management', 'Timeline', 'Resources'], isActive: true, category: 'project' },
        { id: 'analytics_module', name: 'Analytics', description: 'Business analytics', price: 0, features: ['Reports', 'Dashboards', 'Insights'], isActive: true, category: 'analytics' }
      ]
    }
    
    // Return user's accessible modules
    return user.modules
  }

  const getManageableRoles = (): UserRole[] => {
    if (!user) return []
    
    const userLevel = ROLE_HIERARCHY[user.role]
    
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
