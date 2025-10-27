'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText,
  Search,
  Filter,
  Download,
  Share2,
  Archive,
  Trash2,
  Edit,
  Eye,
  MoreHorizontal,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  Upload,
  Folder,
  Image,
  File,
  Calendar,
  User,
  Tag
} from 'lucide-react';

export default function DocumentLibraryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedDateRange, setSelectedDateRange] = useState('All Time');
  const [selectedSize, setSelectedSize] = useState('All Sizes');
  const [selectedOwner, setSelectedOwner] = useState('All Owners');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);

  const documents = [
    {
      id: 'DOC001',
      name: 'Employment Contract',
      type: 'Contract',
      category: 'HR',
      size: '2.5 MB',
      status: 'Pending Signature',
      owner: 'HR Team',
      created: '2024-01-15',
      modified: '2024-01-15',
      tags: ['employment', 'contract'],
      thumbnail: '📄'
    },
    {
      id: 'DOC002',
      name: 'Invoice #INV-001',
      type: 'Invoice',
      category: 'Financial',
      size: '1.2 MB',
      status: 'Signed',
      owner: 'Finance Team',
      created: '2024-01-14',
      modified: '2024-01-14',
      tags: ['invoice', 'payment'],
      thumbnail: '📄'
    },
    {
      id: 'DOC003',
      name: 'HR Policy Document',
      type: 'Policy',
      category: 'HR',
      size: '850 KB',
      status: 'Active',
      owner: 'HR Team',
      created: '2024-01-13',
      modified: '2024-01-13',
      tags: ['policy', 'hr'],
      thumbnail: '📄'
    },
    {
      id: 'DOC004',
      name: 'Monthly Sales Report',
      type: 'Report',
      category: 'Sales',
      size: '1.8 MB',
      status: 'Active',
      owner: 'Sales Team',
      created: '2024-01-12',
      modified: '2024-01-12',
      tags: ['report', 'sales'],
      thumbnail: '📄'
    },
    {
      id: 'DOC005',
      name: 'NDA Agreement',
      type: 'Agreement',
      category: 'Legal',
      size: '1.5 MB',
      status: 'Expired',
      owner: 'Legal Team',
      created: '2024-01-10',
      modified: '2024-01-10',
      tags: ['nda', 'agreement'],
      thumbnail: '📄'
    },
    {
      id: 'DOC006',
      name: 'Training Certificate',
      type: 'Certificate',
      category: 'HR',
      size: '2.1 MB',
      status: 'Active',
      owner: 'HR Team',
      created: '2024-01-09',
      modified: '2024-01-09',
      tags: ['certificate', 'training'],
      thumbnail: '📄'
    },
    {
      id: 'DOC007',
      name: 'User Manual',
      type: 'Manual',
      category: 'Technical',
      size: '3.2 MB',
      status: 'Active',
      owner: 'IT Team',
      created: '2024-01-08',
      modified: '2024-01-08',
      tags: ['manual', 'technical'],
      thumbnail: '📄'
    },
    {
      id: 'DOC008',
      name: 'Leave Request Form',
      type: 'Form',
      category: 'HR',
      size: '450 KB',
      status: 'Active',
      owner: 'HR Team',
      created: '2024-01-07',
      modified: '2024-01-07',
      tags: ['form', 'leave'],
      thumbnail: '📄'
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

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'Contract':
      case 'Agreement':
        return FileText;
      case 'Invoice':
        return FileText;
      case 'Policy':
        return FileText;
      case 'Report':
        return FileText;
      case 'Certificate':
        return FileText;
      case 'Manual':
        return FileText;
      case 'Form':
        return FileText;
      default:
        return File;
    }
  };

  const toggleDocumentSelection = (docId: string) => {
    setSelectedDocuments(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const selectAllDocuments = () => {
    setSelectedDocuments(documents.map(doc => doc.id));
  };

  const clearSelection = () => {
    setSelectedDocuments([]);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📚 Document Library</h1>
            <p className="text-gray-600 dark:text-gray-400">Browse and search all documents</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <FileText className="h-4 w-4 mr-2" />
              New Document
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search documents, content, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option>All Types</option>
                    <option>Contract</option>
                    <option>Invoice</option>
                    <option>Policy</option>
                    <option>Report</option>
                    <option>Agreement</option>
                    <option>Certificate</option>
                    <option>Manual</option>
                    <option>Form</option>
                  </select>
                </div>
                <div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option>All Categories</option>
                    <option>Legal</option>
                    <option>Financial</option>
                    <option>HR</option>
                    <option>Operations</option>
                    <option>Marketing</option>
                    <option>Sales</option>
                    <option>Technical</option>
                    <option>Administrative</option>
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
                    <option>Pending Signature</option>
                    <option>Signed</option>
                    <option>Expired</option>
                  </select>
                </div>
                <div>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option>All Time</option>
                    <option>Today</option>
                    <option>This Week</option>
                    <option>This Month</option>
                    <option>Last 3 Months</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option>All Sizes</option>
                    <option>Small (< 1MB)</option>
                    <option>Medium (1-5MB)</option>
                    <option>Large (5-10MB)</option>
                    <option>Very Large (> 10MB)</option>
                  </select>
                </div>
                <div>
                  <select
                    value={selectedOwner}
                    onChange={(e) => setSelectedOwner(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option>All Owners</option>
                    <option>HR Team</option>
                    <option>Finance Team</option>
                    <option>Sales Team</option>
                    <option>Legal Team</option>
                    <option>IT Team</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Apply Filters
                </Button>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documents Grid/List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Documents ({documents.length})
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
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {documents.map((doc) => {
                  const FileIcon = getFileIcon(doc.type);
                  return (
                    <div key={doc.id} className="group relative">
                      <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={selectedDocuments.includes(doc.id)}
                                onChange={() => toggleDocumentSelection(doc.id)}
                                className="rounded border-gray-300"
                              />
                              <FileIcon className="h-6 w-6 text-blue-600" />
                            </div>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="text-center mb-4">
                            <div className="text-4xl mb-2">{doc.thumbnail}</div>
                            <h3 className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                              {doc.name}
                            </h3>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                              {doc.type} • {doc.size}
                            </p>
                            {getStatusBadge(doc.status)}
                          </div>
                          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <User className="h-3 w-3" />
                              <span>{doc.owner}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{doc.created}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Tag className="h-3 w-3" />
                              <span>{doc.tags.join(', ')}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-center space-x-1 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={selectedDocuments.length === documents.length}
                          onChange={selectedDocuments.length === documents.length ? clearSelection : selectAllDocuments}
                          className="rounded border-gray-300"
                        />
                      </th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Document</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Category</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Size</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Owner</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Created</th>
                      <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => {
                      const FileIcon = getFileIcon(doc.type);
                      return (
                        <tr key={doc.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="p-4">
                            <input
                              type="checkbox"
                              checked={selectedDocuments.includes(doc.id)}
                              onChange={() => toggleDocumentSelection(doc.id)}
                              className="rounded border-gray-300"
                            />
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <FileIcon className="h-5 w-5 text-blue-600" />
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{doc.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{doc.tags.join(', ')}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{doc.type}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{doc.category}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{doc.size}</td>
                          <td className="p-4">{getStatusBadge(doc.status)}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{doc.owner}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{doc.created}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Share2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {selectedDocuments.length > 0 && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedDocuments.length} documents selected
                  </span>
                  <Button variant="outline" size="sm" onClick={clearSelection}>
                    Clear Selection
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <Archive className="h-4 w-4 mr-2" />
                    Archive
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                  <Button variant="outline" size="sm">
                    <Tag className="h-4 w-4 mr-2" />
                    Tag
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pagination */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-8 of 8 documents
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
