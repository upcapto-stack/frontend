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
    const loadTenants = () => {
      try {
        const tenantsData = localStorage.getItem('tenants')
        if (tenantsData) {
          const parsedTenants = JSON.parse(tenantsData)
          setTenants(parsedTenants)
        } else {
          // Initialize with sample data
          const sampleTenants: Tenant[] = [
            {
              id: 'tenant-1',
              name: 'Acme Corporation',
              domain: 'acme.etelios.com',
              status: 'active',
              modules: [
                { id: 'hr_module', name: 'HR Management', description: 'Human resource management', price: 50, features: ['Employee Management', 'Payroll', 'Attendance'], isActive: true, category: 'hr' },
                { id: 'finance_module', name: 'Finance', description: 'Financial management', price: 75, features: ['Accounting', 'Invoicing', 'Budgeting'], isActive: true, category: 'finance' }
              ],
              users: [
                { id: 'user-1', email: 'admin@acme.com', name: 'John Admin', role: 'tenant_admin', tenantId: 'tenant-1', permissions: [], modules: [], isActive: true, createdAt: '2024-01-01' },
                { id: 'user-2', email: 'hr@acme.com', name: 'Jane HR', role: 'hr_manager', tenantId: 'tenant-1', permissions: [], modules: [], isActive: true, createdAt: '2024-01-01' }
              ],
              storage: 100,
              billing: {
                plan: 'Professional',
                price: 125,
                billingCycle: 'monthly',
                nextBilling: '2024-02-01',
                status: 'active'
              },
              settings: {
                branding: {
                  logo: '/logos/acme-logo.png',
                  primaryColor: '#3B82F6',
                  secondaryColor: '#1E40AF',
                  companyName: 'Acme Corporation',
                  domain: 'acme.etelios.com'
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
                  allowedDomains: ['acme.com']
                }
              },
              createdAt: '2024-01-01'
            }
          ]
          setTenants(sampleTenants)
          localStorage.setItem('tenants', JSON.stringify(sampleTenants))
        }
      } catch (error) {
        console.error('Error loading tenants:', error)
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

    const updatedTenants = [...tenants, newTenant]
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const updateTenant = async (tenantId: string, updates: Partial<Tenant>): Promise<void> => {
    const updatedTenants = tenants.map(tenant => 
      tenant.id === tenantId ? { ...tenant, ...updates } : tenant
    )
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const deleteTenant = async (tenantId: string): Promise<void> => {
    const updatedTenants = tenants.filter(tenant => tenant.id !== tenantId)
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const assignModule = async (tenantId: string, module: Module): Promise<void> => {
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
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const removeModule = async (tenantId: string, moduleId: string): Promise<void> => {
    const updatedTenants = tenants.map(tenant => {
      if (tenant.id === tenantId) {
        return { ...tenant, modules: tenant.modules.filter(m => m.id !== moduleId) }
      }
      return tenant
    })
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const createUser = async (tenantId: string, userData: Partial<User>): Promise<void> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: userData.email || '',
      name: userData.name || 'New User',
      role: userData.role || 'employee',
      tenantId,
      permissions: [],
      modules: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      ...userData
    }

    const updatedTenants = tenants.map(tenant => {
      if (tenant.id === tenantId) {
        return { ...tenant, users: [...tenant.users, newUser] }
      }
      return tenant
    })
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const updateUser = async (userId: string, updates: Partial<User>): Promise<void> => {
    const updatedTenants = tenants.map(tenant => ({
      ...tenant,
      users: tenant.users.map(user => 
        user.id === userId ? { ...user, ...updates } : user
      )
    }))
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
  }

  const deleteUser = async (userId: string): Promise<void> => {
    const updatedTenants = tenants.map(tenant => ({
      ...tenant,
      users: tenant.users.filter(user => user.id !== userId)
    }))
    setTenants(updatedTenants)
    localStorage.setItem('tenants', JSON.stringify(updatedTenants))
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
