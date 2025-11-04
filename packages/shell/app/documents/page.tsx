'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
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
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  Plus,
  File,
  Image,
  Video,
  Archive,
  FolderOpen,
  Share2,
  Lock,
  Unlock,
  Users,
  Calendar,
  Tag,
  MoreHorizontal
} from 'lucide-react'
import AdminLayout from '@/components/layout/AdminLayout'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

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
  fileUrl?: string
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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (isLoading) {
    return (
      <ProtectedComponent>
        <AdminLayout>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading Documents...</p>
            </div>
          </div>
        </AdminLayout>
      </ProtectedComponent>
    )
  }

  return (
    <ProtectedComponent>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FolderOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📁 Document Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Manage and organize your documents</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedComponent>
  )
}