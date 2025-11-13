'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Shield,
  Users,
  DollarSign,
  Package,
  ShoppingCart,
  Settings,
  Save,
  Eye,
  Edit,
  Trash2,
  User,
  X,
  Check} from 'lucide-react'

export default function RolePermissionPage() {
  const [selectedRole, setSelectedRole] = useState('Admin')
  const [permissions, setPermissions] = useState({
    userManagement: {
      createUsers: true,
      editUsers: true,
      deleteUsers: true,
      viewUsers: true,
      assignRoles: true,
      resetPasswords: true,
      deactivateUsers: true
    },
    hrManagement: {
      manageEmployees: true,
      viewPayroll: true,
      processTransfers: true,
      hrReports: true,
      attendanceManagement: true,
      leaveManagement: true,
      performanceReviews: true
    },
    financialManagement: {
      viewFinancialReports: true,
      processPayments: true,
      manageBudgets: true,
      gstManagement: true,
      taxReports: true,
      financialAnalytics: true
    },
    inventoryManagement: {
      manageProducts: true,
      stockManagement: true,
      purchaseOrders: true,
      assetManagement: true,
      inventoryReports: true,
      supplierManagement: true
    },
    salesManagement: {
      posOperations: true,
      salesReports: true,
      customerManagement: true,
      prescriptionManagement: true,
      salesAnalytics: true,
      discountManagement: true
    },
    systemAdministration: {
      systemSettings: true,
      userManagement: true,
      securitySettings: true,
      backupRecovery: true,
      systemMonitoring: true,
      auditLogs: true
    }
  })
  const [isLoading, setIsLoading] = useState(false)

  const roles = [
    { id: 'admin', name: 'Admin', description: 'Full system access with all permissions' },
    { id: 'hr', name: 'HR Manager', description: 'Human resources management and employee oversight' },
    { id: 'manager', name: 'Store Manager', description: 'Store operations and team management' },
    { id: 'employee', name: 'Employee', description: 'Basic employee access and tasks' },
    { id: 'finance', name: 'Finance', description: 'Financial management and reporting' }
  ]

  const handlePermissionChange = (category: string, permission: string, checked: boolean) => {
    setPermissions(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [permission]: checked
      }
    }))
  }

  const handleSaveChanges = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      alert('Permissions updated successfully!')
    } catch (err) {
      alert('Failed to update permissions. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getRoleDescription = (roleId: string) => {
    const role = roles.find(r => r.id === roleId)
    return role?.description || 'Role description not available'
  }

  const getPermissionCount = (category: string) => {
    const categoryPermissions = permissions[category as keyof typeof permissions]
    const total = Object.keys(categoryPermissions).length
    const enabled = Object.values(categoryPermissions).filter(Boolean).length
    return `${enabled}/${total}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🔐 ROLE & PERMISSION MANAGEMENT</h1>
          <p className="text-gray-600">Configure user roles and system permissions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Role Selection */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  ROLE SELECTION
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Select Role:</label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                    >
                      {roles.map(role => (
                        <option key={role.id} value={role.id}>{role.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800 font-medium">{roles.find(r => r.id === selectedRole)?.name}</p>
                    <p className="text-xs text-blue-600 mt-1">{getRoleDescription(selectedRole)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Permissions Matrix */}
          <div className="lg:col-span-3">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    PERMISSIONS MATRIX
                  </div>
                  <Button
                    onClick={handleSaveChanges}
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-8">
                  {/* User Management */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Users className="h-5 w-5 mr-2 text-blue-600" />
                        USER MANAGEMENT
                      </h3>
                      <Badge className="bg-blue-100 text-blue-800">
                        {getPermissionCount('userManagement')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.userManagement).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('userManagement', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* HR Management */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Users className="h-5 w-5 mr-2 text-green-600" />
                        HR MANAGEMENT
                      </h3>
                      <Badge className="bg-green-100 text-green-800">
                        {getPermissionCount('hrManagement')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.hrManagement).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('hrManagement', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial Management */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <DollarSign className="h-5 w-5 mr-2 text-yellow-600" />
                        FINANCIAL MANAGEMENT
                      </h3>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        {getPermissionCount('financialManagement')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.financialManagement).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('financialManagement', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inventory Management */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Package className="h-5 w-5 mr-2 text-purple-600" />
                        INVENTORY MANAGEMENT
                      </h3>
                      <Badge className="bg-purple-100 text-purple-800">
                        {getPermissionCount('inventoryManagement')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.inventoryManagement).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('inventoryManagement', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sales Management */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <ShoppingCart className="h-5 w-5 mr-2 text-orange-600" />
                        SALES MANAGEMENT
                      </h3>
                      <Badge className="bg-orange-100 text-orange-800">
                        {getPermissionCount('salesManagement')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.salesManagement).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('salesManagement', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* System Administration */}
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Settings className="h-5 w-5 mr-2 text-red-600" />
                        SYSTEM ADMINISTRATION
                      </h3>
                      <Badge className="bg-red-100 text-red-800">
                        {getPermissionCount('systemAdministration')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(permissions.systemAdministration).map(([permission, enabled]) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox
                            checked={enabled}
                            onCheckedChange={(checked) => 
                              handlePermissionChange('systemAdministration', permission, checked as boolean)
                            }
                          />
                          <label className="text-sm text-gray-700 capitalize">
                            {permission.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
