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

  const [uploadDetails, setUploadDetails] = useState({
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

  const handleFileUpload = (file) => {
    setUploadDetails({...uploadDetails, file: file})
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  const handleUpload = () => {
    console.log('Uploading document:', uploadDetails)
  }

  const handleViewDocument = (docId) => {
    console.log('Viewing document:', docId)
  }

  const handleDownloadDocument = (docId) => {
    console.log('Downloading document:', docId)
  }

  const handleDeleteDocument = (docId) => {
    console.log('Deleting document:', docId)
  }

  const getStatusBadge = (status) => {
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

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) {
      return <Image className="w-5 h-5 text-blue-500" />
    }
    return <File className="w-5 h-5 text-gray-500" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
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

  const [uploadDetails, setUploadDetails] = useState({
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

  const handleFileUpload = (file) => {
    setUploadDetails({...uploadDetails, file: file})
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  const handleUpload = () => {
    console.log('Uploading document:', uploadDetails)
  }

  const handleViewDocument = (docId) => {
    console.log('Viewing document:', docId)
  }

  const handleDownloadDocument = (docId) => {
    console.log('Downloading document:', docId)
  }

  const handleDeleteDocument = (docId) => {
    console.log('Deleting document:', docId)
  }

  const getStatusBadge = (status) => {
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

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) {
      return <Image className="w-5 h-5 text-blue-500" />
    }
    return <File className="w-5 h-5 text-gray-500" />
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">UPLOAD DOCUMENTS</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Status:</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">{assetDetails.status}</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Documents */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                Upload Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                    <select 
                      value={uploadDetails.documentType}
                      onChange={(e) => setUploadDetails({...uploadDetails, documentType: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Letter</option>
                      <option>Acknowledgment Form</option>
                      <option>Asset Photo</option>
                      <option>Return Receipt</option>
                      <option>Damage Report</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <input
                      type="text"
                      value={uploadDetails.description}
                      onChange={(e) => setUploadDetails({...uploadDetails, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Brief description of the document"
                    />
                  </div>
                </div>

                {/* File Upload Area */}
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="space-y-4">
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Upload className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">Upload Document</h3>
                      <p className="text-sm text-gray-600">
                        Drag and drop your file here, or click to browse
                      </p>
                    </div>
                    <div>
                      <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      />
                      <label
                        htmlFor="file-upload"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Choose File
                      </label>
                    </div>
                    {uploadDetails.file && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-green-800">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-medium">File Selected: {uploadDetails.file.name}</span>
                        </div>
                        <div className="text-sm text-green-700 mt-1">
                          Size: {(uploadDetails.file.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      Allowed formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <Button 
                    onClick={handleUpload}
                    disabled={!uploadDetails.file}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Existing Documents */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Existing Documents
              </CardTitle>
              <CardDescription>Manage uploaded documents for this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {existingDocuments.map((doc) => (
                  <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getFileIcon(doc.name)}
                        <div>
                          <div className="font-medium text-gray-900">{doc.name}</div>
                          <div className="text-sm text-gray-600">
                            {doc.type} • {doc.size} • {doc.uploadDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(doc.status)}
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDocument(doc.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadDocument(doc.id)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upload Guidelines */}
          <Card className="bg-blue-50 border-blue-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <AlertCircle className="w-5 h-5" />
                Upload Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-blue-700 space-y-2">
                <div>• Ensure all documents are clear and legible</div>
                <div>• File size should not exceed 10MB</div>
                <div>• Supported formats: PDF, DOC, DOCX, JPG, PNG</div>
                <div>• Documents will be reviewed before approval</div>
                <div>• Keep original copies for your records</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">UPLOAD DOCUMENTS</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Status:</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">{assetDetails.status}</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Documents */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                Upload Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                    <select 
                      value={uploadDetails.documentType}
                      onChange={(e) => setUploadDetails({...uploadDetails, documentType: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Letter</option>
                      <option>Acknowledgment Form</option>
                      <option>Asset Photo</option>
                      <option>Return Receipt</option>
                      <option>Damage Report</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <input
                      type="text"
                      value={uploadDetails.description}
                      onChange={(e) => setUploadDetails({...uploadDetails, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Brief description of the document"
                    />
                  </div>
                </div>

                {/* File Upload Area */}
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="space-y-4">
                    <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Upload className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">Upload Document</h3>
                      <p className="text-sm text-gray-600">
                        Drag and drop your file here, or click to browse
                      </p>
                    </div>
                    <div>
                      <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      />
                      <label
                        htmlFor="file-upload"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Choose File
                      </label>
                    </div>
                    {uploadDetails.file && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-green-800">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-medium">File Selected: {uploadDetails.file.name}</span>
                        </div>
                        <div className="text-sm text-green-700 mt-1">
                          Size: {(uploadDetails.file.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      Allowed formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <Button 
                    onClick={handleUpload}
                    disabled={!uploadDetails.file}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Existing Documents */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Existing Documents
              </CardTitle>
              <CardDescription>Manage uploaded documents for this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {existingDocuments.map((doc) => (
                  <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getFileIcon(doc.name)}
                        <div>
                          <div className="font-medium text-gray-900">{doc.name}</div>
                          <div className="text-sm text-gray-600">
                            {doc.type} • {doc.size} • {doc.uploadDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(doc.status)}
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDocument(doc.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDownloadDocument(doc.id)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upload Guidelines */}
          <Card className="bg-blue-50 border-blue-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <AlertCircle className="w-5 h-5" />
                Upload Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-blue-700 space-y-2">
                <div>• Ensure all documents are clear and legible</div>
                <div>• File size should not exceed 10MB</div>
                <div>• Supported formats: PDF, DOC, DOCX, JPG, PNG</div>
                <div>• Documents will be reviewed before approval</div>
                <div>• Keep original copies for your records</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
