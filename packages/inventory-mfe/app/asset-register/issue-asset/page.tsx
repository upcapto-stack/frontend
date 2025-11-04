'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Issue Asset</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-20 text-gray-500">
          <p>Issue asset form content</p>
        </div>
      </div>
    </div>
  )
}