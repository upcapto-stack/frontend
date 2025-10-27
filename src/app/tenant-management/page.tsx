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
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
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
  Calendar
} from 'lucide-react';

export default function TenantManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const tenantStats = [
    {
      title: 'Total Tenants',
      value: '500',
      change: '+25',
      trend: 'up',
      icon: Building,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Tenants',
      value: '450',
      change: '+15',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      action: 'View Active'
    },
    {
      title: 'Suspended',
      value: '50',
      change: '+5',
      trend: 'up',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      action: 'View Suspended'
    },
    {
      title: 'Pending Approval',
      value: '25',
      change: '+3',
      trend: 'up',
      icon: Clock,
      color: 'text-orange-600',
      action: 'View Pending'
    }
  ];

  const tenants = [
    {
      company: 'ABC Corp',
      domain: 'abc.com',
      industry: 'IT',
      users: '500',
      plan: 'Pro',
      status: 'Active',
      revenue: '₹5,000,000',
      created: '2024-01-15'
    },
    {
      company: 'XYZ Ltd',
      domain: 'xyz.com',
      industry: 'Manufacturing',
      users: '1000',
      plan: 'Enterprise',
      status: 'Active',
      revenue: '₹8,000,000',
      created: '2024-01-10'
    },
    {
      company: 'DEF Inc',
      domain: 'def.com',
      industry: 'Healthcare',
      users: '250',
      plan: 'Basic',
      status: 'Suspended',
      revenue: '₹1,500,000',
      created: '2024-01-05'
    },
    {
      company: 'GHI Co',
      domain: 'ghi.com',
      industry: 'Retail',
      users: '750',
      plan: 'Pro',
      status: 'Active',
      revenue: '₹3,000,000',
      created: '2024-01-20'
    },
    {
      company: 'JKL Corp',
      domain: 'jkl.com',
      industry: 'Finance',
      users: '300',
      plan: 'Enterprise',
      status: 'Active',
      revenue: '₹2,000,000',
      created: '2024-01-25'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Suspended':
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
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

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              🏢 TENANT MANAGEMENT
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage all tenants and their subscriptions
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search tenants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Tenant
            </Button>
          </div>
        </div>

        {/* Tenant Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">TENANT STATISTICS</h2>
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

        {/* Add New Tenant Form */}
        {showAddForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">ADD NEW TENANT</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <Input placeholder="Enter company name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Company Domain</label>
                <Input placeholder="Enter company domain" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Industry</label>
                <Input placeholder="Select industry" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Company Size</label>
                <Input placeholder="Select company size" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subscription Plan</label>
                <Input placeholder="Select subscription plan" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Admin Contact</label>
                <Input placeholder="Enter admin contact details" />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <Button className="w-48">
                  ADD TENANT
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Tenants Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">TENANTS TABLE</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Company</th>
                  <th className="text-left p-4">Domain</th>
                  <th className="text-left p-4">Industry</th>
                  <th className="text-left p-4">Users</th>
                  <th className="text-left p-4">Plan</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((tenant, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-medium">{tenant.company}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      {tenant.domain}
                    </td>
                    <td className="p-4">{tenant.industry}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      {tenant.users}
                    </td>
                    <td className="p-4">{getPlanBadge(tenant.plan)}</td>
                    <td className="p-4">{getStatusBadge(tenant.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Tenant Analytics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">TENANT ANALYTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Revenue Analytics</h3>
              <p className="text-sm text-gray-500">Track tenant revenue and growth</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Usage Analytics</h3>
              <p className="text-sm text-gray-500">Monitor tenant usage patterns</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Security Analytics</h3>
              <p className="text-sm text-gray-500">Track security and compliance</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
