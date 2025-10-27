'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { User, UserRole, Module } from '../../types/roles'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import SimpleSelect from '../ui/simple-select'
import { Checkbox } from '../ui/checkbox'
import { Users, Plus, Edit, Trash2, Shield, UserCheck, UserX, Settings, Building2, Mail, Phone, Calendar, Search, Filter, X, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Users as UsersIcon, Building2 as BuildingIcon, Calendar as CalendarIcon, Mail as MailIcon, Phone as PhoneIcon, Shield as ShieldIcon } from 'lucide-react'

export default function UserManagement() {
  const { user: currentUser } = useAuth()
  
  const [users, setUsers] = useState<User[]>([
    {
      id: 'user-1',
      email: 'john@company.com',
      name: 'John Smith',
      role: 'employee',
      tenantId: 'tenant-1',
      permissions: [],
      modules: [],
      isActive: true,
      createdAt: '2024-01-01'
    },
    {
      id: 'user-2',
      email: 'jane@company.com',
      name: 'Jane Doe',
      role: 'manager',
      tenantId: 'tenant-1',
      permissions: [],
      modules: [],
      isActive: true,
      createdAt: '2024-01-01'
    }
  ])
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

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  const handleCreateUser = async () => {
    if (!currentUser?.tenantId) return

    try {
      await createUser(currentUser.tenantId, {
        ...formData,
        permissions: [],
        modules: []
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
    } catch (error) {
      console.error('Error creating user:', error)
    }
  }

  const handleUpdateUser = async () => {
    if (!editingUser) return

    try {
      await updateUser(editingUser.id, {
        ...formData,
        permissions: editingUser.permissions,
        modules: editingUser.modules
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
      if (currentUser?.tenantId) {
        const updatedUsers = getTenantUsers(currentUser.tenantId)
        setUsers(updatedUsers)
      }
    } catch (error) {
      console.error('Error updating user:', error)
    }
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
                  <span className="text-sm font-medium">{user.modules.length}</span>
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{editingUser ? 'Edit User' : 'Create New User'}</CardTitle>
              <CardDescription>
                {editingUser ? 'Update user information' : 'Add a new user to your organization'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email address"
                />
              </div>
              
              <div>
                <Label htmlFor="role">Role</Label>
                <SimpleSelect
                  value={formData.role}
                  onChange={(value) => setFormData({ ...formData, role: value as UserRole })}
                  placeholder="Select role"
                  options={[
                    { value: 'employee', label: 'Employee' },
                    { value: 'manager', label: 'Manager' },
                    { value: 'hr_manager', label: 'HR Manager' },
                    { value: 'admin', label: 'Admin' }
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
              
              <div className="flex space-x-2 pt-4">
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
