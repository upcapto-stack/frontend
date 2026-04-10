'use client'

import { useState, useEffect } from 'react'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { useAuth } from '../../hooks/useAuth'
import { useTenantManagement } from '../../hooks/useTenantManagement'
import { User, UserRole, Module } from '../../types/roles'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import SimpleSelect from '../ui/simple-select'
import { Checkbox } from '../ui/checkbox'
import { Users, Plus, Edit, Trash2, Shield, UserCheck, UserX, Settings, Building2, Mail, Phone, Calendar, Search, Filter, X, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Users as UsersIcon, Building2 as BuildingIcon, Calendar as CalendarIcon, Mail as MailIcon, Phone as PhoneIcon, Shield as ShieldIcon, Package, CheckCircle } from 'lucide-react'

export default function UserManagement() {
  const { user: currentUser } = useAuth()
  const { createUser, updateUser, deleteUser, getTenantUsers, getTenantModules } = useTenantManagement()
  
  const [users, setUsers] = useState<User[]>([])
  const [availableModules, setAvailableModules] = useState<Module[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all')

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'employee' as UserRole,
    modules: [] as string[],
    isActive: true
  })

  // Load users and modules on mount
  useEffect(() => {
    if (currentUser?.tenantId) {
      const tenantUsers = getTenantUsers(currentUser.tenantId)
      setUsers(tenantUsers)
      
      const tenantModules = getTenantModules(currentUser.tenantId)
      setAvailableModules(tenantModules)
    }
  }, [currentUser, getTenantUsers, getTenantModules])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    // display filter only — not route ACL
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  const handleCreateUser = async () => {
    if (!currentUser?.tenantId) return

    if (!formData.name || !formData.email) {
      alert('Please fill in all required fields')
      return
    }

    try {
      // Convert module IDs to module objects
      const selectedModules = availableModules.filter(m => formData.modules.includes(m.id))
      
      // Create user via API
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.name,
          firstName: formData.name.split(' ')[0],
          lastName: formData.name.split(' ').slice(1).join(' ') || '',
          email: formData.email,
          role: formData.role,
          tenantId: currentUser.tenantId,
          modules: selectedModules.map(m => m.id),
          permissions: [],
          isActive: formData.isActive
        })
      })

      if (response.ok) {
        const result = await response.json()
        
        // Also update local state
        await createUser(currentUser.tenantId, {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          permissions: [],
          modules: selectedModules,
          isActive: formData.isActive
        })
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          role: 'employee',
          modules: [],
          isActive: true
        })
        setShowCreateForm(false)
        
        // Refresh users
        const updatedUsers = getTenantUsers(currentUser.tenantId)
        setUsers(updatedUsers)
        
        alert('User created successfully!')
      } else {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to create user')
      }
    } catch (error: any) {
      console.error('Error creating user:', error)
      alert(error.message || 'Error creating user. Please try again.')
    }
  }

  const handleUpdateUser = async () => {
    if (!editingUser || !currentUser?.tenantId) return

    if (!formData.name || !formData.email) {
      alert('Please fill in all required fields')
      return
    }

    try {
      // Convert module IDs to module objects
      const selectedModules = availableModules.filter(m => formData.modules.includes(m.id))
      
      // Update user via API
      const response = await fetch('/api/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          id: editingUser.id,
          name: formData.name,
          firstName: formData.name.split(' ')[0],
          lastName: formData.name.split(' ').slice(1).join(' ') || '',
          email: formData.email,
          role: formData.role,
          modules: selectedModules.map(m => m.id),
          permissions: editingUser.permissions,
          isActive: formData.isActive
        })
      })

      if (response.ok) {
        // Also update local state
        await updateUser(editingUser.id, {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          permissions: editingUser.permissions,
          modules: selectedModules,
          isActive: formData.isActive
        })
        
        setEditingUser(null)
        setFormData({
          name: '',
          email: '',
          role: 'employee',
          modules: [],
          isActive: true
        })
        
        // Refresh users
        const updatedUsers = getTenantUsers(currentUser.tenantId)
        setUsers(updatedUsers)
        
        alert('User updated successfully!')
      } else {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to update user')
      }
    } catch (error: any) {
      console.error('Error updating user:', error)
      alert(error.message || 'Error updating user. Please try again.')
    }
  }

  const handleModuleToggle = (moduleId: string) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.includes(moduleId)
        ? prev.modules.filter(m => m !== moduleId)
        : [...prev.modules, moduleId]
    }))
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return

    try {
      await deleteUser(userId)
      
      // Refresh users
      if (currentUser?.tenantId) {
        const updatedUsers = getTenantUsers(currentUser.tenantId)
        setUsers(updatedUsers)
      }
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }

  const getRoleColor = (role: UserRole) => {
    const colors = {
      super_admin: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
      tenant_admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      sub_admin: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      hr_manager: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      manager: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      employee: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
    }
    return colors[role] || colors.employee
  }

  const getRoleIcon = (role: UserRole) => {
    const icons = {
      super_admin: Shield,
      tenant_admin: Building2,
      sub_admin: Settings,
      hr_manager: UserCheck,
      manager: Users,
      employee: UserX
    }
    return icons[role] || UserX
  }

  if (!currentUser) {
    return <div>Loading...</div>
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">User Management</h1>
          <p className="text-gray-200 mt-2">
            Manage users, roles, and permissions for your organization
          </p>
        </div>
        
        <Button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="w-full sm:w-48">
          <SimpleSelect
            value={roleFilter}
            onChange={(value) => setRoleFilter(value as UserRole | 'all')}
            placeholder="Filter by role"
            options={[
              { value: 'all', label: 'All Roles' },
              { value: 'employee', label: 'Employee' },
              { value: 'manager', label: 'Manager' },
              { value: 'hr_manager', label: 'HR Manager' },
              { value: 'admin', label: 'Admin' }
            ]}
          />
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => {
          const RoleIcon = getRoleIcon(user.role)
          
          return (
            <Card key={user.id} className="hover:shadow-lg transition-all duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <RoleIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{user.name}</CardTitle>
                      <p className="text-sm text-gray-200">{user.email}</p>
                    </div>
                  </div>
                  <Badge className={getRoleColor(user.role)}>
                    {user.role.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-200">Status</span>
                  <Badge variant={user.isActive ? 'default' : 'secondary'}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-200">Modules</span>
                  <div className="flex items-center space-x-2">
                    {user.modules.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {user.modules.slice(0, 2).map((module) => (
                          <Badge key={module.id} variant="secondary" className="text-xs">
                            {typeof module === 'string' ? module : module.name}
                          </Badge>
                        ))}
                        {user.modules.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{user.modules.length - 2}
                          </Badge>
                        )}
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">No modules</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-200">Last Login</span>
                  <span className="text-sm">{user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</span>
                </div>
                
                <div className="flex space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingUser(user)
                      setFormData({
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        modules: user.modules.map(m => m.id),
                        isActive: user.isActive
                      })
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteUser(user.id)}
                    className="text-red-400 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Create/Edit User Modal */}
      {(showCreateForm || editingUser) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{editingUser ? 'Edit User' : 'Create New User'}</CardTitle>
                  <CardDescription>
                    {editingUser ? 'Update user information and module access' : 'Add a new user to your organization'}
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowCreateForm(false)
                    setEditingUser(null)
                    setFormData({
                      name: '',
                      email: '',
                      role: 'employee',
                      modules: [],
                      isActive: true
                    })
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Basic Information</h3>
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="role">Role *</Label>
                  <SimpleSelect
                    value={formData.role}
                    onChange={(value) => setFormData({ ...formData, role: value as UserRole })}
                    placeholder="Select role"
                    options={[
                      { value: 'employee', label: 'Employee' },
                      { value: 'manager', label: 'Manager' },
                      { value: 'hr_manager', label: 'HR Manager' },
                      { value: 'tenant_admin', label: 'Tenant Admin' },
                      { value: 'sub_admin', label: 'Sub Admin' }
                    ]}
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked as boolean })}
                  />
                  <Label htmlFor="isActive">Active User</Label>
                </div>
              </div>

              {/* Module Assignment */}
              <div className="space-y-4 border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Module Access</h3>
                    <p className="text-sm text-gray-400">Select modules this user can access</p>
                  </div>
                  {availableModules.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (formData.modules.length === availableModules.length) {
                          setFormData({ ...formData, modules: [] })
                        } else {
                          setFormData({ ...formData, modules: availableModules.map(m => m.id) })
                        }
                      }}
                    >
                      {formData.modules.length === availableModules.length ? 'Deselect All' : 'Select All'}
                    </Button>
                  )}
                </div>
                
                {availableModules.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No modules available for this tenant</p>
                    <p className="text-sm mt-1">Please assign modules to your tenant first</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availableModules.map((module) => {
                      const isSelected = formData.modules.includes(module.id)
                      return (
                        <div
                          key={module.id}
                          onClick={() => handleModuleToggle(module.id)}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            isSelected
                              ? 'border-blue-500 bg-blue-500/10'
                              : 'border-gray-600 hover:border-gray-500'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() => handleModuleToggle(module.id)}
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <Label className="font-medium text-white cursor-pointer">
                                  {module.name}
                                </Label>
                                {isSelected && (
                                  <CheckCircle className="w-4 h-4 text-blue-500" />
                                )}
                              </div>
                              <p className="text-sm text-gray-400 mt-1">{module.description}</p>
                              {module.features && module.features.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {module.features.slice(0, 2).map((feature, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                  {module.features.length > 2 && (
                                    <Badge variant="secondary" className="text-xs">
                                      +{module.features.length - 2} more
                                    </Badge>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
              
              <div className="flex space-x-2 pt-4 border-t">
                <Button
                  onClick={editingUser ? handleUpdateUser : handleCreateUser}
                  className="flex-1"
                >
                  {editingUser ? 'Update User' : 'Create User'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCreateForm(false)
                    setEditingUser(null)
                    setFormData({
                      name: '',
                      email: '',
                      role: 'employee',
                      modules: [],
                      isActive: true
                    })
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
