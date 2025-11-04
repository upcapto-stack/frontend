'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import BackButton from '@/components/ui/back-button'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calculator,
  FileText,
  BarChart3,
  PieChart,
  Download,
  Plus,
  Eye,
  Edit
} from 'lucide-react'

interface FinancialSummary {
  revenue: number
  expenses: number
  profit: number
  cashFlow: number
  growthRate: number
  profitMargin: number
  cashFlowStatus: 'positive' | 'negative' | 'neutral'
}

interface Transaction {
  id: string
  date: string
  description: string
  type: 'income' | 'expense'
  category: string
  amount: number
  account: string
  status: 'completed' | 'pending' | 'cancelled'
}

export default function FinancialDashboard() {
  const [summary, setSummary] = useState<FinancialSummary>({
    revenue: 0,
    expenses: 0,
    profit: 0,
    cashFlow: 0,
    growthRate: 0,
    profitMargin: 0,
    cashFlowStatus: 'neutral'
  })
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockSummary: FinancialSummary = {
      revenue: 125000,
      expenses: 85000,
      profit: 40000,
      cashFlow: 15000,
      growthRate: 12.5,
      profitMargin: 32.0,
      cashFlowStatus: 'positive'
    }

    const mockTransactions: Transaction[] = [
      {
        id: 'TXN001',
        date: '2024-01-15T10:30:00Z',
        description: 'Sales Revenue - Q1',
        type: 'income',
        category: 'Sales',
        amount: 25000,
        account: 'Business Account',
        status: 'completed'
      },
      {
        id: 'TXN002',
        date: '2024-01-14T15:45:00Z',
        description: 'Office Rent Payment',
        type: 'expense',
        category: 'Rent',
        amount: 5000,
        account: 'Business Account',
        status: 'completed'
      },
      {
        id: 'TXN003',
        date: '2024-01-13T09:20:00Z',
        description: 'Employee Salaries',
        type: 'expense',
        category: 'Payroll',
        amount: 15000,
        account: 'Payroll Account',
        status: 'completed'
      },
      {
        id: 'TXN004',
        date: '2024-01-12T14:10:00Z',
        description: 'Marketing Campaign',
        type: 'expense',
        category: 'Marketing',
        amount: 3000,
        account: 'Business Account',
        status: 'pending'
      },
      {
        id: 'TXN005',
        date: '2024-01-11T11:30:00Z',
        description: 'Equipment Purchase',
        type: 'expense',
        category: 'Equipment',
        amount: 8000,
        account: 'Business Account',
        status: 'completed'
      }
    ]

    setTimeout(() => {
      setSummary(mockSummary)
      setRecentTransactions(mockTransactions)
      setIsLoading(false)
    }, 1000)
  }, [])

  const getCashFlowColor = (status: string) => {
    switch (status) {
      case 'positive':
        return 'success'
      case 'negative':
        return 'error'
      case 'neutral':
        return 'default'
      default:
        return 'default'
    }
  }

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case 'income':
        return 'success'
      case 'expense':
        return 'error'
      default:
        return 'default'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'pending':
        return 'warning'
      case 'cancelled':
        return 'error'
      default:
        return 'default'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading financial data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <BackButton href="/financial" label="Back to Dashboard" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  Financial Dashboard
                </h1>
              </div>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Monitor your financial performance and transactions
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {/* Add your dashboard content here */}
        </div>
      </div>
    </div>
  )
}