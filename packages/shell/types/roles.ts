import { Settings, User, Users, Info, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Info as InfoIcon } from 'lucide-react'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  tenantId: string
  permissions: Permission[]
  modules: Module[]
  isActive: boolean
  createdAt: string
  lastLogin?: string
}

export interface Tenant {
  id: string
  name: string
  domain: string
  status: 'active' | 'inactive' | 'suspended'
  modules: Module[]
  users: User[]
  storage: number
  billing: BillingInfo
  settings: TenantSettings
  createdAt: string
}

export interface Module {
  id: string
  name: string
  description: string
  price: number
  features: string[]
  isActive: boolean
  category: ModuleCategory
}

export interface Permission {
  id: string
  name: string
  description: string
  module: string
  action: string
  resource: string
}

export interface BillingInfo {
  plan: string
  price: number
  billingCycle: 'monthly' | 'yearly'
  nextBilling: string
  status: 'active' | 'past_due' | 'cancelled'
}

export interface TenantSettings {
  branding: BrandingSettings
  features: FeatureSettings
  security: SecuritySettings
}

export interface BrandingSettings {
  logo: string
  primaryColor: string
  secondaryColor: string
  companyName: string
  domain: string
}

export interface FeatureSettings {
  allowUserRegistration: boolean
  allowPasswordReset: boolean
  requireTwoFactor: boolean
  sessionTimeout: number
}

export interface SecuritySettings {
  passwordPolicy: PasswordPolicy
  ipWhitelist: string[]
  allowedDomains: string[]
}

export interface PasswordPolicy {
  minLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumbers: boolean
  requireSymbols: boolean
  maxAge: number
}

export type UserRole = 
  | 'super_admin' 
  | 'tenant_admin' 
  | 'sub_admin' 
  | 'hr_manager' 
  | 'manager' 
  | 'employee'

export type ModuleCategory = 
  | 'hr' 
  | 'finance' 
  | 'inventory' 
  | 'project' 
  | 'analytics' 
  | 'communication' 
  | 'security'

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  super_admin: 6,
  tenant_admin: 5,
  sub_admin: 4,
  hr_manager: 3,
  manager: 2,
  employee: 1
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    { id: 'super_admin_all', name: 'All Access', description: 'Full system access', module: 'all', action: 'all', resource: 'all' }
  ],
  tenant_admin: [
    { id: 'tenant_manage_users', name: 'Manage Users', description: 'Create and manage users', module: 'user_management', action: 'crud', resource: 'users' },
    { id: 'tenant_manage_modules', name: 'Manage Modules', description: 'Configure purchased modules', module: 'module_management', action: 'configure', resource: 'modules' },
    { id: 'tenant_analytics', name: 'Analytics', description: 'View company analytics', module: 'analytics', action: 'read', resource: 'analytics' },
    { id: 'tenant_billing', name: 'Billing', description: 'View billing information', module: 'billing', action: 'read', resource: 'billing' }
  ],
  sub_admin: [
    { id: 'sub_manage_team', name: 'Manage Team', description: 'Manage assigned team members', module: 'team_management', action: 'crud', resource: 'team' },
    { id: 'sub_view_reports', name: 'View Reports', description: 'View team reports', module: 'reporting', action: 'read', resource: 'reports' }
  ],
  hr_manager: [
    { id: 'hr_manage_employees', name: 'Manage Employees', description: 'Manage employee data', module: 'hr', action: 'crud', resource: 'employees' },
    { id: 'hr_payroll', name: 'Payroll', description: 'Manage payroll', module: 'payroll', action: 'crud', resource: 'payroll' },
    { id: 'hr_attendance', name: 'Attendance', description: 'Manage attendance', module: 'attendance', action: 'crud', resource: 'attendance' }
  ],
  manager: [
    { id: 'manager_team_view', name: 'View Team', description: 'View team information', module: 'team', action: 'read', resource: 'team' },
    { id: 'manager_reports', name: 'View Reports', description: 'View team reports', module: 'reporting', action: 'read', resource: 'reports' }
  ],
  employee: [
    { id: 'employee_profile', name: 'Profile', description: 'Manage own profile', module: 'profile', action: 'update', resource: 'own_profile' },
    { id: 'employee_attendance', name: 'Attendance', description: 'View own attendance', module: 'attendance', action: 'read', resource: 'own_attendance' }
  ]
}

export const MODULE_ACCESS: Record<UserRole, Module[]> = {
  super_admin: [], // All modules
  tenant_admin: [], // Modules purchased by tenant
  sub_admin: [], // Modules assigned by tenant admin
  hr_manager: [
    { id: 'hr_module', name: 'HR Management', description: 'Human resource management', price: 0, features: ['Employee Management', 'Payroll', 'Attendance'], isActive: true, category: 'hr' },
    { id: 'attendance_module', name: 'Attendance', description: 'Time tracking and attendance', price: 0, features: ['Time Tracking', 'Leave Management'], isActive: true, category: 'hr' }
  ],
  manager: [
    { id: 'team_module', name: 'Team Management', description: 'Team oversight and management', price: 0, features: ['Team Dashboard', 'Performance Tracking'], isActive: true, category: 'project' }
  ],
  employee: [
    { id: 'profile_module', name: 'Profile', description: 'Personal profile management', price: 0, features: ['Profile Update', 'Personal Info'], isActive: true, category: 'hr' }
  ]
}
