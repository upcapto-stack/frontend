'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Archive,
  FileText,
  Calendar,
  HardDrive,
  TrendingDown,
  Eye,
  RotateCcw,
  Trash2,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus,
  Settings,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Folder,
  Tag
} from 'lucide-react';

export default function DocumentArchivingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReason, setSelectedReason] = useState('All Reasons');
  const [selectedRetention, setSelectedRetention] = useState('All Retention');

  const archiveStats = [
    {
      title: 'Total Archived',
      value: '300',
      change: '+25',
      changeType: 'positive',
      icon: Archive,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'This Month',
      value: '25',
      change: '+12.5%',
      changeType: 'positive',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Storage Used',
      value: '5.2 GB',
      change: '+8.3%',
      changeType: 'negative',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Compression',
      value: '60%',
      change: '+5.2%',
      changeType: 'positive',
      icon: TrendingDown,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const archiveReasons = [
    'Expired',
    'Replaced',
    'Outdated',
    'Completed',
    'Superseded',
    'Legal Requirement',
    'Storage Optimization',
    'Other'
  ];

  const retentionPeriods = [
    '1 year',
    '2 years',
    '3 years',
    '5 years',
    '7 years',
    '10 years',
    'Permanent',
    'Custom'
  ];

  const archivedDocuments = [
    {
      id: 'ARCH001',
      document: 'Old Contract (2023)',
      archivedDate: '2024-01-10',
      reason: 'Expired',
      retention: '7 years',
      size: '2.1 MB',
      compressedSize: '1.2 MB',
      archivedBy: 'HR Team',
      expires: '2031-01-10'
    },
    {
      id: 'ARCH002',
      document: 'Old Policy (2023)',
      archivedDate: '2024-01-08',
      reason: 'Replaced',
      retention: '5 years',
      size: '850 KB',
      compressedSize: '450 KB',
      archivedBy: 'HR Team',
      expires: '2029-01-08'
    },
    {
      id: 'ARCH003',
      document: 'Old Report (2023)',
      archivedDate: '2024-01-05',
      reason: 'Outdated',
      retention: '3 years',
      size: '1.8 MB',
      compressedSize: '1.1 MB',
      archivedBy: 'Sales Team',
      expires: '2027-01-05'
    },
    {
      id: 'ARCH004',
      document: 'Old Manual (2023)',
      archivedDate: '2024-01-03',
      reason: 'Superseded',
      retention: '2 years',
      size: '3.2 MB',
      compressedSize: '1.9 MB',
      archivedBy: 'IT Team',
      expires: '2026-01-03'
    },
    {
      id: 'ARCH005',
      document: 'Old Invoice (2023)',
      archivedDate: '2024-01-01',
      reason: 'Completed',
      retention: '7 years',
      size: '1.2 MB',
      compressedSize: '720 KB',
      archivedBy: 'Finance Team',
      expires: '2031-01-01'
    }
  ];

  const getReasonBadge = (reason: string) => {
    switch (reason) {
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">⏰ Expired</Badge>;
      case 'Replaced':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">🔄 Replaced</Badge>;
      case 'Outdated':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">📅 Outdated</Badge>;
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Completed</Badge>;
      case 'Superseded':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">🔄 Superseded</Badge>;
      default:
        return <Badge variant="secondary">{reason}</Badge>;
    }
  };

  const getRetentionBadge = (retention: string) => {
    switch (retention) {
      case '1 year':
      case '2 years':
      case '3 years':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">{retention}</Badge>;
      case '5 years':
      case '7 years':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">{retention}</Badge>;
      case '10 years':
      case 'Permanent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">{retention}</Badge>;
      default:
        return <Badge variant="secondary">{retention}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Document Archiving</h1>
            <p className="text-gray-600 dark:text-gray-400">Archive and manage document lifecycle</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Archive Documents
            </Button>
          </div>
        </div>

        {/* Archive Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {archiveStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-medium ${
                        stat.changeType === 'positive' 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Archive Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Archive className="h-5 w-5 mr-2" />
              Archive Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Select Documents to Archive
                </label>
                <div className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                  <div className="text-center">
                    <Folder className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Select documents from your library to archive
                    </p>
                    <Button variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Select Documents
                    </Button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Archive Reason
                  </label>
                  <select
                    value={selectedReason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Select reason</option>
                    {archiveReasons.map((reason) => (
                      <option key={reason} value={reason}>{reason}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Retention Period
                  </label>
                  <select
                    value={selectedRetention}
                    onChange={(e) => setSelectedRetention(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Select retention period</option>
                    {retentionPeriods.map((period) => (
                      <option key={period} value={period}>{period}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Archive className="h-4 w-4 mr-2" />
                  Archive Documents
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
                  placeholder="Search archived documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Reasons</option>
                  {archiveReasons.map((reason) => (
                    <option key={reason} value={reason}>{reason}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={selectedRetention}
                  onChange={(e) => setSelectedRetention(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Retention</option>
                  {retentionPeriods.map((period) => (
                    <option key={period} value={period}>{period}</option>
                  ))}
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

        {/* Archived Documents Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Archive className="h-5 w-5 mr-2" />
                Archived Documents
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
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
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Archived Date</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Reason</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Retention</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Size</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Compressed</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Expires</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {archivedDocuments.map((doc) => (
                    <tr key={doc.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{doc.document}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Archived by {doc.archivedBy}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{doc.archivedDate}</td>
                      <td className="p-4">{getReasonBadge(doc.reason)}</td>
                      <td className="p-4">{getRetentionBadge(doc.retention)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{doc.size}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{doc.compressedSize}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{doc.expires}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <RotateCcw className="h-4 w-4" />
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

        {/* Archive Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Archive Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Archive analytics chart</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Archive Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Archive Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Auto-Archive Rules</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Auto-archive expired documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Auto-archive documents older than 1 year</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Auto-archive documents with no access for 6 months</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Compression Settings</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Enable compression for archived documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Compress images in archived documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Remove metadata from archived documents</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-5 of 5 archived documents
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
