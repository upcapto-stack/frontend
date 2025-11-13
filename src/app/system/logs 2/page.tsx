'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Search, 
  Filter,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
  Trash2,
  Eye,
  Calendar,
  Server,
  Database,
  Shield
} from 'lucide-react';

export default function SystemLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterService, setFilterService] = useState('all');

  const logs = [
    {
      id: 1,
      timestamp: '2024-01-15 14:30:25',
      level: 'error',
      service: 'Database',
      message: 'Connection timeout to primary database',
      details: 'Failed to establish connection after 30 seconds',
      source: 'db-connection-pool',
      traceId: 'trace-123456789'
    },
    {
      id: 2,
      timestamp: '2024-01-15 14:29:18',
      level: 'warning',
      service: 'API Gateway',
      message: 'High response time detected',
      details: 'Response time exceeded 5 seconds for /api/users endpoint',
      source: 'api-gateway',
      traceId: 'trace-123456788'
    },
    {
      id: 3,
      timestamp: '2024-01-15 14:28:45',
      level: 'info',
      service: 'Authentication',
      message: 'User login successful',
      details: 'User john.doe@example.com logged in from IP 192.168.1.100',
      source: 'auth-service',
      traceId: 'trace-123456787'
    },
    {
      id: 4,
      timestamp: '2024-01-15 14:27:32',
      level: 'error',
      service: 'Email Service',
      message: 'Failed to send email notification',
      details: 'SMTP server connection failed: Connection refused',
      source: 'email-service',
      traceId: 'trace-123456786'
    },
    {
      id: 5,
      timestamp: '2024-01-15 14:26:15',
      level: 'info',
      service: 'File Storage',
      message: 'File upload completed',
      details: 'File document.pdf (2.5MB) uploaded successfully',
      source: 'storage-service',
      traceId: 'trace-123456785'
    },
    {
      id: 6,
      timestamp: '2024-01-15 14:25:08',
      level: 'warning',
      service: 'Cache',
      message: 'Cache miss rate high',
      details: 'Cache miss rate is 45%, above normal threshold of 30%',
      source: 'redis-cache',
      traceId: 'trace-123456784'
    }
  ];

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.service.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'all' || log.level === filterLevel;
    const matchesService = filterService === 'all' || log.service === filterService;
    return matchesSearch && matchesLevel && matchesService;
  });

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'error':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Error</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>;
      case 'info':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Info</Badge>;
      case 'debug':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Debug</Badge>;
      default:
        return <Badge variant="outline">{level}</Badge>;
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      case 'debug':
        return <CheckCircle className="h-5 w-5 text-gray-500" />;
      default:
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'Database':
        return <Database className="h-4 w-4 text-blue-500" />;
      case 'API Gateway':
        return <Server className="h-4 w-4 text-green-500" />;
      case 'Authentication':
        return <Shield className="h-4 w-4 text-purple-500" />;
      case 'Email Service':
        return <Server className="h-4 w-4 text-orange-500" />;
      case 'File Storage':
        return <FileText className="h-4 w-4 text-cyan-500" />;
      case 'Cache':
        return <Database className="h-4 w-4 text-red-500" />;
      default:
        return <Server className="h-4 w-4 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Logs', value: '1,245', color: 'text-blue-600' },
    { title: 'Errors Today', value: '23', color: 'text-red-600' },
    { title: 'Warnings Today', value: '45', color: 'text-yellow-600' },
    { title: 'Info Logs', value: '1,177', color: 'text-green-600' }
  ];

  const levels = ['all', 'error', 'warning', 'info', 'debug'];
  const services = ['all', 'Database', 'API Gateway', 'Authentication', 'Email Service', 'File Storage', 'Cache'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">System Logs</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor and analyze system logs and events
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
            <Button>
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filter
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterService}
                onChange={(e) => setFilterService(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service === 'all' ? 'All Services' : service}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Logs */}
        <div className="space-y-4">
          {filteredLogs.map((log) => (
            <Card key={log.id} className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getLevelIcon(log.level)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold">{log.message}</h3>
                    {getLevelBadge(log.level)}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{log.details}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{log.timestamp}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getServiceIcon(log.service)}
                      <span>{log.service}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FileText className="h-4 w-4" />
                      <span>{log.source}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>Trace: {log.traceId}</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Log Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Log Levels Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Info</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">1,177 logs</p>
                  <p className="text-xs text-gray-500">94.5%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Warning</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45 logs</p>
                  <p className="text-xs text-gray-500">3.6%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Error</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">23 logs</p>
                  <p className="text-xs text-gray-500">1.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span className="text-sm">Debug</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">0 logs</p>
                  <p className="text-xs text-gray-500">0.0%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Service Activity</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Database</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">456 logs</p>
                  <p className="text-xs text-gray-500">36.6%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Server className="h-4 w-4 text-green-500" />
                  <span className="text-sm">API Gateway</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">389 logs</p>
                  <p className="text-xs text-gray-500">31.2%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-purple-500" />
                  <span className="text-sm">Authentication</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">234 logs</p>
                  <p className="text-xs text-gray-500">18.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-cyan-500" />
                  <span className="text-sm">File Storage</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">123 logs</p>
                  <p className="text-xs text-gray-500">9.9%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Server className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">Email Service</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">43 logs</p>
                  <p className="text-xs text-gray-500">3.5%</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Log Management */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Log Management</h3>
            <Button variant="outline" size="sm">Configure</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Log Retention</p>
                  <p className="text-sm text-gray-500">30 days</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Log Rotation</p>
                  <p className="text-sm text-gray-500">Daily</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">Security Logs</p>
                  <p className="text-sm text-gray-500">Enabled</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
