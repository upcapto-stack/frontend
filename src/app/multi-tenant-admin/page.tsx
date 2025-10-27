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
  Server
} from 'lucide-react';

export default function MultiTenantAdmin() {
  const [searchTerm, setSearchTerm] = useState('');

  const systemStats = [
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
      title: 'Total Users',
      value: '25,000',
      change: '+1,200',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      action: 'View Users'
    },
    {
      title: 'System Revenue',
      value: '₹50,000,000',
      change: '+12%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-emerald-600',
      action: 'View Details'
    },
    {
      title: 'Monthly Revenue',
      value: '₹5,000,000',
      change: '+8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-cyan-600',
      action: 'View Details'
    },
    {
      title: 'Average Usage',
      value: '85%',
      change: '+5%',
      trend: 'up',
      icon: Activity,
      color: 'text-orange-600',
      action: 'View Analysis'
    },
    {
      title: 'System Health',
      value: '99.9%',
      change: '+0.1%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-600',
      action: 'View Details'
    }
  ];

  const quickActions = [
    { title: 'Add Tenant', icon: Building, href: '/tenants/create', color: 'bg-blue-500' },
    { title: 'Manage Users', icon: Users, href: '/users', color: 'bg-green-500' },
    { title: 'Analytics', icon: BarChart3, href: '/analytics', color: 'bg-purple-500' },
    { title: 'Settings', icon: Settings, href: '/settings', color: 'bg-gray-500' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'tenant_onboarded',
      message: 'New tenant onboarded: ABC Corporation (500 users)',
      timestamp: 'Today, 10:30 AM',
      icon: Building,
      color: 'text-blue-500',
      status: 'Success'
    },
    {
      id: 2,
      type: 'tenant_activated',
      message: 'Tenant activated: XYZ Limited (1,000 users)',
      timestamp: 'Today, 09:15 AM',
      icon: CheckCircle,
      color: 'text-green-500',
      status: 'Success'
    },
    {
      id: 3,
      type: 'tenant_suspended',
      message: 'Tenant suspended: DEF Inc (250 users) - Payment overdue',
      timestamp: 'Today, 08:45 AM',
      icon: AlertTriangle,
      color: 'text-yellow-500',
      status: 'Warning'
    },
    {
      id: 4,
      type: 'maintenance_completed',
      message: 'System maintenance completed for all tenants',
      timestamp: 'Yesterday, 16:20 PM',
      icon: Server,
      color: 'text-purple-500',
      status: 'Success'
    },
    {
      id: 5,
      type: 'security_audit',
      message: 'Security audit completed across all tenants',
      timestamp: 'Yesterday, 14:30 PM',
      icon: Shield,
      color: 'text-emerald-500',
      status: 'Success'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Success':
        return <Badge className="bg-green-100 text-green-800">Success</Badge>;
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'Error':
        return <Badge className="bg-red-100 text-red-800">Error</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              🏢 MULTI-TENANT ADMIN DASHBOARD
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              System overview and administrative controls for all tenants
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search system..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* System Overview Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SYSTEM OVERVIEW STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemStats.map((stat, index) => (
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

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">QUICK ACTIONS</h2>
          <div className="flex justify-center">
            <div className="grid grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:shadow-lg transition-all"
                >
                  <action.icon className="h-8 w-8" />
                  <span className="text-sm font-medium">{action.title}</span>
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent System Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">RECENT SYSTEM ACTIVITIES</h2>
            <Button variant="outline" size="sm">VIEW ALL ACTIVITIES</Button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <activity.icon className={`h-6 w-6 ${activity.color} flex-shrink-0 mt-1`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {activity.timestamp}
                    </p>
                    {getStatusBadge(activity.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* System Health Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium">Database</p>
                <p className="text-sm text-gray-500">Operational</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium">API Services</p>
                <p className="text-sm text-gray-500">All systems online</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div>
                <p className="font-medium">Backup</p>
                <p className="text-sm text-gray-500">In progress</p>
              </div>
            </div>
          </Card>
        </div>

        {/* System Performance Chart */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">SYSTEM PERFORMANCE OVERVIEW</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">System Performance Chart</p>
              <p className="text-sm text-gray-400">Tenant usage, revenue, system health, and growth metrics</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
