'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Percent, 
  FileText, 
  Calculator,
  Building,
  Users,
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
  TrendingDown
} from 'lucide-react'

interface TaxItem {
  id: string
  title: string
  type: 'gst' | 'tds' | 'income_tax' | 'corporate_tax' | 'service_tax'
  amount: string
  dueDate: string
  status: 'paid' | 'pending' | 'overdue' | 'draft'
  description: string
  period: string
  lastUpdated: string
  nextDue: string
  penalty: string
}

export default function TaxManagement() {
  const [taxItems] = useState<TaxItem[]>([
    {
      id: '1',
      title: 'GST Return - GSTR-3B',
      type: 'gst',
      amount: '₹1,25,000',
      dueDate: '2024-01-20',
      status: 'paid',
      description: 'Monthly GST return for December 2023',
      period: 'Dec 2023',
      lastUpdated: '2024-01-18',
      nextDue: '2024-02-20',
      penalty: '₹0'
    },
    {
      id: '2',
      title: 'TDS Return - Q3 FY24',
      type: 'tds',
      amount: '₹45,000',
      dueDate: '2024-01-31',
      status: 'pending',
      description: 'Quarterly TDS return for Q3 FY24',
      period: 'Q3 FY24',
      lastUpdated: '2024-01-15',
      nextDue: '2024-04-30',
      penalty: '₹0'
    },
    {
      id: '3',
      title: 'Income Tax Return',
      type: 'income_tax',
      amount: '₹2,50,000',
      dueDate: '2024-07-31',
      status: 'draft',
      description: 'Annual income tax return for FY23-24',
      period: 'FY23-24',
      lastUpdated: '2024-01-10',
      nextDue: '2024-07-31',
      penalty: '₹0'
    },
    {
      id: '4',
      title: 'Corporate Tax - Advance',
      type: 'corporate_tax',
      amount: '₹5,00,000',
      dueDate: '2024-03-15',
      status: 'pending',
      description: 'Advance corporate tax payment',
      period: 'Q4 FY24',
      lastUpdated: '2024-01-12',
      nextDue: '2024-03-15',
      penalty: '₹0'
    },
    {
      id: '5',
      title: 'GST Return - GSTR-1',
      type: 'gst',
      amount: '₹75,000',
      dueDate: '2024-01-11',
      status: 'overdue',
      description: 'Monthly GST return for December 2023',
      period: 'Dec 2023',
      lastUpdated: '2024-01-05',
      nextDue: '2024-02-11',
      penalty: '₹2,500'
    }
  ])

  const [stats] = useState({
    totalTaxes: 12,
    paidTaxes: 8,
    pendingTaxes: 3,
    overdueTaxes: 1,
    totalAmount: '₹9,95,000'
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'gst': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'tds': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'income_tax': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'corporate_tax': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'service_tax': return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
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
      case 'gst': return <Percent className="h-4 w-4 text-blue-600" />
      case 'tds': return <Calculator className="h-4 w-4 text-green-600" />
      case 'income_tax': return <FileText className="h-4 w-4 text-purple-600" />
      case 'corporate_tax': return <Building className="h-4 w-4 text-orange-600" />
      case 'service_tax': return <Users className="h-4 w-4 text-pink-600" />
      default: return <Percent className="h-4 w-4 text-gray-600" />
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
                  <Percent className="h-8 w-8 text-blue-600" />
                  Tax Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📊 Tax Management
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
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Tax
              </Button>
            </div>
          </div>
        </div>

        {/* Tax Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Taxes</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalTaxes}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Percent className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Paid</p>
                  <p className="text-2xl font-bold text-green-600">{stats.paidTaxes}</p>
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
                  <p className="text-2xl font-bold text-yellow-600">{stats.pendingTaxes}</p>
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
                  <p className="text-2xl font-bold text-red-600">{stats.overdueTaxes}</p>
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

        {/* Tax Items List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="h-5 w-5 text-blue-600" />
              Tax Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {taxItems.map((item) => (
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
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Due: {item.dueDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Period: {item.period}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Next Due: {item.nextDue}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Updated: {item.lastUpdated}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">Penalty: {item.penalty}</span>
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