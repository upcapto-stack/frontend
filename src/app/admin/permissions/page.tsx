'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Key, 
  Plus, 
  Search, 
  Filter,
  Shield,
  Users,
  Settings,
  FileText,
  BarChart3,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';

export default function AdminPermissions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const permissions = [
    {
      id: 1,
      name: 'user.create',
      displayName: 'Create User',
      description: 'Create new user accounts in the system',
      category: 'User Management',
      module: 'Users',
      status: 'active',
      roles: ['Super Admin', 'HR Manager'],
      createdDate: '2024-01-01',
      lastModified: '2024-01-10'
    },
    {
      id: 2,
      name: 'user.edit',
      displayName: 'Edit User',
      description: 'Modify existing user information and settings',
      category: 'User Management',
      module: 'Users',
      status: 'active',
      roles: ['Super Admin', 'HR Manager'],
      createdDate: '2024-01-01',
      lastModified: '2024-01-10'
    },
    {
      id: 3,
      name: 'user.delete',
      displayName: 'Delete User',
      description: 'Remove user accounts from the system',
      category: 'User Management',
      module: 'Users',
      status: 'active',
      roles: ['Super Admin'],
      createdDate: '2024-01-01',
      lastModified: '2024-01-10'
    },
    {
      id: 4,
      name: 'finance.view',
      displayName: 'View Financial Data',
      description: 'Access financial reports and data',
      category: 'Financial',
      module: 'Finance',
      status: 'active',
      roles: ['Super Admin', 'Finance Manager'],
      createdDate: '2024-01-02',
      lastModified: '2024-01-12'
    },
    {
      id: 5,
      name: 'finance.edit',
      displayName: 'Edit Financial Data',
      description: 'Modify financial records and transactions',
      category: 'Financial',
      module: 'Finance',
      status: 'active',
      roles: ['Super Admin', 'Finance Manager'],
      createdDate: '2024-01-02',
      lastModified: '2024-01-12'
    },
    {
      id: 6,
      name: 'hr.attendance',
      displayName: 'Manage Attendance',
      description: 'View and manage employee attendance records',
      category: 'Human Resources',
      module: 'HR',
      status: 'active',
      roles: ['Super Admin', 'HR Manager'],
      createdDate: '2024-01-03',
      lastModified: '2024-01-08'
    },
    {
      id: 7,
      name: 'system.settings',
      displayName: 'System Settings',
      description: 'Configure system-wide settings and parameters',
      category: 'System',
      module: 'Admin',
      status: 'active',
      roles: ['Super Admin'],
      createdDate: '2024-01-04',
      lastModified: '2024-01-15'
    },
    {
      id: 8,
      name: 'reports.export',
      displayName: 'Export Reports',
      description: 'Export system reports and data',
      category: 'Reports',
      module: 'Analytics',
      status: 'active',
      roles: ['Super Admin', 'HR Manager', 'Finance Manager'],
      createdDate: '2024-01-05',
      lastModified: '2024-01-14'
    }
  ];

  const filteredPermissions = permissions.filter(permission => {
    const matchesSearch = permission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || permission.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || permission.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      case 'deprecated':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Deprecated</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'User Management':
        return <Users className="h-5 w-5 text-blue-500" />;
      case 'Financial':
        return <BarChart3 className="h-5 w-5 text-green-500" />;
      case 'Human Resources':
        return <Users className="h-5 w-5 text-purple-500" />;
      case 'System':
        return <Settings className="h-5 w-5 text-orange-500" />;
      case 'Reports':
        return <FileText className="h-5 w-5 text-cyan-500" />;
      default:
        return <Shield className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Permissions', value: '48', color: 'text-blue-600' },
    { title: 'Active Permissions', value: '45', color: 'text-green-600' },
    { title: 'Categories', value: '8', color: 'text-purple-600' },
    { title: 'Modules', value: '12', color: 'text-orange-600' }
  ];

  const categories = ['all', 'User Management', 'Financial', 'Human Resources', 'System', 'Reports'];
  const statuses = ['all', 'active', 'inactive', 'deprecated'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Permission Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage system permissions and access controls
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Permission
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Key className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search permissions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Permissions */}
        <div className="space-y-4">
          {filteredPermissions.map((permission) => (
            <Card key={permission.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getCategoryIcon(permission.category)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{permission.displayName}</h3>
                      {getStatusBadge(permission.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{permission.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Module: {permission.module}</span>
                      <span>Category: {permission.category}</span>
                      <span>Created: {permission.createdDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Assigned Roles</p>
                    <div className="flex flex-wrap gap-1">
                      {permission.roles.map((role, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Permission Key</p>
                    <code className="text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                      {permission.name}
                    </code>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Permission Categories */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Permission Categories</h3>
            <Button variant="outline" size="sm">Manage Categories</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">User Management</p>
                  <p className="text-sm text-gray-500">12 permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Financial</p>
                  <p className="text-sm text-gray-500">8 permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">Human Resources</p>
                  <p className="text-sm text-gray-500">10 permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Settings className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="font-medium">System</p>
                  <p className="text-sm text-gray-500">6 permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-cyan-500" />
                <div>
                  <p className="font-medium">Reports</p>
                  <p className="text-sm text-gray-500">7 permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-gray-500" />
                <div>
                  <p className="font-medium">Security</p>
                  <p className="text-sm text-gray-500">5 permissions</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
