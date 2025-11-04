'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  Users,
  DollarSign,
  ShoppingCart,
  Package,
  Eye,
  Calendar,
  ArrowRight,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';

export default function AnalyticsPage() {
  const analyticsModules = [
    {
      title: 'Sales Analytics',
      description: 'Revenue trends, sales performance, and growth metrics',
      icon: TrendingUp,
      href: '/analytics/sales',
      stats: '15% growth',
      color: 'text-green-600'
    },
    {
      title: 'Customer Analytics',
      description: 'Customer behavior, segmentation, and loyalty insights',
      icon: Users,
      href: '/analytics/customers',
      stats: '2,456 customers',
      color: 'text-blue-600'
    },
    {
      title: 'Financial Analytics',
      description: 'P&L analysis, cash flow, and financial performance',
      icon: DollarSign,
      href: '/analytics/financial',
      stats: '₹2.5M revenue',
      color: 'text-purple-600'
    },
    {
      title: 'Inventory Analytics',
      description: 'Stock levels, turnover rates, and inventory optimization',
      icon: Package,
      href: '/analytics/inventory',
      stats: '5,678 items',
      color: 'text-orange-600'
    },
    {
      title: 'HR Analytics',
      description: 'Employee performance, attendance, and workforce insights',
      icon: Users,
      href: '/analytics/hr',
      stats: '245 employees',
      color: 'text-cyan-600'
    },
    {
      title: 'Operational Analytics',
      description: 'Store performance, operational efficiency, and KPIs',
      icon: BarChart3,
      href: '/analytics/operations',
      stats: '12 stores',
      color: 'text-red-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
            <p className="text-muted-foreground dark:text-gray-400">Comprehensive business intelligence and insights</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600 dark:text-green-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground dark:text-gray-400">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹2.5M</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 ml-1">+15%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground dark:text-gray-400">Active Customers</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2,456</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 ml-1">+8%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground dark:text-gray-400">Orders Today</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">156</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 ml-1">+12%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground dark:text-gray-400">Inventory Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹1.2M</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 ml-1">+5%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analyticsModules.map((module, index) => {
            const Icon = module.icon;
            const darkColor = module.color.replace('text-green-600', 'text-green-400')
              .replace('text-blue-600', 'text-blue-400')
              .replace('text-purple-600', 'text-purple-400')
              .replace('text-orange-600', 'text-orange-400')
              .replace('text-cyan-600', 'text-cyan-400')
              .replace('text-red-600', 'text-red-400');
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 ${module.color} dark:${darkColor}`} />
                    <CardTitle className="text-lg text-gray-900 dark:text-white">{module.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground dark:text-gray-400 mb-4">{module.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground dark:text-gray-400">
                      {module.stats}
                    </span>
                    <Link href={module.href}>
                      <Button variant="outline" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Reports */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Monthly Sales Report</p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">Generated 2 hours ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Customer Analytics Report</p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">Generated 1 day ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Inventory Report</p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">Generated 3 days ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
