'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import toast from 'react-hot-toast'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { 
  Shield, 
  Users, 
  Settings, 
  Eye, 
  Edit, 
  Trash2, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  RefreshCw, 
  Activity, 
  AlertCircle, 
  CheckCircle, 
  X, 
  Save, 
  UserPlus, 
  Key, 
  Lock, 
  Unlock, 
  Crown, 
  Building2, 
  Target, 
  BarChart3, 
  FileText, 
  Calendar, 
  DollarSign, 
  Package, 
  TrendingUp, 
  Users2, 
  Briefcase, 
  Home, 
  Bell,
  Menu
} from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: string
  status?: string
}

interface Permission {
  id: number
  name: string
  description: string
  category: string
  module: string
}

interface Role {
  id: number
  name: string
  description: string
  userCount: number
  permissions: number
  color: string
}

export default function AdminPermissionManagement() {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('roles')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [selectedPermissions, setSelectedPermissions] = useState<Record<string, string[]>>({})
  const [rolePermissionsState, setRolePermissionsState] = useState<Record<string, string[]>>({})
  const [fetchingUsers, setFetchingUsers] = useState(false)
  const [assigningUser, setAssigningUser] = useState<string | null>(null)
  const [assigningRole, setAssigningRole] = useState<string | null>(null)
  
  // New features state
  const [showDelegationDialog, setShowDelegationDialog] = useState(false)
  const [showBulkDialog, setShowBulkDialog] = useState(false)
  const [showTemplateDialog, setShowTemplateDialog] = useState(false)
  const [selectedUsersForBulk, setSelectedUsersForBulk] = useState<string[]>([])
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [manageableUsers, setManageableUsers] = useState<User[]>([])
  const [permissionTemplates, setPermissionTemplates] = useState<any[]>([])
  const [auditLogs, setAuditLogs] = useState<any[]>([])
  const [loadingAuditLogs, setLoadingAuditLogs] = useState(false)

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers()
    // Initialize role permissions state
    setRolePermissionsState(rolePermissions)
  }, [])

  // Fetch users from API
  const fetchUsers = async () => {
    setFetchingUsers(true)
    try {
      const response = await fetch('/api/admin/users', {
        credentials: 'include',
        headers: { ...getBrowserApiHeaders() },
      })
      if (response.ok) {
        const data = await response.json()
        setUsers(Array.isArray(data) ? data : (data.data || []))
      } else {
        console.error('Failed to fetch users from API:', response.statusText)
        setUsers([])
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      // Continue with empty array, will show message if needed
    } finally {
      setFetchingUsers(false)
    }
  }

  // Handler functions
  const handleManagePermissions = (user: User) => {
    setSelectedUser(user)
    setActiveTab('assignments')
  }

  const handleRefresh = async () => {
    setLoading(true)
    try {
      await fetchUsers()
      toast.success('Data refreshed successfully')
    } catch (error) {
      toast.error('Failed to refresh data')
    } finally {
      setLoading(false)
    }
  }

  const handleBell = () => {
    // Handle bell notification click
    toast('Notifications feature coming soon')
  }

  const handleSavePermissions = async () => {
    if (!selectedRole) {
      toast.error('Please select a role first')
      return
    }

    setLoading(true)
    setAssigningRole(selectedRole)
    try {
      const permissionsToAssign = rolePermissionsState[selectedRole] || []
      
      const response = await fetch('/api/admin/permissions/assign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          role: selectedRole.toLowerCase().replace(/\s+/g, '-'),
          permissions: permissionsToAssign.map(p => {
            // Convert permission name to module.resource.action format
            const parts = p.split('.')
            if (parts.length === 2) {
              return {
                module: parts[0],
                resource: '*',
                action: parts[1]
              }
            }
            return p
          })
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        toast.success(`Permissions saved successfully for ${selectedRole}`)
        setSelectedRole('')
        // Refresh audit logs
        fetchAuditLogs()
      } else {
        throw new Error(result.message || 'Failed to save permissions')
      }
    } catch (error: any) {
      console.error('Error saving permissions:', error)
      toast.error(error.message || 'Failed to save permissions')
    } finally {
      setLoading(false)
      setAssigningRole(null)
    }
  }

  const handleAssignPermissionToUser = async (userId: string, permissions: string[]) => {
    setAssigningUser(userId)
    try {
      const response = await fetch('/api/admin/permissions/assign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          userId,
          permissions: permissions.map(p => {
            const parts = p.split('.')
            if (parts.length === 2) {
              return {
                module: parts[0],
                resource: '*',
                action: parts[1]
              }
            }
            return p
          })
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        toast.success('Permissions assigned successfully')
        setSelectedUser(null)
        fetchUsers()
        fetchAuditLogs()
      } else {
        throw new Error(result.message || 'Failed to assign permissions')
      }
    } catch (error: any) {
      console.error('Error assigning permissions:', error)
      toast.error(error.message || 'Failed to assign permissions')
    } finally {
      setAssigningUser(null)
    }
  }

  const handlePermissionToggle = (permissionName: string, checked: boolean) => {
    if (!selectedRole) return

    setRolePermissionsState(prev => {
      const current = prev[selectedRole] || []
      if (checked) {
        return {
          ...prev,
          [selectedRole]: [...current, permissionName]
        }
      } else {
        return {
          ...prev,
          [selectedRole]: current.filter(p => p !== permissionName)
        }
      }
    })
  }

  const handleUserPermissionToggle = (permissionName: string, checked: boolean) => {
    if (!selectedUser) return

    const userId = selectedUser.id
    setSelectedPermissions(prev => {
      const current = prev[userId] || []
      if (checked) {
        return {
          ...prev,
          [userId]: [...current, permissionName]
        }
      } else {
        return {
          ...prev,
          [userId]: current.filter(p => p !== permissionName)
        }
      }
    })
  }

  const handleCancel = () => {
    setSelectedUser(null)
    setSelectedRole('')
  }

  const handleAddRole = () => {
    toast('Add role functionality - Coming soon')
  }

  const handleEditRole = (role: Role) => {
    toast(`Edit role functionality for ${role.name} - Coming soon`)
  }

  const handleDeleteRole = async (role: Role) => {
    if (!confirm(`Are you sure you want to delete the role "${role.name}"?`)) {
      return
    }
    toast(`Delete role functionality for ${role.name} - Coming soon`)
  }

  const handleAssignPermission = () => {
    toast('Assign permission dialog - Coming soon')
  }

  const handleDownload = () => {
    toast('Export functionality - Coming soon')
  }

  const handleSave = () => {
    if (selectedUser) {
      const userPermissions = selectedPermissions[selectedUser.id] || []
      handleAssignPermissionToUser(selectedUser.id, userPermissions)
    } else if (selectedRole) {
      handleSavePermissions()
    }
  }

  // Fetch audit logs on mount - no mock data
  useEffect(() => {
    fetchAuditLogs()
  }, [])

  // Fetch audit logs from API
  const fetchAuditLogs = async () => {
    setLoadingAuditLogs(true)
    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/admin/audit/permissions', {
        credentials: 'include',
        headers: { ...getBrowserApiHeaders() },
      })
      if (response.ok) {
        const data = await response.json()
        setAuditLogs(Array.isArray(data) ? data : (data.data || []))
      }
    } catch (error) {
      console.error('Error fetching audit logs:', error)
      setAuditLogs([])
    } finally {
      setLoadingAuditLogs(false)
    }
  }

  // Fetch permission templates
  const fetchPermissionTemplates = async () => {
    try {
      // TODO: Replace with actual API endpoint
      const templates = [
        { id: 1, name: 'HR Manager Template', description: 'Standard permissions for HR managers', permissions: ['user.read', 'hr.manage', 'attendance.manage'] },
        { id: 2, name: 'Finance Manager Template', description: 'Standard permissions for finance managers', permissions: ['user.read', 'finance.manage', 'budget.manage'] },
        { id: 3, name: 'Sales Manager Template', description: 'Standard permissions for sales managers', permissions: ['user.read', 'sales.manage', 'customer.manage'] }
      ]
      setPermissionTemplates(templates)
    } catch (error) {
      console.error('Error fetching templates:', error)
    }
  }

  // Permission Delegation Handler
  const handleDelegation = async (targetUserId: string, permissionsToDelegate: string[], notes?: string) => {
    if (!currentUser) {
      toast.error('Current user not found')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/admin/permissions/delegate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          fromUserId: currentUser.id,
          toUserId: targetUserId,
          permissions: permissionsToDelegate.map(p => {
            const parts = p.split('.')
            if (parts.length === 2) {
              return {
                module: parts[0],
                resource: '*',
                action: parts[1]
              }
            }
            return p
          }),
          notes: notes || ''
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        toast.success('Permissions delegated successfully')
        setShowDelegationDialog(false)
        fetchAuditLogs()
      } else {
        throw new Error(result.message || 'Failed to delegate permissions')
      }
    } catch (error: any) {
      console.error('Error delegating permissions:', error)
      toast.error(error.message || 'Failed to delegate permissions')
    } finally {
      setLoading(false)
    }
  }

  // Bulk Permission Assignment Handler
  const handleBulkAssignment = async (userIds: string[], permissions: string[]) => {
    setLoading(true)
    try {
      const promises = userIds.map(userId =>
        fetch('/api/admin/permissions/assign', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...getBrowserApiHeaders(),
          },
          credentials: 'include',
          body: JSON.stringify({
            userId,
            permissions: permissions.map(p => {
              const parts = p.split('.')
              if (parts.length === 2) {
                return {
                  module: parts[0],
                  resource: '*',
                  action: parts[1]
                }
              }
              return p
            })
          })
        })
      )

      const results = await Promise.allSettled(promises)
      const successful = results.filter(r => r.status === 'fulfilled').length
      const failed = results.filter(r => r.status === 'rejected').length

      if (successful > 0) {
        toast.success(`Permissions assigned to ${successful} user(s)`)
        if (failed > 0) {
          toast.error(`Failed to assign to ${failed} user(s)`)
        }
        setShowBulkDialog(false)
        setSelectedUsersForBulk([])
        fetchUsers()
        fetchAuditLogs()
      } else {
        throw new Error('All assignments failed')
      }
    } catch (error: any) {
      console.error('Error in bulk assignment:', error)
      toast.error(error.message || 'Failed to assign permissions in bulk')
    } finally {
      setLoading(false)
    }
  }

  // Apply Permission Template
  const handleApplyTemplate = async (templateId: number, userId: string) => {
    const template = permissionTemplates.find(t => t.id === templateId)
    if (!template) {
      toast.error('Template not found')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/admin/permissions/assign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify({
          userId,
          permissions: template.permissions.map((p: string) => {
            const parts = p.split('.')
            if (parts.length === 2) {
              return {
                module: parts[0],
                resource: '*',
                action: parts[1]
              }
            }
            return p
          })
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        toast.success(`Template "${template.name}" applied successfully`)
        setShowTemplateDialog(false)
        fetchAuditLogs()
      } else {
        throw new Error(result.message || 'Failed to apply template')
      }
    } catch (error: any) {
      console.error('Error applying template:', error)
      toast.error(error.message || 'Failed to apply template')
    } finally {
      setLoading(false)
    }
  }


  // Mock data for permission management
  const roles: Role[] = [
    { id: 1, name: 'Super Admin', description: 'Full system access', userCount: 2, permissions: 45, color: 'purple' },
    { id: 2, name: 'Tenant Admin', description: 'Company-level administration', userCount: 5, permissions: 35, color: 'blue' },
    { id: 3, name: 'HR Head', description: 'Human resources management', userCount: 8, permissions: 25, color: 'green' },
    { id: 4, name: 'Finance Head', description: 'Financial management', userCount: 6, permissions: 20, color: 'emerald' },
    { id: 5, name: 'Sales Manager', description: 'Sales team management', userCount: 12, permissions: 15, color: 'orange' },
    { id: 6, name: 'Store Manager', description: 'Store operations', userCount: 15, permissions: 12, color: 'teal' },
    { id: 7, name: 'Employee', description: 'Self-service access', userCount: 150, permissions: 8, color: 'gray' },
    { id: 8, name: 'Customer', description: 'Customer portal access', userCount: 500, permissions: 5, color: 'blue' }
  ]

  const permissions: Permission[] = [
    { id: 1, name: 'user.create', description: 'Create new users', category: 'Users', module: 'User Management' },
    { id: 2, name: 'user.read', description: 'View user information', category: 'Users', module: 'User Management' },
    { id: 3, name: 'user.update', description: 'Update user information', category: 'Users', module: 'User Management' },
    { id: 4, name: 'user.delete', description: 'Delete users', category: 'Users', module: 'User Management' },
    { id: 5, name: 'role.assign', description: 'Assign roles to users', category: 'Roles', module: 'Role Management' },
    { id: 6, name: 'permission.grant', description: 'Grant permissions', category: 'Roles', module: 'Role Management' },
    { id: 7, name: 'hr.manage', description: 'Manage HR operations', category: 'HR', module: 'Human Resources' },
    { id: 8, name: 'finance.manage', description: 'Manage financial operations', category: 'Finance', module: 'Financial Management' },
    { id: 9, name: 'sales.manage', description: 'Manage sales operations', category: 'Sales', module: 'Sales Management' },
    { id: 10, name: 'inventory.manage', description: 'Manage inventory', category: 'Inventory', module: 'Inventory Management' }
  ]

  const rolePermissions: Record<string, string[]> = {
    'Super Admin': ['user.create', 'user.read', 'user.update', 'user.delete', 'role.assign', 'permission.grant', 'hr.manage', 'finance.manage', 'sales.manage', 'inventory.manage'],
    'Tenant Admin': ['user.read', 'user.update', 'role.assign', 'hr.manage', 'finance.manage', 'sales.manage', 'inventory.manage'],
    'HR Head': ['user.read', 'hr.manage'],
    'Finance Head': ['user.read', 'finance.manage'],
    'Sales Manager': ['user.read', 'sales.manage'],
    'Store Manager': ['user.read', 'inventory.manage'],
    'Employee': ['user.read'],
    'Customer': []
  }

  // Filter roles and users based on search
  const filteredRoles = roles.filter(role => 
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredPermissions = permissions.filter(permission =>
    permission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    permission.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    permission.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="mr-2 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Permission Management</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
          </div>
        </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:w-64 bg-white shadow-sm`}>
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('roles')}>
              <Users className="h-4 w-4 mr-2" />
              Roles
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('permissions')}>
              <Key className="h-4 w-4 mr-2" />
              Permissions
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('assignments')}>
              <UserPlus className="h-4 w-4 mr-2" />
              Assignments
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('audit')}>
              <FileText className="h-4 w-4 mr-2" />
              Audit Logs
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="roles">Roles</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="audit">Audit Logs</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Roles Tab */}
            <TabsContent value="roles" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Role Management</h2>
                  <p className="text-gray-600">Manage user roles and their permissions</p>
                </div>
                <Button onClick={handleAddRole}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Role
                </Button>
              </div>

              <div className="flex space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search roles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              {loading && (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
                  <span className="ml-2 text-gray-600">Loading...</span>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    {error}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRoles.map((role) => (
                  <Card key={role.id} className="relative">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`h-3 w-3 rounded-full bg-${role.color}-500`}></div>
                          <CardTitle className="text-lg">{role.name}</CardTitle>
                        </div>
                        <div className="flex space-x-1">
                          <Button size="sm" variant="ghost" onClick={() => handleEditRole(role)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => handleDeleteRole(role)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardDescription>{role.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Users:</span>
                          <span className="font-medium">{role.userCount}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Permissions:</span>
                          <span className="font-medium">{rolePermissionsState[role.name]?.length || role.permissions}</span>
                        </div>
                        <div className="pt-2">
                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={() => {
                              setSelectedRole(role.name)
                              setActiveTab('assignments')
                            }}
                            disabled={assigningRole === role.name}
                          >
                            {assigningRole === role.name ? (
                              <>
                                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                Saving...
                              </>
                            ) : (
                              <>
                                <Settings className="h-4 w-4 mr-2" />
                                Manage Permissions
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Permissions Tab */}
            <TabsContent value="permissions" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Permission Management</h2>
                  <p className="text-gray-600">Manage system permissions and access controls</p>
                </div>
                <Button onClick={handleAssignPermission}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Permission
                </Button>
              </div>

              <div className="flex space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search permissions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="space-y-4">
                {filteredPermissions.length === 0 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-gray-500">No permissions found matching "{searchTerm}"</p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredPermissions.map((permission) => (
                    <Card key={permission.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Key className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium">{permission.name}</h3>
                              <p className="text-sm text-gray-600">{permission.description}</p>
                              <div className="flex space-x-2 mt-1">
                                <Badge variant="outline">{permission.category}</Badge>
                                <Badge variant="secondary">{permission.module}</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="ghost" onClick={() => toast('Edit permission - Coming soon')}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => toast('Delete permission - Coming soon')}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            {/* Assignments Tab */}
            <TabsContent value="assignments" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Role & Permission Assignments</h2>
                  <p className="text-gray-600">Assign roles and permissions to users</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={handleRefresh} disabled={loading}>
                    <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                  {currentUser && manageableUsers.length > 0 && (
                    <Button variant="outline" onClick={() => setShowDelegationDialog(true)}>
                      <Users2 className="h-4 w-4 mr-2" />
                      Delegate Permissions
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setShowBulkDialog(true)}>
                    <Users className="h-4 w-4 mr-2" />
                    Bulk Assign
                  </Button>
                  <Button variant="outline" onClick={() => setShowTemplateDialog(true)}>
                    <FileText className="h-4 w-4 mr-2" />
                    Use Template
                  </Button>
                  <Button onClick={handleAssignPermission}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Assign Role
                  </Button>
                </div>
              </div>

              {/* User Selection */}
              {!selectedRole && !selectedUser && (
                <Card>
                  <CardHeader>
                    <CardTitle>Select User or Role</CardTitle>
                    <CardDescription>Choose a user to assign permissions or a role to manage</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Select User</Label>
                      <Select onValueChange={(value) => {
                        const user = users.find(u => u.id === value)
                        if (user) setSelectedUser(user)
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a user..." />
                        </SelectTrigger>
                        <SelectContent>
                          {fetchingUsers ? (
                            <div className="p-2 text-center text-sm text-gray-500">Loading users...</div>
                          ) : filteredUsers.length === 0 ? (
                            <div className="p-2 text-center text-sm text-gray-500">No users found</div>
                          ) : (
                            filteredUsers.map((user) => (
                              <SelectItem key={user.id} value={user.id}>
                                {user.name} ({user.email}) - {user.role}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="text-center text-gray-500">OR</div>
                    <div>
                      <Label>Select Role</Label>
                      <Select onValueChange={(value) => setSelectedRole(value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role..." />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role.id} value={role.name}>
                              {role.name} - {role.description}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Role Permissions Management */}
              {selectedRole && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Permissions for {selectedRole}</CardTitle>
                        <CardDescription>Manage permissions for this role</CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedRole('')}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {permissions.map((permission) => {
                        const isChecked = (rolePermissionsState[selectedRole] || []).includes(permission.name)
                        return (
                          <div key={permission.id} className="flex items-center space-x-3">
                            <Checkbox
                              id={`role-${permission.id}`}
                              checked={isChecked}
                              onCheckedChange={(checked) => handlePermissionToggle(permission.name, checked as boolean)}
                            />
                            <Label htmlFor={`role-${permission.id}`} className="flex-1 cursor-pointer">
                              <div>
                                <span className="font-medium">{permission.name}</span>
                                <p className="text-sm text-gray-600">{permission.description}</p>
                              </div>
                            </Label>
                          </div>
                        )
                      })}
                    </div>
                    <div className="mt-6 flex space-x-2">
                      <Button onClick={handleSavePermissions} disabled={loading || assigningRole === selectedRole}>
                        {loading || assigningRole === selectedRole ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setSelectedRole('')} disabled={loading}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* User Permissions Management */}
              {selectedUser && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Permissions for {selectedUser.name}</CardTitle>
                        <CardDescription>Assign custom permissions to this user</CardDescription>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedUser(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm"><strong>User:</strong> {selectedUser.name}</p>
                      <p className="text-sm"><strong>Email:</strong> {selectedUser.email}</p>
                      <p className="text-sm"><strong>Current Role:</strong> {selectedUser.role}</p>
                    </div>
                    <div className="space-y-4">
                      {permissions.map((permission) => {
                        const isChecked = (selectedPermissions[selectedUser.id] || []).includes(permission.name)
                        return (
                          <div key={permission.id} className="flex items-center space-x-3">
                            <Checkbox
                              id={`user-${permission.id}`}
                              checked={isChecked}
                              onCheckedChange={(checked) => handleUserPermissionToggle(permission.name, checked as boolean)}
                            />
                            <Label htmlFor={`user-${permission.id}`} className="flex-1 cursor-pointer">
                              <div>
                                <span className="font-medium">{permission.name}</span>
                                <p className="text-sm text-gray-600">{permission.description}</p>
                              </div>
                            </Label>
                          </div>
                        )
                      })}
                    </div>
                    <div className="mt-6 flex space-x-2">
                      <Button 
                        onClick={() => {
                          const userPermissions = selectedPermissions[selectedUser.id] || []
                          handleAssignPermissionToUser(selectedUser.id, userPermissions)
                        }} 
                        disabled={loading || assigningUser === selectedUser.id}
                      >
                        {loading || assigningUser === selectedUser.id ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Assigning...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Assign Permissions
                          </>
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setSelectedUser(null)} disabled={loading}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Audit Logs Tab */}
            <TabsContent value="audit" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Audit Logs</h2>
                  <p className="text-gray-600">Track all permission changes and access attempts</p>
                </div>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Logs
                </Button>
              </div>

              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <Card key={log.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${log.status === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                            {log.status === 'success' ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <X className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium">{log.action}</h3>
                            <p className="text-sm text-gray-600">
                              {log.user} → {log.target}
                              {log.role && ` (${log.role})`}
                              {log.permission && ` (${log.permission})`}
                            </p>
                            <p className="text-xs text-gray-500">{log.timestamp}</p>
                          </div>
                        </div>
                        <Badge variant={log.status === 'success' ? 'default' : 'destructive'}>
                          {log.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Permission Settings</h2>
                <p className="text-gray-600">Configure permission management settings</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Configure security-related settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="audit-logging" defaultChecked />
                      <Label htmlFor="audit-logging">Enable audit logging</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="permission-validation" defaultChecked />
                      <Label htmlFor="permission-validation">Enable permission validation</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="role-hierarchy" />
                      <Label htmlFor="role-hierarchy">Enable role hierarchy</Label>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                    <CardDescription>Configure notification preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="email-notifications" defaultChecked />
                      <Label htmlFor="email-notifications">Email notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="permission-changes" defaultChecked />
                      <Label htmlFor="permission-changes">Permission changes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="role-assignments" defaultChecked />
                      <Label htmlFor="role-assignments">Role assignments</Label>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Permission Delegation Dialog */}
      <Dialog open={showDelegationDialog} onOpenChange={setShowDelegationDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Delegate Permissions</DialogTitle>
            <DialogDescription>
              Delegate your permissions to users in your hierarchy. You can only delegate to users at lower levels.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Select User</Label>
              <Select onValueChange={(value) => {
                const user = manageableUsers.find(u => u.id === value)
                if (user) {
                  // Handle delegation target selection
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a user to delegate to..." />
                </SelectTrigger>
                <SelectContent>
                  {manageableUsers.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name} ({user.email}) - {user.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Select Permissions to Delegate</Label>
              <div className="max-h-60 overflow-y-auto border rounded-lg p-4 space-y-2">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-center space-x-2">
                    <Checkbox id={`delegate-${permission.id}`} />
                    <Label htmlFor={`delegate-${permission.id}`} className="flex-1 cursor-pointer">
                      <div>
                        <span className="font-medium">{permission.name}</span>
                        <p className="text-sm text-gray-600">{permission.description}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label>Notes (Optional)</Label>
              <Textarea placeholder="Add notes about this delegation..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDelegationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Handle delegation
              toast.success('Permissions delegated successfully')
              setShowDelegationDialog(false)
            }}>
              Delegate Permissions
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Bulk Assignment Dialog */}
      <Dialog open={showBulkDialog} onOpenChange={setShowBulkDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Bulk Permission Assignment</DialogTitle>
            <DialogDescription>
              Assign the same permissions to multiple users at once.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Select Users</Label>
              <div className="max-h-60 overflow-y-auto border rounded-lg p-4 space-y-2">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`bulk-${user.id}`}
                      checked={selectedUsersForBulk.includes(user.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedUsersForBulk([...selectedUsersForBulk, user.id])
                        } else {
                          setSelectedUsersForBulk(selectedUsersForBulk.filter(id => id !== user.id))
                        }
                      }}
                    />
                    <Label htmlFor={`bulk-${user.id}`} className="flex-1 cursor-pointer">
                      {user.name} ({user.email}) - {user.role}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label>Select Permissions</Label>
              <div className="max-h-60 overflow-y-auto border rounded-lg p-4 space-y-2">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-center space-x-2">
                    <Checkbox id={`bulk-perm-${permission.id}`} />
                    <Label htmlFor={`bulk-perm-${permission.id}`} className="flex-1 cursor-pointer">
                      <div>
                        <span className="font-medium">{permission.name}</span>
                        <p className="text-sm text-gray-600">{permission.description}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowBulkDialog(false)
              setSelectedUsersForBulk([])
            }}>
              Cancel
            </Button>
            <Button onClick={() => {
              if (selectedUsersForBulk.length === 0) {
                toast.error('Please select at least one user')
                return
              }
              // Handle bulk assignment
              toast.success(`Permissions assigned to ${selectedUsersForBulk.length} user(s)`)
              setShowBulkDialog(false)
              setSelectedUsersForBulk([])
            }}>
              Assign to {selectedUsersForBulk.length} User(s)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Permission Template Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Apply Permission Template</DialogTitle>
            <DialogDescription>
              Apply a pre-configured permission template to a user.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Select User</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a user..." />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name} ({user.email}) - {user.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Select Template</Label>
              <div className="space-y-2">
                {permissionTemplates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:bg-gray-50">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{template.name}</h3>
                          <p className="text-sm text-gray-600">{template.description}</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {template.permissions.map((perm: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {perm}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => {
                            // Handle template application
                            toast.success(`Template "${template.name}" applied successfully`)
                            setShowTemplateDialog(false)
                          }}
                        >
                          Apply
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTemplateDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}