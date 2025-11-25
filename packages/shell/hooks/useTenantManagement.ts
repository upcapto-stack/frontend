'use client'

import { useState, useEffect } from 'react'
import { Tenant, User, Module, BillingInfo, TenantSettings } from '../types/roles'
import { Settings, User, Users, Info, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Info as InfoIcon } from 'lucide-react'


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
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTenants = async () => {
      try {
        setLoading(true)
        // Fetch tenants from backend API
        const response = await fetch('/api/admin/tenants', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(typeof window !== 'undefined' && {
              'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          const tenantsList = data.data || data.tenants || data || []
          setTenants(Array.isArray(tenantsList) ? tenantsList : [])
        } else {
          console.error('Failed to fetch tenants from API')
          setTenants([])
        }
      } catch (error) {
        console.error('Error loading tenants from API:', error)
        setTenants([])
      } finally {
        setLoading(false)
      }
    }

    loadTenants()
  }, [])

  const createTenant = async (tenantData: Partial<Tenant>): Promise<void> => {
    const newTenant: Tenant = {
      id: `tenant-${Date.now()}`,
      name: tenantData.name || 'New Tenant',
      domain: tenantData.domain || 'newtenant.etelios.com',
      status: 'active',
      modules: [],
      users: [],
      storage: 10,
      billing: {
        plan: 'Basic',
        price: 0,
        billingCycle: 'monthly',
        nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      settings: {
        branding: {
          logo: '/logos/default-logo.png',
          primaryColor: '#3B82F6',
          secondaryColor: '#1E40AF',
          companyName: tenantData.name || 'New Tenant',
          domain: tenantData.domain || 'newtenant.etelios.com'
        },
        features: {
          allowUserRegistration: true,
          allowPasswordReset: true,
          requireTwoFactor: false,
          sessionTimeout: 30
        },
        security: {
          passwordPolicy: {
            minLength: 8,
            requireUppercase: true,
            requireLowercase: true,
            requireNumbers: true,
            requireSymbols: false,
            maxAge: 90
          },
          ipWhitelist: [],
          allowedDomains: []
        }
      },
      createdAt: new Date().toISOString(),
      ...tenantData
    }

    // Create tenant via API
    const response = await fetch('/api/admin/tenants', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof window !== 'undefined' && {
          'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
        })
      },
      credentials: 'include',
      body: JSON.stringify(tenantData)
    })

    if (response.ok) {
      const data = await response.json()
      const createdTenant = data.data || data
      setTenants([...tenants, createdTenant])
    } else {
      throw new Error('Failed to create tenant')
    }
  }

  const updateTenant = async (tenantId: string, updates: Partial<Tenant>): Promise<void> => {
    // Update tenant via API
    const response = await fetch(`/api/admin/tenants/${tenantId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof window !== 'undefined' && {
          'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
        })
      },
      credentials: 'include',
      body: JSON.stringify(updates)
    })

    if (response.ok) {
      const data = await response.json()
      const updatedTenant = data.data || data
      const updatedTenants = tenants.map(tenant => 
        tenant.id === tenantId ? updatedTenant : tenant
      )
      setTenants(updatedTenants)
    } else {
      throw new Error('Failed to update tenant')
    }
  }

  const deleteTenant = async (tenantId: string): Promise<void> => {
    // Delete tenant via API
    const response = await fetch(`/api/admin/tenants/${tenantId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof window !== 'undefined' && {
          'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
        })
      },
      credentials: 'include'
    })

    if (response.ok) {
      const updatedTenants = tenants.filter(tenant => tenant.id !== tenantId)
      setTenants(updatedTenants)
    } else {
      throw new Error('Failed to delete tenant')
    }
  }

  const assignModule = async (tenantId: string, module: Module): Promise<void> => {
    try {
      // Try to assign module via backend API
      const response = await fetch(`/api/admin/modules/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tenantId,
          moduleId: module.id,
          module
        })
      })

      if (response.ok) {
        const result = await response.json()
        // Update local state
        const updatedTenants = tenants.map(tenant => {
          if (tenant.id === tenantId) {
            const existingModule = tenant.modules.find(m => m.id === module.id)
            if (!existingModule) {
              return { ...tenant, modules: [...tenant.modules, module] }
            }
          }
          return tenant
        })
        setTenants(updatedTenants)
      } else {
        throw new Error('Failed to assign module')
      }
    } catch (error) {
      console.error('Error assigning module:', error)
      throw error
    }
  }

  const removeModule = async (tenantId: string, moduleId: string): Promise<void> => {
    try {
      // Try to remove module via backend API
      const response = await fetch(`/api/admin/modules/assign?tenantId=${tenantId}&moduleId=${moduleId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      if (response.ok) {
        // Update local state
        const updatedTenants = tenants.map(tenant => {
          if (tenant.id === tenantId) {
            return { ...tenant, modules: tenant.modules.filter(m => m.id !== moduleId) }
          }
          return tenant
        })
        setTenants(updatedTenants)
      } else {
        throw new Error('Failed to remove module')
      }
    } catch (error) {
      console.error('Error removing module:', error)
      throw error
    }
  }

  const createUser = async (tenantId: string, userData: Partial<User>): Promise<void> => {
    try {
      // Prepare user data for backend
      const userPayload = {
        firstName: userData.name?.split(' ')[0] || '',
        lastName: userData.name?.split(' ').slice(1).join(' ') || '',
        email: userData.email || '',
        role: userData.role || 'employee',
        tenantId,
        modules: userData.modules || [],
        permissions: userData.permissions || [],
        isActive: userData.isActive !== undefined ? userData.isActive : true
      }

      // Try to create user via backend API
      const response = await fetch(`/api/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userPayload)
      })

      if (response.ok) {
        const result = await response.json()
        const createdUser = result.data || result
        
        // Update local state
        const newUser: User = {
          id: createdUser.id || `user-${Date.now()}`,
          email: userData.email || '',
          name: userData.name || 'New User',
          role: userData.role || 'employee',
          tenantId,
          permissions: userData.permissions || [],
          modules: userData.modules || [],
          isActive: userData.isActive !== undefined ? userData.isActive : true,
          createdAt: new Date().toISOString(),
          ...createdUser
        }

        const updatedTenants = tenants.map(tenant => {
          if (tenant.id === tenantId) {
            return { ...tenant, users: [...tenant.users, newUser] }
          }
          return tenant
        })
        setTenants(updatedTenants)
      } else {
        throw new Error('Failed to create user')
      }
    } catch (error) {
      console.error('Error creating user:', error)
      throw error
    }
  }

  const updateUser = async (userId: string, updates: Partial<User>): Promise<void> => {
    try {
      // Prepare update data for backend
      const updatePayload = {
        ...updates,
        firstName: updates.name?.split(' ')[0] || undefined,
        lastName: updates.name?.split(' ').slice(1).join(' ') || undefined,
        modules: updates.modules || [],
        permissions: updates.permissions || []
      }

      // Try to update user via backend API
      const response = await fetch(`/api/users`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: userId,
          ...updatePayload
        })
      })

      if (response.ok) {
        const result = await response.json()
        // Update local state
        const updatedTenants = tenants.map(tenant => ({
          ...tenant,
          users: tenant.users.map(user => 
            user.id === userId ? { ...user, ...updates, ...(result.data || {}) } : user
          )
        }))
        setTenants(updatedTenants)
      } else {
        throw new Error('Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      throw error
    }
  }

  const deleteUser = async (userId: string): Promise<void> => {
    // Delete user via API
    const response = await fetch(`/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(typeof window !== 'undefined' && {
          'Authorization': `Bearer ${localStorage.getItem('auth-token') || localStorage.getItem('access_token') || ''}`
        })
      },
      credentials: 'include'
    })

    if (response.ok) {
      const updatedTenants = tenants.map(tenant => ({
        ...tenant,
        users: tenant.users.filter(user => user.id !== userId)
      }))
      setTenants(updatedTenants)
    } else {
      throw new Error('Failed to delete user')
    }
  }

  const getTenantUsers = (tenantId: string): User[] => {
    const tenant = tenants.find(t => t.id === tenantId)
    return tenant ? tenant.users : []
  }

  const getTenantModules = (tenantId: string): Module[] => {
    const tenant = tenants.find(t => t.id === tenantId)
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
    getTenantModules
  }
}
