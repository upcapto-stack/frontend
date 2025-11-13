'use client'

import { useState } from 'react'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  Banknote, 
  PieChart, 
  BarChart3, 
  Plus,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Clock,
  Receipt,
  Wallet
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialDashboard() {
  const [timeRange, setTimeRange] = useState('month')

  const financialOverview = [
    {
      title: 'Total Revenue',
      amount: '₹15,200,000',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Total Expenses',
      amount: '₹12,500,000',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Profit',
      amount: '₹2,700,000',
      change: '+18.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Cash Flow',
      amount: '₹1,800,000',
      change: '+5.7%',
      trend: 'up',
      icon: CreditCard,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const accountBalances = [
    {
      title: 'Accounts Receivable',
      amount: '₹3,500,000',
      icon: Receipt,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Accounts Payable',
      amount: '₹2,200,000',
      icon: Banknote,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Bank Balance',
      amount: '₹5,800,000',
      icon: Wallet,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Investment',
      amount: '₹1,200,000',
      icon: PieChart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    }
  ]

  const recentTransactions = [
    {
      id: 1,
      type: 'income',
      description: 'Payment received: ₹50,000 (Invoice #INV-001)',
      amount: '+₹50,000',
      time: 'Today, 10:30 AM',
      status: 'completed',
      icon: ArrowUpRight,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'expense',
      description: 'Expense recorded: ₹5,000 (Office Supplies)',
      amount: '-₹5,000',
      time: 'Today, 09:15 AM',
      status: 'completed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      id: 3,
      type: 'expense',
      description: 'Salary paid: ₹25,000 (Employee: John Doe)',
      amount: '-₹25,000',
      time: 'Today, 08:45 AM',
      status: 'completed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    },
    {
      id: 4,
      type: 'investment',
      description: 'Investment made: ₹10,000 (Mutual Fund)',
      amount: '-₹10,000',
      time: 'Yesterday, 16:20 PM',
      status: 'completed',
      icon: ArrowDownRight,
      color: 'text-blue-600'
    },
    {
      id: 5,
      type: 'expense',
      description: 'Tax payment: ₹15,000 (GST)',
      amount: '-₹15,000',
      time: 'Yesterday, 14:30 PM',
      status: 'completed',
      icon: ArrowDownRight,
      color: 'text-red-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-emerald-600" />
                Financial Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Complete overview of your financial performance and transactions
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Financial Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialOverview.map((item, index) => (
              <Card key={index} className={`${item.bgColor} ${item.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {item.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${item.bgColor}`}>
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {item.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Account Balances */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Account Balances</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accountBalances.map((item, index) => (
              <Card key={index} className={`${item.bgColor} hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {item.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${item.bgColor}`}>
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {item.amount}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700`}>
                          <transaction.icon className={`h-5 w-5 ${transaction.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {transaction.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock className="h-3 w-3 text-gray-400" />
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {transaction.time}
                            </span>
                            <Badge variant="outline" className="ml-2">
                              {transaction.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className={`text-lg font-semibold ${transaction.color}`}>
                        {transaction.amount}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}