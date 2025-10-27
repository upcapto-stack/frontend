'use client';

import React, { useState } from 'react';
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
  BarChart3,
  ArrowRight,
  Plus,
  Download,
  Search,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Settings,
  TrendingUp,
  TrendingDown,
  Calendar,
  HardDrive
} from 'lucide-react';
import Link from 'next/link';

export default function DocumentDashboardPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7 days');

  const documentStats = [
    {
      title: 'Total Documents',
      value: '2,500',
      change: '+12.5%',
      changeType: 'positive',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View All'
    },
    {
      title: 'Pending Signatures',
      value: '150',
      change: '+8.2%',
      changeType: 'negative',
      icon: Edit,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      action: 'View Pending'
    },
    {
      title: 'Signed Documents',
      value: '2,200',
      change: '+15.3%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Signed'
    },
    {
      title: 'Expiring Soon',
      value: '25',
      change: '-5.1%',
      changeType: 'positive',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Expiring'
    },
    {
      title: 'Storage Used',
      value: '15.2 GB',
      change: '+3.2%',
      changeType: 'negative',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Details'
    },
    {
      title: 'Recent Uploads',
      value: '25 today',
      change: '+18.7%',
      changeType: 'positive',
      icon: Upload,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      action: 'View Recent'
    },
    {
      title: 'Shared Documents',
      value: '450',
      change: '+22.1%',
      changeType: 'positive',
      icon: Share2,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      action: 'View Shared'
    },
    {
      title: 'Archived',
      value: '300',
      change: '+7.8%',
      changeType: 'positive',
      icon: Archive,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20',
      action: 'View Archived'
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
      title: 'Generate Reports',
      description: 'Create document analytics reports',
      icon: BarChart3,
      href: '/documents/reports',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Security Settings',
      description: 'Configure document security policies',
      icon: Settings,
      href: '/documents/security',
      color: 'bg-red-600 hover:bg-red-700'
    }
  ];

  const recentActivities = [
    {
      icon: CheckCircle,
      title: 'Document signed: Employment Contract (John Doe)',
      time: 'Today, 10:30 AM',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: Upload,
      title: 'Document uploaded: Invoice #INV-001',
      time: 'Today, 09:15 AM',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: Share2,
      title: 'Document shared: Policy Document (HR Team)',
      time: 'Today, 08:45 AM',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: Archive,
      title: 'Document archived: Old Contract (2023)',
      time: 'Yesterday, 16:20 PM',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    },
    {
      icon: AlertTriangle,
      title: 'Document expired: NDA Agreement (Client A)',
      time: 'Yesterday, 14:30 PM',
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      icon: Edit,
      title: 'Signature request sent: Service Agreement (Client B)',
      time: 'Yesterday, 12:15 PM',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Document Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Overview of all documents and activities</p>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option>7 days</option>
              <option>30 days</option>
              <option>90 days</option>
              <option>1 year</option>
            </select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Document Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {documentStats.map((stat, index) => {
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
                        {stat.action}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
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

        {/* Recent Document Activities */}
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
            <div className="space-y-3">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${activity.bgColor} hover:opacity-80 transition-opacity`}>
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

        {/* Document Trends Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Document Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Document trends chart</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Document Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Contracts</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">450 documents</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Invoices</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">320 documents</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Policies</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">180 documents</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-6 w-6 text-orange-600" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Reports</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">150 documents</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
