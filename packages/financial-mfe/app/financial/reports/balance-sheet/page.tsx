'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  Download, 
  FileSpreadsheet, 
  Mail, 
  RefreshCw,
  Calendar,
  Building,
  Landmark,
  Car,
  Laptop,
  Coins,
  CreditCard,
  PiggyBank,
  Users,
  ShoppingCart,
  Calculator,
  Briefcase,
  Target,
  IndianRupee,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Settings
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function BalanceSheetReport() {
  const [asOfDate, setAsOfDate] = useState('2024-03-31')
  const [company, setCompany] = useState('ABC Enterprises Ltd.')
  const [currency, setCurrency] = useState('INR')
  const [showReport, setShowReport] = useState(true)

  // Balance Sheet Data
  const balanceSheetData = {
    assets: {
      currentAssets: [
        { code: '1001', name: 'Cash in Hand', balance: 1234567, icon: Landmark },
        { code: '1002', name: 'HDFC Bank', balance: 2345678, icon: Landmark },
        { code: '1003', name: 'SBI Bank', balance: 2222212, icon: Landmark },
        { code: '1010', name: 'Inventory', balance: 6789012, icon: Building },
        { code: '1020', name: 'Accounts Receivable', balance: 12345678, icon: CreditCard },
        { code: '1030', name: 'Prepaid Expenses', balance: 567890, icon: Calculator }
      ],
      fixedAssets: [
        { code: '1101', name: 'Buildings', balance: 4567890, icon: Building },
        { code: '1102', name: 'Vehicles', balance: 2345678, icon: Car },
        { code: '1103', name: 'Equipment', balance: 1987666, icon: Laptop },
        { code: '1104', name: 'Less: Accumulated Depreciation', balance: -1234567, icon: Calculator }
      ],
      investments: [
        { code: '1200', name: 'Long-term Investments', balance: 3320978, icon: Coins }
      ]
    },
    liabilities: {
      currentLiabilities: [
        { code: '2001', name: 'Accounts Payable', balance: 3456789, icon: CreditCard },
        { code: '2002', name: 'Short-term Loans', balance: 2345678, icon: PiggyBank },
        { code: '2003', name: 'Accrued Expenses', balance: 986545, icon: Calculator }
      ],
      longTermLiabilities: [
        { code: '2100', name: 'Long-term Loans', balance: 5556666, icon: PiggyBank },
        { code: '2101', name: 'Deferred Tax Liabilities', balance: 567890, icon: Calculator }
      ]
    },
    equity: [
      { code: '3001', name: 'Owner\'s Equity', balance: 100000000, icon: Users },
      { code: '3002', name: 'Retained Earnings', balance: 13578114, icon: PiggyBank }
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
  const currentAssetsTotal = balanceSheetData.assets.currentAssets.reduce((sum, item) => sum + item.balance, 0)
  const fixedAssetsTotal = balanceSheetData.assets.fixedAssets.reduce((sum, item) => sum + item.balance, 0)
  const investmentsTotal = balanceSheetData.assets.investments.reduce((sum, item) => sum + item.balance, 0)
  const totalAssets = currentAssetsTotal + fixedAssetsTotal + investmentsTotal

  const currentLiabilitiesTotal = balanceSheetData.liabilities.currentLiabilities.reduce((sum, item) => sum + item.balance, 0)
  const longTermLiabilitiesTotal = balanceSheetData.liabilities.longTermLiabilities.reduce((sum, item) => sum + item.balance, 0)
  const totalLiabilities = currentLiabilitiesTotal + longTermLiabilitiesTotal

  const totalEquity = balanceSheetData.equity.reduce((sum, item) => sum + item.balance, 0)
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity

  const isBalanced = totalAssets === totalLiabilitiesAndEquity

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Balance Sheet Report
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Reports &gt; 📈 Balance Sheet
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
              Configure your balance sheet report parameters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="asOfDate">As of Date</Label>
                <Input
                  id="asOfDate"
                  type="date"
                  value={asOfDate}
                  onChange={(e) => setAsOfDate(e.target.value)}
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
                <TrendingUp className="h-4 w-4 mr-2" />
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

        {/* Balance Sheet Report */}
        {showReport && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-gray-500" />
                BALANCE SHEET - {company}
              </CardTitle>
              <CardDescription>
                As of {new Date(asOfDate).toLocaleDateString('en-IN', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Assets Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Building className="h-5 w-5 text-blue-600" />
                    ASSETS
                  </h3>
                  
                  {/* Current Assets */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Current Assets</h4>
                    <div className="space-y-2">
                      {balanceSheetData.assets.currentAssets.map((asset, index) => {
                        const Icon = asset.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-blue-600" />
                              <span className="font-mono text-sm text-gray-600">{asset.code}</span>
                              <span className="text-gray-900 dark:text-white">{asset.name}</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(asset.balance)}
                            </span>
                          </div>
                        )
                      })}
                      <div className="flex justify-between items-center py-2 px-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                        <span className="font-semibold text-blue-900 dark:text-blue-100">Total Current Assets</span>
                        <span className="font-bold text-blue-900 dark:text-blue-100">
                          {formatCurrency(currentAssetsTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Fixed Assets */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Fixed Assets</h4>
                    <div className="space-y-2">
                      {balanceSheetData.assets.fixedAssets.map((asset, index) => {
                        const Icon = asset.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-blue-600" />
                              <span className="font-mono text-sm text-gray-600">{asset.code}</span>
                              <span className="text-gray-900 dark:text-white">{asset.name}</span>
                            </div>
                            <span className={`font-semibold ${asset.balance < 0 ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
                              {formatCurrency(asset.balance)}
                            </span>
                          </div>
                        )
                      })}
                      <div className="flex justify-between items-center py-2 px-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                        <span className="font-semibold text-blue-900 dark:text-blue-100">Net Fixed Assets</span>
                        <span className="font-bold text-blue-900 dark:text-blue-100">
                          {formatCurrency(fixedAssetsTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Investments */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Investments</h4>
                    <div className="space-y-2">
                      {balanceSheetData.assets.investments.map((asset, index) => {
                        const Icon = asset.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-blue-600" />
                              <span className="font-mono text-sm text-gray-600">{asset.code}</span>
                              <span className="text-gray-900 dark:text-white">{asset.name}</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(asset.balance)}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Total Assets */}
                  <div className="flex justify-between items-center py-3 px-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg border-l-4 border-blue-600">
                    <span className="text-xl font-bold text-blue-900 dark:text-blue-100">TOTAL ASSETS</span>
                    <span className="text-xl font-bold text-blue-900 dark:text-blue-100">
                      {formatCurrency(totalAssets)}
                    </span>
                  </div>
                </div>

                {/* Liabilities & Equity Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-red-600" />
                    LIABILITIES & EQUITY
                  </h3>
                  
                  {/* Current Liabilities */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Current Liabilities</h4>
                    <div className="space-y-2">
                      {balanceSheetData.liabilities.currentLiabilities.map((liability, index) => {
                        const Icon = liability.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-red-600" />
                              <span className="font-mono text-sm text-gray-600">{liability.code}</span>
                              <span className="text-gray-900 dark:text-white">{liability.name}</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(liability.balance)}
                            </span>
                          </div>
                        )
                      })}
                      <div className="flex justify-between items-center py-2 px-3 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-500">
                        <span className="font-semibold text-red-900 dark:text-red-100">Total Current Liabilities</span>
                        <span className="font-bold text-red-900 dark:text-red-100">
                          {formatCurrency(currentLiabilitiesTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Long-term Liabilities */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Long-term Liabilities</h4>
                    <div className="space-y-2">
                      {balanceSheetData.liabilities.longTermLiabilities.map((liability, index) => {
                        const Icon = liability.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-red-600" />
                              <span className="font-mono text-sm text-gray-600">{liability.code}</span>
                              <span className="text-gray-900 dark:text-white">{liability.name}</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(liability.balance)}
                            </span>
                          </div>
                        )
                      })}
                      <div className="flex justify-between items-center py-2 px-3 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-500">
                        <span className="font-semibold text-red-900 dark:text-red-100">Total Long-term Liabilities</span>
                        <span className="font-bold text-red-900 dark:text-red-100">
                          {formatCurrency(longTermLiabilitiesTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Equity */}
                  <div className="ml-4 mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Equity</h4>
                    <div className="space-y-2">
                      {balanceSheetData.equity.map((equity, index) => {
                        const Icon = equity.icon
                        return (
                          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-green-600" />
                              <span className="font-mono text-sm text-gray-600">{equity.code}</span>
                              <span className="text-gray-900 dark:text-white">{equity.name}</span>
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(equity.balance)}
                            </span>
                          </div>
                        )
                      })}
                      <div className="flex justify-between items-center py-2 px-3 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
                        <span className="font-semibold text-green-900 dark:text-green-100">Total Equity</span>
                        <span className="font-bold text-green-900 dark:text-green-100">
                          {formatCurrency(totalEquity)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Total Liabilities & Equity */}
                  <div className="flex justify-between items-center py-3 px-4 bg-green-100 dark:bg-green-900/30 rounded-lg border-l-4 border-green-600">
                    <span className="text-xl font-bold text-green-900 dark:text-green-100">TOTAL LIABILITIES & EQUITY</span>
                    <span className="text-xl font-bold text-green-900 dark:text-green-100">
                      {formatCurrency(totalLiabilitiesAndEquity)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Balance Status */}
        {showReport && (
          <Card className="mt-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isBalanced ? (
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-600" />
                  )}
                  <div>
                    <h3 className={`text-lg font-semibold ${isBalanced ? 'text-green-600' : 'text-red-600'}`}>
                      {isBalanced ? 'Balance Sheet is Balanced!' : 'Balance Sheet is NOT Balanced!'}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {isBalanced 
                        ? 'Total assets equal total liabilities and equity. Your balance sheet is in balance.'
                        : 'Total assets do not equal total liabilities and equity. Please review your entries.'
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Assets</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(totalAssets)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Liabilities & Equity</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(totalLiabilitiesAndEquity)}
                  </div>
                  {!isBalanced && (
                    <div className="text-sm text-red-600 mt-1">
                      Difference: {formatCurrency(Math.abs(totalAssets - totalLiabilitiesAndEquity))}
                    </div>
                  )}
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
                Export your balance sheet report in various formats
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