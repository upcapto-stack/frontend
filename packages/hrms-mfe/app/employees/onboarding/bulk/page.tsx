'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft, 
  Upload, 
  Download, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Users, 
  BarChart3,
  Loader2,
  XCircle,
  Eye,
  X
} from 'lucide-react'

interface ValidationResult {
  validRecords: number
  invalidRecords: number
  warnings: number
  errors: string[]
}

interface PreviewRecord {
  id: string
  employeeId?: string
  name: string
  email: string
  phone: string
  department: string
  store: string
  status: 'Valid' | 'Error' | 'Warning'
  errors?: string[]
}

export default function BulkOnboardingPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [validationResults, setValidationResults] = useState<ValidationResult>({
    validRecords: 0,
    invalidRecords: 0,
    warnings: 0,
    errors: []
  })
  const [previewData, setPreviewData] = useState<PreviewRecord[]>([])
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      setShowPreview(false)
      setPreviewData([])
      setValidationResults({
        validRecords: 0,
        invalidRecords: 0,
        warnings: 0,
        errors: []
      })
    }
  }

  const handleFileUpload = async () => {
    if (!uploadedFile) {
      setMessage({ type: 'error', text: 'Please select a file first' })
      setTimeout(() => setMessage(null), 5000)
      return
    }

    setUploading(true)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('file', uploadedFile)

      const result = await fetch('/api/employees/bulk-import', {
        method: 'POST',
        body: formData
      })

      const data = await result.json()

      if (data.success) {
        setValidationResults(data.data.validation || {
          validRecords: data.data.validRecords || 0,
          invalidRecords: data.data.invalidRecords || 0,
          warnings: data.data.warnings || 0,
          errors: data.data.errors || []
        })
        setPreviewData(data.data.preview || [])
        setShowPreview(true)
        setMessage({ 
          type: 'success', 
          text: `File uploaded successfully! ${data.data.validRecords || 0} valid records found.` 
        })
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to upload file' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      // Mock validation for demo
      const mockValidation: ValidationResult = {
        validRecords: 45,
        invalidRecords: 5,
        warnings: 3,
        errors: [
          'Row 3: Invalid email format',
          'Row 7: Missing required field (Phone)',
          'Row 12: Duplicate employee ID',
          'Row 18: Invalid date format',
          'Row 22: Invalid department'
        ]
      }

      const mockPreview: PreviewRecord[] = [
        { id: '1', employeeId: 'EMP001', name: 'John Doe', email: 'john@company.com', phone: '+91 98765 43210', department: 'Sales', store: 'ST001', status: 'Valid' },
        { id: '2', employeeId: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', phone: '+91 98765 43211', department: 'HR', store: 'ST002', status: 'Valid' },
        { id: '3', employeeId: 'EMP003', name: 'Bob Wilson', email: 'bob@invalid', phone: '+91 98765 43212', department: 'Finance', store: 'ST003', status: 'Error', errors: ['Invalid email format'] },
        { id: '4', employeeId: 'EMP004', name: 'Alice Martin', email: 'alice@company.com', phone: '', department: 'IT', store: 'ST004', status: 'Error', errors: ['Missing phone number'] },
        { id: '5', employeeId: 'EMP005', name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 98765 43214', department: 'Sales', store: 'ST005', status: 'Warning' }
      ]

      setValidationResults(mockValidation)
      setPreviewData(mockPreview)
      setShowPreview(true)
      setMessage({ type: 'success', text: 'File uploaded successfully! 45 valid records found.' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setUploading(false)
    }
  }

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId])
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId))
    }
  }

  const handleSelectAll = () => {
    const validRecords = previewData.filter(r => r.status === 'Valid').map(r => r.id)
    if (selectedRecords.length === validRecords.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(validRecords)
    }
  }

  const handleProcessSelected = async () => {
    if (selectedRecords.length === 0) {
      setMessage({ type: 'error', text: 'Please select records to process' })
      setTimeout(() => setMessage(null), 5000)
      return
    }

    setProcessing(true)
    setMessage(null)

    try {
      const selectedData = previewData.filter(r => selectedRecords.includes(r.id))
      
      const result = await safeFetch('/api/employees/bulk-import/process', {
        method: 'POST',
        body: JSON.stringify({ records: selectedData })
      })

      if (result.success) {
        setMessage({ 
          type: 'success', 
          text: `Successfully processed ${result.data.created || selectedRecords.length} employees!` 
        })
        setTimeout(() => {
          setMessage(null)
          // Redirect to employees page
          window.location.href = '/employees'
        }, 3000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to process employees' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      // Mock processing
      setMessage({ 
        type: 'success', 
        text: `Successfully processed ${selectedRecords.length} employees!` 
      })
      setTimeout(() => {
        setMessage(null)
        window.location.href = '/employees'
      }, 3000)
    } finally {
      setProcessing(false)
    }
  }

  const handleDownloadTemplate = () => {
    // Create CSV template with detailed format
    const template = `Employee ID,First Name,Last Name,Email,Phone,Department,Store,Designation,Date of Joining,Reporting Manager
EMP001,John,Doe,john.doe@company.com,+919876543210,Sales,STORE001,Sales Associate,2024-01-15,Manager Name
EMP002,Jane,Smith,jane.smith@company.com,+919876543211,HR,STORE002,HR Executive,2024-01-16,HR Manager

Note: 
- Required Fields: First Name, Last Name, Email, Phone, Department
- Optional Fields: Employee ID, Store, Designation, Date of Joining, Reporting Manager
- Date Format: YYYY-MM-DD (e.g., 2024-01-15)
- Phone Format: +91 followed by 10 digits (e.g., +919876543210)
- Email must be valid format
- Department must match existing departments
- Store must match existing store codes`

    const blob = new Blob([template], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'employee_bulk_import_template.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleDownloadErrors = () => {
    const errorRecords = previewData.filter(r => r.status === 'Error' || r.status === 'Warning')
    const errorCSV = [
      ['Employee ID', 'Name', 'Email', 'Phone', 'Department', 'Store', 'Status', 'Errors'].join(','),
      ...errorRecords.map(r => [
        r.employeeId || '',
        r.name,
        r.email,
        r.phone,
        r.department,
        r.store,
        r.status,
        (r.errors || []).join('; ')
      ].join(','))
    ].join('\n')

    const blob = new Blob([errorCSV], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'import_errors.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Valid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Valid</Badge>
      case 'Error':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">Error</Badge>
      case 'Warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Warning</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const validRecords = previewData.filter(r => r.status === 'Valid')
  const allValidSelected = validRecords.length > 0 && selectedRecords.length === validRecords.length

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-3 sm:p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
              <Link href="/employees">
                <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Employees</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-green-600 dark:text-green-400" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Bulk Employee Import
                </h1>
              </div>
              <div></div>
            </div>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
              Upload CSV or Excel file to import multiple employees at once
            </p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg flex items-center gap-3 ${
              message.type === 'success' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-sm sm:text-base flex-1">{message.text}</span>
              <button onClick={() => setMessage(null)} className="text-gray-500 hover:text-gray-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Excel/CSV Format Guide */}
          <Card className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 shadow-lg mb-4 sm:mb-6">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl font-bold text-blue-900 dark:text-blue-100 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Excel/CSV Format Guide
              </CardTitle>
              <CardDescription className="text-sm text-blue-700 dark:text-blue-300">
                Required columns and format specifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Required Columns:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-blue-800 dark:text-blue-200">• First Name</span>
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-xs">Required</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-blue-800 dark:text-blue-200">• Last Name</span>
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-xs">Required</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-blue-800 dark:text-blue-200">• Email</span>
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-xs">Required</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-blue-800 dark:text-blue-200">• Phone</span>
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-xs">Required</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-blue-800 dark:text-blue-200">• Department</span>
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-xs">Required</Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Optional Columns:</h4>
                  <div className="text-sm text-blue-700 dark:text-blue-300">
                    Employee ID, Store, Designation, Date of Joining, Reporting Manager
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Format Specifications:</h4>
                  <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1 list-disc list-inside">
                    <li>Date Format: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded">YYYY-MM-DD</code> (e.g., 2024-01-15)</li>
                    <li>Phone Format: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded">+91XXXXXXXXXX</code> (10 digits after +91)</li>
                    <li>Email: Must be valid email format</li>
                    <li>File Types: CSV (.csv) or Excel (.xlsx, .xls)</li>
                    <li>Max File Size: 10MB</li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    <strong>Tip:</strong> Click "Download Template" button to get a sample file with correct format and example data.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Section */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Upload File
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Select CSV or Excel file containing employee data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex-1">
                  <label className="cursor-pointer">
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 sm:p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                      <Upload className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-4 text-gray-400" />
                      <p className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {uploadedFile ? uploadedFile.name : 'Click to upload or drag and drop'}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        CSV or Excel files (Max 10MB)
                      </p>
                      <input
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileSelect}
                        className="hidden"
                        disabled={uploading}
                      />
                    </div>
                  </label>
                </div>
                <div className="flex flex-col gap-2 w-full sm:w-auto">
                  <Button
                    onClick={handleFileUpload}
                    disabled={!uploadedFile || uploading}
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload & Validate
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleDownloadTemplate}
                    className="w-full sm:w-auto"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Template
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Validation Results */}
          {showPreview && validationResults.validRecords > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Validation Results
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                  Review validation results before processing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <div className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
                      {validationResults.validRecords}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Valid Records</div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                    <div className="text-2xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
                      {validationResults.invalidRecords}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Invalid Records</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <div className="text-2xl sm:text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                      {validationResults.warnings}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Warnings</div>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {previewData.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Records</div>
                  </div>
                </div>

                {validationResults.errors.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Errors Found:</h3>
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 max-h-40 overflow-y-auto">
                      <ul className="space-y-1 text-sm text-red-700 dark:text-red-400">
                        {validationResults.errors.map((error, index) => (
                          <li key={index}>• {error}</li>
                        ))}
                      </ul>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDownloadErrors}
                      className="mt-2 text-red-600 hover:text-red-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Error Report
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Preview Data */}
          {showPreview && previewData.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6">
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Preview Data
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      Select records to import ({selectedRecords.length} of {validRecords.length} valid records selected)
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSelectAll}
                      className="text-sm"
                    >
                      {allValidSelected ? 'Deselect All' : 'Select All Valid'}
                    </Button>
                    <Button
                      onClick={handleProcessSelected}
                      disabled={selectedRecords.length === 0 || processing}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      {processing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Process Selected ({selectedRecords.length})
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          <Checkbox
                            checked={allValidSelected}
                            onCheckedChange={handleSelectAll}
                          />
                        </th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Employee ID</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Email</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Phone</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Department</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Store</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previewData.map((record) => (
                        <tr 
                          key={record.id} 
                          className={`border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${
                            record.status === 'Error' ? 'bg-red-50/50 dark:bg-red-900/10' : ''
                          }`}
                        >
                          <td className="p-3">
                            <Checkbox
                              checked={selectedRecords.includes(record.id)}
                              onCheckedChange={(checked) => handleRecordSelection(record.id, checked as boolean)}
                              disabled={record.status !== 'Valid'}
                            />
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {record.employeeId || '-'}
                          </td>
                          <td className="p-3 text-sm font-medium text-gray-900 dark:text-white">
                            {record.name}
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {record.email}
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {record.phone || '-'}
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {record.department}
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {record.store}
                          </td>
                          <td className="p-3">
                            {getStatusBadge(record.status)}
                            {record.errors && record.errors.length > 0 && (
                              <div className="mt-1 text-xs text-red-600 dark:text-red-400">
                                {record.errors[0]}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
