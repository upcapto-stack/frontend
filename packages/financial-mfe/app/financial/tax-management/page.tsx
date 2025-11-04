'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tax Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage taxes</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tax Management</CardTitle>
            <CardDescription>Manage your taxes</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Tax management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}