'use client'

import { useState } from 'react'
import { 
  DollarSign, 
  Download, 
  FileText, 
  RefreshCw, 
  Calendar,
  Building,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Settings,
  Filter,
  Search,
  IndianRupee,
  Calculator,
  PieChart,
  Target,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  BookOpen,
  FileSpreadsheet,
  Mail,
  Hash,
  Percent,
  Building2,
  Car,
  Laptop,
  Briefcase,
  Users,
  ShoppingCart,
  Wrench,
  Truck,
  CreditCard,
  PiggyBank,
  Landmark,
  Coins,
  Package,
  Receipt,
  BarChart3,
  LineChart,
  Activity,
  Zap,
  Award,
  Star
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export default function ProfitLoss() {
  const [startDate, setStartDate] = useState('2023-04-01')
  const [endDate, setEndDate] = useState('2024-03-31')
  const [company, setCompany] = useState('ABC Manufacturing Ltd.')
  const [currency, setCurrency] = useState('INR')
  const [format, setFormat] = useState('standard')
  const [includeGST, setIncludeGST] = useState(true)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [showExport, setShowExport] = useState(false)

  // P&L Data
  const plData = {
    revenue: [
      { code: '4001', name: 'Sales Revenue', amount: 23456789.00 },
      { code: '4002', name: 'Service Revenue', amount: 8901234.00 },
      { code: '4003', name: 'Other Income', amount: 2209867.00 }
    ],
    expenses: [
      { code: '5001', name: 'Cost of Goods Sold', amount: 12345678.00 },
      { code: '5002', name: 'Operating Expenses', amount: 6789012.00 },
      { code: '5003', name: 'Administrative Expenses', amount: 3210988.00 },
      { code: '5004', name: 'Selling & Marketing', amount: 1567890.00 },
      { code: '5005', name: 'Depreciation', amount: 567890.00 }
    ],
    otherIncome: [
      { code: '6001', name: 'Interest Income', amount: 234567.00 },
      { code: '6002', name: 'Dividend Income', amount: 123456.00 }
    ],
    taxExpense: [
      { code: '7001', name: 'Income Tax', amount: 6774070.00 }
    ]
  }

  // Calculate totals
  const totalRevenue = plData.revenue.reduce((sum, item) => sum + item.amount, 0)
  const totalExpenses = plData.expenses.reduce((sum, item) => sum + item.amount, 0)
  const grossProfit = totalRevenue - plData.expenses.find(e => e.code === '5001')?.amount || 0
  const totalOtherIncome = plData.otherIncome.reduce((sum, item) => sum + item.amount, 0)
  const netProfitBeforeTax = grossProfit + totalOtherIncome - (totalExpenses - plData.expenses.find(e => e.code === '5001')?.amount || 0)
  const totalTaxExpense = plData.taxExpense.reduce((sum, item) => sum + item.amount, 0)
  const netProfitAfterTax = netProfitBeforeTax - totalTaxExpense

  // Key metrics
  const grossProfitMargin = (grossProfit / totalRevenue) * 100
  const netProfitMargin = (netProfitAfterTax / totalRevenue) * 100
  const operatingMargin = ((grossProfit - (totalExpenses - plData.expenses.find(e => e.code === '5001')?.amount || 0)) / totalRevenue) * 100

  // Helper functions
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

  const getAccountIcon = (name: string) => {
    if (name.includes('Sales')) return ShoppingCart
    if (name.includes('Service')) return Wrench
    if (name.includes('Income')) return TrendingUp
    if (name.includes('Cost')) return Calculator
    if (name.includes('Operating')) return Briefcase
    if (name.includes('Administrative')) return Building2
    if (name.includes('Marketing')) return Target
    if (name.includes('Depreciation')) return TrendingDown
    if (name.includes('Interest')) return PiggyBank
    if (name.includes('Dividend')) return Coins
    if (name.includes('Tax')) return Percent
    return FileText
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-green-600" />
                Profit & Loss Statement
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Chart of Accounts &gt; 💰 Profit &amp; Loss
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR (₹)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger id="format">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeGST"
                  checked={includeGST}
                  onCheckedChange={(checked) => setIncludeGST(checked as boolean)}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(totalRevenue)}
              </div>
              <p className="text-xs text-gray-500 mt-1">Gross Revenue</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Gross Profit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(grossProfit)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Margin: {grossProfitMargin.toFixed(2)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Net Profit (Before Tax)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {formatCurrency(netProfitBeforeTax)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Operating Margin: {operatingMargin.toFixed(2)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Net Profit (After Tax)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">
                {formatCurrency(netProfitAfterTax)}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Net Margin: {netProfitMargin.toFixed(2)}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* P&L Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">Code: {item.code}</p>
                        </div>
                      </div>
                      <p className="font-bold text-green-600">
                        {formatCurrencyDetailed(item.amount)}
                      </p>
                    </div>
                  )
                })}
                <div className="flex items-center justify-between pt-3 border-t-2 border-green-600">
                  <p className="font-bold">Total Revenue</p>
                  <p className="font-bold text-green-600">
                    {formatCurrencyDetailed(totalRevenue)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expenses Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-red-600" />
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">Code: {item.code}</p>
                        </div>
                      </div>
                      <p className="font-bold text-red-600">
                        {formatCurrencyDetailed(item.amount)}
                      </p>
                    </div>
                  )
                })}
                <div className="flex items-center justify-between pt-3 border-t-2 border-red-600">
                  <p className="font-bold">Total Expenses</p>
                  <p className="font-bold text-red-600">
                    {formatCurrencyDetailed(totalExpenses)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Other Income Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PiggyBank className="h-5 w-5 text-blue-600" />
                Other Income
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">Code: {item.code}</p>
                        </div>
                      </div>
                      <p className="font-bold text-blue-600">
                        {formatCurrencyDetailed(item.amount)}
                      </p>
                    </div>
                  )
                })}
                <div className="flex items-center justify-between pt-3 border-t-2 border-blue-600">
                  <p className="font-bold">Total Other Income</p>
                  <p className="font-bold text-blue-600">
                    {formatCurrencyDetailed(totalOtherIncome)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tax Expense Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                Tax Expense
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-orange-600" />
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">Code: {item.code}</p>
                        </div>
                      </div>
                      <p className="font-bold text-orange-600">
                        {formatCurrencyDetailed(item.amount)}
                      </p>
                    </div>
                  )
                })}
                <div className="flex items-center justify-between pt-3 border-t-2 border-orange-600">
                  <p className="font-bold">Total Tax Expense</p>
                  <p className="font-bold text-orange-600">
                    {formatCurrencyDetailed(totalTaxExpense)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Card */}
        <Card className="mt-6 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-600" />
              Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Gross Profit</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrencyDetailed(grossProfit)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Gross Margin: {grossProfitMargin.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Operating Profit</p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrencyDetailed(netProfitBeforeTax)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Operating Margin: {operatingMargin.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Net Profit After Tax</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {formatCurrencyDetailed(netProfitAfterTax)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Net Margin: {netProfitMargin.toFixed(2)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}