'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield,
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
  Activity,
  Loader,
  BookOpen,
  TestTube,
  Zap,
  Lock,
  Key,
  UserCheck
} from 'lucide-react';

export default function ApiSecurity() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreatingSecurity, setIsCreatingSecurity] = useState(false);

  const securityPolicies = [
    {
      id: 'SEC-001',
      name: 'User API Security Policy',
      api: 'User Management API',
      endpoint: '/api/users',
      type: 'Authentication',
      status: 'Active',
      authMethod: 'JWT Token',
      encryption: 'AES-256',
      lastUpdated: '2024-01-15',
      description: 'Secure user management endpoints'
    },
    {
      id: 'SEC-002',
      name: 'Payment API Security Policy',
      api: 'Payment Processing API',
      endpoint: '/api/payments',
      type: 'Authorization',
      status: 'Active',
      authMethod: 'OAuth 2.0',
      encryption: 'AES-256',
      lastUpdated: '2024-01-14',
      description: 'Secure payment processing endpoints'
    },
    {
      id: 'SEC-003',
      name: 'Inventory API Security Policy',
      api: 'Inventory API',
      endpoint: '/api/inventory',
      type: 'Rate Limiting',
      status: 'Active',
      authMethod: 'API Key',
      encryption: 'AES-128',
      lastUpdated: '2024-01-13',
      description: 'Rate limiting for inventory endpoints'
    },
    {
      id: 'SEC-004',
      name: 'Notification API Security Policy',
      api: 'Notification API',
      endpoint: '/api/notifications',
      type: 'Authentication',
      status: 'Inactive',
      authMethod: 'JWT Token',
      encryption: 'AES-256',
      lastUpdated: '2024-01-12',
      description: 'Secure notification endpoints'
    },
    {
      id: 'SEC-005',
      name: 'Analytics API Security Policy',
      api: 'Analytics API',
      endpoint: '/api/analytics',
      type: 'Authorization',
      status: 'Active',
      authMethod: 'OAuth 2.0',
      encryption: 'AES-256',
      lastUpdated: '2024-01-11',
      description: 'Secure analytics endpoints'
    }
  ];

  const statuses = ['All', 'Active', 'Inactive', 'Suspended'];
  const types = ['All', 'Authentication', 'Authorization', 'Rate Limiting', 'Encryption', 'CORS'];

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
      case 'Authentication':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Authentication</Badge>;
      case 'Authorization':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Authorization</Badge>;
      case 'Rate Limiting':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Rate Limiting</Badge>;
      case 'Encryption':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Encryption</Badge>;
      case 'CORS':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">CORS</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>;
    }
  };

  const filteredPolicies = securityPolicies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || policy.status === selectedStatus;
    const matchesType = selectedType === 'all' || policy.type === selectedType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Security</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage API security and authentication
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingSecurity(true)}>
              <Shield className="mr-2 h-4 w-4" />
              Add Security Policy
            </Button>
          </div>
        </div>

        {/* Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Policies</p>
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
              <Lock className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Encrypted</p>
                <p className="text-2xl font-bold">22</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Key className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Auth Methods</p>
                <p className="text-2xl font-bold">5</p>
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
                  placeholder="Search security policies..."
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

        {/* Security Policies List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Security Policies ({filteredPolicies.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredPolicies.map((policy) => (
              <div key={policy.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                      <Shield className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{policy.name}</h4>
                        {getStatusBadge(policy.status)}
                        {getTypeBadge(policy.type)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Security ID</p>
                          <p className="font-medium">{policy.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{policy.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Endpoint</p>
                          <p className="font-medium">{policy.endpoint}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Auth Method</p>
                          <p className="font-medium">{policy.authMethod}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Encryption</p>
                          <p className="font-medium">{policy.encryption}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Last Updated</p>
                          <p className="font-medium">{policy.lastUpdated}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Status</p>
                          <p className="font-medium">{policy.status}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Type</p>
                          <p className="font-medium">{policy.type}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {policy.description}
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
                      <Key className="h-4 w-4" />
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

        {/* Create Security Policy Modal */}
        {isCreatingSecurity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create Security Policy</h3>
                <Button variant="outline" onClick={() => setIsCreatingSecurity(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Policy Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter policy name"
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
                      <option value="Authentication">Authentication</option>
                      <option value="Authorization">Authorization</option>
                      <option value="Rate Limiting">Rate Limiting</option>
                      <option value="Encryption">Encryption</option>
                      <option value="CORS">CORS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Auth Method *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select method</option>
                      <option value="JWT Token">JWT Token</option>
                      <option value="OAuth 2.0">OAuth 2.0</option>
                      <option value="API Key">API Key</option>
                      <option value="Basic Auth">Basic Auth</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Encryption</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select encryption</option>
                      <option value="AES-128">AES-128</option>
                      <option value="AES-256">AES-256</option>
                      <option value="RSA-2048">RSA-2048</option>
                      <option value="RSA-4096">RSA-4096</option>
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
                    placeholder="Enter policy description"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingSecurity(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Policy
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Shield className="h-6 w-6" />
              <span>Add Security Policy</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Key className="h-6 w-6" />
              <span>Manage API Keys</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Lock className="h-6 w-6" />
              <span>Encryption Settings</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Policies</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
