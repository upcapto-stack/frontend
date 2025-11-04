'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  Upload, 
  FileText, 
  Eye, 
  Download, 
  Trash2,
  Plus,
  Image,
  File,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function DocumentUploadPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    status: 'Acknowledged'
  })

  const [uploadDetails, setUploadDetails] = useState<{
    documentType: string
    description: string
    file: File | null
  }>({
    documentType: 'Assignment Letter',
    description: 'Official assignment letter for Dell Laptop',
    file: null
  })

  const [existingDocuments, setExistingDocuments] = useState([
    {
      id: 'DOC001',
      name: 'Assignment Letter.pdf',
      type: 'Assignment Letter',
      size: '2.3 MB',
      uploadDate: '20/01/2024',
      status: 'Approved'
    },
    {
      id: 'DOC002',
      name: 'Acknowledgment Form.pdf',
      type: 'Acknowledgment Form',
      size: '1.1 MB',
      uploadDate: '20/01/2024',
      status: 'Pending'
    },
    {
      id: 'DOC003',
      name: 'Asset Photo.jpg',
      type: 'Asset Photo',
      size: '850 KB',
      uploadDate: '20/01/2024',
      status: 'Approved'
    }
  ])

  const [dragActive, setDragActive] = useState(false)

  const handleFileUpload = (file: File | null) => {
    setUploadDetails({...uploadDetails, file: file})
  }

  const handleDrag = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  const handleUpload = () => {
    console.log('Uploading document:', uploadDetails)
  }

  const handleViewDocument = (docId: string) => {
    console.log('Viewing document:', docId)
  }

  const handleDownloadDocument = (docId: string) => {
    console.log('Downloading document:', docId)
  }

  const handleDeleteDocument = (docId: string) => {
    console.log('Deleting document:', docId)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Approved</Badge>
      case 'Pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case 'Rejected':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Documents</h1>
            </div>
          </div>
        </div>
        <div className="text-center py-20 text-gray-500">
          <p>Document management content</p>
        </div>
      </div>
    </div>
  )
}