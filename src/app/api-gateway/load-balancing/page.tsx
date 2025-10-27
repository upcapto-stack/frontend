'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Loader,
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
  BookOpen,
  TestTube,
  Zap,
  Shield,
  Lock,
  Key,
  UserCheck,
  Monitor,
  Server,
  Database,
  Network
} from 'lucide-react';

export default function LoadBalancing() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedStrategy, setSelectedStrategy] = useState('all');
  const [isCreatingBalancer, setIsCreatingBalancer] = useState(false);

  const loadBalancers = [
    {
      id: 'LB-001',
      name: 'User API Load Balancer',
      api: 'User Management API',
      strategy: 'Round Robin',
      status: 'Active',
      servers: 3,
      healthChecks: 5,
      requests: 15000,
      responseTime: 25,
      uptime: 99.9,
      lastUpdated: '2024-01-15'
    },
    {
      id: 'LB-002',
      name: 'Payment API Load Balancer',
      api: 'Payment Processing API',
      strategy: 'Least Connections',
      status: 'Active',
      servers: 2,
      healthChecks: 3,
      requests: 8500,
      responseTime: 65,
      uptime: 99.7,
      lastUpdated: '2024-01-14'
    },
    {
      id: 'LB-003',
      name: 'Inventory API Load Balancer',
      api: 'Inventory API',
      strategy: 'Weighted Round Robin',
      status: 'Active',
      servers: 4,
      healthChecks: 4,
      requests: 12000,
      responseTime: 35,
      uptime: 99.8,
      lastUpdated: '2024-01-13'
    },
    {
      id: 'LB-004',
      name: 'Notification API Load Balancer',
      api: 'Notification API',
      strategy: 'IP Hash',
      status: 'Maintenance',
      servers: 2,
      healthChecks: 2,
      requests: 25000,
      responseTime: 20,
      uptime: 99.9,
      lastUpdated: '2024-01-12'
    },
    {
      id: 'LB-005',
      name: 'Analytics API Load Balancer',
      api: 'Analytics API',
      strategy: 'Round Robin',
      status: 'Active',
      servers: 1,
      healthChecks: 1,
      requests: 5000,
      responseTime: 80,
      uptime: 99.9,
      lastUpdated: '2024-01-11'
    }
  ];

  const statuses = ['All', 'Active', 'Inactive', 'Maintenance', 'Suspended'];
  const strategies = ['All', 'Round Robin', 'Least Connections', 'Weighted Round Robin', 'IP Hash', 'Least Response Time'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Suspended':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Suspended</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getStrategyBadge = (strategy: string) => {
    switch (strategy) {
      case 'Round Robin':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Round Robin</Badge>;
      case 'Least Connections':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Least Connections</Badge>;
      case 'Weighted Round Robin':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Weighted Round Robin</Badge>;
      case 'IP Hash':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">IP Hash</Badge>;
      case 'Least Response Time':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Least Response Time</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{strategy}</Badge>;
    }
  };

  const filteredBalancers = loadBalancers.filter(balancer => {
    const matchesSearch = balancer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         balancer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         balancer.api.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || balancer.status === selectedStatus;
    const matchesStrategy = selectedStrategy === 'all' || balancer.strategy === selectedStrategy;
    
    return matchesSearch && matchesStatus && matchesStrategy;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Load Balancing</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Configure load balancing strategies
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={() => setIsCreatingBalancer(true)}>
              <Loader className="mr-2 h-4 w-4" />
              Add Load Balancer
            </Button>
          </div>
        </div>

        {/* Load Balancing Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Loader className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Load Balancers</p>
                <p className="text-2xl font-bold">15</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Server className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Servers</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Health Checks</p>
                <p className="text-2xl font-bold">25</p>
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
                  placeholder="Search load balancers..."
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
              value={selectedStrategy}
              onChange={(e) => setSelectedStrategy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {strategies.map((strategy) => (
                <option key={strategy} value={strategy === 'All' ? 'all' : strategy}>{strategy}</option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Load Balancers List */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Load Balancers ({filteredBalancers.length})</h3>
          </div>
          <div className="space-y-4">
            {filteredBalancers.map((balancer) => (
              <div key={balancer.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <Loader className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold">{balancer.name}</h4>
                        {getStatusBadge(balancer.status)}
                        {getStrategyBadge(balancer.strategy)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Load Balancer ID</p>
                          <p className="font-medium">{balancer.id}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">API</p>
                          <p className="font-medium">{balancer.api}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Strategy</p>
                          <p className="font-medium">{balancer.strategy}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Servers</p>
                          <p className="font-medium">{balancer.servers}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Health Checks</p>
                          <p className="font-medium">{balancer.healthChecks}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Requests</p>
                          <p className="font-medium">{balancer.requests.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Response Time</p>
                          <p className="font-medium">{balancer.responseTime}ms</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Uptime</p>
                          <p className="font-medium">{balancer.uptime}%</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Last Updated: {balancer.lastUpdated}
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

        {/* Create Load Balancer Modal */}
        {isCreatingBalancer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl p-6 m-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Create Load Balancer</h3>
                <Button variant="outline" onClick={() => setIsCreatingBalancer(false)}>
                  ×
                </Button>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Load Balancer Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter load balancer name"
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
                    <label className="block text-sm font-medium mb-2">Strategy *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select strategy</option>
                      <option value="Round Robin">Round Robin</option>
                      <option value="Least Connections">Least Connections</option>
                      <option value="Weighted Round Robin">Weighted Round Robin</option>
                      <option value="IP Hash">IP Hash</option>
                      <option value="Least Response Time">Least Response Time</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Servers *</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter number of servers"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Health Check Interval</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="30">30 seconds</option>
                      <option value="60">1 minute</option>
                      <option value="300">5 minutes</option>
                      <option value="600">10 minutes</option>
                    </select>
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
                    placeholder="Enter load balancer description"
                  />
                </div>
                <div className="flex items-center justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setIsCreatingBalancer(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Load Balancer
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Loader className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Loader className="h-6 w-6" />
              <span>Add Load Balancer</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Server className="h-6 w-6" />
              <span>Manage Servers</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Activity className="h-6 w-6" />
              <span>Health Checks</span>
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
