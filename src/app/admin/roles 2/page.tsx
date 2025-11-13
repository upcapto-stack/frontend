'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Plus, 
  Search, 
  Filter,
  Users,
  Settings,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';

export default function AdminRoles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const roles = [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access with all permissions',
      permissions: 25,
      users: 2,
      status: 'active',
      createdDate: '2024-01-01',
      lastModified: '2024-01-10',
      permissionsList: [
        'User Management', 'System Settings', 'Data Export', 'Audit Logs',
        'Role Management', 'Company Settings', 'Billing Management'
      ]
    },
    {
      id: 2,
      name: 'HR Manager',
      description: 'Human resources management and employee oversight',
      permissions: 18,
      users: 5,
      status: 'active',
      createdDate: '2024-01-02',
      lastModified: '2024-01-08',
      permissionsList: [
        'Employee Management', 'Attendance Tracking', 'Payroll Access',
        'Performance Reviews', 'Recruitment', 'Leave Management'
      ]
    },
    {
      id: 3,
      name: 'Finance Manager',
      description: 'Financial data access and budget management',
      permissions: 15,
      users: 3,
      status: 'active',
      createdDate: '2024-01-03',
      lastModified: '2024-01-12',
      permissionsList: [
        'Financial Reports', 'Budget Management', 'Expense Tracking',
        'Invoice Management', 'Payment Processing', 'TDS Management'
      ]
    },
    {
      id: 4,
      name: 'Sales Manager',
      description: 'Sales team management and customer relationship oversight',
      permissions: 12,
      users: 8,
      status: 'active',
      createdDate: '2024-01-04',
      lastModified: '2024-01-15',
      permissionsList: [
        'Lead Management', 'Opportunity Tracking', 'Customer Data',
        'Sales Reports', 'CRM Access', 'Quote Management'
      ]
    },
    {
      id: 5,
      name: 'Employee',
      description: 'Basic employee access with limited permissions',
      permissions: 6,
      users: 150,
      status: 'active',
      createdDate: '2024-01-05',
      lastModified: '2024-01-14',
      permissionsList: [
        'Profile Management', 'Attendance View', 'Leave Requests',
        'Personal Data', 'Time Tracking', 'Basic Reports'
      ]
    },
    {
      id: 6,
      name: 'Guest',
      description: 'Limited access for external users',
      permissions: 2,
      users: 0,
      status: 'inactive',
      createdDate: '2024-01-06',
      lastModified: '2024-01-13',
      permissionsList: [
        'Public Data Access', 'Basic Information'
      ]
    }
  ];

  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         role.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || role.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = [
    { title: 'Total Roles', value: '6', color: 'text-blue-600' },
    { title: 'Active Roles', value: '5', color: 'text-green-600' },
    { title: 'Total Users', value: '168', color: 'text-purple-600' },
    { title: 'Avg. Permissions', value: '13', color: 'text-orange-600' }
  ];

  const statuses = ['all', 'active', 'inactive'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Role Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage user roles and permissions across the system
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Role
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
                <Shield className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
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

        {/* Roles */}
        <div className="space-y-4">
          {filteredRoles.map((role) => (
            <Card key={role.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{role.name}</h3>
                      {getStatusBadge(role.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{role.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>{role.permissions} permissions</span>
                      <span>{role.users} users</span>
                      <span>Created: {role.createdDate}</span>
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
                    <p className="text-sm font-medium text-gray-500 mb-2">Permissions</p>
                    <div className="flex flex-wrap gap-1">
                      {role.permissionsList.slice(0, 4).map((permission, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                      {role.permissionsList.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{role.permissionsList.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2">Quick Actions</p>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-1" />
                        View Users
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-1" />
                        Edit Permissions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Permission Summary */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Permission Categories</h3>
            <Button variant="outline" size="sm">Manage Permissions</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">User Management</p>
                  <p className="text-sm text-gray-500">Create, edit, delete users</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Security</p>
                  <p className="text-sm text-gray-500">Access control and permissions</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Settings className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">System Settings</p>
                  <p className="text-sm text-gray-500">Configure system parameters</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
