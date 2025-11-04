'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Return Asset</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Return asset form content coming soon...</p>
        </div>
      </div>
    </div>
  )
}