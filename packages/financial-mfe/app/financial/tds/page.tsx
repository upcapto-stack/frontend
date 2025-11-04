'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calculator, 
  FileText, 
  Users,
  Building,
  DollarSign,
  BarChart3,
  Target,
  Clock,
  Eye,
  Edit,
  Plus,
  ArrowLeft,
  RefreshCw,
  Download,
  Calendar,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Percent
} from 'lucide-react'

interface TDSItem {
  id: string
  title: string
  type: 'salary' | 'contractor' | 'professional' | 'rent' | 'interest'
  amount: string
  tdsRate: string
  tdsAmount: string
  dueDate: string
  status: 'paid' | 'pending' | 'overdue' | 'draft'
  description: string
  vendor: string
  lastUpdated: string
  nextDue: string
  challanNumber: string
}

export default function TDSManagement() {
  const [tdsItems] = useState<TDSItem[]>([
    {
      id: '1',
      title: 'TDS on Salary - January 2024',
      type: 'salary',
      amount: '₹5,00,000',
      tdsRate: '10%',
      tdsAmount: '₹50,000',
      dueDate: '2024-02-07',
      status: 'paid',
      description: 'TDS deducted on employee salaries for January 2024',
      vendor: 'All Employees',
      lastUpdated: '2024-02-05',
      nextDue: '2024-03-07',
      challanNumber: 'CH240205001'
    },
    {
      id: '2',
      title: 'TDS on Contractor Payments',
      type: 'contractor',
      amount: '₹2,00,000',
      tdsRate: '1%',
      tdsAmount: '₹2,000',
      dueDate: '2024-02-07',
      status: 'pending',
      description: 'TDS on payments to contractors for construction work',
      vendor: 'ABC Construction Ltd',
      lastUpdated: '2024-01-30',
      nextDue: '2024-03-07',
      challanNumber: ''
    },
    {
      id: '3',
      title: 'TDS on Professional Fees',
      type: 'professional',
      amount: '₹1,00,000',
      tdsRate: '10%',
      tdsAmount: '₹10,000',
      dueDate: '2024-02-07',
      status: 'pending',
      description: 'TDS on professional fees paid to consultants',
      vendor: 'XYZ Consultants',
      lastUpdated: '2024-01-25',
      nextDue: '2024-03-07',
      challanNumber: ''
    },
    {
      id: '4',
      title: 'TDS on Rent Payments',
      type: 'rent',
      amount: '₹50,000',
      tdsRate: '10%',
      tdsAmount: '₹5,000',
      dueDate: '2024-02-07',
      status: 'paid',
      description: 'TDS on office rent payments',
      vendor: 'Office Landlord',
      lastUpdated: '2024-02-03',
      nextDue: '2024-03-07',
      challanNumber: 'CH240203002'
    },
    {
      id: '5',
      title: 'TDS on Interest Payments',
      type: 'interest',
      amount: '₹25,000',
      tdsRate: '10%',
      tdsAmount: '₹2,500',
      dueDate: '2024-01-07',
      status: 'overdue',
      description: 'TDS on interest payments to lenders',
      vendor: 'Bank of India',
      lastUpdated: '2024-01-05',
      nextDue: '2024-02-07',
      challanNumber: ''
    }
  ])

  const [stats] = useState({
    totalTDS: 8,
    paidTDS: 5,
    pendingTDS: 2,
    overdueTDS: 1,
    totalAmount: '₹69,500'
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'salary': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'contractor': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'professional': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'rent': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'interest': return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'overdue': return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'draft': return <FileText className="h-4 w-4 text-gray-600" />
      default: return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'salary': return <Users className="h-4 w-4 text-blue-600" />
      case 'contractor': return <Building className="h-4 w-4 text-green-600" />
      case 'professional': return <FileText className="h-4 w-4 text-purple-600" />
      case 'rent': return <Building className="h-4 w-4 text-orange-600" />
      case 'interest': return <Percent className="h-4 w-4 text-pink-600" />
      default: return <Calculator className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TDS Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage TDS</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>TDS Management</CardTitle>
            <CardDescription>Manage TDS</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">TDS management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}