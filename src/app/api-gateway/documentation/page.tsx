'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen,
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
  TestTube,
  Zap,
  Shield,
  Lock,
  Key,
  UserCheck,
  Monitor,
  Server,
  Database,
  Network,
  Copy,
  ExternalLink
} from 'lucide-react';

export default function ApiDocumentation() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCreatingDoc, setIsCreatingDoc] = useState(false);

  const documentation = [
    {
      id: 'DOC-001',
      title: 'User Management API Documentation',
      api: 'User Management API',
      version: 'v1.2.0',
      status: 'Published',
      category: 'User Management',
      lastUpdated: '2024-01-15',
      views: 1250,
      downloads: 45,
      author: 'John Doe',
      description: 'Complete documentation for User Management API endpoints'
    },
    {
      id: 'DOC-002',
      title: 'Payment Processing API Guide',
      api: 'Payment Processing API',
      version: 'v2.1.0',
      status: 'Draft',
      category: 'Payment',
      lastUpdated: '2024-01-14',
      views: 850,
      downloads: 32,
      author: 'Jane Smith',
      description: 'Comprehensive guide for payment processing endpoints'
    },
    {
      id: 'DOC-003',
      title: 'Inventory API Reference',
      api: 'Inventory API',
      version: 'v1.0.5',
      status: 'Published',
      category: 'Inventory',
      lastUpdated: '2024-01-13',
      views: 980,
      downloads: 28,
      author: 'Bob Wilson',
      description: 'API reference for inventory management endpoints'
    },
    {
      id: 'DOC-004',
      title: 'Notification API Documentation',
      api: 'Notification API',
      version: 'v1.5.2',
      status: 'Published',
      category: 'Communication',
      lastUpdated: '2024-01-12',
      views: 1100,
      downloads: 38,
      author: 'Alice Brown',
      description: 'Documentation for notification service endpoints'
    },
    {
      id: 'DOC-005',
      title: 'Analytics API Guide',
      api: 'Analytics API',
      version: 'v1.3.1',
      status: 'Review',
      category: 'Analytics',
      lastUpdated: '2024-01-11',
      views: 650,
      downloads: 22,
      author: 'Mike Johnson',
      description: 'Guide for analytics and reporting endpoints'
    }
  ];

  const statuses = ['All', 'Published', 'Draft', 'Review', 'Archived'];
  const categories = ['All', 'User Management', 'Payment', 'Inventory', 'Communication', 'Analytics', 'Security'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Published</Badge>;
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>;
      case 'Review':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Review</Badge>;
      case 'Archived':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Archived</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'User Management':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">User Management</Badge>;
      case 'Payment':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Payment</Badge>;
      case 'Inventory':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Inventory</Badge>;
      case 'Communication':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Communication</Badge>;
      case 'Analytics':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Analytics</Badge>;
      case 'Security':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Security</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{category}</Badge>;
    }
  };

  const filteredDocs = documentation.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || doc.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Documentation</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage API documentation and specs
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingDoc(true)}>
              <BookOpen className="mr-2 h-4 w-4" />
              Add Documentation
            </Button>
          </div>
        </div>

        {/* Documentation Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Docs</p>
                <p className="text-2xl font-bold">25</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Published</p>
                <p className="text-2xl font-bold">18</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Eye className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</p>
                <p className="text-2xl font-bold">5.2K</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Download className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Downloads</p>
                <p className="text-2xl font-bold">165</p>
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
                  placeholder="Search documentation..."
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

        {/* Documentation List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Documentation ({filteredDocs.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredDocs.map((doc) => (
              <div key={doc.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{doc.title}</h4>
                        {getStatusBadge(doc.status)}
                        {getCategoryBadge(doc.category)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Document ID</p>
                          <p className="font-medium">{doc.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{doc.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Version</p>
                          <p className="font-medium">{doc.version}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Author</p>
                          <p className="font-medium">{doc.author}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Views</p>
                          <p className="font-medium">{doc.views.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Downloads</p>
                          <p className="font-medium">{doc.downloads}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Last Updated</p>
                          <p className="font-medium">{doc.lastUpdated}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Status</p>
                          <p className="font-medium">{doc.status}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {doc.description}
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
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4" />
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

        {/* Create Documentation Modal */}
        {isCreatingDoc && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create Documentation</h3>
                <Button variant="outline" onClick={() => setIsCreatingDoc(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Document Title *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter document title"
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
                    <label className="block text-sm font-medium mb-2">Version *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="v1.0.0"
                    />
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
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Draft">Draft</option>
                      <option value="Review">Review</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Author</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter author name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter document description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <textarea
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter document content (Markdown supported)"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingDoc(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Documentation
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BookOpen className="h-6 w-6" />
              <span>Add Documentation</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <FileText className="h-6 w-6" />
              <span>API Specs</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <ExternalLink className="h-6 w-6" />
              <span>Public Portal</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Docs</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
