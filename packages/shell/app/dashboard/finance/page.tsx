'use client'

import { useAuth } from '../../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Receipt, PieChart, BarChart3, Calculator, FileText, AlertCircle, CheckCircle, Check, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, FileText as FileTextIcon, Receipt as ReceiptIcon, CreditCard as CreditCardIcon, Calculator as CalculatorIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function FinanceDashboard() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalRevenue: 125000,
    monthlyExpenses: 85000,
    profit: 40000,
    pendingInvoices: 12,
    overduePayments: 3,
    cashFlow: 15000
  })

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <Layout>
      <div className="p-6 bg-gradient-to-br from-green-50/30 to-blue-50/30 dark:from-green-900/10 dark:to-blue-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Finance Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Financial Management & Accounting System
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                ACCOUNTANT
              </Badge>
              <div className="text-sm text-gray-200">
                Welcome, {user.name}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Revenue</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-gray-200 mt-1">
                +12.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Monthly Expenses</CardTitle>
              <TrendingDown className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">₹{stats.monthlyExpenses.toLocaleString()}</div>
              <p className="text-xs text-gray-200 mt-1">
                -5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Net Profit</CardTitle>
              <DollarSign className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{stats.profit.toLocaleString()}</div>
              <p className="text-xs text-gray-200 mt-1">
                +18.3% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Invoices</CardTitle>
              <Receipt className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{stats.pendingInvoices}</div>
              <p className="text-xs text-gray-200 mt-1">
                Require processing
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-gradient-to-br from-white to-green-50/30 dark:from-gray-800 dark:to-green-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
              <CardTitle className="text-xl font-bold text-white">Quick Actions</CardTitle>
              <CardDescription className="text-gray-200">Common financial operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <Button className="h-20 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700">
                  <Receipt className="w-8 h-8 mb-2 text-green-400" />
                  <span className="font-medium text-green-700 dark:text-green-300">Create Invoice</span>
                </Button>
                
                <Button className="h-20 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700">
                  <CreditCard className="w-8 h-8 mb-2 text-blue-400" />
                  <span className="font-medium text-blue-700 dark:text-blue-300">Record Payment</span>
                </Button>
                
                <Button className="h-20 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700">
                  <BarChart3 className="w-8 h-8 mb-2 text-purple-400" />
                  <span className="font-medium text-purple-700 dark:text-purple-300">Financial Reports</span>
                </Button>
                
                <Button className="h-20 flex flex-col bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 hover:from-orange-100 hover:to-orange-200 dark:hover:from-orange-800/30 dark:hover:to-orange-700/30 hover:border-orange-300 dark:hover:border-orange-600 transition-all duration-200 shadow-md hover:shadow-lg border-orange-200 dark:border-orange-700">
                  <Calculator className="w-8 h-8 mb-2 text-orange-400" />
                  <span className="font-medium text-orange-700 dark:text-orange-300">Budget Planning</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-xl font-bold text-white">Recent Transactions</CardTitle>
              <CardDescription className="text-gray-200">Latest financial activities</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {[
                  { action: 'Invoice #INV-001 created', amount: '₹15,000', time: '2 hours ago', type: 'success' },
                  { action: 'Payment received', amount: '₹8,500', time: '4 hours ago', type: 'success' },
                  { action: 'Expense recorded', amount: '₹2,300', time: '1 day ago', type: 'warning' },
                  { action: 'Budget alert triggered', amount: '₹50,000', time: '2 days ago', type: 'error' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full shadow-md ${
                        activity.type === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        activity.type === 'warning' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                        'bg-gradient-to-r from-red-500 to-red-600'
                      }`}></div>
                      <div>
                        <p className="font-bold text-sm text-white">{activity.action}</p>
                        <p className="text-xs text-gray-200">{activity.amount}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
