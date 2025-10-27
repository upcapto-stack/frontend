'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TestTube,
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
  ExternalLink,
  Play,
  Pause,
  Stop,
  RotateCcw
} from 'lucide-react';

export default function ApiTesting() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreatingTest, setIsCreatingTest] = useState(false);

  const testSuites = [
    {
      id: 'TEST-001',
      name: 'User API Test Suite',
      api: 'User Management API',
      type: 'Integration',
      status: 'Passed',
      tests: 25,
      passed: 25,
      failed: 0,
      duration: 45,
      lastRun: '2024-01-15 10:30:00',
      nextRun: '2024-01-15 11:30:00',
      author: 'John Doe'
    },
    {
      id: 'TEST-002',
      name: 'Payment API Test Suite',
      api: 'Payment Processing API',
      type: 'Unit',
      status: 'Failed',
      tests: 18,
      passed: 15,
      failed: 3,
      duration: 32,
      lastRun: '2024-01-15 10:25:00',
      nextRun: '2024-01-15 11:25:00',
      author: 'Jane Smith'
    },
    {
      id: 'TEST-003',
      name: 'Inventory API Test Suite',
      api: 'Inventory API',
      type: 'Performance',
      status: 'Running',
      tests: 12,
      passed: 8,
      failed: 1,
      duration: 28,
      lastRun: '2024-01-15 10:20:00',
      nextRun: '2024-01-15 11:20:00',
      author: 'Bob Wilson'
    },
    {
      id: 'TEST-004',
      name: 'Notification API Test Suite',
      api: 'Notification API',
      type: 'Integration',
      status: 'Passed',
      tests: 20,
      passed: 20,
      failed: 0,
      duration: 38,
      lastRun: '2024-01-15 10:15:00',
      nextRun: '2024-01-15 11:15:00',
      author: 'Alice Brown'
    },
    {
      id: 'TEST-005',
      name: 'Analytics API Test Suite',
      api: 'Analytics API',
      type: 'Unit',
      status: 'Scheduled',
      tests: 15,
      passed: 0,
      failed: 0,
      duration: 0,
      lastRun: 'Never',
      nextRun: '2024-01-15 12:00:00',
      author: 'Mike Johnson'
    }
  ];

  const statuses = ['All', 'Passed', 'Failed', 'Running', 'Scheduled', 'Cancelled'];
  const types = ['All', 'Unit', 'Integration', 'Performance', 'Security', 'Load'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Passed</Badge>;
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      case 'Running':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Running</Badge>;
      case 'Scheduled':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Scheduled</Badge>;
      case 'Cancelled':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Cancelled</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Unit':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Unit</Badge>;
      case 'Integration':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Integration</Badge>;
      case 'Performance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Performance</Badge>;
      case 'Security':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Security</Badge>;
      case 'Load':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Load</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>;
    }
  };

  const getPassRate = (passed: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((passed / total) * 100);
  };

  const getPassRateColor = (rate: number) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredTests = testSuites.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || test.status === selectedStatus;
    const matchesType = selectedType === 'all' || test.type === selectedType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">API Testing</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Test APIs and validate functionality
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingTest(true)}>
              <TestTube className="mr-2 h-4 w-4" />
              Create Test Suite
            </Button>
          </div>
        </div>

        {/* Testing Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <TestTube className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Test Suites</p>
                <p className="text-2xl font-bold">25</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Passed</p>
                <p className="text-2xl font-bold">18</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Running</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Clock className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Scheduled</p>
                <p className="text-2xl font-bold">4</p>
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
                  placeholder="Search test suites..."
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

        {/* Test Suites List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Test Suites ({filteredTests.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredTests.map((test) => (
              <div key={test.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <TestTube className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{test.name}</h4>
                        {getStatusBadge(test.status)}
                        {getTypeBadge(test.type)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Test Suite ID</p>
                          <p className="font-medium">{test.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{test.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Type</p>
                          <p className="font-medium">{test.type}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Author</p>
                          <p className="font-medium">{test.author}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Tests</p>
                          <p className="font-medium">{test.tests}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Passed</p>
                          <p className="font-medium text-green-600">{test.passed}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Failed</p>
                          <p className="font-medium text-red-600">{test.failed}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="font-medium">{test.duration}s</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-gray-500">Pass Rate: <span className={`font-medium ${getPassRateColor(getPassRate(test.passed, test.tests))}`}>{getPassRate(test.passed, test.tests)}%</span></span>
                          <span className="text-gray-500">Last Run: {test.lastRun}</span>
                          <span className="text-gray-500">Next Run: {test.nextRun}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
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

        {/* Create Test Suite Modal */}
        {isCreatingTest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create Test Suite</h3>
                <Button variant="outline" onClick={() => setIsCreatingTest(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Test Suite Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter test suite name"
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
                    <label className="block text-sm font-medium mb-2">Test Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select type</option>
                      <option value="Unit">Unit</option>
                      <option value="Integration">Integration</option>
                      <option value="Performance">Performance</option>
                      <option value="Security">Security</option>
                      <option value="Load">Load</option>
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
                  <div>
                    <label className="block text-sm font-medium mb-2">Schedule</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="manual">Manual</option>
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Timeout (seconds)</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter timeout"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter test suite description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Test Configuration</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter test configuration (JSON format)"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingTest(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Test Suite
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TestTube className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <TestTube className="h-6 w-6" />
              <span>Create Test Suite</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Play className="h-6 w-6" />
              <span>Run All Tests</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>Test Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Results</span>
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
