'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock,
  FileText,
  User,
  Calendar,
  Download,
  RotateCcw,
  Eye,
  GitBranch,
  GitCommit,
  GitCompare,
  History,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Settings,
  Trash2,
  Copy,
  Tag
} from 'lucide-react';

export default function DocumentVersioningPage() {
  const [selectedVersion1, setSelectedVersion1] = useState('');
  const [selectedVersion2, setSelectedVersion2] = useState('');

  const document = {
    name: 'Employment Contract - John Doe',
    currentVersion: 'v3.0',
    totalVersions: 5,
    lastModified: '2024-01-15'
  };

  const versions = [
    {
      id: 'v3.0',
      version: 'v3.0',
      date: '2024-01-15',
      modifiedBy: 'HR Manager',
      size: '2.5 MB',
      changes: 'Updated terms and conditions',
      status: 'Current',
      isCurrent: true
    },
    {
      id: 'v2.0',
      version: 'v2.0',
      date: '2024-01-10',
      modifiedBy: 'HR Manager',
      size: '2.3 MB',
      changes: 'Added new clause about remote work',
      status: 'Previous',
      isCurrent: false
    },
    {
      id: 'v1.0',
      version: 'v1.0',
      date: '2024-01-05',
      modifiedBy: 'HR Manager',
      size: '2.1 MB',
      changes: 'Initial version',
      status: 'Archived',
      isCurrent: false
    }
  ];

  const versionStats = [
    {
      title: 'Total Versions',
      value: '5',
      change: '+1',
      changeType: 'positive',
      icon: GitBranch,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Current Version',
      value: 'v3.0',
      change: 'Latest',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Last Modified',
      value: '2 days ago',
      change: 'Recent',
      changeType: 'positive',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Version Size',
      value: '2.5 MB',
      change: '+0.2 MB',
      changeType: 'negative',
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Current':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Current</Badge>;
      case 'Previous':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">📄 Previous</Badge>;
      case 'Archived':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">📦 Archived</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getChangeTypeIcon = (change: string) => {
    if (change.includes('Added')) return <ArrowUp className="h-4 w-4 text-green-600" />;
    if (change.includes('Updated')) return <ArrowDown className="h-4 w-4 text-blue-600" />;
    if (change.includes('Removed')) return <ArrowDown className="h-4 w-4 text-red-600" />;
    return <GitCommit className="h-4 w-4 text-gray-600" />;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔄 Document Versioning</h1>
            <p className="text-gray-600 dark:text-gray-400">Track document versions and changes</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Version
            </Button>
          </div>
        </div>

        {/* Document Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{document.name}</h2>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Current Version: {document.currentVersion}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Total Versions: {document.totalVersions}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Last Modified: {document.lastModified}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <History className="h-4 w-4 mr-2" />
                  View History
                </Button>
                <Button variant="outline" size="sm">
                  <GitCompare className="h-4 w-4 mr-2" />
                  Compare
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Version Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {versionStats.map((stat, index) => {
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
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Version List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GitBranch className="h-5 w-5 mr-2" />
              Version History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {versions.map((version, index) => (
                <div key={version.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <GitCommit className="h-5 w-5 text-gray-500" />
                      <span className="font-mono text-sm font-medium text-gray-900 dark:text-white">
                        {version.version}
                      </span>
                      {version.isCurrent && (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 text-xs">
                          Current
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{version.modifiedBy}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{version.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{version.size}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2">
                      {getChangeTypeIcon(version.changes)}
                      <span className="text-sm text-gray-600 dark:text-gray-400">{version.changes}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      {!version.isCurrent && (
                        <Button variant="ghost" size="sm">
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Version Comparison */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GitCompare className="h-5 w-5 mr-2" />
              Version Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Compare Version 1
                  </label>
                  <select
                    value={selectedVersion1}
                    onChange={(e) => setSelectedVersion1(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Select version</option>
                    {versions.map((version) => (
                      <option key={version.id} value={version.id}>{version.version}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Compare Version 2
                  </label>
                  <select
                    value={selectedVersion2}
                    onChange={(e) => setSelectedVersion2(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Select version</option>
                    {versions.map((version) => (
                      <option key={version.id} value={version.id}>{version.version}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!selectedVersion1 || !selectedVersion2}
                >
                  <GitCompare className="h-4 w-4 mr-2" />
                  Compare Versions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Version Differences */}
        {selectedVersion1 && selectedVersion2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Version Differences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Changes Detected</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <ArrowUp className="h-4 w-4 text-green-600" />
                      <span className="text-gray-600 dark:text-gray-400">Line 15: Added new clause about remote work</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <ArrowDown className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-600 dark:text-gray-400">Line 23: Updated salary information</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <ArrowDown className="h-4 w-4 text-red-600" />
                      <span className="text-gray-600 dark:text-gray-400">Line 45: Modified termination conditions</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Diff
                  </Button>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Changes
                  </Button>
                  <Button variant="outline">
                    <Copy className="h-4 w-4 mr-2" />
                    Create Patch
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Version Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Version Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create New Version
              </Button>
              <Button variant="outline" className="w-full">
                <GitBranch className="h-4 w-4 mr-2" />
                Branch Version
              </Button>
              <Button variant="outline" className="w-full">
                <Tag className="h-4 w-4 mr-2" />
                Tag Version
              </Button>
              <Button variant="outline" className="w-full">
                <Settings className="h-4 w-4 mr-2" />
                Version Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Version Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Version Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Version analytics chart</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-3 of 3 versions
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
