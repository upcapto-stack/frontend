'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  HardDrive, 
  Plus, 
  Search, 
  Filter,
  Download,
  Upload,
  Trash2,
  Eye,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  Database,
  FileText,
  Shield,
  Calendar,
  Settings
} from 'lucide-react';

export default function SystemBackups() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const backups = [
    {
      id: 1,
      name: 'Database Backup - 2024-01-15',
      type: 'Database',
      size: '2.3 GB',
      status: 'completed',
      createdAt: '2024-01-15 02:00:00',
      duration: '15 minutes',
      location: 'AWS S3',
      retention: '30 days',
      checksum: 'a1b2c3d4e5f6',
      description: 'Full database backup including all tables and indexes'
    },
    {
      id: 2,
      name: 'File System Backup - 2024-01-14',
      type: 'File System',
      size: '15.7 GB',
      status: 'completed',
      createdAt: '2024-01-14 02:00:00',
      duration: '45 minutes',
      location: 'Local Storage',
      retention: '7 days',
      checksum: 'b2c3d4e5f6g7',
      description: 'Complete file system backup of application data'
    },
    {
      id: 3,
      name: 'Configuration Backup - 2024-01-13',
      type: 'Configuration',
      size: '125 MB',
      status: 'completed',
      createdAt: '2024-01-13 02:00:00',
      duration: '3 minutes',
      location: 'Git Repository',
      retention: '90 days',
      checksum: 'c3d4e5f6g7h8',
      description: 'System configuration and environment settings'
    },
    {
      id: 4,
      name: 'Database Backup - 2024-01-12',
      type: 'Database',
      size: '2.1 GB',
      status: 'failed',
      createdAt: '2024-01-12 02:00:00',
      duration: '0 minutes',
      location: 'AWS S3',
      retention: '30 days',
      checksum: 'd4e5f6g7h8i9',
      description: 'Backup failed due to insufficient storage space'
    },
    {
      id: 5,
      name: 'File System Backup - 2024-01-11',
      type: 'File System',
      size: '14.2 GB',
      status: 'in_progress',
      createdAt: '2024-01-11 02:00:00',
      duration: '30 minutes',
      location: 'Local Storage',
      retention: '7 days',
      checksum: 'e5f6g7h8i9j0',
      description: 'Incremental backup of changed files only'
    }
  ];

  const filteredBackups = backups.filter(backup => {
    const matchesSearch = backup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         backup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         backup.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || backup.status === filterStatus;
    const matchesType = filterType === 'all' || backup.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Progress</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      case 'scheduled':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Scheduled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Database':
        return <Database className="h-5 w-5 text-blue-500" />;
      case 'File System':
        return <FileText className="h-5 w-5 text-green-500" />;
      case 'Configuration':
        return <Settings className="h-5 w-5 text-purple-500" />;
      default:
        return <HardDrive className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'failed':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'scheduled':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Backups', value: '156', color: 'text-blue-600' },
    { title: 'Successful Today', value: '8', color: 'text-green-600' },
    { title: 'Failed Today', value: '2', color: 'text-red-600' },
    { title: 'Total Storage Used', value: '245 GB', color: 'text-purple-600' }
  ];

  const statuses = ['all', 'completed', 'in_progress', 'failed', 'scheduled'];
  const types = ['all', 'Database', 'File System', 'Configuration'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">System Backups</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage system backups and data protection
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Configure
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Backup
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
                <HardDrive className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search backups..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Backups */}
        <div className="space-y-4">
          {filteredBackups.map((backup) => (
            <Card key={backup.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(backup.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{backup.name}</h3>
                      {getStatusBadge(backup.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{backup.description}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>Type: {backup.type}</span>
                      <span>Size: {backup.size}</span>
                      <span>Location: {backup.location}</span>
                      <span>Retention: {backup.retention}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Created</p>
                    <p className="text-sm font-medium">{backup.createdAt}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="text-sm font-medium">{backup.duration}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Checksum</p>
                    <p className="text-sm font-medium font-mono">{backup.checksum}</p>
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
              </div>
            </Card>
          ))}
        </div>

        {/* Backup Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Backup Status Distribution</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Completed</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">142 backups</p>
                  <p className="text-xs text-gray-500">91.0%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">In Progress</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">8 backups</p>
                  <p className="text-xs text-gray-500">5.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Failed</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">6 backups</p>
                  <p className="text-xs text-gray-500">3.9%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Backup Types</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Database</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">89 backups</p>
                  <p className="text-xs text-gray-500">57.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-green-500" />
                  <span className="text-sm">File System</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45 backups</p>
                  <p className="text-xs text-gray-500">28.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Settings className="h-4 w-4 text-purple-500" />
                  <span className="text-sm">Configuration</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">22 backups</p>
                  <p className="text-xs text-gray-500">14.1%</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Backup Configuration */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Backup Configuration</h3>
            <Button variant="outline" size="sm">Edit Settings</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="font-medium">Schedule</p>
                  <p className="text-sm text-gray-500">Daily at 2:00 AM</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-medium">Encryption</p>
                  <p className="text-sm text-gray-500">AES-256</p>
                </div>
              </div>
            </div>
            <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <HardDrive className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="font-medium">Storage</p>
                  <p className="text-sm text-gray-500">AWS S3 + Local</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
