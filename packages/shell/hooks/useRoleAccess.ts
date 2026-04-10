'use client'

import { useState, useEffect } from 'react'
import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasPermission as hasEffectiveCode,
  hasWildcard,
} from '@etelios/shared'
import { useAuthStore } from '@etelios/shared/stores'
import type { User } from '@etelios/shared/stores'
import { UserRole, Module, ROLE_HIERARCHY } from '../types/roles'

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
    const strings = coalesceEffectivePermissionStrings(user as { permissions?: unknown })
    const synth = { permissions: strings }
    if (hasWildcard(effectivePermissionSet(synth))) return true
    return hasEffectiveCode(synth, permission)
  }

  const hasModuleAccess = (moduleId: string): boolean => {
    if (!user) return false
    const modules = user.modules || []
    return modules.some((m: { id?: string } | string) => {
      if (typeof m === 'string') return m === moduleId
      return m && typeof m === 'object' && (m.id === moduleId || (m as { id?: string }).id === moduleId)
    })
  }

  const canManageUser = (targetUserRole: UserRole): boolean => {
    if (!user) return false
    const strings = coalesceEffectivePermissionStrings(user as { permissions?: unknown })
    const synth = { permissions: strings }
    if (hasWildcard(effectivePermissionSet(synth))) return true
    if (hasEffectiveCode(synth, 'manage_users')) return true
    if (hasEffectiveCode(synth, 'user_management')) return true
    const userRole = user.role as UserRole
    const userLevel = ROLE_HIERARCHY[userRole]
    const targetLevel = ROLE_HIERARCHY[targetUserRole]
    if (userLevel === undefined || targetLevel === undefined) return false
    return userLevel > targetLevel
  }

  const canAccessModule = (moduleId: string): boolean => {
    if (!user) return false
    return hasModuleAccess(moduleId)
  }

  const getAccessibleModules = (): Module[] => {
    if (!user) return []
    const raw = (user as { modules?: unknown }).modules
    if (Array.isArray(raw) && raw.length > 0) {
      return raw as Module[]
    }
    return []
  }

  const getManageableRoles = (): UserRole[] => {
    if (!user) return []
    const userRole = user.role as UserRole
    const userLevel = ROLE_HIERARCHY[userRole]
    if (userLevel === undefined) return []
    return Object.entries(ROLE_HIERARCHY)
      .filter(([_, level]) => level < userLevel)
      .map(([role]) => role as UserRole)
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
    getManageableRoles,
  }
}
