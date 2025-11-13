'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Share2,
  FileText,
  User,
  Calendar,
  Shield,
  Eye,
  Download,
  Edit,
  Trash2,
  Copy,
  Link,
  Clock,
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  Settings,
  Key,
  Users,
  Mail,
  Phone
} from 'lucide-react';

export default function DocumentSharingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPermission, setSelectedPermission] = useState('All Permissions');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const document = {
    name: 'Employment Contract - John Doe',
    size: '2.5 MB',
    type: 'PDF',
    created: '2024-01-15'
  };

  const sharingOptions = [
    {
      id: 'users',
      title: 'Share with Users',
      description: 'Select specific users or groups',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'link',
      title: 'Share via Link',
      description: 'Generate shareable link',
      icon: Link,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'email',
      title: 'Share via Email',
      description: 'Send document via email',
      icon: Mail,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'public',
      title: 'Public Access',
      description: 'Make document publicly accessible',
      icon: Globe,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const permissionLevels = [
    {
      id: 'view',
      title: 'View Only',
      description: 'Can view but not download',
      icon: Eye,
      color: 'text-blue-600'
    },
    {
      id: 'download',
      title: 'Download',
      description: 'Can view and download',
      icon: Download,
      color: 'text-green-600'
    },
    {
      id: 'edit',
      title: 'Edit',
      description: 'Can view, download, and edit',
      icon: Edit,
      color: 'text-purple-600'
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Full access including sharing',
      icon: Settings,
      color: 'text-red-600'
    }
  ];

  const sharedDocuments = [
    {
      id: 'SHARE001',
      document: 'Employment Contract',
      sharedWith: 'John Doe',
      permission: 'View Only',
      expires: '2024-02-15',
      status: 'Active',
      sharedBy: 'HR Team',
      sharedDate: '2024-01-15',
      accessCount: 5
    },
    {
      id: 'SHARE002',
      document: 'Invoice #INV-001',
      sharedWith: 'Client A',
      permission: 'Download',
      expires: '2024-02-10',
      status: 'Active',
      sharedBy: 'Finance Team',
      sharedDate: '2024-01-14',
      accessCount: 12
    },
    {
      id: 'SHARE003',
      document: 'HR Policy Document',
      sharedWith: 'HR Team',
      permission: 'Edit',
      expires: '2024-02-20',
      status: 'Active',
      sharedBy: 'HR Manager',
      sharedDate: '2024-01-13',
      accessCount: 8
    },
    {
      id: 'SHARE004',
      document: 'Monthly Sales Report',
      sharedWith: 'Management',
      permission: 'View Only',
      expires: '2024-02-05',
      status: 'Expired',
      sharedBy: 'Sales Team',
      sharedDate: '2024-01-12',
      accessCount: 15
    },
    {
      id: 'SHARE005',
      document: 'User Manual',
      sharedWith: 'IT Team',
      permission: 'Download',
      expires: '2024-02-25',
      status: 'Active',
      sharedBy: 'IT Manager',
      sharedDate: '2024-01-10',
      accessCount: 3
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>;
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Expired</Badge>;
      case 'Revoked':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">🚫 Revoked</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPermissionBadge = (permission: string) => {
    switch (permission) {
      case 'View Only':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">👁️ View Only</Badge>;
      case 'Download':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">📥 Download</Badge>;
      case 'Edit':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">✏️ Edit</Badge>;
      case 'Admin':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">⚙️ Admin</Badge>;
      default:
        return <Badge variant="secondary">{permission}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📤 Document Sharing</h1>
            <p className="text-gray-600 dark:text-gray-400">Share documents with teams and external users</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Share2 className="h-4 w-4 mr-2" />
              Share Document
            </Button>
          </div>
        </div>

        {/* Share Document */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Share2 className="h-5 w-5 mr-2" />
              Share Document
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Document Info */}
              <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{document.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {document.type} • {document.size} • Created: {document.created}
                  </p>
                </div>
              </div>

              {/* Sharing Options */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Sharing Options
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {sharingOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200"
                      >
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`p-3 rounded-full ${option.bgColor}`}>
                            <Icon className={`h-6 w-6 ${option.color}`} />
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-900 dark:text-white text-sm">{option.title}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{option.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Share Configuration */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Share With
                    </label>
                    <div className="space-y-2">
                      <Input placeholder="Enter email addresses or usernames" />
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          john@email.com
                          <X className="h-3 w-3 ml-1 cursor-pointer" />
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          hr@company.com
                          <X className="h-3 w-3 ml-1 cursor-pointer" />
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Permission Level
                    </label>
                    <div className="space-y-2">
                      {permissionLevels.map((permission) => {
                        const Icon = permission.icon;
                        return (
                          <button
                            key={permission.id}
                            className="w-full p-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200"
                          >
                            <div className="flex items-center space-x-3">
                              <Icon className={`h-5 w-5 ${permission.color}`} />
                              <div className="text-left">
                                <p className="font-medium text-gray-900 dark:text-white">{permission.title}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{permission.description}</p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Access Duration
                    </label>
                    <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                      <option>1 day</option>
                      <option>1 week</option>
                      <option>1 month</option>
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Never expires</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Password Protection
                    </label>
                    <Input placeholder="Enter password (optional)" type="password" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Expiration Date
                    </label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Message (Optional)
                    </label>
                    <textarea
                      placeholder="Add a message for the recipients"
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Document
                </Button>
              </div>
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
                  placeholder="Search shared documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedPermission}
                  onChange={(e) => setSelectedPermission(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Permissions</option>
                  <option>View Only</option>
                  <option>Download</option>
                  <option>Edit</option>
                  <option>Admin</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Expired</option>
                  <option>Revoked</option>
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

        {/* Shared Documents Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Share2 className="h-5 w-5 mr-2" />
                Shared Documents
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Document</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Shared With</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Permission</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Expires</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Access Count</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sharedDocuments.map((share) => (
                    <tr key={share.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{share.document}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Shared by {share.sharedBy}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{share.sharedWith}</td>
                      <td className="p-4">{getPermissionBadge(share.permission)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{share.expires}</td>
                      <td className="p-4">{getStatusBadge(share.status)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{share.accessCount}</td>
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

        {/* Sharing Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Share2 className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Shares</p>
                  <p className="text-2xl font-bold">450</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Shares</p>
                  <p className="text-2xl font-bold">380</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Expiring Soon</p>
                  <p className="text-2xl font-bold">25</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-5 of 5 shared documents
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
