/**
 * Mock Authentication Utility
 * Allows quick login for development and demo purposes
 */

import { authService, User } from './auth-service'

export interface MockUser {
  id: string
  email: string
  name: string
  role: string
  permissions?: string[]
  tenantId?: string
  avatar?: string
}

export const MOCK_USERS: Record<string, MockUser> = {
  'super-admin': {
    id: '1',
    email: 'superadmin@etelios.com',
    name: 'Super Admin',
    role: 'super-admin',
    permissions: ['*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'admin': {
    id: '2',
    email: 'admin@etelios.com',
    name: 'Tenant Admin',
    role: 'admin',
    permissions: ['*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'hr-head': {
    id: '3',
    email: 'hrhead@etelios.com',
    name: 'HR Head',
    role: 'hr-head',
    permissions: ['hr:*', 'employee:*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'hr-manager': {
    id: '4',
    email: 'hrmanager@etelios.com',
    name: 'HR Manager',
    role: 'hr-manager',
    permissions: ['hr:read', 'employee:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'hr': {
    id: '5',
    email: 'hr@etelios.com',
    name: 'HR Staff',
    role: 'hr',
    permissions: ['hr:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'finance-head': {
    id: '6',
    email: 'financehead@etelios.com',
    name: 'Finance Head',
    role: 'finance-head',
    permissions: ['finance:*', 'accounting:*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'finance-manager': {
    id: '7',
    email: 'financemanager@etelios.com',
    name: 'Finance Manager',
    role: 'finance-manager',
    permissions: ['finance:read', 'accounting:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'finance': {
    id: '8',
    email: 'finance@etelios.com',
    name: 'Finance Staff',
    role: 'finance',
    permissions: ['finance:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'sales-manager': {
    id: '9',
    email: 'salesmanager@etelios.com',
    name: 'Sales Manager',
    role: 'sales-manager',
    permissions: ['sales:*', 'pos:*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'sales': {
    id: '10',
    email: 'sales@etelios.com',
    name: 'Sales Staff',
    role: 'sales',
    permissions: ['sales:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'store-manager': {
    id: '11',
    email: 'storemanager@etelios.com',
    name: 'Store Manager',
    role: 'store-manager',
    permissions: ['store:*', 'inventory:*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'store': {
    id: '12',
    email: 'store@etelios.com',
    name: 'Store Staff',
    role: 'store',
    permissions: ['store:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'inventory-head': {
    id: '13',
    email: 'inventoryhead@etelios.com',
    name: 'Inventory Head',
    role: 'inventory-head',
    permissions: ['inventory:*', 'warehouse:*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'manager': {
    id: '14',
    email: 'manager@etelios.com',
    name: 'Department Manager',
    role: 'manager',
    permissions: ['team:read', 'project:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'employee': {
    id: '15',
    email: 'employee@etelios.com',
    name: 'Employee',
    role: 'employee',
    permissions: ['self:read'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'moc': {
    id: '16',
    email: 'moc@etelios.com',
    name: 'Module Owner',
    role: 'moc',
    permissions: ['*'],
    tenantId: 'tenant-1',
    avatar: undefined
  },
  'module-owner': {
    id: '17',
    email: 'moduleowner@etelios.com',
    name: 'Module Owner',
    role: 'moc',
    permissions: ['*'],
    tenantId: 'tenant-1',
    avatar: undefined
  }
}

/**
 * Mock login function
 * Sets a mock user in localStorage without API calls
 */
export function mockLogin(role: string): void {
  // Handle role variations
  let normalizedRole = role === 'super_admin' ? 'super-admin' : role
  // Normalize MOC role variations
  if (normalizedRole === 'module-owner' || normalizedRole === 'module_owner' || normalizedRole === 'ModuleOwner' || normalizedRole === 'MOC') {
    normalizedRole = 'moc'
  }
  
  const mockUser = MOCK_USERS[normalizedRole] || MOCK_USERS['moc']
  if (!mockUser) {
    console.error(`Mock user for role "${normalizedRole}" not found. Available roles:`, Object.keys(MOCK_USERS))
    return
  }

  // Create mock tokens
  const mockAccessToken = `mock_access_token_${normalizedRole}_${Date.now()}`
  const mockRefreshToken = `mock_refresh_token_${normalizedRole}_${Date.now()}`

  // Store tokens
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('access_token', mockAccessToken)
      localStorage.setItem('refresh_token', mockRefreshToken)
      localStorage.setItem('user_data', JSON.stringify(mockUser))
      
      console.log('Stored in localStorage:', {
        access_token: mockAccessToken,
        user_data: mockUser
      })
      
      // Also set cookies for middleware compatibility
      document.cookie = `access_token=${mockAccessToken}; path=/; max-age=86400; SameSite=lax`
      document.cookie = `refresh_token=${mockRefreshToken}; path=/; max-age=86400; SameSite=lax`
    } catch (error) {
      console.error('Error storing mock auth data:', error)
    }
  }

  // Trigger a custom event to notify auth state change
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('auth:mock-login', { detail: mockUser }))
  }

  console.log(`✅ Mock login successful as ${mockUser.name} (${mockUser.role})`)
}

/**
 * Get role from dashboard path
 */
export function getRoleFromPath(path: string): string | null {
  const pathMap: Record<string, string> = {
    '/dashboard/superadmin': 'super-admin',
    '/dashboard/admin': 'admin',
    '/dashboard/hr-head': 'hr-head',
    '/dashboard/hr-manager': 'hr-manager',
    '/dashboard/hr': 'hr',
    '/dashboard/finance-head': 'finance-head',
    '/dashboard/finance-manager': 'finance-manager',
    '/dashboard/finance': 'finance',
    '/dashboard/sales-manager': 'sales-manager',
    '/dashboard/sales-staff': 'sales',
    '/dashboard/store-manager': 'store-manager',
    '/dashboard/store-staff': 'store',
    '/dashboard/inventory-head': 'inventory-head',
    '/dashboard/manager': 'manager',
    '/dashboard/employee': 'employee',
    '/dashboard/finance-staff': 'finance',
    '/dashboard/hr-staff': 'hr'
  }

  return pathMap[path] || null
}

