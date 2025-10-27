'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Building,
  DollarSign,
  Calendar,
  Eye,
  Download,
  Filter,
  Target,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react';

export default function PurchaseAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const keyMetrics = [
    {
      title: 'Purchase Volume',
      value: '+15%',
      change: 'positive',
      description: 'Compared to last month',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Cost Savings',
      value: '8%',
      change: 'positive',
      description: 'Average savings achieved',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'Vendor Performance',
      value: '92%',
      change: 'positive',
      description: 'On-time delivery rate',
      icon: Building,
      color: 'text-purple-600'
    },
    {
      title: 'Approval Rate',
      value: '83%',
      change: 'positive',
      description: 'Purchase order approval rate',
      icon: CheckCircle,
      color: 'text-orange-600'
    }
  ];

  const topVendors = [
    {
      name: 'ABC Corporation',
      totalValue: 1200000,
      orders: 150,
      performance: 95,
      trend: 'up'
    },
    {
      name: 'XYZ Limited',
      totalValue: 800000,
      orders: 100,
      performance: 90,
      trend: 'up'
    },
    {
      name: 'DEF Industries',
      totalValue: 600000,
      orders: 75,
      performance: 85,
      trend: 'down'
    },
    {
      name: 'GHI Company',
      totalValue: 400000,
      orders: 50,
      performance: 80,
      trend: 'up'
    },
    {
      name: 'JKL Corporation',
      totalValue: 300000,
      orders: 40,
      performance: 75,
      trend: 'down'
    }
  ];

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const getPerformanceBadge = (performance: number) => {
    if (performance >= 90) {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>;
    } else if (performance >= 80) {
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Good</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Needs Improvement</Badge>;
    }
  };

  const getChangeIcon = (change: string) => {
    return change === 'positive' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Purchase Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Analytics and insights for purchase management
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyMetrics.map((metric, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {metric.title}
                  </p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {getChangeIcon(metric.change)}
                  <metric.icon className="h-8 w-8 text-gray-400" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Purchase Trends */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Purchase Trends</h3>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <div className="mb-4">
              <h4 className="text-lg font-medium mb-2">Purchase Trends Chart</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Visual representation of purchase trends over time
              </p>
            </div>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Purchase Value</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Cost Savings</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span>Vendor Performance</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Vendors by Performance */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Top Vendors by Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Vendor</th>
                  <th className="text-left py-3 px-4 font-medium">Total Value</th>
                  <th className="text-left py-3 px-4 font-medium">Orders</th>
                  <th className="text-left py-3 px-4 font-medium">Performance</th>
                  <th className="text-left py-3 px-4 font-medium">Trend</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topVendors.map((vendor, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{vendor.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span>₹{vendor.totalValue.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span>{vendor.orders}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getPerformanceBadge(vendor.performance)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(vendor.trend)}
                        <span className="text-sm text-gray-500">
                          {vendor.trend === 'up' ? 'Improving' : 'Declining'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Performance Metrics</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-medium">On-time Delivery</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">92%</p>
                  <p className="text-sm text-gray-500">+5% from last month</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">Cost Savings</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">8%</p>
                  <p className="text-sm text-gray-500">Average savings</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">Processing Time</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-600">2.5 days</p>
                  <p className="text-sm text-gray-500">Average approval time</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">Recommendations</h3>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800 dark:text-green-200">Excellent Performance</span>
                </div>
                <p className="text-sm text-green-700 dark:text-green-300">
                  ABC Corporation is performing exceptionally well with 95% on-time delivery.
                </p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800 dark:text-yellow-200">Needs Attention</span>
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  JKL Corporation's performance has declined to 75%. Consider reviewing the relationship.
                </p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800 dark:text-blue-200">Growth Opportunity</span>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Consider increasing orders with XYZ Limited due to their consistent performance.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Analytics Tools */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Analytics Tools</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>Trend Analysis</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Target className="h-6 w-6" />
              <span>Performance Metrics</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Filter className="h-6 w-6" />
              <span>Custom Reports</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
