'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Plus,
  BarChart3,
  Settings,
  Activity,
  Clock,
  ArrowRight,
  Eye,
  AlertCircle,
  XCircle,
  Calendar,
  DollarSign,
  Percent,
  ShoppingCart
} from 'lucide-react';
import Link from 'next/link';

export default function InventoryDashboardPage() {
  const inventoryStats = [
    {
      title: 'Total Items',
      value: '1,250',
      change: '+5.2%',
      changeType: 'positive',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View All',
      href: '/inventory/products'
    },
    {
      title: 'In Stock',
      value: '1,100',
      change: '+2.1%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View In Stock',
      href: '/inventory/stock'
    },
    {
      title: 'Low Stock',
      value: '75',
      change: '-12.5%',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      action: 'View Low Stock',
      href: '/inventory/stock?filter=low'
    },
    {
      title: 'Out of Stock',
      value: '25',
      change: '+8.3%',
      changeType: 'negative',
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Out',
      href: '/inventory/stock?filter=out'
    },
    {
      title: 'Total Value',
      value: '₹2,500,000',
      change: '+15.2%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Report',
      href: '/inventory/reports'
    },
    {
      title: 'Average Price',
      value: '₹2,000',
      change: '+3.1%',
      changeType: 'positive',
      icon: Percent,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      action: 'View Chart',
      href: '/inventory/analytics'
    },
    {
      title: 'Expiring Soon',
      value: '50',
      change: '+25.0%',
      changeType: 'negative',
      icon: Calendar,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      action: 'View Details',
      href: '/inventory/expiry'
    },
    {
      title: 'Expired Items',
      value: '15',
      change: '-5.0%',
      changeType: 'positive',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Details',
      href: '/inventory/expiry?filter=expired'
    }
  ];

  const quickActions = [
    {
      title: 'Add Product',
      icon: Plus,
      href: '/inventory/products/add',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Stock Count',
      icon: Package,
      href: '/inventory/stock/count',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Reports',
      icon: BarChart3,
      href: '/inventory/reports',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Settings',
      icon: Settings,
      href: '/inventory/settings',
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'stock_count',
      message: 'Stock count completed for Store A',
      time: 'Today, 10:30 AM',
      icon: Package,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'low_stock',
      message: 'Low stock alert for Medicine A',
      time: 'Today, 09:15 AM',
      icon: AlertTriangle,
      color: 'text-orange-600'
    },
    {
      id: 3,
      type: 'product_added',
      message: 'New product added: Laptop Dell',
      time: 'Today, 08:45 AM',
      icon: Plus,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'transfer',
      message: 'Stock transfer from Store A to Store B',
      time: 'Yesterday, 16:20 PM',
      icon: ArrowRight,
      color: 'text-purple-600'
    },
    {
      id: 5,
      type: 'expiry',
      message: 'Expiry alert for Medicine B',
      time: 'Yesterday, 14:30 PM',
      icon: Calendar,
      color: 'text-red-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Inventory Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Comprehensive inventory management and monitoring</p>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="/inventory/products/add">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </Link>
            <Link href="/inventory/reports">
              <Button variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                Reports
              </Button>
            </Link>
          </div>
        </div>

        {/* Inventory Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {inventoryStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant={stat.changeType === 'positive' ? 'default' : 'destructive'}
                        className={`text-xs ${
                          stat.changeType === 'positive' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                            : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                        }`}
                      >
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href={stat.href}>
                      <Button variant="ghost" size="sm" className="w-full text-left justify-start p-0 h-auto">
                        <span className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                          {stat.action}
                        </span>
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link key={index} href={action.href}>
                    <Button className={`w-full ${action.color} text-white hover:shadow-lg transition-all duration-200`}>
                      <Icon className="h-4 w-4 mr-2" />
                      {action.title}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Inventory Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Recent Inventory Activities
              </div>
              <Link href="/inventory/activities">
                <Button variant="outline" size="sm">
                  View All Activities
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <div className={`p-2 rounded-full bg-white dark:bg-gray-700 shadow-sm`}>
                      <Icon className={`h-4 w-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Stock Level Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Stock Level Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Stock level chart will be displayed here</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
