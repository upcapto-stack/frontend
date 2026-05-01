'use client'

export const dynamic = 'force-dynamic'

import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { 
  FileText, 
  User, 
  Calendar,
  Download,
  Upload,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Plus,
  CheckCircle,
  AlertCircle,
  XCircle,
  File,
  Image,
  Archive,
  ArrowLeft
} from 'lucide-react'

import { useAuthStore, usePermissions } from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'

const DOCS_SELF_VIEW_CODES = ['documents:self', 'my_documents', 'hr_documents:self', 'statutory:self']
const DOCS_TEAM_VIEW_CODES = ['documents:team', 'hr:documents', 'documents:manage', 'statutory:manage']

function DocumentManagementContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const { hasAny } = usePermissions()
  const authUserForTier = useAuthStore((s) => s.user)
  const navTier = getNavTierForUser(authUserForTier ?? null)
  const docsIsManagerLike =
    hasAny(DOCS_TEAM_VIEW_CODES) ||
    navTier === 'manager' ||
    navTier === 'hr' ||
    navTier === 'admin'
  const [documents, setDocuments] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')

  const isEmployee =
    viewParam === 'employee' ||
    hasAny(DOCS_SELF_VIEW_CODES) ||
    (navTier === 'employee' && !docsIsManagerLike)

  useEffect(() => {
    const fetchDocuments = async () => {
      setLoading(true)
      try {
        // Try to fetch from API
        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const response = await apiClient.get('/api/statutory/my-documents')
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

        if (result.success && result.data) {
          setDocuments(Array.isArray(result.data) ? result.data : [])
        } else if (!result.success) {
          // API doesn't exist yet - show empty state
          setDocuments([])
        }
      } catch (error) {
        console.error('Error loading documents:', error)
        // Show empty state on error
        setDocuments([])
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
  }, [])

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.documentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus
    const matchesCategory = filterCategory === 'all' || doc.category === filterCategory
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'PENDING': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: AlertCircle }
      case 'EXPIRED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: AlertCircle }
    }
  }

  const getFileIcon = (type: string) => {
    switch(type) {
      case 'PDF': return FileText
      case 'Image': return Image
      case 'Word': return File
      case 'Excel': return File
      default: return Archive
    }
  }

  const handleViewDocument = (document: any) => {
    }

  const handleEditDocument = (document: any) => {
    }

  const handleDownloadDocument = (document: any) => {
    }

  const handleDeleteDocument = (document: any) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(d => d.id !== document.id))
    }
  }

  const handleSignDocument = (document: any) => {
    }

  const activeCount = documents.filter(d => d.status === 'ACTIVE').length
  const pendingCount = documents.filter(d => d.status === 'PENDING').length
  const expiredCount = documents.filter(d => d.status === 'EXPIRED').length
  const totalSize = documents.reduce((sum, doc) => sum + parseFloat(doc.size), 0)

  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    My Documents
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    View and manage your documents
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="PENDING">Pending</option>
                  <option value="EXPIRED">Expired</option>
                </select>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Categories</option>
                  <option value="ID">ID Documents</option>
                  <option value="Contract">Contracts</option>
                  <option value="Certificate">Certificates</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Documents List */}
          <Card>
            <CardHeader>
              <CardTitle>My Documents</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>
              ) : filteredDocuments.length > 0 ? (
                <div className="space-y-4">
                  {filteredDocuments.map((doc: any) => {
                    const statusBadge = getStatusBadge(doc.status)
                    const FileIcon = getFileIcon(doc.type)
                    return (
                      <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                            <FileIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white">{doc.documentName}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{doc.category}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                              {doc.uploadDate ? new Date(doc.uploadDate).toLocaleDateString() : 'N/A'}
                            </p>
                          </div>
                          <Badge className={statusBadge.bg}>
                            {doc.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewDocument(doc)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDownloadDocument(doc)}>
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No documents found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Document Management</h1>
              <p className="text-gray-200 mt-1">Employee document storage and management</p>
            </div>
            <div className="flex gap-2">
            </div>
          </div>
          
          {/* Documents Content */}
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Document management functionality coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

export default function DocumentManagementPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <DocumentManagementContent />
    </Suspense>
  )
}