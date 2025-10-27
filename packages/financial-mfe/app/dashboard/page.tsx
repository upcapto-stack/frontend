'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Financial Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor your financial performance and transactions</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="gradient" className="flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary.revenue)}
                </p>
                <p className="text-sm text-green-600 dark:text-green-400">
                  +{summary.growthRate}% from last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Expenses</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary.expenses)}
                </p>
                <p className="text-sm text-red-600 dark:text-red-400">
                  -5.2% from last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Profit</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary.profit)}
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  {summary.profitMargin}% margin
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className={`p-2 rounded-lg ${
                summary.cashFlowStatus === 'positive' 
                  ? 'bg-green-100 dark:bg-green-900/30' 
                  : summary.cashFlowStatus === 'negative'
                  ? 'bg-red-100 dark:bg-red-900/30'
                  : 'bg-gray-100 dark:bg-gray-900/30'
              }`}>
                <Calculator className={`h-6 w-6 ${
                  summary.cashFlowStatus === 'positive' 
                    ? 'text-green-600 dark:text-green-400' 
                    : summary.cashFlowStatus === 'negative'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Cash Flow</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary.cashFlow)}
                </p>
                <p className={`text-sm ${
                  summary.cashFlowStatus === 'positive' 
                    ? 'text-green-600 dark:text-green-400' 
                    : summary.cashFlowStatus === 'negative'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {summary.cashFlowStatus === 'positive' ? 'Positive' : 
                   summary.cashFlowStatus === 'negative' ? 'Negative' : 'Neutral'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Revenue vs Expenses
            </CardTitle>
            <CardDescription>
              Monthly comparison of revenue and expenses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 dark:text-gray-400">Chart visualization would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <PieChart className="h-5 w-5 mr-2" />
              Expense Categories
            </CardTitle>
            <CardDescription>
              Breakdown of expenses by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 dark:text-gray-400">Pie chart visualization would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Recent Transactions
          </CardTitle>
          <CardDescription>
            Latest financial transactions and activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'income' 
                      ? 'bg-green-100 dark:bg-green-900/30' 
                      : 'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    {transaction.type === 'income' ? (
                      <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {transaction.description}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {transaction.category} • {transaction.account}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(transaction.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className={`font-bold ${
                      transaction.type === 'income' 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </div>
                    <Badge variant={getStatusColor(transaction.status)}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon-sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Transaction</CardTitle>
            <CardDescription>
              Record a new financial transaction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="gradient">
              Create Transaction
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Generate Report</CardTitle>
            <CardDescription>
              Create financial reports and statements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              Generate Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Budget Planning</CardTitle>
            <CardDescription>
              Plan and manage your budget
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              View Budget
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
