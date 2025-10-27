'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Shield,
  Lock,
  Eye,
  Key,
  AlertTriangle,
  CheckCircle,
  Settings,
  User,
  Calendar,
  Clock,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  BarChart3,
  FileText,
  Globe,
  Smartphone,
  Monitor,
  Server,
  Database,
  Wifi,
  WifiOff
} from 'lucide-react';

export default function DocumentSecurityPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState('All Actions');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const securitySettings = [
    {
      id: 'auth',
      title: 'Require authentication for all documents',
      description: 'Users must be authenticated to access any document',
      enabled: true,
      icon: Lock,
      color: 'text-blue-600'
    },
    {
      id: '2fa',
      title: 'Enable two-factor authentication',
      description: 'Require 2FA for sensitive document access',
      enabled: true,
      icon: Key,
      color: 'text-green-600'
    },
    {
      id: 'ip',
      title: 'Restrict access by IP address',
      description: 'Limit document access to specific IP ranges',
      enabled: false,
      icon: Globe,
      color: 'text-purple-600'
    },
    {
      id: 'audit',
      title: 'Enable audit logging',
      description: 'Log all document access and modifications',
      enabled: true,
      icon: FileText,
      color: 'text-orange-600'
    },
    {
      id: 'encrypt',
      title: 'Encrypt documents at rest',
      description: 'Encrypt all stored documents',
      enabled: true,
      icon: Shield,
      color: 'text-red-600'
    },
    {
      id: 'transit',
      title: 'Encrypt documents in transit',
      description: 'Encrypt documents during transmission',
      enabled: true,
      icon: Wifi,
      color: 'text-cyan-600'
    },
    {
      id: 'watermark',
      title: 'Add watermark to sensitive documents',
      description: 'Add user information to document watermarks',
      enabled: false,
      icon: Eye,
      color: 'text-indigo-600'
    },
    {
      id: 'timestamp',
      title: 'Include timestamp in watermark',
      description: 'Add timestamp to document watermarks',
      enabled: false,
      icon: Clock,
      color: 'text-gray-600'
    }
  ];

  const securityPolicies = [
    {
      id: 'POL001',
      name: 'Data Protection Policy',
      type: 'General',
      status: 'Active',
      lastUpdated: '2024-01-15',
      description: 'Comprehensive data protection and privacy policy'
    },
    {
      id: 'POL002',
      name: 'Access Control Policy',
      type: 'Access',
      status: 'Active',
      lastUpdated: '2024-01-10',
      description: 'Document access control and permission management'
    },
    {
      id: 'POL003',
      name: 'Encryption Policy',
      type: 'Security',
      status: 'Active',
      lastUpdated: '2024-01-08',
      description: 'Document encryption and security standards'
    },
    {
      id: 'POL004',
      name: 'Audit Trail Policy',
      type: 'Compliance',
      status: 'Active',
      lastUpdated: '2024-01-05',
      description: 'Audit logging and compliance requirements'
    },
    {
      id: 'POL005',
      name: 'Data Retention Policy',
      type: 'Data',
      status: 'Active',
      lastUpdated: '2024-01-01',
      description: 'Document retention and disposal guidelines'
    }
  ];

  const auditLogs = [
    {
      id: 'LOG001',
      date: '2024-01-15',
      user: 'John Doe',
      action: 'Viewed',
      document: 'Employment Contract',
      ipAddress: '192.168.1.100',
      status: 'Success',
      time: '10:30 AM'
    },
    {
      id: 'LOG002',
      date: '2024-01-15',
      user: 'HR Manager',
      action: 'Downloaded',
      document: 'HR Policy Document',
      ipAddress: '192.168.1.101',
      status: 'Success',
      time: '09:15 AM'
    },
    {
      id: 'LOG003',
      date: '2024-01-14',
      user: 'Admin',
      action: 'Shared',
      document: 'Monthly Report',
      ipAddress: '192.168.1.102',
      status: 'Success',
      time: '16:20 PM'
    },
    {
      id: 'LOG004',
      date: '2024-01-14',
      user: 'User A',
      action: 'Attempted Access',
      document: 'Secure Document',
      ipAddress: '192.168.1.103',
      status: 'Failed',
      time: '14:30 PM'
    },
    {
      id: 'LOG005',
      date: '2024-01-13',
      user: 'User B',
      action: 'Signed',
      document: 'Service Agreement',
      ipAddress: '192.168.1.104',
      status: 'Success',
      time: '11:45 AM'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">⏸️ Inactive</Badge>;
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">📝 Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'Viewed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">👁️ Viewed</Badge>;
      case 'Downloaded':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">📥 Downloaded</Badge>;
      case 'Shared':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">📤 Shared</Badge>;
      case 'Signed':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">✍️ Signed</Badge>;
      case 'Attempted Access':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">🚫 Attempted Access</Badge>;
      default:
        return <Badge variant="secondary">{action}</Badge>;
    }
  };

  const getLogStatusBadge = (status: string) => {
    switch (status) {
      case 'Success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Success</Badge>;
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔒 Document Security</h1>
            <p className="text-gray-600 dark:text-gray-400">Configure security policies and access control</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Logs
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Policy
            </Button>
          </div>
        </div>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Access Control</h3>
                <div className="space-y-3">
                  {securitySettings.slice(0, 4).map((setting) => {
                    const Icon = setting.icon;
                    return (
                      <div key={setting.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <Icon className={`h-5 w-5 ${setting.color}`} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{setting.title}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{setting.description}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={setting.enabled}
                          className="rounded border-gray-300"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Encryption & Watermarking</h3>
                <div className="space-y-3">
                  {securitySettings.slice(4).map((setting) => {
                    const Icon = setting.icon;
                    return (
                      <div key={setting.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                        <Icon className={`h-5 w-5 ${setting.color}`} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{setting.title}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{setting.description}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={setting.enabled}
                          className="rounded border-gray-300"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Policies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Security Policies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Policy Name</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Last Updated</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Description</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {securityPolicies.map((policy) => (
                    <tr key={policy.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-gray-900 dark:text-white">{policy.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline">{policy.type}</Badge>
                      </td>
                      <td className="p-4">{getStatusBadge(policy.status)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{policy.lastUpdated}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{policy.description}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search audit logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedAction}
                  onChange={(e) => setSelectedAction(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Actions</option>
                  <option>Viewed</option>
                  <option>Downloaded</option>
                  <option>Shared</option>
                  <option>Signed</option>
                  <option>Attempted Access</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Status</option>
                  <option>Success</option>
                  <option>Failed</option>
                </select>
              </div>
              <div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audit Log */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Audit Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">User</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Action</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Document</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">IP Address</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Time</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4 text-gray-600 dark:text-gray-400">{log.date}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="font-medium text-gray-900 dark:text-white">{log.user}</span>
                        </div>
                      </td>
                      <td className="p-4">{getActionBadge(log.action)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{log.document}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{log.ipAddress}</td>
                      <td className="p-4">{getLogStatusBadge(log.status)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{log.time}</td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Security Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Security Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Security analytics chart</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Security Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Shield className="h-4 w-4 mr-2" />
                Update Policies
              </Button>
              <Button variant="outline" className="w-full">
                <Key className="h-4 w-4 mr-2" />
                Reset Keys
              </Button>
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
              <Button variant="outline" className="w-full">
                <Settings className="h-4 w-4 mr-2" />
                Advanced Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-5 of 5 audit log entries
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                </div>
                <Button variant="outline" size="sm">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
