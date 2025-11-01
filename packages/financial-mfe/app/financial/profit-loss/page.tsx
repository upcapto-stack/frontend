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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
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

  
  const handleRefreshCwclassNameh4w4mr2GenerateReport = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                Generate Report clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-green-600 hover:bg-green-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2GenerateReport}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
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

  
  const handleDownloadclassNameh4w4mr2ExportExcel = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
            Export Excel clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
            Export Excel functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Buttonvariant="outline" onClick={handleDownloadclassNameh4w4mr2ExportExcel}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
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

  
  const handleFileTextclassNameh4w4mr2ExportPDF = () => {
    console.log('<FileText className="h-4 w-4 mr-2" />
            Export PDF clicked');
    // TODO: Implement <FileText className="h-4 w-4 mr-2" />
            Export PDF functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Buttonvariant="outline" onClick={handleFileTextclassNameh4w4mr2ExportPDF}>
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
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

  
  const handleDollarSignclassNameh4w4mr2GenerateReport = () => {
    console.log('<DollarSign className="h-4 w-4 mr-2" />
            Generate Report clicked');
    // TODO: Implement <DollarSign className="h-4 w-4 mr-2" />
            Generate Report functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={handleDollarSignclassNameh4w4mr2GenerateReport}>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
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

  
  const handleDownloadclassNameh4w4mr2ExportAnalysis = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Analysis clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Analysis functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button onClick={handleDownloadclassNameh4w4mr2ExportAnalysis}>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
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

  
  const handleDownloadclassNameh4w4mr2ExportReport = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Report functionality
  };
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
            <div className="flex gap-2 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(true)}>
                <Eye className="h-4 w-4 mr-2" />
                Analysis
              </Button>
              <Button variant="outline" onClick={() => setShowExport(true)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Parameters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-500" />
              Report Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR ₹</SelectItem>
                    <SelectItem value="USD">USD $</SelectItem>
                    <SelectItem value="EUR">EUR €</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="includeGST" 
                  checked={includeGST}
                  onCheckedChange={setIncludeGST}
                />
                <Label htmlFor="includeGST">Include GST</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* P&L Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {company}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                💰 PROFIT & LOSS STATEMENT FOR THE YEAR ENDED {new Date(endDate).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                }).toUpperCase()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* P&L Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            {/* Revenue Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                💰 REVENUE
              </h4>
              <div className="space-y-2">
                {plData.revenue.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Revenue</span>
                    <span className="font-mono">{formatCurrency(totalRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expenses Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                💸 EXPENSES
              </h4>
              <div className="space-y-2">
                {plData.expenses.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Expenses</span>
                    <span className="font-mono">{formatCurrency(totalExpenses)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>GROSS PROFIT</span>
                  <span className="font-mono">{formatCurrency(grossProfit)}</span>
                </div>
              </div>
            </div>

            {/* Other Income */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                💰 OTHER INCOME
              </h4>
              <div className="space-y-2">
                {plData.otherIncome.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Other Income</span>
                    <span className="font-mono">{formatCurrency(totalOtherIncome)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit Before Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>NET PROFIT BEFORE TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitBeforeTax)}</span>
                </div>
              </div>
            </div>

            {/* Tax Expense */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="h-5 w-5 text-orange-600" />
                💰 TAX EXPENSE
              </h4>
              <div className="space-y-2">
                {plData.taxExpense.map((item, index) => {
                  const Icon = getAccountIcon(item.name)
                  return (
                    <div key={item.code} className="flex justify-between items-center py-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono text-sm">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Tax Expense</span>
                    <span className="font-mono">{formatCurrency(totalTaxExpense)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Profit After Tax */}
            <div className="mb-8">
              <div className="border-t-2 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-green-600">
                  <span>NET PROFIT AFTER TAX</span>
                  <span className="font-mono">{formatCurrency(netProfitAfterTax)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              Key Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {grossProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Gross Profit Margin</div>
                <div className="text-xs text-gray-500">(Gross Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {netProfitMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Net Profit Margin</div>
                <div className="text-xs text-gray-500">(Net Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {operatingMargin.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Operating Margin</div>
                <div className="text-xs text-gray-500">(Operating Profit / Revenue)</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {formatCurrency(netProfitAfterTax)}
                </div>
                <div className="text-sm text-gray-600">Net Profit</div>
                <div className="text-xs text-gray-500">(After Tax)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 items-center">
              <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button>
            <DollarSign className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Analysis Dialog */}
        <Dialog open={showAnalysis} onOpenChange={setShowAnalysis}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-green-600" />
                P&L Analysis & Insights
              </DialogTitle>
              <DialogDescription>
                Detailed analysis of profit & loss statement with key insights and recommendations
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="performance">Performance Summary</TabsTrigger>
                <TabsTrigger value="insights">Key Insights</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="performance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-green-600">
                          {formatCurrency(totalRevenue)}
                        </div>
                        <div className="text-sm text-gray-600">Total Revenue</div>
                      </div>
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-semibold text-red-600">
                          {formatCurrency(totalExpenses)}
                        </div>
                        <div className="text-sm text-gray-600">Total Expenses</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Net Profit:</span>
                        <span className="font-semibold text-green-600">
                          {formatCurrency(netProfitAfterTax)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Gross Profit Margin:</span>
                        <span className="font-semibold text-blue-600">
                          {grossProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Profit Margin:</span>
                        <span className="font-semibold text-purple-600">
                          {netProfitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="insights" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Strong Performance</div>
                          <div className="text-sm text-gray-600">High gross profit margin ({grossProfitMargin.toFixed(1)}%) indicates good cost control</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Efficient Operations</div>
                          <div className="text-sm text-gray-600">Strong net profit margin ({netProfitMargin.toFixed(1)}%) shows efficient operations</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Healthy Revenue Growth</div>
                          <div className="text-sm text-gray-600">Revenue growth demonstrates business expansion</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recommendations" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Growth Opportunities</div>
                          <div className="text-sm text-gray-600">Focus on expanding service revenue and explore new revenue streams</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Cost Optimization</div>
                          <div className="text-sm text-gray-600">Review administrative expenses for potential savings</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <div className="font-medium">Performance Improvement</div>
                          <div className="text-sm text-gray-600">Maintain current gross profit margin levels and focus on operational efficiency</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowAnalysis(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Export Dialog */}
        <Dialog open={showExport} onOpenChange={setShowExport}>
          <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-green-600" />
                Export Profit & Loss Statement
              </DialogTitle>
              <DialogDescription>
                Choose export format and options for your P&L report
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="exportFormat">Export Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                    <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="json">JSON (.json)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeMetrics" defaultChecked />
                    <Label htmlFor="includeMetrics">Include Key Metrics</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeAnalysis" defaultChecked />
                    <Label htmlFor="includeAnalysis">Include Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="includeNotes" />
                    <Label htmlFor="includeNotes">Include Notes</Label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 items-center">
              <Button variant="outline" onClick={() => setShowExport(false)}>
                Cancel
              </Button>
              <Button onClick={handleDownloadclassNameh4w4mr2ExportReport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}