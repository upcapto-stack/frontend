'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { deleteShellAdminModuleAssign, postShellAdminModuleAssign } from '../core/api/shellAdminModulesAssignMutationsApi'
import {
  deleteShellAdminTenant,
  postShellAdminTenant,
  putShellAdminTenant,
} from '../core/api/shellAdminTenantsMutationsApi'
import { fetchShellAdminTenantsList } from '../core/api/shellAdminTenantsReadsApi'
import { shellQueryKeys } from '../core/api/queryKeys'
import { deleteShellUser, postShellUser, putShellUser } from '../core/api/shellUsersMutationsApi'
import { QUERY_STALE_TIME_MS } from '../constants/queryDefaults'
import type { Module, Tenant, User } from '../types/roles'

interface TenantManagementState {
  tenants: Tenant[]
  currentTenant: Tenant | null
  loading: boolean
  createTenant: (tenantData: Partial<Tenant>) => Promise<void>
  updateTenant: (tenantId: string, updates: Partial<Tenant>) => Promise<void>
  deleteTenant: (tenantId: string) => Promise<void>
  assignModule: (tenantId: string, module: Module) => Promise<void>
  removeModule: (tenantId: string, moduleId: string) => Promise<void>
  createUser: (tenantId: string, userData: Partial<User>) => Promise<void>
  updateUser: (userId: string, updates: Partial<User>) => Promise<void>
  deleteUser: (userId: string) => Promise<void>
  getTenantUsers: (tenantId: string) => User[]
  getTenantModules: (tenantId: string) => Module[]
}

export function useTenantManagement(): TenantManagementState {
  const qc = useQueryClient()
  const [currentTenant] = useState<Tenant | null>(null)

  const tenantsQuery = useQuery({
    queryKey: shellQueryKeys.adminTenantsList(),
    queryFn: fetchShellAdminTenantsList,
    staleTime: QUERY_STALE_TIME_MS,
  })

  const tenants = tenantsQuery.data ?? []
  const loading = tenantsQuery.isPending

  const invalidateTenants = useCallback(() => {
    void qc.invalidateQueries({ queryKey: shellQueryKeys.adminTenantsList() })
  }, [qc])

  const createTenantMutation = useMutation({
    mutationFn: postShellAdminTenant,
    onSettled: () => invalidateTenants(),
  })

  const updateTenantMutation = useMutation({
    mutationFn: ({ tenantId, updates }: { tenantId: string; updates: Partial<Tenant> }) =>
      putShellAdminTenant(tenantId, updates),
    onSettled: () => invalidateTenants(),
  })

  const deleteTenantMutation = useMutation({
    mutationFn: deleteShellAdminTenant,
    onSettled: () => invalidateTenants(),
  })

  const assignModuleMutation = useMutation({
    mutationFn: ({ tenantId, module }: { tenantId: string; module: Module }) =>
      postShellAdminModuleAssign({ tenantId, moduleId: module.id, module }),
    onSettled: () => invalidateTenants(),
  })

  const removeModuleMutation = useMutation({
    mutationFn: ({ tenantId, moduleId }: { tenantId: string; moduleId: string }) =>
      deleteShellAdminModuleAssign(tenantId, moduleId),
    onSettled: () => invalidateTenants(),
  })

  const createUserMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) => postShellUser(payload),
    onSettled: () => invalidateTenants(),
  })

  const updateUserMutation = useMutation({
    mutationFn: (payload: Record<string, unknown> & { id: string }) => putShellUser(payload),
    onSettled: () => invalidateTenants(),
  })

  const deleteUserMutation = useMutation({
    mutationFn: deleteShellUser,
    onSettled: () => invalidateTenants(),
  })

  const createTenant = async (tenantData: Partial<Tenant>): Promise<void> => {
    await createTenantMutation.mutateAsync(tenantData)
  }

  const updateTenant = async (tenantId: string, updates: Partial<Tenant>): Promise<void> => {
    await updateTenantMutation.mutateAsync({ tenantId, updates })
  }

  const deleteTenant = async (tenantId: string): Promise<void> => {
    await deleteTenantMutation.mutateAsync(tenantId)
  }

  const assignModule = async (tenantId: string, module: Module): Promise<void> => {
    await assignModuleMutation.mutateAsync({ tenantId, module })
  }

  const removeModule = async (tenantId: string, moduleId: string): Promise<void> => {
    await removeModuleMutation.mutateAsync({ tenantId, moduleId })
  }

  const createUser = async (tenantId: string, userData: Partial<User>): Promise<void> => {
    const moduleIds = (userData.modules || []).map((m) => (typeof m === 'string' ? m : m.id))
    const userPayload: Record<string, unknown> = {
      name: userData.name,
      firstName: userData.name?.split(' ')[0] || '',
      lastName: userData.name?.split(' ').slice(1).join(' ') || '',
      email: userData.email || '',
      role: userData.role || 'employee',
      tenantId,
      modules: moduleIds,
      permissions: userData.permissions || [],
      isActive: userData.isActive !== undefined ? userData.isActive : true,
    }
    await createUserMutation.mutateAsync(userPayload)
  }

  const updateUser = async (userId: string, updates: Partial<User>): Promise<void> => {
    const moduleIds = (updates.modules || []).map((m) => (typeof m === 'string' ? m : m.id))
    const updatePayload: Record<string, unknown> & { id: string } = {
      id: userId,
      name: updates.name,
      email: updates.email,
      role: updates.role,
      firstName: updates.name?.split(' ')[0] || undefined,
      lastName: updates.name?.split(' ').slice(1).join(' ') || undefined,
      modules: moduleIds,
      permissions: updates.permissions || [],
      isActive: updates.isActive,
    }
    await updateUserMutation.mutateAsync(updatePayload)
  }

  const deleteUser = async (userId: string): Promise<void> => {
    await deleteUserMutation.mutateAsync(userId)
  }

  const getTenantUsers = (tenantId: string): User[] => {
    const tenant = tenants.find((t) => t.id === tenantId)
    return tenant ? tenant.users : []
  }

  const getTenantModules = (tenantId: string): Module[] => {
    const tenant = tenants.find((t) => t.id === tenantId)
    return tenant ? tenant.modules : []
  }

  return {
    tenants,
    currentTenant,
    loading,
    createTenant,
    updateTenant,
    deleteTenant,
    assignModule,
    removeModule,
    createUser,
    updateUser,
    deleteUser,
    getTenantUsers,
    getTenantModules,
  }
}
