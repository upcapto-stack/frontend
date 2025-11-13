'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText,
  Download,
  Edit,
  Share2,
  Copy,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Eye,
  Tag,
  Calendar,
  User,
  Clock,
  AlertTriangle,
  CheckCircle,
  MoreHorizontal,
  Search,
  Bookmark,
  MessageSquare
} from 'lucide-react';

export default function DocumentViewerPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(5);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const document = {
    id: 'DOC001',
    name: 'Employment Contract - John Doe',
    type: 'Contract',
    size: '2.5 MB',
    status: 'Pending Signature',
    owner: 'HR Team',
    created: '2024-01-15',
    modified: '2024-01-15',
    tags: ['employment', 'contract'],
    description: 'Standard employment contract for new hires',
    version: 'v1.2',
    pages: 5
  };

  const documentActions = [
    {
      title: 'Download',
      icon: Download,
      color: 'text-blue-600'
    },
    {
      title: 'Edit',
      icon: Edit,
      color: 'text-green-600'
    },
    {
      title: 'Sign',
      icon: Edit,
      color: 'text-orange-600'
    },
    {
      title: 'Share',
      icon: Share2,
      color: 'text-purple-600'
    },
    {
      title: 'Copy',
      icon: Copy,
      color: 'text-gray-600'
    },
    {
      title: 'Delete',
      icon: Trash2,
      color: 'text-red-600'
    }
  ];

  const viewerControls = [
    {
      title: 'Zoom In',
      icon: ZoomIn,
      action: () => setZoomLevel(prev => Math.min(prev + 25, 200)),
      color: 'text-blue-600'
    },
    {
      title: 'Zoom Out',
      icon: ZoomOut,
      action: () => setZoomLevel(prev => Math.max(prev - 25, 50)),
      color: 'text-blue-600'
    },
    {
      title: 'Fit to Width',
      icon: Maximize,
      action: () => setZoomLevel(100),
      color: 'text-green-600'
    },
    {
      title: 'Fit to Height',
      icon: Maximize,
      action: () => setZoomLevel(100),
      color: 'text-green-600'
    },
    {
      title: 'Full Screen',
      icon: Maximize,
      action: () => setIsFullscreen(!isFullscreen),
      color: 'text-purple-600'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>;
      case 'Pending Signature':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">⏳ Pending</Badge>;
      case 'Signed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">✅ Signed</Badge>;
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Expired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Document Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{document.name}</h1>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Type: {document.type}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Size: {document.size}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Created: {document.created}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Modified: {document.modified}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    {getStatusBadge(document.status)}
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Owner: {document.owner}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Tag className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {document.tags.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Bookmark
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Comment
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                Document Content
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevPage}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Document Preview */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 min-h-[600px] flex items-center justify-center">
                <div className="text-center">
                  <FileText className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Document Preview
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {document.name} - Page {currentPage}
                  </p>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <span>Zoom: {zoomLevel}%</span>
                    <span>•</span>
                    <span>Size: {document.size}</span>
                    <span>•</span>
                    <span>Version: {document.version}</span>
                  </div>
                </div>
              </div>

              {/* Viewer Controls */}
              <div className="absolute top-4 right-4 flex items-center space-x-2">
                {viewerControls.map((control, index) => {
                  const Icon = control.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={control.action}
                      className="bg-white dark:bg-gray-800 shadow-sm"
                    >
                      <Icon className={`h-4 w-4 ${control.color}`} />
                    </Button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Edit className="h-5 w-5 mr-2" />
              Document Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documentActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={action.action}
                    className="w-full justify-start"
                  >
                    <Icon className={`h-4 w-4 mr-2 ${action.color}`} />
                    {action.title}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Document Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Document Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Document ID:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Type:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Size:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Pages:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.pages}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Version:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.version}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                  {getStatusBadge(document.status)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Owner:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.owner}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Created:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.created}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Modified:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{document.modified}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Tag className="h-5 w-5 mr-2" />
                Tags & Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {document.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {document.description}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Recent Activity
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>Viewed 2 hours ago</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <User className="h-4 w-4" />
                      <span>Last modified by HR Team</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>Created on {document.created}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
