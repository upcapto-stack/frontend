'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  FileText, 
  Upload, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Folder,
  File,
  Image,
  Video,
  Archive,
  Lock,
  Share,
  Calendar,
  User,
  HardDrive
} from 'lucide-react'

interface Document {
  id: string
  name: string
  type: string
  size: number
  category: string
  uploadedBy: string
  uploadDate: string
  lastModified: string
  status: 'active' | 'archived' | 'deleted'
  permissions: 'public' | 'private' | 'restricted'
  version: string
  tags: string[]
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockDocuments: Document[] = [
      {
        id: 'DOC001',
        name: 'Employee Handbook 2024.pdf',
        type: 'pdf',
        size: 2048576,
        category: 'HR Documents',
        uploadedBy: 'John Doe',
        uploadDate: '2024-01-15T10:30:00Z',
        lastModified: '2024-01-15T10:30:00Z',
        status: 'active',
        permissions: 'public',
        version: '1.0',
        tags: ['handbook', 'hr', 'policy']
      },
      {
        id: 'DOC002',
        name: 'Company Logo.png',
        type: 'image',
        size: 512000,
        category: 'Marketing',
        uploadedBy: 'Jane Smith',
        uploadDate: '2024-01-14T15:45:00Z',
        lastModified: '2024-01-14T15:45:00Z',
        status: 'active',
        permissions: 'public',
        version: '2.1',
        tags: ['logo', 'branding', 'marketing']
      },
      {
        id: 'DOC003',
        name: 'Financial Report Q4.xlsx',
        type: 'spreadsheet',
        size: 1024000,
        category: 'Financial',
        uploadedBy: 'Mike Johnson',
        uploadDate: '2024-01-13T09:20:00Z',
        lastModified: '2024-01-13T09:20:00Z',
        status: 'active',
        permissions: 'restricted',
        version: '1.2',
        tags: ['financial', 'report', 'q4']
      },
      {
        id: 'DOC004',
        name: 'Product Catalog.pdf',
        type: 'pdf',
        size: 3072000,
        category: 'Sales',
        uploadedBy: 'Sarah Wilson',
        uploadDate: '2024-01-12T14:10:00Z',
        lastModified: '2024-01-12T14:10:00Z',
        status: 'active',
        permissions: 'public',
        version: '3.0',
        tags: ['catalog', 'products', 'sales']
      },
      {
        id: 'DOC005',
        name: 'Training Video.mp4',
        type: 'video',
        size: 52428800,
        category: 'Training',
        uploadedBy: 'David Brown',
        uploadDate: '2024-01-11T11:30:00Z',
        lastModified: '2024-01-11T11:30:00Z',
        status: 'active',
        permissions: 'private',
        version: '1.0',
        tags: ['training', 'video', 'onboarding']
      }
    ]
    
    setTimeout(() => {
      setDocuments(mockDocuments)
      setIsLoading(false)
    }, 1000)
  }, [])

  const filteredDocuments = documents.filter(document => {
    const matchesSearch = document.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         document.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         document.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = categoryFilter === 'all' || document.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || document.status === statusFilter
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="h-4 w-4 text-red-500" />
      case 'image':
        return <Image className="h-4 w-4 text-green-500" />
      case 'video':
        return <Video className="h-4 w-4 text-purple-500" />
      case 'spreadsheet':
        return <FileText className="h-4 w-4 text-green-600" />
      case 'archive':
        return <Archive className="h-4 w-4 text-orange-500" />
      default:
        return <File className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'archived':
        return 'warning'
      case 'deleted':
        return 'error'
      default:
        return 'default'
    }
  }

  const getPermissionColor = (permissions: string) => {
    switch (permissions) {
      case 'public':
        return 'success'
      case 'private':
        return 'warning'
      case 'restricted':
        return 'error'
      default:
        return 'default'
    }
  }

  const getPermissionIcon = (permissions: string) => {
    switch (permissions) {
      case 'public':
        return <Share className="h-3 w-3" />
      case 'private':
        return <Lock className="h-3 w-3" />
      case 'restricted':
        return <Lock className="h-3 w-3" />
      default:
        return null
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const stats = {
    total: documents.length,
    active: documents.filter(d => d.status === 'active').length,
    archived: documents.filter(d => d.status === 'archived').length,
    totalSize: documents.reduce((sum, doc) => sum + doc.size, 0)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading documents...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Document Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your files, documents, and digital assets</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="gradient" className="flex items-center">
            <Upload className="h-4 w-4 mr-2" />
            Upload Files
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Documents</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <File className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <Archive className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Archived</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.archived}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <HardDrive className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Size</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatFileSize(stats.totalSize)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Categories</option>
                <option value="HR Documents">HR Documents</option>
                <option value="Marketing">Marketing</option>
                <option value="Financial">Financial</option>
                <option value="Sales">Sales</option>
                <option value="Training">Training</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="archived">Archived</option>
                <option value="deleted">Deleted</option>
              </select>
              <Button variant="outline" className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Document List</CardTitle>
          <CardDescription>
            {filteredDocuments.length} of {documents.length} documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uploaded By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((document) => (
                  <TableRow key={document.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                          {getFileIcon(document.type)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {document.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            v{document.version}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="flex items-center w-fit">
                        {getFileIcon(document.type)}
                        <span className="ml-1 capitalize">{document.type}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatFileSize(document.size)}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="flex items-center w-fit">
                        <Folder className="h-3 w-3 mr-1" />
                        {document.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getPermissionColor(document.permissions)} className="flex items-center w-fit">
                        {getPermissionIcon(document.permissions)}
                        <span className="ml-1 capitalize">{document.permissions}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(document.status)}>
                        {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-sm">{document.uploadedBy}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(document.uploadDate).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="icon-sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
