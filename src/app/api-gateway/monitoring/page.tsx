'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Activity,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  DollarSign,
  MapPin,
  Tag,
  Hash,
  Wrench,
  Archive,
  Calendar,
  Phone,
  Mail,
  History,
  Star,
  Plus,
  Calculator,
  Percent,
  Save,
  RefreshCw,
  Globe,
  Loader,
  BookOpen,
  TestTube,
  Zap,
  Shield,
  Lock,
  Key,
  UserCheck,
  Monitor,
  Server,
  Database
} from 'lucide-react';

export default function ApiMonitoring() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [isCreatingAlert, setIsCreatingAlert] = useState(false);

  const monitoringData = [
    {
      id: 'MON-001',
      name: 'User API Health',
      api: 'User Management API',
      endpoint: '/api/users',
      status: 'Healthy',
      responseTime: 25,
      successRate: 99.8,
      requests: 15000,
      errors: 30,
      lastCheck: '2024-01-15 10:30:00',
      uptime: '99.9%',
      alerts: 0
    },
    {
      id: 'MON-002',
      name: 'Payment API Health',
      api: 'Payment Processing API',
      endpoint: '/api/payments',
      status: 'Warning',
      responseTime: 65,
      successRate: 99.5,
      requests: 8500,
      errors: 42,
      lastCheck: '2024-01-15 10:30:00',
      uptime: '99.7%',
      alerts: 2
    },
    {
      id: 'MON-003',
      name: 'Inventory API Health',
      api: 'Inventory API',
      endpoint: '/api/inventory',
      status: 'Healthy',
      responseTime: 35,
      successRate: 99.9,
      requests: 12000,
      errors: 12,
      lastCheck: '2024-01-15 10:30:00',
      uptime: '99.8%',
      alerts: 0
    },
    {
      id: 'MON-004',
      name: 'Notification API Health',
      api: 'Notification API',
      endpoint: '/api/notifications',
      status: 'Critical',
      responseTime: 120,
      successRate: 95.2,
      requests: 25000,
      errors: 1200,
      lastCheck: '2024-01-15 10:30:00',
      uptime: '98.5%',
      alerts: 5
    },
    {
      id: 'MON-005',
      name: 'Analytics API Health',
      api: 'Analytics API',
      endpoint: '/api/analytics',
      status: 'Healthy',
      responseTime: 80,
      successRate: 99.6,
      requests: 5000,
      errors: 20,
      lastCheck: '2024-01-15 10:30:00',
      uptime: '99.9%',
      alerts: 0
    }
  ];

  const statuses = ['All', 'Healthy', 'Warning', 'Critical', 'Offline'];
  const metrics = ['All', 'Response Time', 'Success Rate', 'Request Volume', 'Error Rate'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Healthy':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Healthy</Badge>;
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>;
      case 'Critical':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Critical</Badge>;
      case 'Offline':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Offline</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getResponseTimeColor = (time: number) => {
    if (time > 100) return 'text-red-600';
    if (time > 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate < 95) return 'text-red-600';
    if (rate < 99) return 'text-yellow-600';
    return 'text-green-600';
  };

  const filteredData = monitoringData.filter(data => {
    const matchesSearch = data.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         data.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         data.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || data.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Monitoring</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor API performance and health
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingAlert(true)}>
              <AlertTriangle className="mr-2 h-4 w-4" />
              Create Alert
            </Button>
          </div>
        </div>

        {/* Monitoring Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total APIs</p>
                <p className="text-2xl font-bold">150</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Healthy</p>
                <p className="text-2xl font-bold">145</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Warnings</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Critical</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search monitoring data..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status === 'All' ? 'all' : status}>{status}</option>
              ))}
            </select>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {metrics.map((metric) => (
                <option key={metric} value={metric === 'All' ? 'all' : metric}>{metric}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Monitoring Data */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">API Health Status ({filteredData.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredData.map((data) => (
              <div key={data.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <Activity className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{data.name}</h4>
                        {getStatusBadge(data.status)}
                        {data.alerts > 0 && (
                          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                            {data.alerts} alerts
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Monitor ID</p>
                          <p className="font-medium">{data.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{data.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Endpoint</p>
                          <p className="font-medium">{data.endpoint}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Last Check</p>
                          <p className="font-medium">{data.lastCheck}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Response Time</p>
                          <p className={`font-medium ${getResponseTimeColor(data.responseTime)}`}>
                            {data.responseTime}ms
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Success Rate</p>
                          <p className={`font-medium ${getSuccessRateColor(data.successRate)}`}>
                            {data.successRate}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Requests</p>
                          <p className="font-medium">{data.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Uptime</p>
                          <p className="font-medium">{data.uptime}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-gray-500">Errors: {data.errors}</span>
                          <span className="text-gray-500">Status: {data.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Create Alert Modal */}
        {isCreatingAlert && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create Monitoring Alert</h3>
                <Button variant="outline" onClick={() => setIsCreatingAlert(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Alert Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter alert name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">API *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select API</option>
                      <option value="User Management API">User Management API</option>
                      <option value="Payment Processing API">Payment Processing API</option>
                      <option value="Inventory API">Inventory API</option>
                      <option value="Notification API">Notification API</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Metric *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select metric</option>
                      <option value="Response Time">Response Time</option>
                      <option value="Success Rate">Success Rate</option>
                      <option value="Request Volume">Request Volume</option>
                      <option value="Error Rate">Error Rate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Threshold *</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter threshold value"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Condition</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="greater_than">Greater Than</option>
                      <option value="less_than">Less Than</option>
                      <option value="equals">Equals</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Severity</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter alert description"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingAlert(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Alert
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Activity className="h-6 w-6" />
              <span>Monitor APIs</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <AlertTriangle className="h-6 w-6" />
              <span>Create Alert</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Metrics</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Data</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
