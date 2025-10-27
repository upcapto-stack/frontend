'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText,
  Upload,
  Edit,
  Eye,
  Share2,
  Archive,
  Shield,
  BarChart3,
  ArrowRight,
  Plus,
  Download,
  Search,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function DocumentsModulePage() {
  const documentModules = [
    {
      title: 'Document Dashboard',
      description: 'Overview of all documents and activities',
      icon: BarChart3,
      href: '/documents/dashboard',
      stats: '2,500 documents',
      color: 'text-blue-600'
    },
    {
      title: 'Document Upload',
      description: 'Upload and manage documents',
      icon: Upload,
      href: '/documents/upload',
      stats: '25 uploaded today',
      color: 'text-green-600'
    },
    {
      title: 'Document Library',
      description: 'Browse and search all documents',
      icon: FileText,
      href: '/documents/library',
      stats: '2,500 total documents',
      color: 'text-purple-600'
    },
    {
      title: 'Document Viewer',
      description: 'View and annotate documents',
      icon: Eye,
      href: '/documents/viewer',
      stats: 'Real-time viewing',
      color: 'text-orange-600'
    },
    {
      title: 'E-Signature Workflow',
      description: 'Create and manage signature workflows',
      icon: Edit,
      href: '/documents/signature',
      stats: '150 pending signatures',
      color: 'text-red-600'
    },
    {
      title: 'Signature Management',
      description: 'Track and manage signature requests',
      icon: CheckCircle,
      href: '/documents/signatures',
      stats: '2,200 completed',
      color: 'text-green-600'
    },
    {
      title: 'Document Sharing',
      description: 'Share documents with teams and external users',
      icon: Share2,
      href: '/documents/sharing',
      stats: '450 shared documents',
      color: 'text-cyan-600'
    },
    {
      title: 'Document Versioning',
      description: 'Track document versions and changes',
      icon: Clock,
      href: '/documents/versioning',
      stats: '5 versions average',
      color: 'text-indigo-600'
    },
    {
      title: 'Document Archiving',
      description: 'Archive and manage document lifecycle',
      icon: Archive,
      href: '/documents/archiving',
      stats: '300 archived',
      color: 'text-gray-600'
    },
    {
      title: 'Document Security',
      description: 'Configure security policies and access control',
      icon: Shield,
      href: '/documents/security',
      stats: 'Enterprise security',
      color: 'text-red-600'
    }
  ];

  const quickActions = [
    {
      title: 'Upload Document',
      description: 'Upload new documents to the system',
      icon: Upload,
      href: '/documents/upload',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Create Signature Request',
      description: 'Send documents for e-signature',
      icon: Edit,
      href: '/documents/signature',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Share Document',
      description: 'Share documents with team members',
      icon: Share2,
      href: '/documents/sharing',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'View Reports',
      description: 'Generate document analytics reports',
      icon: BarChart3,
      href: '/documents/reports',
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];

  const recentActivities = [
    {
      icon: CheckCircle,
      title: 'Document signed: Employment Contract (John Doe)',
      time: 'Today, 10:30 AM',
      color: 'text-green-600'
    },
    {
      icon: Upload,
      title: 'Document uploaded: Invoice #INV-001',
      time: 'Today, 09:15 AM',
      color: 'text-blue-600'
    },
    {
      icon: Share2,
      title: 'Document shared: Policy Document (HR Team)',
      time: 'Today, 08:45 AM',
      color: 'text-purple-600'
    },
    {
      icon: Archive,
      title: 'Document archived: Old Contract (2023)',
      time: 'Yesterday, 16:20 PM',
      color: 'text-gray-600'
    },
    {
      icon: AlertTriangle,
      title: 'Document expired: NDA Agreement (Client A)',
      time: 'Yesterday, 14:30 PM',
      color: 'text-red-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📄 Document Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage documents, e-signatures, and collaboration</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </div>
        </div>

        {/* Document Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
                  <p className="text-2xl font-bold">2,500</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Edit className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending Signatures</p>
                  <p className="text-2xl font-bold">150</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Signed Documents</p>
                  <p className="text-2xl font-bold">2,200</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Expiring Soon</p>
                  <p className="text-2xl font-bold">25</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Document Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documentModules.map((module, index) => {
            const Icon = module.icon;
            return (
              <Link key={index} href={module.href}>
                <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg bg-gray-50 dark:bg-gray-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors`}>
                        <Icon className={`h-6 w-6 ${module.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {module.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {module.description}
                        </p>
                        <div className="flex items-center mt-2">
                          <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                            {module.stats}
                          </span>
                          <ArrowRight className="h-3 w-3 ml-1 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Plus className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link key={index} href={action.href}>
                    <Button className={`w-full ${action.color} text-white`}>
                      <Icon className="h-4 w-4 mr-2" />
                      {action.title}
                    </Button>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Recent Document Activities
              </div>
              <Button variant="outline" size="sm">
                View All Activities
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <Icon className={`h-5 w-5 ${activity.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
