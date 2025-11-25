'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Module, ModuleCategory } from '../../types/roles'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Checkbox } from '../ui/checkbox'
import { Package, Plus, Edit, Trash2, CheckCircle, XCircle, DollarSign, Settings, BarChart3, Users, Building2, ShoppingCart, MessageSquare, Shield, Search, Filter, User, Monitor, X, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Shield as ShieldIcon, Monitor as MonitorIcon, MessageSquare as MessageSquareIcon, XCircle as XCircleIcon } from 'lucide-react'

export default function ModuleManagement() {
  const { user: currentUser } = useAuth()
  
  const [availableModules, setAvailableModules] = useState<Module[]>([])
  const [tenantModules, setTenantModules] = useState<Module[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingModule, setEditingModule] = useState<Module | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<ModuleCategory | 'all'>('all')

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'hr' as ModuleCategory,
    features: [] as string[],
    isActive: true
  })

  useEffect(() => {
    if (currentUser?.tenantId) {
      const modules = getTenantModules(currentUser.tenantId)
      setTenantModules(modules)
    }
    
    // Load available modules
    const allModules: Module[] = [
      {
        id: 'hr_module',
        name: 'HR Management',
        description: 'Complete human resource management system',
        price: 50,
        features: ['Employee Management', 'Payroll', 'Attendance', 'Leave Management'],
        isActive: true,
        category: 'hr'
      },
      {
        id: 'finance_module',
        name: 'Finance & Accounting',
        description: 'Financial management and accounting system',
        price: 75,
        features: ['Accounting', 'Invoicing', 'Budgeting', 'Financial Reports'],
        isActive: true,
        category: 'finance'
      },
      {
        id: 'inventory_module',
        name: 'Inventory Management',
        description: 'Stock and inventory management system',
        price: 60,
        features: ['Stock Management', 'Warehouse', 'Procurement', 'Supplier Management'],
        isActive: true,
        category: 'inventory'
      },
      {
        id: 'project_module',
        name: 'Project Management',
        description: 'Project planning and execution system',
        price: 80,
        features: ['Task Management', 'Timeline', 'Resource Planning', 'Progress Tracking'],
        isActive: true,
        category: 'project'
      },
      {
        id: 'analytics_module',
        name: 'Business Analytics',
        description: 'Advanced analytics and reporting system',
        price: 100,
        features: ['Dashboards', 'Reports', 'Data Visualization', 'Insights'],
        isActive: true,
        category: 'analytics'
      },
      {
        id: 'communication_module',
        name: 'Communication Hub',
        description: 'Internal communication and collaboration',
        price: 40,
        features: ['Messaging', 'Video Calls', 'File Sharing', 'Team Chat'],
        isActive: true,
        category: 'communication'
      },
      {
        id: 'security_module',
        name: 'Security & Compliance',
        description: 'Advanced security and compliance management',
        price: 120,
        features: ['Access Control', 'Audit Logs', 'Compliance Reports', 'Security Monitoring'],
        isActive: true,
        category: 'security'
      }
    ]
    setAvailableModules(allModules)
  }, [currentUser, tenants])

  const filteredModules = availableModules.filter(module => {
    const matchesSearch = module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || module.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleAssignModule = async (module: Module) => {
    if (!currentUser?.tenantId) return

    try {
      // Assign module via API
      const response = await fetch('/api/admin/modules/assign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tenantId: currentUser.tenantId,
          moduleId: module.id,
          module
        })
      })

      if (response.ok) {
        // Also update local state
        await assignModule(currentUser.tenantId, module)
        
        // Refresh tenant modules
        const updatedModules = getTenantModules(currentUser.tenantId)
        setTenantModules(updatedModules)
        
        alert('Module assigned successfully!')
      } else {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to assign module')
      }
    } catch (error: any) {
      console.error('Error assigning module:', error)
      alert(error.message || 'Error assigning module. Please try again.')
    }
  }

  const handleRemoveModule = async (moduleId: string) => {
    if (!currentUser?.tenantId) return

    if (!confirm('Are you sure you want to remove this module?')) return

    try {
      // Remove module via API
      const response = await fetch(`/api/admin/modules/assign?tenantId=${currentUser.tenantId}&moduleId=${moduleId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      if (response.ok) {
        // Also update local state
        await removeModule(currentUser.tenantId, moduleId)
        
        // Refresh tenant modules
        const updatedModules = getTenantModules(currentUser.tenantId)
        setTenantModules(updatedModules)
        
        alert('Module removed successfully!')
      } else {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to remove module')
      }
    } catch (error: any) {
      console.error('Error removing module:', error)
      alert(error.message || 'Error removing module. Please try again.')
    }
  }

  const getCategoryIcon = (category: ModuleCategory) => {
    const icons = {
      hr: Users,
      finance: DollarSign,
      inventory: ShoppingCart,
      project: BarChart3,
      analytics: BarChart3,
      communication: MessageSquare,
      security: Shield
    }
    return icons[category] || Package
  }

  const getCategoryColor = (category: ModuleCategory) => {
    const colors = {
      hr: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      finance: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      inventory: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
      project: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      analytics: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400',
      communication: 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400',
      security: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    }
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
  }

  const isModuleAssigned = (moduleId: string) => {
    return tenantModules.some(m => m.id === moduleId)
  }

  if (!currentUser) {
    return <div>Loading...</div>
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Module Management</h1>
          <p className="text-gray-200 mt-2">
            Manage modules and features for your organization
          </p>
        </div>
        
        <Button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <Plus className="w-8 h-4 mr-2" />
          Add Module
        </Button>
      </div>

      {/* Current Modules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="w-5 h-5 mr-2" />
            Current Modules ({tenantModules.length})
          </CardTitle>
          <CardDescription>
            Modules currently assigned to your organization
          </CardDescription>
        </CardHeader>
        <CardContent>
          {tenantModules.length === 0 ? (
            <div className="text-center py-8 text-gray-300">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No modules assigned yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tenantModules.map((module) => {
                const CategoryIcon = getCategoryIcon(module.category)
                
                return (
                  <Card key={module.id} className="hover:shadow-lg transition-all duration-200">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <CategoryIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{module.name}</CardTitle>
                            <p className="text-sm text-gray-200">{module.description}</p>
                          </div>
                        </div>
                        <Badge className={getCategoryColor(module.category)}>
                          {module.category.toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-200">Price</span>
                        <span className="text-sm font-medium">${module.price}/month</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-200">Status</span>
                        <Badge variant={module.isActive ? 'default' : 'secondary'}>
                          {module.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <span className="text-sm text-gray-200">Features</span>
                        <div className="space-y-1">
                          {module.features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveModule(module.id)}
                          className="w-full text-red-400 hover:text-red-700"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Remove Module
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Available Modules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="w-5 h-5 mr-2" />
            Available Modules
          </CardTitle>
          <CardDescription>
            Modules available for your organization
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search modules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="w-full sm:w-48">
              <Select value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as ModuleCategory | 'all')}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="hr">HR</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="inventory">Inventory</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
                  <SelectItem value="analytics">Analytics</SelectItem>
                  <SelectItem value="communication">Communication</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModules.map((module) => {
              const CategoryIcon = getCategoryIcon(module.category)
              const isAssigned = isModuleAssigned(module.id)
              
              return (
                <Card key={module.id} className={`hover:shadow-lg transition-all duration-200 ${isAssigned ? 'opacity-50' : ''}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <CategoryIcon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{module.name}</CardTitle>
                          <p className="text-sm text-gray-200">{module.description}</p>
                        </div>
                      </div>
                      <Badge className={getCategoryColor(module.category)}>
                        {module.category.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-200">Price</span>
                      <span className="text-sm font-medium">${module.price}/month</span>
                    </div>
                    
                    <div className="space-y-2">
                      <span className="text-sm text-gray-200">Features</span>
                      <div className="space-y-1">
                        {module.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      {isAssigned ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          disabled
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Already Assigned
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAssignModule(module)}
                          className="w-full"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Assign Module
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
