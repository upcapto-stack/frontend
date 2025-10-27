'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap,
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
  Shield,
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
  Activity,
  Loader,
  BookOpen,
  TestTube
} from 'lucide-react';

export default function RateLimiting() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreatingLimit, setIsCreatingLimit] = useState(false);

  const rateLimits = [
    {
      id: 'RL-001',
      name: 'User API Rate Limit',
      api: 'User Management API',
      endpoint: '/api/users',
      type: 'Per User',
      limit: 1000,
      window: '1 hour',
      status: 'Active',
      currentUsage: 750,
      remaining: 250,
      lastReset: '2024-01-15 10:00:00',
      nextReset: '2024-01-15 11:00:00'
    },
    {
      id: 'RL-002',
      name: 'Payment API Rate Limit',
      api: 'Payment Processing API',
      endpoint: '/api/payments',
      type: 'Per IP',
      limit: 500,
      window: '1 hour',
      status: 'Active',
      currentUsage: 320,
      remaining: 180,
      lastReset: '2024-01-15 10:00:00',
      nextReset: '2024-01-15 11:00:00'
    },
    {
      id: 'RL-003',
      name: 'Inventory API Rate Limit',
      api: 'Inventory API',
      endpoint: '/api/inventory',
      type: 'Global',
      limit: 2000,
      window: '1 hour',
      status: 'Active',
      currentUsage: 1200,
      remaining: 800,
      lastReset: '2024-01-15 10:00:00',
      nextReset: '2024-01-15 11:00:00'
    },
    {
      id: 'RL-004',
      name: 'Notification API Rate Limit',
      api: 'Notification API',
      endpoint: '/api/notifications',
      type: 'Per User',
      limit: 200,
      window: '1 hour',
      status: 'Active',
      currentUsage: 150,
      remaining: 50,
      lastReset: '2024-01-15 10:00:00',
      nextReset: '2024-01-15 11:00:00'
    },
    {
      id: 'RL-005',
      name: 'Analytics API Rate Limit',
      api: 'Analytics API',
      endpoint: '/api/analytics',
      type: 'Per API Key',
      limit: 100,
      window: '1 hour',
      status: 'Inactive',
      currentUsage: 0,
      remaining: 100,
      lastReset: '2024-01-15 09:00:00',
      nextReset: '2024-01-15 10:00:00'
    }
  ];

  const statuses = ['All', 'Active', 'Inactive', 'Suspended'];
  const types = ['All', 'Per User', 'Per IP', 'Per API Key', 'Global'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      case 'Suspended':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Suspended</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Per User':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Per User</Badge>;
      case 'Per IP':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Per IP</Badge>;
      case 'Per API Key':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Per API Key</Badge>;
      case 'Global':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Global</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>;
    }
  };

  const getUsagePercentage = (current: number, limit: number) => {
    return Math.round((current / limit) * 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  const filteredLimits = rateLimits.filter(limit => {
    const matchesSearch = limit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         limit.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         limit.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || limit.status === selectedStatus;
    const matchesType = selectedType === 'all' || limit.type === selectedType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Rate Limiting</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure rate limits and throttling
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingLimit(true)}>
              <Zap className="mr-2 h-4 w-4" />
              Add Rate Limit
            </Button>
          </div>
        </div>

        {/* Rate Limit Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Rate Limits</p>
                <p className="text-2xl font-bold">25</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold">20</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Near Limit</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Clock className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Requests/Hour</p>
                <p className="text-2xl font-bold">1.2M</p>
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
                  placeholder="Search rate limits..."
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
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {types.map((type) => (
                <option key={type} value={type === 'All' ? 'all' : type}>{type}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Rate Limits List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Rate Limits ({filteredLimits.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredLimits.map((limit) => (
              <div key={limit.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                      <Zap className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{limit.name}</h4>
                        {getStatusBadge(limit.status)}
                        {getTypeBadge(limit.type)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Rate Limit ID</p>
                          <p className="font-medium">{limit.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{limit.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Endpoint</p>
                          <p className="font-medium">{limit.endpoint}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Limit</p>
                          <p className="font-medium">{limit.limit.toLocaleString()} / {limit.window}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Current Usage</p>
                          <p className="font-medium">{limit.currentUsage.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Remaining</p>
                          <p className="font-medium">{limit.remaining.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Usage %</p>
                          <p className={`font-medium ${getUsageColor(getUsagePercentage(limit.currentUsage, limit.limit))}`}>
                            {getUsagePercentage(limit.currentUsage, limit.limit)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Next Reset</p>
                          <p className="font-medium">{limit.nextReset}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              getUsagePercentage(limit.currentUsage, limit.limit) >= 90 ? 'bg-red-500' :
                              getUsagePercentage(limit.currentUsage, limit.limit) >= 70 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${getUsagePercentage(limit.currentUsage, limit.limit)}%` }}
                          ></div>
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

        {/* Create Rate Limit Modal */}
        {isCreatingLimit && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create New Rate Limit</h3>
                <Button variant="outline" onClick={() => setIsCreatingLimit(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Rate Limit Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter rate limit name"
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
                    <label className="block text-sm font-medium mb-2">Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select type</option>
                      <option value="Per User">Per User</option>
                      <option value="Per IP">Per IP</option>
                      <option value="Per API Key">Per API Key</option>
                      <option value="Global">Global</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Limit *</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter limit"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Window *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select window</option>
                      <option value="1 minute">1 minute</option>
                      <option value="1 hour">1 hour</option>
                      <option value="1 day">1 day</option>
                      <option value="1 week">1 week</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter rate limit description"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingLimit(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Rate Limit
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Zap className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Zap className="h-6 w-6" />
              <span>Add Rate Limit</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <RefreshCw className="h-6 w-6" />
              <span>Reset Limits</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>Rate Limit Report</span>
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
