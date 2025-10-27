'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar,
  AlertTriangle,
  XCircle,
  Clock,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Download,
  Eye,
  ArrowRight,
  AlertCircle,
  Trash2,
  Percent,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';

export default function ExpiryTrackingPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const expiryStats = [
    {
      title: 'Expiring Soon',
      count: 50,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      icon: AlertTriangle,
      href: '/inventory/expiry?filter=soon'
    },
    {
      title: 'Expired Items',
      count: 15,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      icon: XCircle,
      href: '/inventory/expiry?filter=expired'
    },
    {
      title: 'Total Expiry',
      count: 200,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      icon: Calendar,
      href: '/inventory/expiry?filter=all'
    },
    {
      title: 'Average Days',
      count: 45,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      icon: Clock,
      href: '/inventory/expiry?filter=average'
    }
  ];

  const expiringSoonItems = [
    {
      id: 'MED001',
      name: 'Medicine A',
      currentStock: 50,
      expiryDate: '2024-01-20',
      daysLeft: 5,
      status: 'warning',
      category: 'Healthcare'
    },
    {
      id: 'MED002',
      name: 'Medicine B',
      currentStock: 25,
      expiryDate: '2024-01-22',
      daysLeft: 7,
      status: 'warning',
      category: 'Healthcare'
    },
    {
      id: 'MED003',
      name: 'Medicine C',
      currentStock: 30,
      expiryDate: '2024-01-25',
      daysLeft: 10,
      status: 'warning',
      category: 'Healthcare'
    },
    {
      id: 'MED004',
      name: 'Medicine D',
      currentStock: 15,
      expiryDate: '2024-01-18',
      daysLeft: 3,
      status: 'critical',
      category: 'Healthcare'
    },
    {
      id: 'MED005',
      name: 'Medicine E',
      currentStock: 40,
      expiryDate: '2024-01-30',
      daysLeft: 15,
      status: 'warning',
      category: 'Healthcare'
    }
  ];

  const expiredItems = [
    {
      id: 'MED006',
      name: 'Medicine F',
      expiredStock: 20,
      expiryDate: '2024-01-10',
      daysOver: 5,
      category: 'Healthcare'
    },
    {
      id: 'MED007',
      name: 'Medicine G',
      expiredStock: 10,
      expiryDate: '2024-01-12',
      daysOver: 3,
      category: 'Healthcare'
    },
    {
      id: 'MED008',
      name: 'Medicine H',
      expiredStock: 5,
      expiryDate: '2024-01-08',
      daysOver: 7,
      category: 'Healthcare'
    },
    {
      id: 'MED009',
      name: 'Medicine I',
      expiredStock: 15,
      expiryDate: '2024-01-05',
      daysOver: 10,
      category: 'Healthcare'
    }
  ];

  const expiryAlerts = [
    {
      id: 1,
      message: 'Medicine D expires in 3 days - Urgent action required',
      type: 'critical',
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 2,
      message: 'Medicine A expires in 5 days - Consider discount',
      type: 'warning',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 3,
      message: 'Medicine B expires in 7 days - Monitor closely',
      type: 'warning',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      message: 'Medicine C expires in 10 days - Plan disposal',
      type: 'info',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'warning':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">⚠️ Warning</Badge>;
      case 'critical':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">🔴 Critical</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      default:
        return <Clock className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⏰ Expiry Tracking</h1>
            <p className="text-gray-600 dark:text-gray-400">Track product expiry dates and manage inventory lifecycle</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Calendar className="h-4 w-4 mr-2" />
              Set Expiry Alerts
            </Button>
          </div>
        </div>

        {/* Expiry Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expiryStats.map((stat, index) => {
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
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.count} items</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href={stat.href}>
                      <Button variant="ghost" size="sm" className="w-full text-left justify-start p-0 h-auto">
                        <span className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                          View List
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

        {/* Expiry Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              Expiry Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expiryAlerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg ${alert.bgColor} border-l-4 ${alert.color.replace('text-', 'border-')}`}>
                  <div className="flex items-center space-x-3">
                    {getAlertIcon(alert.type)}
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{alert.message}</p>
                  </div>
                </div>
              ))}
              <div className="pt-3">
                <Button variant="outline" size="sm">
                  View All Alerts
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expiring Soon Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Expiring Soon Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Product</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Current Stock</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Expiry Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Days Left</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expiringSoonItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{item.id}</p>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{item.currentStock}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{item.expiryDate}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{item.daysLeft}</td>
                      <td className="p-4">{getStatusBadge(item.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          {item.status === 'critical' ? (
                            <Button variant="outline" size="sm" className="bg-red-50 hover:bg-red-100 text-red-700 border-red-200">
                              Urgent
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm" className="bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200">
                              Discount
                            </Button>
                          )}
                          <Link href={`/inventory/products/${item.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Expired Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <XCircle className="h-5 w-5 mr-2" />
              Expired Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Product</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Expired Stock</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Expiry Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Days Over</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expiredItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{item.id}</p>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-gray-900 dark:text-white">{item.expiredStock}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{item.expiryDate}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{item.daysOver}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className="bg-red-50 hover:bg-red-100 text-red-700 border-red-200">
                            Dispose
                          </Button>
                          <Link href={`/inventory/products/${item.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Expiry Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Expiry Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Expiry trends chart</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
