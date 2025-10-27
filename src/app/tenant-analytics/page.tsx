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
  BarChart3,
  Eye,
  Download,
  Filter,
  Calendar,
  Globe,
  Database,
  Server,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function TenantAnalytics() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const analyticsStats = [
    {
      title: 'Total Revenue',
      value: '₹50,000,000',
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      action: 'View Details'
    },
    {
      title: 'Monthly Growth',
      value: '+15%',
      change: '+3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      action: 'View Trend'
    },
    {
      title: 'Active Tenants',
      value: '450',
      change: '+25',
      trend: 'up',
      icon: Building,
      color: 'text-purple-600',
      action: 'View Details'
    },
    {
      title: 'System Usage',
      value: '85%',
      change: '+5%',
      trend: 'up',
      icon: Activity,
      color: 'text-orange-600',
      action: 'View Analysis'
    }
  ];

  const topTenants = [
    {
      company: 'ABC Corp',
      industry: 'IT',
      users: '500',
      revenue: '₹5,000,000',
      usage: '95%',
      growth: '+15%'
    },
    {
      company: 'XYZ Ltd',
      industry: 'Manufacturing',
      users: '1000',
      revenue: '₹8,000,000',
      usage: '90%',
      growth: '+12%'
    },
    {
      company: 'GHI Co',
      industry: 'Retail',
      users: '750',
      revenue: '₹3,000,000',
      usage: '85%',
      growth: '+8%'
    },
    {
      company: 'JKL Corp',
      industry: 'Finance',
      users: '300',
      revenue: '₹2,000,000',
      usage: '80%',
      growth: '+6%'
    },
    {
      company: 'DEF Inc',
      industry: 'Healthcare',
      users: '250',
      revenue: '₹1,500,000',
      usage: '75%',
      growth: '+4%'
    }
  ];

  const usageTrends = [
    { month: 'Jan', usage: 70, revenue: 4000000 },
    { month: 'Feb', usage: 75, revenue: 4200000 },
    { month: 'Mar', usage: 80, revenue: 4500000 },
    { month: 'Apr', usage: 82, revenue: 4600000 },
    { month: 'May', usage: 85, revenue: 4800000 },
    { month: 'Jun', usage: 88, revenue: 5000000 }
  ];

  const getGrowthBadge = (growth: string) => {
    const percentage = parseInt(growth.replace('+', '').replace('%', ''));
    if (percentage >= 10) {
      return <Badge className="bg-green-100 text-green-800">{growth}</Badge>;
    } else if (percentage >= 5) {
      return <Badge className="bg-yellow-100 text-yellow-800">{growth}</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800">{growth}</Badge>;
    }
  };

  const getUsageBadge = (usage: string) => {
    const percentage = parseInt(usage.replace('%', ''));
    if (percentage >= 90) {
      return <Badge className="bg-green-100 text-green-800">{usage}</Badge>;
    } else if (percentage >= 80) {
      return <Badge className="bg-yellow-100 text-yellow-800">{usage}</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800">{usage}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              📊 TENANT ANALYTICS
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Comprehensive analytics and insights for all tenants
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search analytics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Analytics Overview */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">ANALYTICS OVERVIEW</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analyticsStats.map((stat, index) => (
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

        {/* Tenant Usage Trends */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">TENANT USAGE TRENDS</h2>
            <div className="flex items-center space-x-2">
              <Button 
                variant={selectedPeriod === 'monthly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod('monthly')}
              >
                Monthly
              </Button>
              <Button 
                variant={selectedPeriod === 'quarterly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod('quarterly')}
              >
                Quarterly
              </Button>
              <Button 
                variant={selectedPeriod === 'yearly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod('yearly')}
              >
                Yearly
              </Button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Tenant Usage Trends Chart</p>
              <p className="text-sm text-gray-400">Total Usage, Active Tenants, Revenue, Growth</p>
            </div>
          </div>
        </Card>

        {/* Top Performing Tenants */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">TOP PERFORMING TENANTS</h2>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Company</th>
                  <th className="text-left p-4">Industry</th>
                  <th className="text-left p-4">Users</th>
                  <th className="text-left p-4">Revenue</th>
                  <th className="text-left p-4">Usage</th>
                  <th className="text-left p-4">Growth</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topTenants.map((tenant, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-medium">{tenant.company}</td>
                    <td className="p-4">{tenant.industry}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      {tenant.users}
                    </td>
                    <td className="p-4 font-mono">{tenant.revenue}</td>
                    <td className="p-4">{getUsageBadge(tenant.usage)}</td>
                    <td className="p-4">{getGrowthBadge(tenant.growth)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Analytics Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Revenue Growth</h3>
              <p className="text-sm text-gray-500">15% month-over-month growth</p>
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">User Engagement</h3>
              <p className="text-sm text-gray-500">85% average user activity</p>
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">System Health</h3>
              <p className="text-sm text-gray-500">99.9% uptime across all tenants</p>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
