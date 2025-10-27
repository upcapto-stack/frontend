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
  Activity,
  Globe,
  Zap,
  Loader,
  BookOpen,
  TestTube,
  Settings
} from 'lucide-react';

export default function ApiAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const keyMetrics = [
    {
      title: 'Total Requests',
      value: '1.2M',
      change: '+15%',
      description: 'Compared to last month',
      icon: Globe,
      color: 'text-blue-600'
    },
    {
      title: 'Average Response Time',
      value: '45ms',
      change: '-8%',
      description: 'Average response time',
      icon: Clock,
      color: 'text-green-600'
    },
    {
      title: 'Success Rate',
      value: '99.9%',
      change: '+0.1%',
      description: 'API success rate',
      icon: CheckCircle,
      color: 'text-purple-600'
    },
    {
      title: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      description: 'API error rate',
      icon: AlertTriangle,
      color: 'text-red-600'
    }
  ];

  const apiPerformance = [
    {
      name: 'User Management API',
      requests: 15000,
      responseTime: 25,
      successRate: 99.8,
      errors: 30,
      uptime: 99.9
    },
    {
      name: 'Payment Processing API',
      requests: 8500,
      responseTime: 65,
      successRate: 99.5,
      errors: 42,
      uptime: 99.7
    },
    {
      name: 'Inventory API',
      requests: 12000,
      responseTime: 35,
      successRate: 99.9,
      errors: 12,
      uptime: 99.8
    },
    {
      name: 'Notification API',
      requests: 25000,
      responseTime: 20,
      successRate: 99.7,
      errors: 75,
      uptime: 99.9
    },
    {
      name: 'Analytics API',
      requests: 5000,
      responseTime: 80,
      successRate: 99.6,
      errors: 20,
      uptime: 99.9
    }
  ];

  const getTrendIcon = (trend: string) => {
    return trend.startsWith('+') ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const getPerformanceBadge = (rate: number) => {
    if (rate >= 99.5) {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>;
    } else if (rate >= 99) {
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Good</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Poor</Badge>;
    }
  };

  const getResponseTimeColor = (time: number) => {
    if (time > 100) return 'text-red-600';
    if (time > 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Analyze API usage and performance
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

        {/* API Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <PieChart className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">API Request Distribution</h3>
            </div>
            <div className="space-y-3">
              {apiPerformance.map((api, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}></div>
                    <span className="font-medium">{api.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600">{api.requests.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">requests</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <LineChart className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">API Performance Trends</h3>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">Performance Trends Chart</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  API performance metrics over time
                </p>
              </div>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Response Time</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Success Rate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Request Volume</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* API Performance Table */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">API Performance Details</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">API</th>
                  <th className="text-left py-3 px-4 font-medium">Requests</th>
                  <th className="text-left py-3 px-4 font-medium">Response Time</th>
                  <th className="text-left py-3 px-4 font-medium">Success Rate</th>
                  <th className="text-left py-3 px-4 font-medium">Errors</th>
                  <th className="text-left py-3 px-4 font-medium">Uptime</th>
                  <th className="text-left py-3 px-4 font-medium">Performance</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {apiPerformance.map((api, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{api.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{api.requests.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className={`font-medium ${getResponseTimeColor(api.responseTime)}`}>
                          {api.responseTime}ms
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="font-medium">{api.successRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-red-600">{api.errors}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{api.uptime}%</span>
                    </td>
                    <td className="py-3 px-4">
                      {getPerformanceBadge(api.successRate)}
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
                  <span className="font-medium">Average Success Rate</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">99.7%</p>
                  <p className="text-sm text-gray-500">Across all APIs</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">Average Response Time</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">45ms</p>
                  <p className="text-sm text-gray-500">Global average</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Globe className="h-5 w-5 text-purple-500" />
                  <span className="font-medium">Total Requests</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600">1.2M</p>
                  <p className="text-sm text-gray-500">This month</p>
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
                  Overall API performance is excellent with 99.7% success rate.
                </p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800 dark:text-yellow-200">Optimization Opportunity</span>
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Consider optimizing Payment Processing API response time.
                </p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800 dark:text-blue-200">Growth Opportunity</span>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  API usage is growing steadily. Consider scaling infrastructure.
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
