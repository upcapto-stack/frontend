'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Upload, Download, FileText, CheckCircle, AlertCircle, Users, BarChart3 } from 'lucide-react'

export default function BulkOnboardingPage() {
  const [uploadMethod, setUploadMethod] = useState('excel')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validationResults, setValidationResults] = useState({
    validRecords: 0,
    invalidRecords: 0,
    warnings: 0,
    errors: [] as string[]
  })
  const [previewData, setPreviewData] = useState([])
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    // Simulate validation
    setValidationResults({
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
    })
    // Simulate preview data
    setPreviewData([
      { id: 'EMP001', name: 'John Doe', email: 'john@company.com', phone: '+91 98765 43210', department: 'Sales', store: 'ST001', status: 'Valid' },
      { id: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', phone: '+91 98765 43211', department: 'HR', store: 'ST002', status: 'Valid' },
      { id: 'EMP003', name: 'Bob Wilson', email: 'bob@company.com', phone: '+91 98765 43212', department: 'Finance', store: 'ST003', status: 'Error' },
      { id: 'EMP004', name: 'Alice Martin', email: 'alice@company.com', phone: '+91 98765 43213', department: 'IT', store: 'ST004', status: 'Valid' },
      { id: 'EMP005', name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 98765 43214', department: 'Sales', store: 'ST005', status: 'Warning' }
    ])
  }

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId])
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId))
    }
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === previewData.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(previewData.map((record: any) => record.id))
    }
  }

  const handleProcessSelected = () => {
    if (selectedRecords.length === 0) {
      alert('Please select records to process')
      return
    }
    alert(`Processing ${selectedRecords.length} selected records...`)
  }

  const handleDownloadErrors = () => {
    alert('Downloading error report...')
  }

  const handleDownloadTemplate = () => {
    alert('Downloading template file...')
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding">
              'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Upload, Download, FileText, CheckCircle, AlertCircle, Users, BarChart3 } from 'lucide-react'

export default function BulkOnboardingPage() {
  const [uploadMethod, setUploadMethod] = useState('excel')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validationResults, setValidationResults] = useState({
    validRecords: 0,
    invalidRecords: 0,
    warnings: 0,
    errors: [] as string[]
  })
  const [previewData, setPreviewData] = useState([])
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    // Simulate validation
    setValidationResults({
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
    })
    // Simulate preview data
    setPreviewData([
      { id: 'EMP001', name: 'John Doe', email: 'john@company.com', phone: '+91 98765 43210', department: 'Sales', store: 'ST001', status: 'Valid' },
      { id: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', phone: '+91 98765 43211', department: 'HR', store: 'ST002', status: 'Valid' },
      { id: 'EMP003', name: 'Bob Wilson', email: 'bob@company.com', phone: '+91 98765 43212', department: 'Finance', store: 'ST003', status: 'Error' },
      { id: 'EMP004', name: 'Alice Martin', email: 'alice@company.com', phone: '+91 98765 43213', department: 'IT', store: 'ST004', status: 'Valid' },
      { id: 'EMP005', name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 98765 43214', department: 'Sales', store: 'ST005', status: 'Warning' }
    ])
  }

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId])
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId))
    }
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === previewData.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(previewData.map((record: any) => record.id))
    }
  }

  const handleProcessSelected = () => {
    if (selectedRecords.length === 0) {
      alert('Please select records to process')
      return
    }
    alert(`Processing ${selectedRecords.length} selected records...`)
  }

  const handleDownloadErrors = () => {
    alert('Downloading error report...')
  }

  const handleDownloadTemplate = () => {
    alert('Downloading template file...')
  }

  
  const handleArrowLeftclassNamew4h4spanBacktoOnboardingspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Onboarding</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Onboarding</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoOnboardingspan}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Onboarding</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📋 Bulk Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload multiple employees at once using Excel or CSV files
          </p>
        </div>

        {/* Upload Methods */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload Methods</span>
            </CardTitle>
            <CardDescription>
              Choose your preferred method for bulk employee upload
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'excel' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('excel')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Excel File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .xlsx file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'csv' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('csv')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">CSV File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .csv file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'google-sheets' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('google-sheets')}>
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Google Sheets</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Import from Google Sheets</p>
                </CardContent>
              </Card>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  File Upload
                </h3>
                <Button variant="outline" onClick={handleDownloadTemplate} className="flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </Button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your {uploadMethod === 'excel' ? 'Excel' : uploadMethod === 'csv' ? 'CSV' : 'Google Sheets'} file here, or click to browse
                </p>
                <input
                  type="file"
                  accept={uploadMethod === 'excel' ? '.xlsx,.xls' : uploadMethod === 'csv' ? '.csv' : '*'}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file)
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Validation */}
        {uploadedFile && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Data Validation</span>
              </CardTitle>
              <CardDescription>
                Review validation results and fix any errors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{validationResults.validRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Valid Records</p>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{validationResults.invalidRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Invalid Records</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-yellow-600">{validationResults.warnings}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Warnings</p>
                </div>
              </div>

              {validationResults.errors.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Error Summary</h4>
                  <div className="space-y-2">
                    {validationResults.errors.map((error, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-600">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Preview Data */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Preview Data</span>
              </CardTitle>
              <CardDescription>
                Review employee data before processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-4">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === previewData.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee ID</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Email</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Phone</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Department</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Store</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((record: any) => (
                      <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-4">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={(e) => handleRecordSelection(record.id, e.target.checked)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 px-4 font-mono text-sm">{record.id}</td>
                        <td className="py-2 px-4 font-medium">{record.name}</td>
                        <td className="py-2 px-4 text-sm">{record.email}</td>
                        <td className="py-2 px-4 text-sm">{record.phone}</td>
                        <td className="py-2 px-4 text-sm">{record.department}</td>
                        <td className="py-2 px-4 text-sm">{record.store}</td>
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === 'Valid' ? 'bg-green-100 text-green-800' :
                            record.status === 'Error' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <Button variant="outline" size="sm">
                            {record.status === 'Error' ? 'Fix' : 'Edit'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Bulk Actions</span>
              </CardTitle>
              <CardDescription>
                Process selected records or download error reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-valid"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-valid" className="text-sm">Select All Valid Records</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-warnings"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-warnings" className="text-sm">Select All Records with Warnings</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all" className="text-sm">Select All Records</label>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-4">
                <Button onClick={handleProcessSelected} className="bg-blue-600 hover:bg-blue-700">
                  Process Selected ({selectedRecords.length})
                </Button>
                <Button variant="outline" onClick={handleDownloadErrors}>
                  Download Errors
                </Button>
                <Button variant="outline">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📋 Bulk Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload multiple employees at once using Excel or CSV files
          </p>
        </div>

        {/* Upload Methods */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload Methods</span>
            </CardTitle>
            <CardDescription>
              Choose your preferred method for bulk employee upload
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'excel' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('excel')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Excel File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .xlsx file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'csv' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('csv')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">CSV File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .csv file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'google-sheets' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('google-sheets')}>
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Google Sheets</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Import from Google Sheets</p>
                </CardContent>
              </Card>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  File Upload
                </h3>
                <Button variant="outline" onClick={handleDownloadTemplate} className="flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </Button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your {uploadMethod === 'excel' ? 'Excel' : uploadMethod === 'csv' ? 'CSV' : 'Google Sheets'} file here, or click to browse
                </p>
                <input
                  type="file"
                  accept={uploadMethod === 'excel' ? '.xlsx,.xls' : uploadMethod === 'csv' ? '.csv' : '*'}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file)
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Validation */}
        {uploadedFile && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Data Validation</span>
              </CardTitle>
              <CardDescription>
                Review validation results and fix any errors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{validationResults.validRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Valid Records</p>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{validationResults.invalidRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Invalid Records</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-yellow-600">{validationResults.warnings}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Warnings</p>
                </div>
              </div>

              {validationResults.errors.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Error Summary</h4>
                  <div className="space-y-2">
                    {validationResults.errors.map((error, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-600">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Preview Data */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Preview Data</span>
              </CardTitle>
              <CardDescription>
                Review employee data before processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-4">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === previewData.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee ID</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Email</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Phone</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Department</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Store</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((record: any) => (
                      <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-4">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={(e) => handleRecordSelection(record.id, e.target.checked)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 px-4 font-mono text-sm">{record.id}</td>
                        <td className="py-2 px-4 font-medium">{record.name}</td>
                        <td className="py-2 px-4 text-sm">{record.email}</td>
                        <td className="py-2 px-4 text-sm">{record.phone}</td>
                        <td className="py-2 px-4 text-sm">{record.department}</td>
                        <td className="py-2 px-4 text-sm">{record.store}</td>
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === 'Valid' ? 'bg-green-100 text-green-800' :
                            record.status === 'Error' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Upload, Download, FileText, CheckCircle, AlertCircle, Users, BarChart3 } from 'lucide-react'

export default function BulkOnboardingPage() {
  const [uploadMethod, setUploadMethod] = useState('excel')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validationResults, setValidationResults] = useState({
    validRecords: 0,
    invalidRecords: 0,
    warnings: 0,
    errors: [] as string[]
  })
  const [previewData, setPreviewData] = useState([])
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    // Simulate validation
    setValidationResults({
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
    })
    // Simulate preview data
    setPreviewData([
      { id: 'EMP001', name: 'John Doe', email: 'john@company.com', phone: '+91 98765 43210', department: 'Sales', store: 'ST001', status: 'Valid' },
      { id: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', phone: '+91 98765 43211', department: 'HR', store: 'ST002', status: 'Valid' },
      { id: 'EMP003', name: 'Bob Wilson', email: 'bob@company.com', phone: '+91 98765 43212', department: 'Finance', store: 'ST003', status: 'Error' },
      { id: 'EMP004', name: 'Alice Martin', email: 'alice@company.com', phone: '+91 98765 43213', department: 'IT', store: 'ST004', status: 'Valid' },
      { id: 'EMP005', name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 98765 43214', department: 'Sales', store: 'ST005', status: 'Warning' }
    ])
  }

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId])
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId))
    }
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === previewData.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(previewData.map((record: any) => record.id))
    }
  }

  const handleProcessSelected = () => {
    if (selectedRecords.length === 0) {
      alert('Please select records to process')
      return
    }
    alert(`Processing ${selectedRecords.length} selected records...`)
  }

  const handleDownloadErrors = () => {
    alert('Downloading error report...')
  }

  const handleDownloadTemplate = () => {
    alert('Downloading template file...')
  }

  
  const handleRecordstatusErrorFixEdit = () => {
    console.log('{record.status === 'Error' ? 'Fix' : 'Edit'} clicked');
    // TODO: Implement {record.status === 'Error' ? 'Fix' : 'Edit'} functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Onboarding</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📋 Bulk Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload multiple employees at once using Excel or CSV files
          </p>
        </div>

        {/* Upload Methods */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload Methods</span>
            </CardTitle>
            <CardDescription>
              Choose your preferred method for bulk employee upload
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'excel' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('excel')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Excel File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .xlsx file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'csv' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('csv')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">CSV File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .csv file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'google-sheets' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('google-sheets')}>
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Google Sheets</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Import from Google Sheets</p>
                </CardContent>
              </Card>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  File Upload
                </h3>
                <Button variant="outline" onClick={handleDownloadTemplate} className="flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </Button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your {uploadMethod === 'excel' ? 'Excel' : uploadMethod === 'csv' ? 'CSV' : 'Google Sheets'} file here, or click to browse
                </p>
                <input
                  type="file"
                  accept={uploadMethod === 'excel' ? '.xlsx,.xls' : uploadMethod === 'csv' ? '.csv' : '*'}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file)
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Validation */}
        {uploadedFile && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Data Validation</span>
              </CardTitle>
              <CardDescription>
                Review validation results and fix any errors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{validationResults.validRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Valid Records</p>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{validationResults.invalidRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Invalid Records</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-yellow-600">{validationResults.warnings}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Warnings</p>
                </div>
              </div>

              {validationResults.errors.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Error Summary</h4>
                  <div className="space-y-2">
                    {validationResults.errors.map((error, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-600">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Preview Data */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Preview Data</span>
              </CardTitle>
              <CardDescription>
                Review employee data before processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-4">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === previewData.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee ID</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Email</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Phone</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Department</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Store</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((record: any) => (
                      <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-4">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={(e) => handleRecordSelection(record.id, e.target.checked)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 px-4 font-mono text-sm">{record.id}</td>
                        <td className="py-2 px-4 font-medium">{record.name}</td>
                        <td className="py-2 px-4 text-sm">{record.email}</td>
                        <td className="py-2 px-4 text-sm">{record.phone}</td>
                        <td className="py-2 px-4 text-sm">{record.department}</td>
                        <td className="py-2 px-4 text-sm">{record.store}</td>
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === 'Valid' ? 'bg-green-100 text-green-800' :
                            record.status === 'Error' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <Buttonvariant="outline" size="sm" onClick={handleRecordstatusErrorFixEdit}>
                            {record.status === 'Error' ? 'Fix' : 'Edit'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Bulk Actions</span>
              </CardTitle>
              <CardDescription>
                Process selected records or download error reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-valid"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-valid" className="text-sm">Select All Valid Records</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-warnings"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-warnings" className="text-sm">Select All Records with Warnings</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all" className="text-sm">Select All Records</label>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-4">
                <Button onClick={handleProcessSelected} className="bg-blue-600 hover:bg-blue-700">
                  Process Selected ({selectedRecords.length})
                </Button>
                <Button variant="outline" onClick={handleDownloadErrors}>
                  Download Errors
                </Button>
                <Button variant="outline">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Bulk Actions</span>
              </CardTitle>
              <CardDescription>
                Process selected records or download error reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-valid"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-valid" className="text-sm">Select All Valid Records</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-warnings"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-warnings" className="text-sm">Select All Records with Warnings</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all" className="text-sm">Select All Records</label>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-4">
                <Button onClick={handleProcessSelected} className="bg-blue-600 hover:bg-blue-700">
                  Process Selected ({selectedRecords.length})
                </Button>
                <Button variant="outline" onClick={handleDownloadErrors}>
                  Download Errors
                </Button>
                'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Upload, Download, FileText, CheckCircle, AlertCircle, Users, BarChart3 } from 'lucide-react'

export default function BulkOnboardingPage() {
  const [uploadMethod, setUploadMethod] = useState('excel')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [validationResults, setValidationResults] = useState({
    validRecords: 0,
    invalidRecords: 0,
    warnings: 0,
    errors: [] as string[]
  })
  const [previewData, setPreviewData] = useState([])
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    // Simulate validation
    setValidationResults({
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
    })
    // Simulate preview data
    setPreviewData([
      { id: 'EMP001', name: 'John Doe', email: 'john@company.com', phone: '+91 98765 43210', department: 'Sales', store: 'ST001', status: 'Valid' },
      { id: 'EMP002', name: 'Jane Smith', email: 'jane@company.com', phone: '+91 98765 43211', department: 'HR', store: 'ST002', status: 'Valid' },
      { id: 'EMP003', name: 'Bob Wilson', email: 'bob@company.com', phone: '+91 98765 43212', department: 'Finance', store: 'ST003', status: 'Error' },
      { id: 'EMP004', name: 'Alice Martin', email: 'alice@company.com', phone: '+91 98765 43213', department: 'IT', store: 'ST004', status: 'Valid' },
      { id: 'EMP005', name: 'Mike Johnson', email: 'mike@company.com', phone: '+91 98765 43214', department: 'Sales', store: 'ST005', status: 'Warning' }
    ])
  }

  const handleRecordSelection = (recordId: string, selected: boolean) => {
    if (selected) {
      setSelectedRecords(prev => [...prev, recordId])
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId))
    }
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === previewData.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(previewData.map((record: any) => record.id))
    }
  }

  const handleProcessSelected = () => {
    if (selectedRecords.length === 0) {
      alert('Please select records to process')
      return
    }
    alert(`Processing ${selectedRecords.length} selected records...`)
  }

  const handleDownloadErrors = () => {
    alert('Downloading error report...')
  }

  const handleDownloadTemplate = () => {
    alert('Downloading template file...')
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Onboarding</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📋 Bulk Employee Onboarding
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload multiple employees at once using Excel or CSV files
          </p>
        </div>

        {/* Upload Methods */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload Methods</span>
            </CardTitle>
            <CardDescription>
              Choose your preferred method for bulk employee upload
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'excel' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('excel')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Excel File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .xlsx file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'csv' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('csv')}>
                <CardContent className="p-6 text-center">
                  <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">CSV File</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Upload .csv file</p>
                </CardContent>
              </Card>

              <Card className={`cursor-pointer transition-all duration-300 ${uploadMethod === 'google-sheets' ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'hover:shadow-lg'}`} onClick={() => setUploadMethod('google-sheets')}>
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Google Sheets</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Import from Google Sheets</p>
                </CardContent>
              </Card>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  File Upload
                </h3>
                <Button variant="outline" onClick={handleDownloadTemplate} className="flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </Button>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your {uploadMethod === 'excel' ? 'Excel' : uploadMethod === 'csv' ? 'CSV' : 'Google Sheets'} file here, or click to browse
                </p>
                <input
                  type="file"
                  accept={uploadMethod === 'excel' ? '.xlsx,.xls' : uploadMethod === 'csv' ? '.csv' : '*'}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileUpload(file)
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Validation */}
        {uploadedFile && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span>Data Validation</span>
              </CardTitle>
              <CardDescription>
                Review validation results and fix any errors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{validationResults.validRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Valid Records</p>
                </div>
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-600">{validationResults.invalidRecords}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Invalid Records</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-yellow-600">{validationResults.warnings}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Warnings</p>
                </div>
              </div>

              {validationResults.errors.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Error Summary</h4>
                  <div className="space-y-2">
                    {validationResults.errors.map((error, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-600">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Preview Data */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Preview Data</span>
              </CardTitle>
              <CardDescription>
                Review employee data before processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 px-4">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === previewData.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                      </th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Employee ID</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Email</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Phone</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Department</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Store</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-2 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((record: any) => (
                      <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-4">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={(e) => handleRecordSelection(record.id, e.target.checked)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 px-4 font-mono text-sm">{record.id}</td>
                        <td className="py-2 px-4 font-medium">{record.name}</td>
                        <td className="py-2 px-4 text-sm">{record.email}</td>
                        <td className="py-2 px-4 text-sm">{record.phone}</td>
                        <td className="py-2 px-4 text-sm">{record.department}</td>
                        <td className="py-2 px-4 text-sm">{record.store}</td>
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === 'Valid' ? 'bg-green-100 text-green-800' :
                            record.status === 'Error' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <Button variant="outline" size="sm">
                            {record.status === 'Error' ? 'Fix' : 'Edit'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions */}
        {previewData.length > 0 && (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Bulk Actions</span>
              </CardTitle>
              <CardDescription>
                Process selected records or download error reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-valid"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-valid" className="text-sm">Select All Valid Records</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all-warnings"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all-warnings" className="text-sm">Select All Records with Warnings</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="select-all"
                    className="w-4 h-4"
                  />
                  <label htmlFor="select-all" className="text-sm">Select All Records</label>
                </div>
              </div>
              
              <div className="flex space-x-4 mt-4">
                <Button onClick={handleProcessSelected} className="bg-blue-600 hover:bg-blue-700">
                  Process Selected ({selectedRecords.length})
                </Button>
                <Button variant="outline" onClick={handleDownloadErrors}>
                  Download Errors
                </Button>
                <Buttonvariant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
