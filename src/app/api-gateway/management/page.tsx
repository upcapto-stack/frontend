'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Globe,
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
  Zap,
  Activity,
  Loader,
  BookOpen,
  TestTube
} from 'lucide-react';

export default function ApiManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCreatingApi, setIsCreatingApi] = useState(false);

  const apis = [
    {
      id: 'API-001',
      name: 'User Management API',
      endpoint: '/api/users',
      method: 'GET',
      status: 'Active',
      category: 'User Management',
      version: 'v1.2.0',
      requests: 15000,
      responseTime: 25,
      successRate: 99.8,
      lastUpdated: '2024-01-15',
      description: 'Manage user accounts and profiles'
    },
    {
      id: 'API-002',
      name: 'Payment Processing API',
      endpoint: '/api/payments',
      method: 'POST',
      status: 'Active',
      category: 'Payment',
      version: 'v2.1.0',
      requests: 8500,
      responseTime: 65,
      successRate: 99.5,
      lastUpdated: '2024-01-14',
      description: 'Process payments and transactions'
    },
    {
      id: 'API-003',
      name: 'Inventory API',
      endpoint: '/api/inventory',
      method: 'GET',
      status: 'Maintenance',
      category: 'Inventory',
      version: 'v1.0.5',
      requests: 12000,
      responseTime: 35,
      successRate: 99.9,
      lastUpdated: '2024-01-13',
      description: 'Manage inventory and stock levels'
    },
    {
      id: 'API-004',
      name: 'Notification API',
      endpoint: '/api/notifications',
      method: 'POST',
      status: 'Active',
      category: 'Communication',
      version: 'v1.5.2',
      requests: 25000,
      responseTime: 20,
      successRate: 99.7,
      lastUpdated: '2024-01-12',
      description: 'Send notifications to users'
    },
    {
      id: 'API-005',
      name: 'Analytics API',
      endpoint: '/api/analytics',
      method: 'GET',
      status: 'Active',
      category: 'Analytics',
      version: 'v1.3.1',
      requests: 5000,
      responseTime: 80,
      successRate: 99.6,
      lastUpdated: '2024-01-11',
      description: 'Generate analytics and reports'
    }
  ];

  const statuses = ['All', 'Active', 'Inactive', 'Maintenance', 'Deprecated'];
  const categories = ['All', 'User Management', 'Payment', 'Inventory', 'Communication', 'Analytics', 'Security'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Deprecated':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Deprecated</Badge>;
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

  const filteredApis = apis.filter(api => {
    const matchesSearch = api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         api.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         api.endpoint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || api.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || api.category === selectedCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage and configure APIs
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingApi(true)}>
              <Globe className="mr-2 h-4 w-4" />
              Add API
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search APIs..."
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
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((category) => (
                <option key={category} value={category === 'All' ? 'all' : category}>{category}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* APIs List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">APIs ({filteredApis.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredApis.map((api) => (
              <div key={api.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <Globe className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{api.name}</h4>
                        {getStatusBadge(api.status)}
                        {getMethodBadge(api.method)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">API ID</p>
                          <p className="font-medium">{api.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Endpoint</p>
                          <p className="font-medium">{api.endpoint}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Category</p>
                          <p className="font-medium">{api.category}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Version</p>
                          <p className="font-medium">{api.version}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Requests</p>
                          <p className="font-medium">{api.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Response Time</p>
                          <p className="font-medium">{api.responseTime}ms</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Success Rate</p>
                          <p className="font-medium">{api.successRate}%</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Last Updated</p>
                          <p className="font-medium">{api.lastUpdated}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {api.description}
                        </p>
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
                      <TestTube className="h-4 w-4" />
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

        {/* Create API Modal */}
        {isCreatingApi && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create New API</h3>
                <Button variant="outline" onClick={() => setIsCreatingApi(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">API Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter API name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Endpoint *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="/api/endpoint"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">HTTP Method *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select method</option>
                      <option value="GET">GET</option>
                      <option value="POST">POST</option>
                      <option value="PUT">PUT</option>
                      <option value="DELETE">DELETE</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Category *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select category</option>
                      <option value="User Management">User Management</option>
                      <option value="Payment">Payment</option>
                      <option value="Inventory">Inventory</option>
                      <option value="Communication">Communication</option>
                      <option value="Analytics">Analytics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Version</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="v1.0.0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter API description"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingApi(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create API
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Globe className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Globe className="h-6 w-6" />
              <span>Add API</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <TestTube className="h-6 w-6" />
              <span>Test API</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BookOpen className="h-6 w-6" />
              <span>API Documentation</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export APIs</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
