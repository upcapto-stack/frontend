'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Crown,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Clock,
  Calendar,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  Store,
  UserCheck,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  Globe,
  Server,
  Database,
  Lock,
  Activity,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';

export default function SuperAdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const systemStats = {
    totalTenants: 47,
    totalUsers: 2847,
    totalRevenue: 2847392,
    activeModules: 87,
    systemUptime: '99.9%',
    lastBackup: '2 hours ago',
    securityAlerts: 3,
    performanceScore: 94
  };

  const recentActivities = [
    {
      id: 1,
      type: 'tenant_created',
      message: 'New tenant "TechCorp Solutions" registered',
      time: '5 minutes ago',
      user: 'System',
      icon: Building2,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'user_login',
      message: 'Admin login from IP 192.168.1.100',
      time: '12 minutes ago',
      user: 'admin@etelios.com',
      icon: UserCheck,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'security_alert',
      message: 'Suspicious activity detected in Tenant #23',
      time: '1 hour ago',
      user: 'Security System',
      icon: AlertCircle,
      color: 'text-red-600'
    },
    {
      id: 4,
      type: 'backup_completed',
      message: 'Daily backup completed successfully',
      time: '2 hours ago',
      user: 'Backup System',
      icon: Database,
      color: 'text-purple-600'
    }
  ];

  const tenantMetrics = [
    { name: 'Active Tenants', value: 47, change: '+3', trend: 'up' },
    { name: 'Total Users', value: '2,847', change: '+127', trend: 'up' },
    { name: 'Monthly Revenue', value: '₹28.4M', change: '+12%', trend: 'up' },
    { name: 'System Uptime', value: '99.9%', change: '+0.1%', trend: 'up' }
  ];

  const moduleStats = [
    { name: 'HRMS', users: 1247, revenue: 1250000, status: 'active' },
    { name: 'CRM', users: 892, revenue: 890000, status: 'active' },
    { name: 'Financial', users: 456, revenue: 456000, status: 'active' },
    { name: 'Inventory', users: 234, revenue: 234000, status: 'active' },
    { name: 'Sales', users: 567, revenue: 567000, status: 'active' },
    { name: 'Analytics', users: 123, revenue: 123000, status: 'beta' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <Crown className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    👑 SUPER ADMIN DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    God Mode - Complete System Control
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tenants, users, modules..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className="relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
            </div>
          </div>
          </div>
        </header>

        <div className="flex">
          {/* Sidebar */}
          <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex flex-col h-full">
              <nav className="flex-1 px-4 py-6 space-y-2">
                <a href="#" className="flex items-center px-4 py-2 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Settings className="h-4 w-4 mr-2" />
                  System Settings
                </a>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6 lg:ml-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="tenants">Tenants</TabsTrigger>
                <TabsTrigger value="modules">Modules</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {tenantMetrics.map((metric, index) => (
                    <Card key={index}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                          {metric.name}
                        </CardTitle>
                        {metric.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : metric.trend === 'down' ? (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        ) : (
                          <Minus className="h-4 w-4 text-gray-400" />
                        )}
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{metric.value}</div>
                        <p className="text-xs text-gray-500 mt-1">
                          <span className={metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-500'}>
                            {metric.change}
                          </span>{' '}
                          from last month
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Recent Activities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Bell className="h-5 w-5 mr-2" />
                      Recent Activities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentActivities.map((activity) => {
                        const IconComponent = activity.icon;
                        return (
                          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                            <div className={`${activity.color} mt-1`}>
                              <IconComponent className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {activity.message}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {activity.user} • {activity.time}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tenants" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>All Tenants</CardTitle>
                    <CardDescription>Manage all tenant accounts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <Search className="h-4 w-4 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search tenants..."
                            className="border-0 focus:ring-0 text-sm"
                          />
                        </div>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Tenant
                        </Button>
                      </div>
                      <div className="border rounded-lg">
                        <table className="w-full">
                          <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Tenant</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Users</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {moduleStats.slice(0, 5).map((module, index) => (
                              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                                <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                                  {module.name}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                                  {module.users}
                                </td>
                                <td className="px-4 py-3">
                                  <Badge variant={module.status === 'active' ? 'default' : 'secondary'}>
                                    {module.status}
                                  </Badge>
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Settings className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="modules" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>System Modules</CardTitle>
                    <CardDescription>Manage all system modules</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {moduleStats.map((module, index) => (
                        <Card key={index}>
                          <CardHeader>
                            <CardTitle className="text-lg">{module.name}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Users:</span>
                                <span className="text-sm font-medium">{module.users}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Revenue:</span>
                                <span className="text-sm font-medium">₹{module.revenue.toLocaleString()}</span>
                              </div>
                              <Badge variant={module.status === 'active' ? 'default' : 'secondary'} className="mt-2">
                                {module.status}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>System Analytics</CardTitle>
                    <CardDescription>Comprehensive system analytics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm text-gray-600 dark:text-gray-400">System Uptime</span>
                              <span className="text-sm font-medium">{systemStats.systemUptime}</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div className="bg-green-600 h-2 rounded-full" style={{ width: '99.9%' }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm text-gray-600 dark:text-gray-400">Performance Score</span>
                              <span className="text-sm font-medium">{systemStats.performanceScore}%</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${systemStats.performanceScore}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-4">System Information</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Last Backup</span>
                            <span className="text-sm font-medium">{systemStats.lastBackup}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Security Alerts</span>
                            <span className="text-sm font-medium text-red-600">{systemStats.securityAlerts}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Active Modules</span>
                            <span className="text-sm font-medium">{systemStats.activeModules}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    );
}