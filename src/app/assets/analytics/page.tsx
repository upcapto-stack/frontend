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
  Clock,
  Users,
  Star,
  Package,
  Wrench,
  Shield,
  Archive,
  PieChart,
  LineChart,
  Activity
} from 'lucide-react';

export default function AssetAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const keyMetrics = [
    {
      title: 'Total Assets',
      value: '2,500',
      change: '+5%',
      description: 'Compared to last month',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'Asset Value',
      value: '₹25.5M',
      change: '+12%',
      description: 'Total asset value',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Depreciation',
      value: '₹5.2M',
      change: '+8%',
      description: 'Total depreciation',
      icon: TrendingDown,
      color: 'text-red-600'
    },
    {
      title: 'Maintenance Cost',
      value: '₹1.8M',
      change: '-3%',
      description: 'This year maintenance',
      icon: Wrench,
      color: 'text-yellow-600'
    }
  ];

  const assetCategories = [
    {
      name: 'IT Equipment',
      count: 1200,
      value: 15000000,
      percentage: 48,
      color: 'bg-blue-500'
    },
    {
      name: 'Furniture',
      count: 800,
      value: 8000000,
      percentage: 32,
      color: 'bg-green-500'
    },
    {
      name: 'Office Equipment',
      count: 500,
      value: 2500000,
      percentage: 20,
      color: 'bg-yellow-500'
    }
  ];

  const maintenanceTrends = [
    {
      month: 'Jan',
      scheduled: 45,
      completed: 42,
      cost: 150000
    },
    {
      month: 'Feb',
      scheduled: 38,
      completed: 35,
      cost: 120000
    },
    {
      month: 'Mar',
      scheduled: 52,
      completed: 48,
      cost: 180000
    },
    {
      month: 'Apr',
      scheduled: 41,
      completed: 38,
      cost: 140000
    },
    {
      month: 'May',
      scheduled: 47,
      completed: 44,
      cost: 160000
    },
    {
      month: 'Jun',
      scheduled: 39,
      completed: 36,
      cost: 130000
    }
  ];

  const topAssets = [
    {
      name: 'Dell Server - PowerEdge R740',
      category: 'IT Equipment',
      value: 150000,
      depreciation: 30000,
      utilization: 95,
      maintenance: 2
    },
    {
      name: 'Executive Desk - Steelcase',
      category: 'Furniture',
      value: 35000,
      depreciation: 7000,
      utilization: 100,
      maintenance: 1
    },
    {
      name: 'HP LaserJet Printer',
      category: 'Office Equipment',
      value: 25000,
      depreciation: 7000,
      utilization: 85,
      maintenance: 3
    },
    {
      name: 'Dell Laptop - XPS 13',
      category: 'IT Equipment',
      value: 75000,
      depreciation: 15000,
      utilization: 90,
      maintenance: 1
    },
    {
      name: 'Ergonomic Chair - Herman Miller',
      category: 'Furniture',
      value: 15000,
      depreciation: 3000,
      utilization: 100,
      maintenance: 0
    }
  ];

  const getTrendIcon = (trend: string) => {
    return trend.startsWith('+') ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const getUtilizationBadge = (utilization: number) => {
    if (utilization >= 90) {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">High</Badge>;
    } else if (utilization >= 70) {
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Low</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Analyze asset trends and performance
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
              Export Analytics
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
                  {getTrendIcon(metric.change)}
                  <metric.icon className="h-8 w-8 text-gray-400" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Asset Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <PieChart className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Asset Distribution by Category</h3>
            </div>
            <div className="space-y-4">
              {assetCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${category.color}`}></div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{category.count} assets</p>
                    <p className="text-sm text-gray-500">₹{category.value.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <LineChart className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">Asset Value Trends</h3>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">Value Trends Chart</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Asset value trends over time
                </p>
              </div>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Total Value</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Depreciation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Maintenance Cost</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Maintenance Trends */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Maintenance Trends</h3>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <div className="mb-4">
              <h4 className="text-lg font-medium mb-2">Maintenance Trends Chart</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Maintenance scheduling and completion trends
              </p>
            </div>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Scheduled</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>Cost</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Assets */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Star className="h-5 w-5 text-yellow-500" />
            <h3 className="text-lg font-semibold">Top Assets by Value</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Asset</th>
                  <th className="text-left py-3 px-4 font-medium">Category</th>
                  <th className="text-left py-3 px-4 font-medium">Value</th>
                  <th className="text-left py-3 px-4 font-medium">Depreciation</th>
                  <th className="text-left py-3 px-4 font-medium">Utilization</th>
                  <th className="text-left py-3 px-4 font-medium">Maintenance</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topAssets.map((asset, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{asset.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{asset.category}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span>₹{asset.value.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">₹{asset.depreciation.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getUtilizationBadge(asset.utilization)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{asset.maintenance} times</span>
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
                  <span className="font-medium">Asset Utilization Rate</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">87%</p>
                  <p className="text-sm text-gray-500">Average utilization</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Wrench className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">Maintenance Efficiency</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-600">92%</p>
                  <p className="text-sm text-gray-500">On-time completion</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">Cost per Asset</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">₹10,200</p>
                  <p className="text-sm text-gray-500">Annual maintenance</p>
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
                  Asset utilization rate is at 87%, which is above the industry average.
                </p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800 dark:text-yellow-200">Optimization Opportunity</span>
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Consider improving maintenance scheduling to reduce costs.
                </p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800 dark:text-blue-200">Growth Opportunity</span>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Asset value is growing steadily. Consider expanding asset portfolio.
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>Trend Analysis</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <PieChart className="h-6 w-6" />
              <span>Distribution Analysis</span>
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
