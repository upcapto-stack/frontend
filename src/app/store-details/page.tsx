'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Store,
  Users,
  DollarSign,
  Package,
  Eye,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Clock,
  User,
  Building,
  BarChart3,
  Settings,
  ArrowLeft,
  Edit,
  Transfer,
  MoreHorizontal
} from 'lucide-react';

export default function StoreDetails() {
  const [activeTab, setActiveTab] = useState('overview');

  const storeInfo = {
    id: 'ST-001',
    name: 'Store 1',
    location: 'Mumbai',
    manager: 'John Doe',
    status: 'Active',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    phone: '+91 98765 43210',
    email: 'store1@abccorp.com'
  };

  const storeStats = [
    {
      title: 'Total Employees',
      value: '25',
      change: '+2',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Daily Sales',
      value: '₹50,000',
      change: '+5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      action: 'View Sales'
    },
    {
      title: 'Inventory Value',
      value: '₹200,000',
      change: '+3%',
      trend: 'up',
      icon: Package,
      color: 'text-orange-600',
      action: 'View Inventory'
    },
    {
      title: 'Customer Visits',
      value: '150',
      change: '+10%',
      trend: 'up',
      icon: Eye,
      color: 'text-purple-600',
      action: 'View Visits'
    }
  ];

  const storeEmployees = [
    {
      name: 'John D.',
      role: 'Manager',
      department: 'Management',
      status: 'Active'
    },
    {
      name: 'Jane S.',
      role: 'Sales',
      department: 'Sales',
      status: 'Active'
    },
    {
      name: 'Bob W.',
      role: 'Cashier',
      department: 'Sales',
      status: 'Active'
    },
    {
      name: 'Alice M.',
      role: 'Stock',
      department: 'Inventory',
      status: 'Active'
    },
    {
      name: 'Mike R.',
      role: 'Security',
      department: 'Security',
      status: 'Active'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Store },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'sales', label: 'Sales', icon: DollarSign },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                🏪 STORE DETAILS
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Detailed view of {storeInfo.name} ({storeInfo.id})
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit Store
            </Button>
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Store Information */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">STORE INFORMATION</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Store</p>
              <p className="text-lg font-semibold">{storeInfo.name} ({storeInfo.id})</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Location</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {storeInfo.location}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Manager</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <User className="h-4 w-4" />
                {storeInfo.manager}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Status</p>
              {getStatusBadge(storeInfo.status)}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Address</p>
              <p className="text-sm">{storeInfo.address}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Contact</p>
              <div className="space-y-1">
                <p className="text-sm flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {storeInfo.phone}
                </p>
                <p className="text-sm flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  {storeInfo.email}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Store Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">STORE STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">{stat.change}</span>
                    </div>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  {stat.action}
                </Button>
              </Card>
            ))}
          </div>
        </Card>

        {/* Tabs */}
        <Card className="p-6">
          <div className="flex space-x-1 mb-6">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2"
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'employees' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">STORE EMPLOYEES</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4">Employee</th>
                      <th className="text-left p-4">Role</th>
                      <th className="text-left p-4">Department</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storeEmployees.map((employee, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-4 font-medium">{employee.name}</td>
                        <td className="p-4">{employee.role}</td>
                        <td className="p-4">{employee.department}</td>
                        <td className="p-4">{getStatusBadge(employee.status)}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Transfer className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">STORE OPERATIONS</h3>
              <div className="flex justify-center">
                <div className="grid grid-cols-5 gap-4">
                  <Button className="h-20 flex flex-col items-center justify-center space-y-2">
                    <DollarSign className="h-6 w-6" />
                    <span className="text-sm">Sales</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Package className="h-6 w-6" />
                    <span className="text-sm">Inventory</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Employees</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="h-6 w-6" />
                    <span className="text-sm">Reports</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Settings className="h-6 w-6" />
                    <span className="text-sm">Settings</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </AdminLayout>
  );
}
