'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Building, 
  DollarSign, 
  TrendingUp, 
  Store,
  ShoppingCart,
  Package,
  UserCheck,
  Activity,
  BarChart3,
  Plus,
  Eye,
  Edit,
  Settings,
  Bell,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';

export default function CompanyDashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const companyStats = [
    {
      title: 'Total Employees',
      value: '500',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Stores',
      value: '25',
      change: '+2',
      trend: 'up',
      icon: Store,
      color: 'text-green-600',
      action: 'View Stores'
    },
    {
      title: 'Total Sales',
      value: '₹2,500,000',
      change: '+15%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-600',
      action: 'View Sales'
    },
    {
      title: 'Monthly Revenue',
      value: '₹500,000',
      change: '+8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-600',
      action: 'View Revenue'
    },
    {
      title: 'Inventory Value',
      value: '₹1,200,000',
      change: '+5%',
      trend: 'up',
      icon: Package,
      color: 'text-orange-600',
      action: 'View Inventory'
    },
    {
      title: 'Pending Orders',
      value: '150',
      change: '-10%',
      trend: 'down',
      icon: ShoppingCart,
      color: 'text-yellow-600',
      action: 'View Orders'
    },
    {
      title: 'Active Customers',
      value: '2,500',
      change: '+20%',
      trend: 'up',
      icon: UserCheck,
      color: 'text-cyan-600',
      action: 'View Customers'
    },
    {
      title: 'System Health',
      value: '99.9%',
      change: '+0.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-green-600',
      action: 'View Health'
    }
  ];

  const quickActions = [
    { title: 'HR', icon: Users, href: '/hr', color: 'bg-blue-500' },
    { title: 'Stores', icon: Store, href: '/stores', color: 'bg-green-500' },
    { title: 'Sales', icon: DollarSign, href: '/sales', color: 'bg-purple-500' },
    { title: 'Inventory', icon: Package, href: '/inventory', color: 'bg-orange-500' },
    { title: 'Analytics', icon: BarChart3, href: '/analytics', color: 'bg-cyan-500' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'store_opened',
      message: 'New store opened: Store #26 (Mumbai)',
      timestamp: 'Today, 10:30 AM',
      icon: Store,
      color: 'text-green-500'
    },
    {
      id: 2,
      type: 'employees_joined',
      message: '5 new employees joined: Sales team',
      timestamp: 'Today, 09:15 AM',
      icon: Users,
      color: 'text-blue-500'
    },
    {
      id: 3,
      type: 'sales_target',
      message: 'Sales target achieved: ₹50,000',
      timestamp: 'Today, 08:45 AM',
      icon: DollarSign,
      color: 'text-purple-500'
    },
    {
      id: 4,
      type: 'inventory_restocked',
      message: 'Inventory restocked: 500 items',
      timestamp: 'Yesterday, 16:20 PM',
      icon: Package,
      color: 'text-orange-500'
    },
    {
      id: 5,
      type: 'customers_onboarded',
      message: 'New customer onboarded: 100 customers',
      timestamp: 'Yesterday, 14:30 PM',
      icon: UserCheck,
      color: 'text-cyan-500'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              🏢 ABC CORPORATION DASHBOARD
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete company overview and management
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search company data..."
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

        {/* Company Overview Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">COMPANY OVERVIEW STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyStats.map((stat, index) => (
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
            <div className="grid grid-cols-5 gap-4">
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

        {/* Recent Company Activities */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">RECENT COMPANY ACTIVITIES</h2>
            <Button variant="outline" size="sm">VIEW ALL ACTIVITIES</Button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <activity.icon className={`h-6 w-6 ${activity.color} flex-shrink-0 mt-1`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Company Performance Chart */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">COMPANY PERFORMANCE OVERVIEW</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Performance Chart</p>
              <p className="text-sm text-gray-400">Revenue, Sales, Employee Performance, Store Performance</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
