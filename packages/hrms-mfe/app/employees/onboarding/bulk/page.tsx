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
              <Button variant="outline">Back</Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}