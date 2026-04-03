'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  AlertTriangle, 
  User, 
  Calendar,
  DollarSign,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react'

export default function RecoveryRequiredPage() {
  const [recoveryStats, setRecoveryStats] = useState({
    overdue: 12,
    initiated: 8,
    inProgress: 3,
    completed: 1,
    totalValue: '₹2.5L'
  })

  type OverdueAsset = {
    id: string
    name: string
    employee: string
    employeeId: string
    department: string
    issueDate: string
    expectedReturn: string
    overdueDays: number
    value: string
    status: string
  }

  const [overdueAssets, setOverdueAssets] = useState<OverdueAsset[]>([
    {
      id: 'AST004',
      name: 'Projector Epson',
      employee: 'Sarah Lee',
      employeeId: 'EMP004',
      department: 'Marketing Department',
      issueDate: '01/01/2024',
      expectedReturn: '01/04/2024',
      overdueDays: 15,
      value: '₹45,000',
      status: 'Overdue'
    },
    {
      id: 'AST006',
      name: 'Dell Laptop',
      employee: 'Mike Wilson',
      employeeId: 'EMP006',
      department: 'Finance Department',
      issueDate: '15/01/2024',
      expectedReturn: '15/04/2024',
      overdueDays: 8,
      value: '₹65,000',
      status: 'Overdue'
    },
    {
      id: 'AST007',
      name: 'Monitor Samsung',
      employee: 'Tom Brown',
      employeeId: 'EMP007',
      department: 'Operations',
      issueDate: '20/01/2024',
      expectedReturn: '20/04/2024',
      overdueDays: 5,
      value: '₹25,000',
      status: 'Overdue'
    },
    {
      id: 'AST008',
      name: 'Printer Canon',
      employee: 'Lisa Davis',
      employeeId: 'EMP008',
      department: 'HR Department',
      issueDate: '25/01/2024',
      expectedReturn: '25/04/2024',
      overdueDays: 3,
      value: '₹15,000',
      status: 'Overdue'
    }
  ])

  const [selectedAsset, setSelectedAsset] = useState<OverdueAsset | null>(null)
  const [recoveryDetails, setRecoveryDetails] = useState({
    type: 'Asset Return',
    amount: '',
    method: 'Salary Deduction',
    schedule: 'Monthly',
    installments: '3 months',
    reason: 'Asset not returned within expected timeframe'
  })

  const [communication, setCommunication] = useState({
    emailTemplate: 'Asset Recovery Notice',
    smsTemplate: 'Recovery Alert',
    sendEmail: true,
    sendSMS: true,
    sendCall: false,
    message: 'Dear employee, your assigned asset is overdue and requires immediate attention...'
  })

  const handleInitiateRecovery = (asset: OverdueAsset) => {
    setSelectedAsset(asset)
    setRecoveryDetails({
      ...recoveryDetails,
      amount: asset.value
    })
  }

  const handleSendAlerts = () => {
    }

  const handleCallEmployees = () => {
    }

  const handleGenerateReport = () => {
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Asset Recovery</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Asset recovery management content coming soon...</p>
        </div>
      </div>
    </div>
  )
}