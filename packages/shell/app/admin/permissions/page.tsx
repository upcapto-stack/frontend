'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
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

export default function AdminPermissionManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('roles')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('')

  // Handler functions
  const handleManagePermissions = (user: any) => {
    console.log('Manage permissions clicked for user:', user.name);
    setSelectedUser(user);
    // TODO: Implement permission management functionality
  };

  const handleRefresh = () => {
    console.log('Refresh clicked');
    setLoading(true);
    // TODO: Implement refresh functionality
    setTimeout(() => setLoading(false), 1000);
  };

  const handleSearch = () => {
    console.log('Search clicked with term:', searchTerm);
    // TODO: Implement search functionality
  };

  const handleFilter = () => {
    console.log('Filter clicked');
    // TODO: Implement filter functionality
  };

  const handleDownload = () => {
    console.log('Download clicked');
    // TODO: Implement download functionality
  };

  const handleUpload = () => {
    console.log('Upload clicked');
    // TODO: Implement upload functionality
  };

  const handleAddRole = () => {
    console.log('Add role clicked');
    // TODO: Implement add role functionality
  };

  const handleEditRole = (role: any) => {
    console.log('Edit role clicked:', role.name);
    // TODO: Implement edit role functionality
  };

  const handleDeleteRole = (role: any) => {
    console.log('Delete role clicked:', role.name);
    // TODO: Implement delete role functionality
  };

  const handleSavePermissions = () => {
    console.log('Save permissions clicked');
    setLoading(true);
    // TODO: Implement save permissions functionality
    setTimeout(() => setLoading(false), 1000);
  };

  const handleCancel = () => {
    console.log('Cancel clicked');
    setSelectedUser(null);
  };

  // Mock data for permission management
  const roles = [
    { id: 1, name: 'Super Admin', description: 'Full system access', userCount: 2, permissions: 45, color: 'purple' },
    { id: 2, name: 'Tenant Admin', description: 'Company-level administration', userCount: 5, permissions: 35, color: 'blue' },
    { id: 3, name: 'HR Head', description: 'Human resources management', userCount: 8, permissions: 25, color: 'green' },
    { id: 4, name: 'Finance Head', description: 'Financial management', userCount: 6, permissions: 20, color: 'emerald' },
    { id: 5, name: 'Sales Manager', description: 'Sales team management', userCount: 12, permissions: 15, color: 'orange' },
    { id: 6, name: 'Store Manager', description: 'Store operations', userCount: 15, permissions: 12, color: 'teal' },
    { id: 7, name: 'Employee', description: 'Self-service access', userCount: 150, permissions: 8, color: 'gray' },
    { id: 8, name: 'Customer', description: 'Customer portal access', userCount: 500, permissions: 5, color: 'blue' }
  ]

  const permissions = [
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

  const rolePermissions = {
    'Super Admin': ['user.create', 'user.read', 'user.update', 'user.delete', 'role.assign', 'permission.grant', 'hr.manage', 'finance.manage', 'sales.manage', 'inventory.manage'],
    'Tenant Admin': ['user.read', 'user.update', 'role.assign', 'hr.manage', 'finance.manage', 'sales.manage', 'inventory.manage'],
    'HR Head': ['user.read', 'hr.manage'],
    'Finance Head': ['user.read', 'finance.manage'],
    'Sales Manager': ['user.read', 'sales.manage'],
    'Store Manager': ['user.read', 'inventory.manage'],
    'Employee': ['user.read'],
    'Customer': []
  }

  const auditLogs = [
    { id: 1, action: 'Role Assigned', user: 'John Smith', target: 'Sarah Johnson', role: 'HR Manager', timestamp: '2024-01-15 10:30:00', status: 'success' },
    { id: 2, action: 'Permission Granted', user: 'Admin User', target: 'Finance Team', permission: 'finance.manage', timestamp: '2024-01-15 09:15:00', status: 'success' },
    { id: 3, action: 'Role Removed', user: 'John Smith', target: 'Mike Wilson', role: 'Manager', timestamp: '2024-01-14 16:45:00', status: 'success' },
    { id: 4, action: 'Permission Denied', user: 'System', target: 'Unauthorized User', permission: 'user.delete', timestamp: '2024-01-14 14:20:00', status: 'failed' }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEdit = () => {
    console.log('Edit clicked')
  }

  const handleSave = () => {
    console.log('Save clicked')
  }

  const handleDelete = () => {
    console.log('Delete clicked')
  }

  const handleAssignPermission = () => {
    console.log('Assign permission clicked')
  }

  // State for selected user
  const [selectedUser, setSelectedUser] = useState<any>(null)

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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roles.map((role) => (
                  <Card key={role.id} className="relative">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`h-3 w-3 rounded-full bg-${role.color}-500`}></div>
                          <CardTitle className="text-lg">{role.name}</CardTitle>
                        </div>
                        <div className="flex space-x-1">
                          <Button size="sm" variant="ghost" onClick={handleEdit}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={handleDelete}>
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
                          <span className="font-medium">{role.permissions}</span>
                        </div>
                        <div className="pt-2">
                          <Button 
                            size="sm" 
                            className="w-full"
                            onClick={() => setSelectedRole(role.name)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Manage Permissions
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
                {permissions.map((permission) => (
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
                          <Button size="sm" variant="ghost" onClick={handleEdit}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={handleDelete}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Assignments Tab */}
            <TabsContent value="assignments" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Role Assignments</h2>
                  <p className="text-gray-600">Assign roles and permissions to users</p>
                </div>
                <Button onClick={handleAssignPermission}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Assign Role
                </Button>
              </div>

              {selectedRole && (
                <Card>
                  <CardHeader>
                    <CardTitle>Permissions for {selectedRole}</CardTitle>
                    <CardDescription>Manage permissions for this role</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {permissions.map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-3">
                          <Checkbox
                            id={permission.id.toString()}
                            checked={rolePermissions[selectedRole]?.includes(permission.name) || false}
                          />
                          <Label htmlFor={permission.id.toString()} className="flex-1">
                            <div>
                              <span className="font-medium">{permission.name}</span>
                              <p className="text-sm text-gray-600">{permission.description}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex space-x-2">
                      <Button onClick={handleSave}>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={() => setSelectedRole('')}>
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
    </div>
  )
}