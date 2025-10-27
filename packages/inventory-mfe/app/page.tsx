'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  AlertTriangle, 
  BarChart3, 
  Plus, 
  Search, 
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Warehouse,
  Tag,
  FileText,
  Settings
} from 'lucide-react';

export default function InventoryHome() {
  const quickStats = [
    {
      title: 'Total Items',
      value: '1,350',
      change: '+5.2%',
      icon: <Package className="h-6 w-6" />,
      color: 'blue'
    },
    {
      title: 'In Stock',
      value: '1,250',
      change: '+2.1%',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'green'
    },
    {
      title: 'Low Stock',
      value: '45',
      change: '-12.3%',
      icon: <AlertTriangle className="h-6 w-6" />,
      color: 'yellow'
    },
    {
      title: 'Out of Stock',
      value: '55',
      change: '+8.7%',
      icon: <ShoppingCart className="h-6 w-6" />,
      color: 'red'
    },
    {
      title: 'Total Value',
      value: '₹45.2L',
      change: '+15.4%',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'purple'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Item',
      description: 'Add a new inventory item',
      icon: <Plus className="h-8 w-8" />,
      color: 'blue',
      href: '/add-item'
    },
    {
      title: 'View Dashboard',
      description: 'Comprehensive inventory overview',
      icon: <BarChart3 className="h-8 w-8" />,
      color: 'green',
      href: '/dashboard'
    },
    {
      title: 'Low Stock Alerts',
      description: 'Items requiring attention',
      icon: <AlertTriangle className="h-8 w-8" />,
      color: 'red',
      href: '/low-stock'
    },
    {
      title: 'Product Master',
      description: 'Manage product catalog',
      icon: <Package className="h-8 w-8" />,
      color: 'purple',
      href: '/product-master'
    },
    {
      title: 'Analytics',
      description: 'Inventory insights and trends',
      icon: <TrendingUp className="h-8 w-8" />,
      color: 'orange',
      href: '/analytics'
    },
    {
      title: 'Reports',
      description: 'Generate inventory reports',
      icon: <FileText className="h-8 w-8" />,
      color: 'indigo',
      href: '/reports'
    }
  ];

  const recentActivities = [
    { action: 'Stock adjusted for Dell Laptop', time: '2 hours ago', type: 'adjustment' },
    { action: 'New item added: Office Chair', time: '4 hours ago', type: 'addition' },
    { action: 'Low stock alert for Mouse', time: '6 hours ago', type: 'alert' },
    { action: 'Purchase order created', time: '8 hours ago', type: 'purchase' },
    { action: 'Stock received for HP Printer', time: '1 day ago', type: 'receipt' }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'adjustment':
        return <Settings className="h-4 w-4 text-blue-600" />;
      case 'addition':
        return <Plus className="h-4 w-4 text-green-600" />;
      case 'alert':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'purchase':
        return <ShoppingCart className="h-4 w-4 text-purple-600" />;
      case 'receipt':
        return <Package className="h-4 w-4 text-orange-600" />;
      default:
        return <Package className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📦 Inventory Management</h1>
            <p className="text-gray-600 mt-2">Comprehensive inventory management system for your business</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search inventory..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {quickStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-xs ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${
                  stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  stat.color === 'green' ? 'bg-green-100 text-green-600' :
                  stat.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                  stat.color === 'red' ? 'bg-red-100 text-red-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-24 flex flex-col items-center justify-center space-y-2 hover:bg-gray-50"
                  >
                    <div className={`p-3 rounded-lg ${
                      action.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'green' ? 'bg-green-100 text-green-600' :
                      action.color === 'red' ? 'bg-red-100 text-red-600' :
                      action.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                      action.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                      'bg-indigo-100 text-indigo-600'
                    }`}>
                      {action.icon}
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-sm">{action.title}</div>
                      <div className="text-xs text-gray-600">{action.description}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Module Overview */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Inventory Modules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
                <Package className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Product Management</h3>
                <p className="text-sm text-gray-600">Manage products, categories, and specifications</p>
              </div>
              <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
                <Warehouse className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Stock Management</h3>
                <p className="text-sm text-gray-600">Track stock levels and movements</p>
              </div>
              <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
                <AlertTriangle className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 mb-2">Alert System</h3>
                <p className="text-sm text-gray-600">Low stock alerts and notifications</p>
              </div>
            <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
              <BarChart3 className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">Analytics</h3>
              <p className="text-sm text-gray-600">Comprehensive reporting and insights</p>
            </div>
            <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
              <Search className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">Search & Filter</h3>
              <p className="text-sm text-gray-600">Advanced search and filtering</p>
            </div>
            <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
              <Package className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">Mobile View</h3>
              <p className="text-sm text-gray-600">Mobile-optimized interface</p>
            </div>
            <div className="text-center p-6 border rounded-lg hover:bg-gray-50">
              <BarChart3 className="h-12 w-12 text-violet-600 mx-auto mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">Charts</h3>
              <p className="text-sm text-gray-600">Interactive data visualizations</p>
            </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}