'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <Calculator className="h-8 w-8 text-green-600" />
                  TDS Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📊 TDS Management
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add TDS
              </Button>
            </div>
          </div>
        </div>

        {/* TDS Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total TDS</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalTDS}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Calculator className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Paid</p>
                  <p className="text-2xl font-bold text-green-600">{stats.paidTDS}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pendingTDS}</p>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</p>
                  <p className="text-2xl font-bold text-red-600">{stats.overdueTDS}</p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Amount</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalAmount}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* TDS Items List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-green-600" />
              TDS Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tdsItems.map((item) => (
                <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getTypeIcon(item.type)}
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                        <Badge className={getTypeColor(item.type)}>
                          {item.type.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">Amount: {item.amount}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Percent className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Rate: {item.tdsRate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calculator className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">TDS: {item.tdsAmount}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Due: {item.dueDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{item.vendor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Challan: {item.challanNumber || 'Not Generated'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Calculator className="h-4 w-4 mr-1" />
                        Calculate
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}