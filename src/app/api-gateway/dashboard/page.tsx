'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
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
  Globe,
  Zap,
  Activity,
  Shield,
  Loader,
  BookOpen,
  TestTube,
  BarChart3
} from 'lucide-react';

export default function ApiGatewayDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const keyMetrics = [
    {
      title: 'Total APIs',
      value: '150',
      change: '+12%',
      description: 'Compared to last month',
      icon: Globe,
      color: 'text-blue-600'
    },
    {
      title: 'Request Rate',
      value: '1.2M/min',
      change: '+8%',
      description: 'Requests per minute',
      icon: Zap,
      color: 'text-green-600'
    },
    {
      title: 'Response Time',
      value: '45ms',
      change: '-15%',
      description: 'Average response time',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'Success Rate',
      value: '99.9%',
      change: '+0.1%',
      description: 'API success rate',
      icon: CheckCircle,
      color: 'text-purple-600'
    }
  ];

  const recentApis = [
    {
      id: 'API-001',
      name: 'User Management API',
      endpoint: '/api/users',
      method: 'GET',
      status: 'Active',
      requests: 15000,
      responseTime: 25,
      successRate: 99.8,
      lastUpdated: '2024-01-15'
    },
    {
      id: 'API-002',
      name: 'Payment Processing API',
      endpoint: '/api/payments',
      method: 'POST',
      status: 'Active',
      requests: 8500,
      responseTime: 65,
      successRate: 99.5,
      lastUpdated: '2024-01-14'
    },
    {
      id: 'API-003',
      name: 'Inventory API',
      endpoint: '/api/inventory',
      method: 'GET',
      status: 'Maintenance',
      requests: 12000,
      responseTime: 35,
      successRate: 99.9,
      lastUpdated: '2024-01-13'
    },
    {
      id: 'API-004',
      name: 'Notification API',
      endpoint: '/api/notifications',
      method: 'POST',
      status: 'Active',
      requests: 25000,
      responseTime: 20,
      successRate: 99.7,
      lastUpdated: '2024-01-12'
    },
    {
      id: 'API-005',
      name: 'Analytics API',
      endpoint: '/api/analytics',
      method: 'GET',
      status: 'Active',
      requests: 5000,
      responseTime: 80,
      successRate: 99.6,
      lastUpdated: '2024-01-11'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getMethodBadge = (method: string) => {
    switch (method) {
      case 'GET':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">GET</Badge>;
      case 'POST':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">POST</Badge>;
      case 'PUT':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">PUT</Badge>;
      case 'DELETE':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">DELETE</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{method}</Badge>;
    }
  };

  const getChangeIcon = (change: string) => {
    return change.startsWith('+') ? (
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
            <h1 className="text-3xl font-bold">API Gateway Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Overview of API gateway statistics and quick actions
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
              Export Report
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

        {/* API Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">API Categories</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">User Management</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">45</p>
                  <p className="text-sm text-gray-500">APIs</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  <span className="font-medium">Payment Processing</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">25</p>
                  <p className="text-sm text-gray-500">APIs</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Building className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">Business Logic</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-600">80</p>
                  <p className="text-sm text-gray-500">APIs</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">API Performance</h3>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">Performance Trends</h4>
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

        {/* Recent APIs */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Globe className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Recent APIs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">API</th>
                  <th className="text-left py-3 px-4 font-medium">Method</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Requests</th>
                  <th className="text-left py-3 px-4 font-medium">Response Time</th>
                  <th className="text-left py-3 px-4 font-medium">Success Rate</th>
                  <th className="text-left py-3 px-4 font-medium">Last Updated</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentApis.map((api) => (
                  <tr key={api.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="font-medium">{api.name}</p>
                          <p className="text-sm text-gray-500">{api.endpoint}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getMethodBadge(api.method)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(api.status)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{api.requests.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>{api.responseTime}ms</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>{api.successRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm">{api.lastUpdated}</span>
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

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Globe className="h-6 w-6" />
              <span>Add API</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Shield className="h-6 w-6" />
              <span>Security Settings</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Activity className="h-6 w-6" />
              <span>Monitor APIs</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Analytics</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
