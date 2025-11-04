'use client'

import { useState } from 'react'
import { 
  DollarSign, 
  Download, 
  FileSpreadsheet, 
  Mail, 
  RefreshCw,
  Calendar,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Wrench,
  Calculator,
  Briefcase,
  Target,
  IndianRupee,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Settings,
  BarChart3,
  PieChart
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function ProfitLossReport() {
  const [fromDate, setFromDate] = useState('2023-04-01')
  const [toDate, setToDate] = useState('2024-03-31')
  const [company, setCompany] = useState('ABC Enterprises Ltd.')
  const [currency, setCurrency] = useState('INR')
  const [showReport, setShowReport] = useState(true)

  // P&L Data
  const profitLossData = {
    revenue: [
      { code: '4001', name: 'Sales Revenue', balance: 23456789, icon: ShoppingCart },
      { code: '4002', name: 'Service Revenue', balance: 8901234, icon: Wrench },
      { code: '4003', name: 'Other Income', balance: 2209867, icon: TrendingUp }
    ],
    expenses: [
      { code: '5001', name: 'Cost of Goods Sold', balance: 12345678, icon: Calculator },
      { code: '5002', name: 'Operating Expenses', balance: 6789012, icon: Calculator },
      { code: '5003', name: 'Administrative Expenses', balance: 3210988, icon: Briefcase },
      { code: '5004', name: 'Selling & Marketing Expenses', balance: 1567890, icon: Target },
      { code: '5005', name: 'Financial Expenses', balance: 890123, icon: DollarSign },
      { code: '5006', name: 'Depreciation', balance: 1234567, icon: TrendingDown }
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatCurrencyDetailed = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  // Calculate totals
  const totalRevenue = profitLossData.revenue.reduce((sum, item) => sum + item.balance, 0)
  const totalExpenses = profitLossData.expenses.reduce((sum, item) => sum + item.balance, 0)
  const grossProfit = totalRevenue - profitLossData.expenses[0].balance // COGS
  const operatingExpenses = profitLossData.expenses.slice(1, 4).reduce((sum, item) => sum + item.balance, 0)
  const operatingProfit = grossProfit - operatingExpenses
  const otherExpenses = profitLossData.expenses.slice(4).reduce((sum, item) => sum + item.balance, 0)
  const netProfit = operatingProfit - otherExpenses

  // Calculate margins
  const grossProfitMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0
  const operatingProfitMargin = totalRevenue > 0 ? (operatingProfit / totalRevenue) * 100 : 0
  const netProfitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-blue-600" />
                Profit & Loss Report
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Reports &gt; 💰 Profit &amp; Loss
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Profit & Loss Report</CardTitle>
            <CardDescription>From {fromDate} to {toDate}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-600">Revenue</h3>
                <div className="space-y-2">
                  {profitLossData.revenue.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">Code: {item.code}</p>
                          </div>
                        </div>
                        <p className="font-bold text-green-600">{formatCurrencyDetailed(item.balance)}</p>
                      </div>
                    )
                  })}
                  <div className="flex items-center justify-between pt-3 border-t-2 border-green-600">
                    <p className="font-bold">Total Revenue</p>
                    <p className="font-bold text-green-600">{formatCurrencyDetailed(totalRevenue)}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-600">Expenses</h3>
                <div className="space-y-2">
                  {profitLossData.expenses.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-red-600" />
                          <div>
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">Code: {item.code}</p>
                          </div>
                        </div>
                        <p className="font-bold text-red-600">{formatCurrencyDetailed(item.balance)}</p>
                      </div>
                    )
                  })}
                  <div className="flex items-center justify-between pt-3 border-t-2 border-red-600">
                    <p className="font-bold">Total Expenses</p>
                    <p className="font-bold text-red-600">{formatCurrencyDetailed(totalExpenses)}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border-2 border-emerald-600">
                <span className="text-xl font-bold">Net Profit</span>
                <span className="text-xl font-bold text-emerald-600">{formatCurrencyDetailed(netProfit)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}