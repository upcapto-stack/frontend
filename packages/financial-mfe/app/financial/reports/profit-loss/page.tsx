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
            <div className="flex gap-2">
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline">
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-600" />
              Report Parameters
            </CardTitle>
            <CardDescription>
              Configure your profit & loss report parameters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="fromDate">From Date</Label>
                <Input
                  id="fromDate"
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="toDate">To Date</Label>
                <Input
                  id="toDate"
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="ABC Enterprises Ltd."
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                    <SelectItem value="GBP">GBP £</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <Button onClick={() => setShowReport(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                <DollarSign className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
              <Button variant="outline">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* P&L Report */}
        {showReport && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-gray-500" />
                PROFIT & LOSS STATEMENT - {company}
              </CardTitle>
              <CardDescription>
                For the year ended {new Date(toDate).toLocaleDateString('en-IN', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Revenue Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    REVENUE
                  </h3>
                  
                  <div className="space-y-2">
                    {profitLossData.revenue.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Icon className="h-4 w-4 text-green-600" />
                            <span className="font-mono text-sm text-gray-600">{item.code}</span>
                            <span className="text-gray-900 dark:text-white">{item.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(item.balance)}
                          </span>
                        </div>
                      )
                    })}
                    <div className="flex justify-between items-center py-3 px-4 bg-green-100 dark:bg-green-900/30 rounded-lg border-l-4 border-green-600">
                      <span className="text-lg font-bold text-green-900 dark:text-green-100">TOTAL REVENUE</span>
                      <span className="text-lg font-bold text-green-900 dark:text-green-100">
                        {formatCurrency(totalRevenue)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expenses Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-red-600" />
                    EXPENSES
                  </h3>
                  
                  <div className="space-y-2">
                    {profitLossData.expenses.map((expense, index) => {
                      const Icon = expense.icon
                      return (
                        <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Icon className="h-4 w-4 text-red-600" />
                            <span className="font-mono text-sm text-gray-600">{expense.code}</span>
                            <span className="text-gray-900 dark:text-white">{expense.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(expense.balance)}
                          </span>
                        </div>
                      )
                    })}
                    <div className="flex justify-between items-center py-3 px-4 bg-red-100 dark:bg-red-900/30 rounded-lg border-l-4 border-red-600">
                      <span className="text-lg font-bold text-red-900 dark:text-red-100">TOTAL EXPENSES</span>
                      <span className="text-lg font-bold text-red-900 dark:text-red-100">
                        {formatCurrency(totalExpenses)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profit Calculations */}
                <div className="space-y-4">
                  {/* Gross Profit */}
                  <div className="flex justify-between items-center py-3 px-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                    <span className="text-lg font-semibold text-blue-900 dark:text-blue-100">GROSS PROFIT</span>
                    <span className="text-lg font-bold text-blue-900 dark:text-blue-100">
                      {formatCurrency(grossProfit)}
                    </span>
                  </div>

                  {/* Operating Profit */}
                  <div className="flex justify-between items-center py-3 px-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
                    <span className="text-lg font-semibold text-purple-900 dark:text-purple-100">OPERATING PROFIT</span>
                    <span className="text-lg font-bold text-purple-900 dark:text-purple-100">
                      {formatCurrency(operatingProfit)}
                    </span>
                  </div>

                  {/* Net Profit */}
                  <div className="flex justify-between items-center py-3 px-4 bg-green-100 dark:bg-green-900/30 rounded-lg border-l-4 border-green-600">
                    <span className="text-xl font-bold text-green-900 dark:text-green-100">NET PROFIT</span>
                    <span className="text-xl font-bold text-green-900 dark:text-green-100">
                      {formatCurrency(netProfit)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Key Metrics */}
        {showReport && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Key Metrics
              </CardTitle>
              <CardDescription>
                Important financial ratios and performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    {grossProfitMargin.toFixed(1)}%
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300">Gross Profit Margin</div>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                    {operatingProfitMargin.toFixed(1)}%
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-300">Operating Profit Margin</div>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                    {netProfitMargin.toFixed(1)}%
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300">Net Profit Margin</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Export Options */}
        {showReport && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Export Options</CardTitle>
              <CardDescription>
                Export your profit & loss report in various formats
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                  <FileSpreadsheet className="h-6 w-6 text-green-600" />
                  <span>Export Excel</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                  <Download className="h-6 w-6 text-red-600" />
                  <span>Export PDF</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                  <Mail className="h-6 w-6 text-blue-600" />
                  <span>Email Report</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
