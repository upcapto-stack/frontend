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
