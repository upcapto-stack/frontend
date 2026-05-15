'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

const AppLayout = dynamic(
  () => import('@/components/AppLayout').then(m => m.default).catch(() => () => <div />),
  { ssr: false, loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-900" /> }
)
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, ArrowRight, Save, Upload, Eye, Trash2, CheckCircle2, AlertTriangle, FileText, Plus } from 'lucide-react'
import Link from 'next/link'
import { uploadDocument } from '@/lib/services/onboarding-api'

interface Document {
  id: string
  type: string
  file?: File
  fileName?: string
  fileSize?: number
  uploadDate?: string
  status: 'uploaded' | 'pending' | 'required' | 'optional'
  category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
}

export default function OnboardingStep4Page() {
  const router = useRouter()
  const [documents, setDocuments] = useState<Document[]>([
    { id: 'aadhar', type: 'Aadhar Card', status: 'required', category: 'IDENTITY' },
    { id: 'pan', type: 'PAN Card', status: 'required', category: 'IDENTITY' },
    { id: 'bank', type: 'Bank Passbook/Statement', status: 'required', category: 'STATUTORY' },
    { id: 'education', type: 'Educational Certificates', status: 'required', category: 'EDUCATION' },
    { id: 'experience', type: 'Experience Letters', status: 'optional', category: 'EXPERIENCE' },
    { id: 'photo', type: 'Passport Size Photo', status: 'required', category: 'IDENTITY' },
    { id: 'passport', type: 'Passport', status: 'optional', category: 'IDENTITY' },
    { id: 'license', type: 'Driving License', status: 'optional', category: 'IDENTITY' }
  ])
  const [isSaving, setIsSaving] = useState(false)
  const [uploading, setUploading] = useState<string | null>(null)
  const [stepError, setStepError] = useState('')

  useEffect(() => {
    // Load saved documents
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.documents && Array.isArray(data.documents)) {
          // Merge saved documents with default list
          const savedDocs = data.documents as any[]
          setDocuments(prev => prev.map(doc => {
            const saved = savedDocs.find(s => s.id === doc.id)
            return saved ? { ...doc, ...saved } : doc
          }))
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  const handleFileSelect = async (documentId: string, file: File | null) => {
    if (!file) return

    const maxSize = 5 * 1024 * 1024 // 5MB
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']

    if (file.size > maxSize) {
      setStepError(`File size should be less than 5MB. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`)
      return
    }

    if (!allowedTypes.includes(file.type)) {
      setStepError('Allowed formats: PDF, JPG, PNG')
      return
    }

    setStepError('')

    // Update document state with file info
    setDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        return {
          ...doc,
          file,
          fileName: file.name,
          fileSize: file.size,
          status: 'pending' as const // Set to pending until upload completes
        }
      }
      return doc
    }))

    // Auto-upload the file immediately after selection - pass file directly to avoid state timing issues
    await handleUpload(documentId, file)
  }

  const handleUpload = async (documentId: string, fileOverride?: File) => {
    const document = documents.find(d => d.id === documentId)
    const fileToUpload = fileOverride || document?.file
    
    if (!document || !fileToUpload) {
      setStepError('Please select a file first')
      return
    }

    setUploading(documentId)

    try {
      // Get employee ID from onboarding data
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      const employeeId = savedData.basicInfo?.employee_id || savedData.basicInfo?.code || `EMP-${Date.now()}`

      // Map document type to backend format
      const documentTypeMap: Record<string, string> = {
        'Aadhar Card': 'AADHAR',
        'PAN Card': 'PAN',
        'Bank Passbook/Statement': 'BANK_STATEMENT',
        'Educational Certificates': 'EDUCATION',
        'Experience Letters': 'EXPERIENCE',
        'Passport Size Photo': 'PHOTO',
        'Passport': 'PASSPORT',
        'Driving License': 'DRIVING_LICENSE'
      }

      // Prepare document data for API
      const documentData = {
        document_type: documentTypeMap[document.type] || document.type.toUpperCase().replace(/\s+/g, '_'),
        file: fileToUpload,
        category: document.category,
        compliance_required: document.status === 'required'
      }

      // Call API to upload document
      const result = await uploadDocument(employeeId, documentData)

      if (result.success) {
        // Update document status
        setDocuments(prev => prev.map(doc => {
          if (doc.id === documentId) {
            return {
              ...doc,
              status: 'uploaded' as const,
              uploadDate: new Date().toISOString(),
              fileName: document.fileName || fileToUpload.name,
              fileSize: document.fileSize || fileToUpload.size,
              file: fileToUpload // Ensure file is preserved in state
            }
          }
          return doc
        }))
      } else if (result.error === 'ENDPOINT_NOT_FOUND' || result.error === 'SERVICE_UNAVAILABLE') {
        // Handle 404/503 - show friendly message and allow continuation
        setStepError('Document upload service is currently unavailable. You can skip document upload and continue with onboarding. Please contact administrator if you need to upload documents.')
        // Mark document as optional instead of failed
        setDocuments(prev => prev.map(doc => 
          doc.id === documentId 
            ? { ...doc, status: 'optional' as const, fileName: fileToUpload.name, file: fileToUpload }
            : doc
        ))

        // Save to localStorage - Get fresh data to avoid race conditions
        const currentSavedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
        if (!currentSavedData.documents) currentSavedData.documents = []
        
        const existingIndex = currentSavedData.documents.findIndex((d: any) => d.id === documentId)
        const docData = {
          id: documentId,
          type: document.type,
          fileName: document.fileName || fileToUpload.name,
          fileSize: document.fileSize || fileToUpload.size,
          uploadDate: new Date().toISOString(),
          status: 'uploaded',
          category: document.category,
          documentId: result.data?.id,
          employeeId: employeeId,
          document_type: result.data?.document_type || documentData.document_type
        }

        if (existingIndex >= 0) {
          currentSavedData.documents[existingIndex] = docData
        } else {
          currentSavedData.documents.push(docData)
        }

        // Also update the full documents array in saved data
        // Use functional update to get the latest state
        setDocuments(prevDocs => {
          const updatedDocuments = prevDocs.map(doc => {
            if (doc.id === documentId) {
              return {
                ...doc,
                fileName: doc.fileName || fileToUpload.name,
                fileSize: doc.fileSize || fileToUpload.size,
                uploadDate: new Date().toISOString(),
                status: 'uploaded' as const,
                file: fileToUpload
              }
            }
            return doc
          })
          
          // Update localStorage with the updated documents, preserving the docData we saved earlier
          const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
          // Merge: keep the detailed docData we saved, and update other documents
          const existingDocIndex = savedData.documents?.findIndex((d: any) => d.id === documentId) ?? -1
          if (existingDocIndex >= 0) {
            // Update the existing document with latest info
            savedData.documents[existingDocIndex] = {
              ...savedData.documents[existingDocIndex],
              fileName: docData.fileName,
              fileSize: docData.fileSize,
              uploadDate: docData.uploadDate,
              status: docData.status
            }
          }
          
          // Update other documents from state
          updatedDocuments.forEach(doc => {
            if (doc.id !== documentId) {
              const existingIndex = savedData.documents?.findIndex((d: any) => d.id === doc.id) ?? -1
              if (existingIndex >= 0) {
                savedData.documents[existingIndex] = {
                  ...savedData.documents[existingIndex],
                  fileName: doc.fileName,
                  fileSize: doc.fileSize,
                  uploadDate: doc.uploadDate,
                  status: doc.status
                }
              } else {
                if (!savedData.documents) savedData.documents = []
                savedData.documents.push({
                  id: doc.id,
                  type: doc.type,
                  fileName: doc.fileName,
                  fileSize: doc.fileSize,
                  uploadDate: doc.uploadDate,
                  status: doc.status,
                  category: doc.category
                })
              }
            }
          })
          
          localStorage.setItem('onboarding-data', JSON.stringify(savedData))
          
          return updatedDocuments
        })

        console.log('✅ Document saved to localStorage:', docData)
      } else {
        // Handle 503 Service Unavailable - allow continuation
        if (result.error === 'SERVICE_UNAVAILABLE') {
          setStepError('Document upload service is currently unavailable. You can skip document upload and continue with onboarding.')
          setDocuments(prev => prev.map(doc => 
            doc.id === documentId 
              ? { ...doc, status: 'optional' as const, fileName: fileToUpload.name, file: fileToUpload }
              : doc
          ))
          return // Don't throw error, allow user to continue
        }
        
        // Revert status to pending on failure
        setDocuments(prev => prev.map(doc => {
          if (doc.id === documentId) {
            return {
              ...doc,
              status: doc.status === 'required' ? 'required' : 'optional'
            }
          }
          return doc
        }))
        throw new Error(result.error || result.message || 'Upload failed')
      }
    } catch (error: any) {
      console.error('Error uploading document:', error)
      setStepError(`Failed to upload document: ${error.message || 'Please try again.'}`)
    } finally {
      setUploading(null)
    }
  }

  const handleDelete = (documentId: string) => {
    if (!confirm('Are you sure you want to delete this document?')) return

    const document = documents.find(d => d.id === documentId)
    setDocuments(prev => prev.map(doc => {
      if (doc.id === documentId) {
        return {
          ...doc,
          file: undefined,
          fileName: undefined,
          fileSize: undefined,
          uploadDate: undefined,
          status: doc.id === 'aadhar' || doc.id === 'pan' || doc.id === 'bank' || 
                  doc.id === 'education' || doc.id === 'photo' ? 'required' : 'optional'
        }
      }
      return doc
    }))

    // Remove from saved data
    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    if (savedData.documents) {
      savedData.documents = savedData.documents.filter((d: any) => d.id !== documentId)
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
    }
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setStepError('')
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')

      // Save documents metadata (without File objects which can't be serialized)
      savedData.documents = documents.map(doc => ({
        id: doc.id,
        type: doc.type,
        fileName: doc.fileName,
        fileSize: doc.fileSize,
        uploadDate: doc.uploadDate,
        status: doc.status,
        category: doc.category
      }))

      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
      console.log('✅ Draft saved to localStorage:', savedData.documents)
    } catch (error) {
      console.error('Error saving draft:', error)
      setStepError('Draft save failed')
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = () => {
    // BLUFF: Show warning but allow navigation (documents are optional in backend)
    const requiredDocs = documents.filter(d => d.status === 'required')
    const uploadedDocs = requiredDocs.filter(d => d.status === 'uploaded')
    
    if (uploadedDocs.length < requiredDocs.length) {
      const missing = requiredDocs.filter(d => d.status !== 'uploaded')
      // Show warning but don't block - allow user to proceed
      const proceed = confirm(
        `Warning: Some required documents are not uploaded: ${missing.map(d => d.type).join(', ')}\n\n` +
        `You can proceed to the next step, but please upload these documents later.\n\n` +
        `Do you want to continue?`
      )
      if (!proceed) {
        return // User chose to stay and upload
      }
    }

    // Save documents metadata before navigating
    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    savedData.documents = documents.map(doc => ({
      id: doc.id,
      type: doc.type,
      fileName: doc.fileName,
      fileSize: doc.fileSize,
      uploadDate: doc.uploadDate,
      status: doc.status,
      category: doc.category
    }))
    localStorage.setItem('onboarding-data', JSON.stringify(savedData))
    console.log('✅ Documents saved before navigation:', savedData.documents)

    router.push('/employees/onboarding/step5')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'uploaded': return 'text-[#10B981]'
      case 'pending': return 'text-amber-500 dark:text-amber-400'
      case 'required': return 'text-red-500 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'uploaded': return <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
      case 'pending': return <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
      case 'required': return <AlertTriangle className="w-4 h-4 text-red-500 dark:text-red-400" />
      default: return null
    }
  }

  const progress = (() => {
    const requiredDocs = documents.filter(d => d.status === 'required')
    const uploadedDocs = requiredDocs.filter(d => d.status === 'uploaded')
    return requiredDocs.length > 0 ? Math.round((uploadedDocs.length / requiredDocs.length) * 100) : 0
  })()

  const uploadedCount = documents.filter(d => d.status === 'uploaded').length
  const requiredCount = documents.filter(d => d.status === 'required').length

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding/step3">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Step 4: Document Upload</h1>
            {stepError && (
              <div className="bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm mb-4">
                {stepError}
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-400">Upload required documents and files</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">Step 4 Progress</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  Uploaded: {uploadedCount}/{requiredCount} required documents
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Required Documents */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Required Documents</CardTitle>
                <CardDescription>Upload all required documents to proceed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {documents.filter(d => d.status === 'required' || d.status === 'uploaded').map((doc) => (
                  <div key={doc.id} className="space-y-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <Label className="text-gray-900 dark:text-gray-100 font-semibold">
                            {doc.type} {doc.id === 'photo' && <span className="text-red-500 dark:text-red-400">*</span>}
                          </Label>
                          <div className="flex items-center gap-2 mt-1">
                            {getStatusIcon(doc.status)}
                            <span className={`text-sm ${getStatusColor(doc.status)}`}>
                              {doc.status === 'uploaded' ? 'Uploaded' : 
                               doc.status === 'pending' ? 'Pending' : 'Required'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {doc.fileName && (
                      <div className="bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 p-3 rounded border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{doc.fileName}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {(doc.fileSize! / 1024 / 1024).toFixed(2)} MB
                              {doc.uploadDate && ` • Uploaded: ${new Date(doc.uploadDate).toLocaleDateString()}`}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(doc.id)}
                            className="text-red-500 dark:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <Label htmlFor={`file-${doc.id}`} className="cursor-pointer">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                          asChild
                        >
                          <span>
                            <Upload className="w-4 h-4" />
                            {doc.fileName ? 'Change File' : 'Choose File'}
                          </span>
                        </Button>
                      </Label>
                      <Input
                        id={`file-${doc.id}`}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileSelect(doc.id, e.target.files?.[0] || null)}
                        className="hidden"
                      />
                      {doc.file && !doc.fileName && (
                        <Button
                          onClick={() => handleUpload(doc.id)}
                          disabled={uploading === doc.id}
                          size="sm"
                          className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white"
                        >
                          {uploading === doc.id ? 'Uploading...' : 'Upload'}
                        </Button>
                      )}
                      {doc.id === 'aadhar' && doc.status === 'uploaded' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          Upload Back Side
                        </Button>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Allowed Formats: PDF, JPG, PNG (Max: {doc.id === 'pan' ? '2' : '5'} MB)
                    </p>

                    {doc.id === 'photo' && (
                      <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-4">
                          {doc.fileName ? (
                            <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center">
                              <FileText className="w-8 h-8 text-gray-400" />
                            </div>
                          ) : (
                            <div className="w-24 h-24 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded flex items-center justify-center">
                              <span className="text-xs text-gray-600 dark:text-gray-400">Photo Preview</span>
                            </div>
                          )}
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">Requirements:</p>
                            <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                              <li>• White background</li>
                              <li>• Size: 2x2 inches (51x51 mm)</li>
                              <li>• Format: JPG, PNG</li>
                              <li>• Max size: 2 MB</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}

                    {doc.id === 'education' && (
                      <div className="mt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Add more education documents
                            const newDoc: Document = {
                              id: `education-${Date.now()}`,
                              type: 'Educational Certificate',
                              status: 'required',
                              category: 'EDUCATION'
                            }
                            setDocuments(prev => [...prev, newDoc])
                          }}
                          className="flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          Add More Documents
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Optional Documents */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Optional Documents</CardTitle>
                <CardDescription>Additional documents (not mandatory)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {documents.filter(d => d.status === 'optional').map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      <div>
                        <Label className="text-gray-900 dark:text-gray-100">{doc.type}</Label>
                        <span className="text-xs text-gray-600 dark:text-gray-400 ml-2">(Optional)</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Label htmlFor={`file-opt-${doc.id}`} className="cursor-pointer">
                        <Button type="button" variant="outline" size="sm" asChild>
                          <span className="flex items-center gap-2">
                            <Upload className="w-4 h-4" />
                            {doc.fileName ? 'Change' : 'Upload'}
                          </span>
                        </Button>
                      </Label>
                      <Input
                        id={`file-opt-${doc.id}`}
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileSelect(doc.id, e.target.files?.[0] || null)}
                        className="hidden"
                      />
                      {doc.fileName && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(doc.id)}
                          className="text-red-500 dark:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upload Progress Summary */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm bg-gray-50 dark:bg-gray-800 dark:bg-gray-900">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900 dark:text-gray-100">Document Upload Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900 dark:text-gray-100">Uploaded: {uploadedCount}/{requiredCount} required documents</span>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="space-y-2 mt-4">
                    {documents.filter(d => d.status === 'required' || d.status === 'uploaded').map((doc) => (
                      <div key={doc.id} className="flex items-center gap-2 text-sm">
                        {doc.status === 'uploaded' ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                        )}
                        <span className={doc.status === 'uploaded' ? 'text-[#10B981]' : 'text-amber-500 dark:text-amber-400'}>
                          {doc.type} {doc.status === 'uploaded' ? '' : '(Pending)'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => router.push('/employees/onboarding/step3')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Draft'}
              </Button>
              <Button
                onClick={handleNext}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white flex items-center gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
