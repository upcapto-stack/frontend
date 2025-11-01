'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Shield, Users, Building2, DollarSign, Package, ShoppingCart, Settings, Save, Check, X } from 'lucide-react'

interface Permission {
  id: string
  name: string
  description: string
  category: string
  checked: boolean
}

interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
}

export default function RolesPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState('admin')
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)

  const roles = [
    { id: 'admin', name: 'Admin', description: 'Full system access with all permissions' },
    { id: 'hr', name: 'HR', description: 'Human resources management access' },
    { id: 'manager', name: 'Manager', description: 'Store and team management access' },
    { id: 'employee', name: 'Employee', description: 'Basic employee access' }
  ]

  useEffect(() => {
    const demoPermissions: Permission[] = [
      // User Management
      { id: 'create_users', name: 'Create Users', description: 'Add new users to the system', category: 'user_management', checked: true },
      { id: 'edit_users', name: 'Edit Users', description: 'Modify existing user information', category: 'user_management', checked: true },
      { id: 'delete_users', name: 'Delete Users', description: 'Remove users from the system', category: 'user_management', checked: true },
      { id: 'view_users', name: 'View Users', description: 'Access user information', category: 'user_management', checked: true },
      { id: 'assign_roles', name: 'Assign Roles', description: 'Change user roles and permissions', category: 'user_management', checked: true },
      { id: 'reset_passwords', name: 'Reset Passwords', description: 'Reset user passwords', category: 'user_management', checked: true },
      { id: 'deactivate_users', name: 'Deactivate Users', description: 'Disable user accounts', category: 'user_management', checked: true },

      // HR Management
      { id: 'manage_employees', name: 'Manage Employees', description: 'Full employee lifecycle management', category: 'hr_management', checked: true },
      { id: 'view_payroll', name: 'View Payroll', description: 'Access payroll information', category: 'hr_management', checked: true },
      { id: 'process_transfers', name: 'Process Transfers', description: 'Handle employee transfers', category: 'hr_management', checked: true },
      { id: 'hr_reports', name: 'HR Reports', description: 'Generate HR analytics and reports', category: 'hr_management', checked: true },
      { id: 'attendance_management', name: 'Attendance Management', description: 'Track and manage attendance', category: 'hr_management', checked: true },
      { id: 'leave_management', name: 'Leave Management', description: 'Handle leave requests and approvals', category: 'hr_management', checked: true },
      { id: 'performance_reviews', name: 'Performance Reviews', description: 'Conduct and manage performance reviews', category: 'hr_management', checked: true },

      // Financial Management
      { id: 'view_financial_reports', name: 'View Financial Reports', description: 'Access financial analytics', category: 'financial_management', checked: true },
      { id: 'process_payments', name: 'Process Payments', description: 'Handle payment transactions', category: 'financial_management', checked: true },
      { id: 'manage_budgets', name: 'Manage Budgets', description: 'Create and manage budgets', category: 'financial_management', checked: true },
      { id: 'gst_management', name: 'GST Management', description: 'Handle GST calculations and reports', category: 'financial_management', checked: true },
      { id: 'tax_reports', name: 'Tax Reports', description: 'Generate tax-related reports', category: 'financial_management', checked: true },
      { id: 'financial_analytics', name: 'Financial Analytics', description: 'Access advanced financial analytics', category: 'financial_management', checked: true },

      // Inventory Management
      { id: 'manage_products', name: 'Manage Products', description: 'Add, edit, and remove products', category: 'inventory_management', checked: true },
      { id: 'stock_management', name: 'Stock Management', description: 'Track and manage inventory levels', category: 'inventory_management', checked: true },
      { id: 'purchase_orders', name: 'Purchase Orders', description: 'Create and manage purchase orders', category: 'inventory_management', checked: true },
      { id: 'asset_management', name: 'Asset Management', description: 'Track company assets', category: 'inventory_management', checked: true },
      { id: 'inventory_reports', name: 'Inventory Reports', description: 'Generate inventory analytics', category: 'inventory_management', checked: true },
      { id: 'supplier_management', name: 'Supplier Management', description: 'Manage supplier relationships', category: 'inventory_management', checked: true },

      // Sales Management
      { id: 'pos_operations', name: 'POS Operations', description: 'Handle point of sale transactions', category: 'sales_management', checked: true },
      { id: 'sales_reports', name: 'Sales Reports', description: 'Generate sales analytics', category: 'sales_management', checked: true },
      { id: 'customer_management', name: 'Customer Management', description: 'Manage customer information', category: 'sales_management', checked: true },
      { id: 'prescription_management', name: 'Prescription Management', description: 'Handle prescription workflows', category: 'sales_management', checked: true },
      { id: 'sales_analytics', name: 'Sales Analytics', description: 'Access sales performance data', category: 'sales_management', checked: true },
      { id: 'discount_management', name: 'Discount Management', description: 'Create and manage discounts', category: 'sales_management', checked: true },

      // System Administration
      { id: 'system_settings', name: 'System Settings', description: 'Configure system parameters', category: 'system_administration', checked: true },
      { id: 'user_management', name: 'User Management', description: 'Manage system users', category: 'system_administration', checked: true },
      { id: 'security_settings', name: 'Security Settings', description: 'Configure security policies', category: 'system_administration', checked: true },
      { id: 'backup_recovery', name: 'Backup & Recovery', description: 'Handle system backups', category: 'system_administration', checked: true },
      { id: 'system_monitoring', name: 'System Monitoring', description: 'Monitor system performance', category: 'system_administration', checked: true },
      { id: 'audit_logs', name: 'Audit Logs', description: 'Access system audit trails', category: 'system_administration', checked: true }
    ]

    setTimeout(() => {
      setPermissions(demoPermissions)
      setLoading(false)
    }, 1000)
  }, [])

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.id === permissionId 
          ? { ...permission, checked }
          : permission
      )
    )
  }

  const handleCategoryToggle = (category: string, checked: boolean) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.category === category 
          ? { ...permission, checked }
          : permission
      )
    )
  }

  const getCategoryPermissions = (category: string) => {
    return permissions.filter(p => p.category === category)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'user_management': return Users
      case 'hr_management': return Users
      case 'financial_management': return DollarSign
      case 'inventory_management': return Package
      case 'sales_management': return ShoppingCart
      case 'system_administration': return Settings
      default: return Shield
    }
  }

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'user_management': return 'USER MANAGEMENT'
      case 'hr_management': return 'HR MANAGEMENT'
      case 'financial_management': return 'FINANCIAL MANAGEMENT'
      case 'inventory_management': return 'INVENTORY MANAGEMENT'
      case 'sales_management': return 'SALES MANAGEMENT'
      case 'system_administration': return 'SYSTEM ADMINISTRATION'
      default: return category.toUpperCase()
    }
  }

  const categories = ['user_management', 'hr_management', 'financial_management', 'inventory_management', 'sales_management', 'system_administration']

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading Roles...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Container */}
          <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
            
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Shield className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">🔐 ROLE & PERMISSION MANAGEMENT</h1>
            </div>

            <div className="p-8">
              {/* Role Selection */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl mb-8">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">ROLE SELECTION</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="role" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Select Role:
                    </Label>
                    <select
                      id="role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full h-12 px-4 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-base"
                    >
                      {roles.map(role => (
                        <option key={role.id} value={role.id}>
                          {role.name} ▼
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Role Description: {roles.find(r => r.id === selectedRole)?.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Permissions Matrix */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-8">PERMISSIONS MATRIX</h2>
                
                <div className="space-y-8">
                  {categories.map(category => {
                    const categoryPermissions = getCategoryPermissions(category)
                    const allChecked = categoryPermissions.every(p => p.checked)
                    const someChecked = categoryPermissions.some(p => p.checked)
                    const Icon = getCategoryIcon(category)
                    
                    return (
                      <div key={category} className="border border-slate-200 dark:border-slate-600 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {getCategoryTitle(category)}
                            </h3>
                          </div>
                          <Checkbox
                            checked={allChecked}
                            ref={(el) => {
                              if (el) el.indeterminate = someChecked && !allChecked
                            }}
                            onCheckedChange={(checked) => handleCategoryToggle(category, checked as boolean)}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {categoryPermissions.map(permission => (
                            <div key={permission.id} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                              <Checkbox
                                checked={permission.checked}
                                onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                              />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-slate-900 dark:text-white">
                                  {permission.name}
                                </p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {permission.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                <div className="mt-8 flex justify-center">
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Shield, Users, Building2, DollarSign, Package, ShoppingCart, Settings, Save, Check, X } from 'lucide-react'

interface Permission {
  id: string
  name: string
  description: string
  category: string
  checked: boolean
}

interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
}

export default function RolesPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState('admin')
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)

  const roles = [
    { id: 'admin', name: 'Admin', description: 'Full system access with all permissions' },
    { id: 'hr', name: 'HR', description: 'Human resources management access' },
    { id: 'manager', name: 'Manager', description: 'Store and team management access' },
    { id: 'employee', name: 'Employee', description: 'Basic employee access' }
  ]

  useEffect(() => {
    const demoPermissions: Permission[] = [
      // User Management
      { id: 'create_users', name: 'Create Users', description: 'Add new users to the system', category: 'user_management', checked: true },
      { id: 'edit_users', name: 'Edit Users', description: 'Modify existing user information', category: 'user_management', checked: true },
      { id: 'delete_users', name: 'Delete Users', description: 'Remove users from the system', category: 'user_management', checked: true },
      { id: 'view_users', name: 'View Users', description: 'Access user information', category: 'user_management', checked: true },
      { id: 'assign_roles', name: 'Assign Roles', description: 'Change user roles and permissions', category: 'user_management', checked: true },
      { id: 'reset_passwords', name: 'Reset Passwords', description: 'Reset user passwords', category: 'user_management', checked: true },
      { id: 'deactivate_users', name: 'Deactivate Users', description: 'Disable user accounts', category: 'user_management', checked: true },

      // HR Management
      { id: 'manage_employees', name: 'Manage Employees', description: 'Full employee lifecycle management', category: 'hr_management', checked: true },
      { id: 'view_payroll', name: 'View Payroll', description: 'Access payroll information', category: 'hr_management', checked: true },
      { id: 'process_transfers', name: 'Process Transfers', description: 'Handle employee transfers', category: 'hr_management', checked: true },
      { id: 'hr_reports', name: 'HR Reports', description: 'Generate HR analytics and reports', category: 'hr_management', checked: true },
      { id: 'attendance_management', name: 'Attendance Management', description: 'Track and manage attendance', category: 'hr_management', checked: true },
      { id: 'leave_management', name: 'Leave Management', description: 'Handle leave requests and approvals', category: 'hr_management', checked: true },
      { id: 'performance_reviews', name: 'Performance Reviews', description: 'Conduct and manage performance reviews', category: 'hr_management', checked: true },

      // Financial Management
      { id: 'view_financial_reports', name: 'View Financial Reports', description: 'Access financial analytics', category: 'financial_management', checked: true },
      { id: 'process_payments', name: 'Process Payments', description: 'Handle payment transactions', category: 'financial_management', checked: true },
      { id: 'manage_budgets', name: 'Manage Budgets', description: 'Create and manage budgets', category: 'financial_management', checked: true },
      { id: 'gst_management', name: 'GST Management', description: 'Handle GST calculations and reports', category: 'financial_management', checked: true },
      { id: 'tax_reports', name: 'Tax Reports', description: 'Generate tax-related reports', category: 'financial_management', checked: true },
      { id: 'financial_analytics', name: 'Financial Analytics', description: 'Access advanced financial analytics', category: 'financial_management', checked: true },

      // Inventory Management
      { id: 'manage_products', name: 'Manage Products', description: 'Add, edit, and remove products', category: 'inventory_management', checked: true },
      { id: 'stock_management', name: 'Stock Management', description: 'Track and manage inventory levels', category: 'inventory_management', checked: true },
      { id: 'purchase_orders', name: 'Purchase Orders', description: 'Create and manage purchase orders', category: 'inventory_management', checked: true },
      { id: 'asset_management', name: 'Asset Management', description: 'Track company assets', category: 'inventory_management', checked: true },
      { id: 'inventory_reports', name: 'Inventory Reports', description: 'Generate inventory analytics', category: 'inventory_management', checked: true },
      { id: 'supplier_management', name: 'Supplier Management', description: 'Manage supplier relationships', category: 'inventory_management', checked: true },

      // Sales Management
      { id: 'pos_operations', name: 'POS Operations', description: 'Handle point of sale transactions', category: 'sales_management', checked: true },
      { id: 'sales_reports', name: 'Sales Reports', description: 'Generate sales analytics', category: 'sales_management', checked: true },
      { id: 'customer_management', name: 'Customer Management', description: 'Manage customer information', category: 'sales_management', checked: true },
      { id: 'prescription_management', name: 'Prescription Management', description: 'Handle prescription workflows', category: 'sales_management', checked: true },
      { id: 'sales_analytics', name: 'Sales Analytics', description: 'Access sales performance data', category: 'sales_management', checked: true },
      { id: 'discount_management', name: 'Discount Management', description: 'Create and manage discounts', category: 'sales_management', checked: true },

      // System Administration
      { id: 'system_settings', name: 'System Settings', description: 'Configure system parameters', category: 'system_administration', checked: true },
      { id: 'user_management', name: 'User Management', description: 'Manage system users', category: 'system_administration', checked: true },
      { id: 'security_settings', name: 'Security Settings', description: 'Configure security policies', category: 'system_administration', checked: true },
      { id: 'backup_recovery', name: 'Backup & Recovery', description: 'Handle system backups', category: 'system_administration', checked: true },
      { id: 'system_monitoring', name: 'System Monitoring', description: 'Monitor system performance', category: 'system_administration', checked: true },
      { id: 'audit_logs', name: 'Audit Logs', description: 'Access system audit trails', category: 'system_administration', checked: true }
    ]

    setTimeout(() => {
      setPermissions(demoPermissions)
      setLoading(false)
    }, 1000)
  }, [])

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.id === permissionId 
          ? { ...permission, checked }
          : permission
      )
    )
  }

  const handleCategoryToggle = (category: string, checked: boolean) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.category === category 
          ? { ...permission, checked }
          : permission
      )
    )
  }

  const getCategoryPermissions = (category: string) => {
    return permissions.filter(p => p.category === category)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'user_management': return Users
      case 'hr_management': return Users
      case 'financial_management': return DollarSign
      case 'inventory_management': return Package
      case 'sales_management': return ShoppingCart
      case 'system_administration': return Settings
      default: return Shield
    }
  }

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'user_management': return 'USER MANAGEMENT'
      case 'hr_management': return 'HR MANAGEMENT'
      case 'financial_management': return 'FINANCIAL MANAGEMENT'
      case 'inventory_management': return 'INVENTORY MANAGEMENT'
      case 'sales_management': return 'SALES MANAGEMENT'
      case 'system_administration': return 'SYSTEM ADMINISTRATION'
      default: return category.toUpperCase()
    }
  }

  const categories = ['user_management', 'hr_management', 'financial_management', 'inventory_management', 'sales_management', 'system_administration']

  if (loading) {
    
  const handleSAVECHANGES = () => {
    console.log('[SAVE CHANGES] clicked');
    // TODO: Implement [SAVE CHANGES] functionality
  };
return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading Roles...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Container */}
          <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
            
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Shield className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">🔐 ROLE & PERMISSION MANAGEMENT</h1>
            </div>

            <div className="p-8">
              {/* Role Selection */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl mb-8">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">ROLE SELECTION</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="role" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Select Role:
                    </Label>
                    <select
                      id="role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full h-12 px-4 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-base"
                    >
                      {roles.map(role => (
                        <option key={role.id} value={role.id}>
                          {role.name} ▼
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Role Description: {roles.find(r => r.id === selectedRole)?.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Permissions Matrix */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-8">PERMISSIONS MATRIX</h2>
                
                <div className="space-y-8">
                  {categories.map(category => {
                    const categoryPermissions = getCategoryPermissions(category)
                    const allChecked = categoryPermissions.every(p => p.checked)
                    const someChecked = categoryPermissions.some(p => p.checked)
                    const Icon = getCategoryIcon(category)
                    
                    return (
                      <div key={category} className="border border-slate-200 dark:border-slate-600 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {getCategoryTitle(category)}
                            </h3>
                          </div>
                          <Checkbox
                            checked={allChecked}
                            ref={(el) => {
                              if (el) el.indeterminate = someChecked && !allChecked
                            }}
                            onCheckedChange={(checked) => handleCategoryToggle(category, checked as boolean)}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {categoryPermissions.map(permission => (
                            <div key={permission.id} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                              <Checkbox
                                checked={permission.checked}
                                onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                              />
                              <div className="flex-1">
                                <p className="text-sm font-medium text-slate-900 dark:text-white">
                                  {permission.name}
                                </p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {permission.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                <div className="mt-8 flex justify-center">
                  <Buttonvariant="gradient" className="h-12 px-8 text-base font-semibold" onClick={handleSAVECHANGES}>
                    [SAVE CHANGES]
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
