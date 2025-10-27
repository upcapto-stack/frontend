'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Building,
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  Eye,
  Edit,
  Settings,
  Shield,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock,
  Globe,
  Database,
  Server,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ArrowLeft,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export default function TenantDetails() {
  const [activeTab, setActiveTab] = useState('overview');

  const tenantInfo = {
    company: 'ABC Corporation',
    domain: 'abc.com',
    industry: 'IT',
    size: '500-1000 employees',
    status: 'Active',
    plan: 'Pro',
    created: '2024-01-15',
    admin: 'John Smith',
    email: 'john@abc.com',
    phone: '+91 98765 43210'
  };

  const tenantStats = [
    {
      title: 'Total Users',
      value: '500',
      change: '+25',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Users',
      value: '450',
      change: '+15',
      trend: 'up',
      icon: Activity,
      color: 'text-green-600',
      action: 'View Active'
    },
    {
      title: 'Storage Used',
      value: '2.5 GB',
      change: '+0.5 GB',
      trend: 'up',
      icon: Database,
      color: 'text-purple-600',
      action: 'View Storage'
    },
    {
      title: 'API Calls',
      value: '50,000/day',
      change: '+5,000',
      trend: 'up',
      icon: Server,
      color: 'text-orange-600',
      action: 'View API'
    }
  ];

  const tenantModules = [
    {
      name: 'HR Management',
      status: 'Active',
      users: '50',
      usage: '95%',
      enabled: true
    },
    {
      name: 'Attendance',
      status: 'Active',
      users: '450',
      usage: '90%',
      enabled: true
    },
    {
      name: 'Payroll',
      status: 'Active',
      users: '25',
      usage: '85%',
      enabled: true
    },
    {
      name: 'CRM',
      status: 'Active',
      users: '30',
      usage: '80%',
      enabled: true
    },
    {
      name: 'Inventory',
      status: 'Inactive',
      users: '0',
      usage: '0%',
      enabled: false
    },
    {
      name: 'Sales',
      status: 'Active',
      users: '20',
      usage: '75%',
      enabled: true
    },
    {
      name: 'Financial',
      status: 'Active',
      users: '15',
      usage: '70%',
      enabled: true
    },
    {
      name: 'Documents',
      status: 'Active',
      users: '100',
      usage: '60%',
      enabled: true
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

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'Enterprise':
        return <Badge className="bg-purple-100 text-purple-800">Enterprise</Badge>;
      case 'Pro':
        return <Badge className="bg-blue-100 text-blue-800">Pro</Badge>;
      case 'Basic':
        return <Badge className="bg-gray-100 text-gray-800">Basic</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{plan}</Badge>;
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building },
    { id: 'modules', label: 'Modules', icon: Settings },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'billing', label: 'Billing', icon: DollarSign },
    { id: 'security', label: 'Security', icon: Shield },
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
                🏢 TENANT DETAILS
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Detailed view of {tenantInfo.company}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit Tenant
            </Button>
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Tenant Information */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">TENANT INFORMATION</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Company</p>
              <p className="text-lg font-semibold">{tenantInfo.company}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Domain</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Globe className="h-4 w-4" />
                {tenantInfo.domain}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Industry</p>
              <p className="text-lg font-semibold">{tenantInfo.industry}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Size</p>
              <p className="text-lg font-semibold">{tenantInfo.size}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Status</p>
              {getStatusBadge(tenantInfo.status)}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Plan</p>
              {getPlanBadge(tenantInfo.plan)}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Created</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {tenantInfo.created}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Admin</p>
              <p className="text-lg font-semibold">{tenantInfo.admin}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Contact</p>
              <div className="space-y-1">
                <p className="text-sm flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  {tenantInfo.email}
                </p>
                <p className="text-sm flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {tenantInfo.phone}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Tenant Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">TENANT STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tenantStats.map((stat, index) => (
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
          {activeTab === 'modules' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">TENANT MODULES</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4">Module</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Users</th>
                      <th className="text-left p-4">Usage</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tenantModules.map((module, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-4 font-medium">{module.name}</td>
                        <td className="p-4">{getStatusBadge(module.status)}</td>
                        <td className="p-4">{module.users}</td>
                        <td className="p-4">{module.usage}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              {module.enabled ? 'Disable' : 'Enable'}
                            </Button>
                            <Button variant="outline" size="sm">
                              Configure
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
              <h3 className="text-lg font-semibold mb-4">TENANT ACTIONS</h3>
              <div className="flex justify-center">
                <div className="grid grid-cols-5 gap-4">
                  <Button className="h-20 flex flex-col items-center justify-center space-y-2">
                    <CheckCircle className="h-6 w-6" />
                    <span className="text-sm">Activate</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <AlertTriangle className="h-6 w-6" />
                    <span className="text-sm">Suspend</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <RefreshCw className="h-6 w-6" />
                    <span className="text-sm">Reset</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="h-6 w-6" />
                    <span className="text-sm">Analytics</span>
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
