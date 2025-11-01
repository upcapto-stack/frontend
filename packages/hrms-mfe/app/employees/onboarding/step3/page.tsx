'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, FileText, Upload, Eye, Trash2, CheckCircle, AlertCircle } from 'lucide-react'

export default function OnboardingStep3Page() {
  const [documents, setDocuments] = useState({
    aadharCard: null as File | null,
    panCard: null as File | null,
    bankPassbook: null as File | null,
    educationalCertificates: null as File | null,
    experienceLetters: null as File | null,
    passportPhoto: null as File | null,
    passport: null as File | null,
    drivingLicense: null as File | null,
    otherDocuments: null as File | null
  })

  const [uploadStatus, setUploadStatus] = useState({
    aadharCard: false,
    panCard: false,
    bankPassbook: false,
    educationalCertificates: false,
    experienceLetters: false,
    passportPhoto: false,
    passport: false,
    drivingLicense: false,
    otherDocuments: false
  })

  useEffect(() => {
    // Load data from previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    if (step1Data && step2Data) {
      // Data loaded successfully
    }
  }, [])

  const handleFileUpload = (documentType: string, file: File) => {
    setDocuments(prev => ({
      ...prev,
      [documentType]: file
    }))
    setUploadStatus(prev => ({
      ...prev,
      [documentType]: true
    }))
  }

  const handleFileRemove = (documentType: string) => {
    setDocuments(prev => ({
      ...prev,
      [documentType]: null
    }))
    setUploadStatus(prev => ({
      ...prev,
      [documentType]: false
    }))
  }

  const handleNext = () => {
    // Validate required documents
    const requiredDocuments = ['aadharCard', 'panCard', 'bankPassbook', 'educationalCertificates', 'passportPhoto']
    const missingDocuments = requiredDocuments.filter(doc => !documents[doc as keyof typeof documents])
    
    if (missingDocuments.length > 0) {
      alert(`Please upload all required documents: ${missingDocuments.join(', ')}`)
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step3', JSON.stringify(documents))
    window.location.href = '/employees/onboarding/step4'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step2'
  }

  const progressPercentage = 60 // Step 3 is 60% of total process

  const documentTypes = [
    { key: 'aadharCard', name: 'Aadhar Card', required: true, description: 'Government issued identity card' },
    { key: 'panCard', name: 'PAN Card', required: true, description: 'Permanent Account Number card' },
    { key: 'bankPassbook', name: 'Bank Passbook', required: true, description: 'Bank account details' },
    { key: 'educationalCertificates', name: 'Educational Certificates', required: true, description: 'Academic qualifications' },
    { key: 'experienceLetters', name: 'Experience Letters', required: false, description: 'Previous work experience' },
    { key: 'passportPhoto', name: 'Passport Size Photo', required: true, description: 'Recent passport size photograph' },
    { key: 'passport', name: 'Passport', required: false, description: 'International travel document' },
    { key: 'drivingLicense', name: 'Driving License', required: false, description: 'Valid driving license' },
    { key: 'otherDocuments', name: 'Other Documents', required: false, description: 'Any other relevant documents' }
  ]

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step2">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, FileText, Upload, Eye, Trash2, CheckCircle, AlertCircle } from 'lucide-react'

export default function OnboardingStep3Page() {
  const [documents, setDocuments] = useState({
    aadharCard: null as File | null,
    panCard: null as File | null,
    bankPassbook: null as File | null,
    educationalCertificates: null as File | null,
    experienceLetters: null as File | null,
    passportPhoto: null as File | null,
    passport: null as File | null,
    drivingLicense: null as File | null,
    otherDocuments: null as File | null
  })

  const [uploadStatus, setUploadStatus] = useState({
    aadharCard: false,
    panCard: false,
    bankPassbook: false,
    educationalCertificates: false,
    experienceLetters: false,
    passportPhoto: false,
    passport: false,
    drivingLicense: false,
    otherDocuments: false
  })

  useEffect(() => {
    // Load data from previous steps
    const step1Data = localStorage.getItem('onboarding-step1')
    const step2Data = localStorage.getItem('onboarding-step2')
    if (step1Data && step2Data) {
      // Data loaded successfully
    }
  }, [])

  const handleFileUpload = (documentType: string, file: File) => {
    setDocuments(prev => ({
      ...prev,
      [documentType]: file
    }))
    setUploadStatus(prev => ({
      ...prev,
      [documentType]: true
    }))
  }

  const handleFileRemove = (documentType: string) => {
    setDocuments(prev => ({
      ...prev,
      [documentType]: null
    }))
    setUploadStatus(prev => ({
      ...prev,
      [documentType]: false
    }))
  }

  const handleNext = () => {
    // Validate required documents
    const requiredDocuments = ['aadharCard', 'panCard', 'bankPassbook', 'educationalCertificates', 'passportPhoto']
    const missingDocuments = requiredDocuments.filter(doc => !documents[doc as keyof typeof documents])
    
    if (missingDocuments.length > 0) {
      alert(`Please upload all required documents: ${missingDocuments.join(', ')}`)
      return
    }
    
    // Save data and navigate to next step
    localStorage.setItem('onboarding-step3', JSON.stringify(documents))
    window.location.href = '/employees/onboarding/step4'
  }

  const handlePrevious = () => {
    window.location.href = '/employees/onboarding/step2'
  }

  const progressPercentage = 60 // Step 3 is 60% of total process

  const documentTypes = [
    { key: 'aadharCard', name: 'Aadhar Card', required: true, description: 'Government issued identity card' },
    { key: 'panCard', name: 'PAN Card', required: true, description: 'Permanent Account Number card' },
    { key: 'bankPassbook', name: 'Bank Passbook', required: true, description: 'Bank account details' },
    { key: 'educationalCertificates', name: 'Educational Certificates', required: true, description: 'Academic qualifications' },
    { key: 'experienceLetters', name: 'Experience Letters', required: false, description: 'Previous work experience' },
    { key: 'passportPhoto', name: 'Passport Size Photo', required: true, description: 'Recent passport size photograph' },
    { key: 'passport', name: 'Passport', required: false, description: 'International travel document' },
    { key: 'drivingLicense', name: 'Driving License', required: false, description: 'Valid driving license' },
    { key: 'otherDocuments', name: 'Other Documents', required: false, description: 'Any other relevant documents' }
  ]

  
  const handleArrowLeftclassNamew4h4spanBacktoStep2span = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span>Back to Step 2</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 2</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/employees/onboarding/step2">
              <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleArrowLeftclassNamew4h4spanBacktoStep2span}>
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 2</span>
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 3: Document Upload
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload required documents and files
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Required Documents</span>
            </CardTitle>
            <CardDescription>
              Upload all mandatory documents for employee verification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {documentTypes.filter(doc => doc.required).map((doc) => (
              <div key={doc.key} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {doc.name} *
                    </h3>
                    {uploadStatus[doc.key as keyof typeof uploadStatus] && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {doc.description}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    id={doc.key}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload(doc.key, file)
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor={doc.key}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose File</span>
                  </label>
                  
                  {documents[doc.key as keyof typeof documents] && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const file = documents[doc.key as keyof typeof documents]
                          if (file) {
                            const url = URL.createObjectURL(file)
                            window.open(url, '_blank')
                          }
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFileRemove(doc.key)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </>
                  )}
                </div>
                
                {documents[doc.key as keyof typeof documents] && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ {documents[doc.key as keyof typeof documents]?.name} uploaded successfully
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Optional Documents */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Optional Documents</span>
            </CardTitle>
            <CardDescription>
              Upload additional documents if available
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {documentTypes.filter(doc => !doc.required).map((doc) => (
              <div key={doc.key} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {doc.name}
                    </h3>
                    {uploadStatus[doc.key as keyof typeof uploadStatus] && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {doc.description}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    id={doc.key}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload(doc.key, file)
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor={doc.key}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg cursor-pointer hover:bg-gray-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose File</span>
                  </label>
                  
                  {documents[doc.key as keyof typeof documents] && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const file = documents[doc.key as keyof typeof documents]
                          if (file) {
                            const url = URL.createObjectURL(file)
                            window.open(url, '_blank')
                          }
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFileRemove(doc.key)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </>
                  )}
                </div>
                
                {documents[doc.key as keyof typeof documents] && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ {documents[doc.key as keyof typeof documents]?.name} uploaded successfully
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Work Details
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: System Access
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Step 3: Document Upload
            </h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Upload required documents and files
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Onboarding Progress
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progressPercentage}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Required Documents</span>
            </CardTitle>
            <CardDescription>
              Upload all mandatory documents for employee verification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {documentTypes.filter(doc => doc.required).map((doc) => (
              <div key={doc.key} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {doc.name} *
                    </h3>
                    {uploadStatus[doc.key as keyof typeof uploadStatus] && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {doc.description}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    id={doc.key}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload(doc.key, file)
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor={doc.key}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose File</span>
                  </label>
                  
                  {documents[doc.key as keyof typeof documents] && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const file = documents[doc.key as keyof typeof documents]
                          if (file) {
                            const url = URL.createObjectURL(file)
                            window.open(url, '_blank')
                          }
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFileRemove(doc.key)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </>
                  )}
                </div>
                
                {documents[doc.key as keyof typeof documents] && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ {documents[doc.key as keyof typeof documents]?.name} uploaded successfully
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Optional Documents */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Optional Documents</span>
            </CardTitle>
            <CardDescription>
              Upload additional documents if available
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {documentTypes.filter(doc => !doc.required).map((doc) => (
              <div key={doc.key} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {doc.name}
                    </h3>
                    {uploadStatus[doc.key as keyof typeof uploadStatus] && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {doc.description}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="file"
                    id={doc.key}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFileUpload(doc.key, file)
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor={doc.key}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg cursor-pointer hover:bg-gray-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose File</span>
                  </label>
                  
                  {documents[doc.key as keyof typeof documents] && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const file = documents[doc.key as keyof typeof documents]
                          if (file) {
                            const url = URL.createObjectURL(file)
                            window.open(url, '_blank')
                          }
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFileRemove(doc.key)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </>
                  )}
                </div>
                
                {documents[doc.key as keyof typeof documents] && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ {documents[doc.key as keyof typeof documents]?.name} uploaded successfully
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button onClick={handlePrevious} variant="outline" className="px-6 py-3">
            Previous: Work Details
          </Button>
          <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 px-6 py-3">
            Next: System Access
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
