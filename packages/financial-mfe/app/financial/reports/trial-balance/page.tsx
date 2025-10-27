'use client'

import { useState } from 'react'
import { 
  BarChart3, 
  Download, 
  FileSpreadsheet, 
  Mail, 
  RefreshCw,
  Calendar,
  Filter,
  CheckCircle,
  AlertCircle,
  XCircle,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TrialBalanceReport() {
  const [asOfDate, setAsOfDate] = useState('2024-03-31')
  const [accountLevel, setAccountLevel] = useState('all')
  const [accountType, setAccountType] = useState('all')
  const [includeZeroBalances, setIncludeZeroBalances] = useState(false)
  const [showReport, setShowReport] = useState(true)

  // Trial Balance Data
  const trialBalanceData = [
    // Assets
    { code: '1001', name: 'Cash in Hand', type: 'ASSET', debit: 1234567, credit: 0 },
    { code: '1002', name: 'HDFC Bank', type: 'ASSET', debit: 2345678, credit: 0 },
    { code: '1003', name: 'SBI Bank', type: 'ASSET', debit: 2222212, credit: 0 },
    { code: '1010', name: 'Inventory', type: 'ASSET', debit: 6789012, credit: 0 },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', debit: 12345678, credit: 0 },
    { code: '1101', name: 'Buildings', type: 'ASSET', debit: 4567890, credit: 0 },
    { code: '1102', name: 'Vehicles', type: 'ASSET', debit: 2345678, credit: 0 },
    { code: '1103', name: 'Equipment', type: 'ASSET', debit: 1987666, credit: 0 },
    { code: '1200', name: 'Investments', type: 'ASSET', debit: 3320978, credit: 0 },
    
    // Liabilities
    { code: '2001', name: 'Accounts Payable', type: 'LIABILITY', debit: 0, credit: 3456789 },
    { code: '2002', name: 'Short-term Loans', type: 'LIABILITY', debit: 0, credit: 2345678 },
    { code: '2003', name: 'Accrued Expenses', type: 'LIABILITY', debit: 0, credit: 986545 },
    { code: '2100', name: 'Long-term Liabilities', type: 'LIABILITY', debit: 0, credit: 5556666 },
    
    // Equity
    { code: '3001', name: 'Owner\'s Equity', type: 'EQUITY', debit: 0, credit: 100000000 },
    { code: '3002', name: 'Retained Earnings', type: 'EQUITY', debit: 0, credit: 2222212 },
    
    // Revenue
    { code: '4001', name: 'Sales Revenue', type: 'REVENUE', debit: 0, credit: 23456789 },
    { code: '4002', name: 'Service Revenue', type: 'REVENUE', debit: 0, credit: 8901234 },
    { code: '4003', name: 'Other Income', type: 'REVENUE', debit: 0, credit: 2209867 },
    
    // Expenses
    { code: '5001', name: 'Operating Expenses', type: 'EXPENSE', debit: 12345678, credit: 0 },
    { code: '5002', name: 'Administrative', type: 'EXPENSE', debit: 6789012, credit: 0 },
    { code: '5003', name: 'Selling & Marketing', type: 'EXPENSE', debit: 3210988, credit: 0 }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET':
        return 'text-blue-600'
      case 'LIABILITY':
        return 'text-red-600'
      case 'EQUITY':
        return 'text-green-600'
      case 'REVENUE':
        return 'text-purple-600'
      case 'EXPENSE':
        return 'text-orange-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'ASSET':
        return TrendingUp
      case 'LIABILITY':
        return TrendingDown
      case 'EQUITY':
        return CheckCircle
      case 'REVENUE':
        return TrendingUp
      case 'EXPENSE':
        return TrendingDown
      default:
        return BarChart3
    }
  }

  const totalDebits = trialBalanceData.reduce((sum, item) => sum + item.debit, 0)
  const totalCredits = trialBalanceData.reduce((sum, item) => sum + item.credit, 0)
  const isBalanced = totalDebits === totalCredits

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-blue-600" />
                Trial Balance Report
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Financial Management &gt; 📋 Reports &gt; 📈 Trial Balance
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
              Configure your trial balance report parameters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <Label htmlFor="accountLevel">Account Level</Label>
                <Select value={accountLevel} onValueChange={setAccountLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="1">Level 1</SelectItem>
                    <SelectItem value="2">Level 2</SelectItem>
                    <SelectItem value="3">Level 3</SelectItem>
                    <SelectItem value="4">Level 4</SelectItem>
                    <SelectItem value="5">Level 5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="accountType">Account Type</Label>
                <Select value={accountType} onValueChange={setAccountType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="ASSET">Assets</SelectItem>
                    <SelectItem value="LIABILITY">Liabilities</SelectItem>
                    <SelectItem value="EQUITY">Equity</SelectItem>
                    <SelectItem value="REVENUE">Revenue</SelectItem>
                    <SelectItem value="EXPENSE">Expenses</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Checkbox 
                  id="includeZeroBalances" 
                  checked={includeZeroBalances}
                  onCheckedChange={(checked) => setIncludeZeroBalances(checked as boolean)}
                />
                <Label htmlFor="includeZeroBalances">Include Zero Balances</Label>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <Button onClick={() => setShowReport(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                <BarChart3 className="h-4 w-4 mr-2" />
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

        {/* Trial Balance Report */}
        {showReport && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Trial Balance Report - As of {new Date(asOfDate).toLocaleDateString('en-IN')}
              </CardTitle>
              <CardDescription>
                Complete trial balance showing all account balances
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Account Code</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Account Name</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Debit Balance</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Credit Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trialBalanceData.map((account, index) => {
                      const TypeIcon = getTypeIcon(account.type)
                      return (
                        <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 text-gray-900 dark:text-white font-mono">
                            {account.code}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <TypeIcon className={`h-4 w-4 ${getTypeColor(account.type)}`} />
                              <span className="text-gray-900 dark:text-white">{account.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right text-gray-900 dark:text-white font-semibold">
                            {account.debit > 0 ? formatCurrency(account.debit) : '-'}
                          </td>
                          <td className="py-3 px-4 text-right text-gray-900 dark:text-white font-semibold">
                            {account.credit > 0 ? formatCurrency(account.credit) : '-'}
                          </td>
                        </tr>
                      )
                    })}
                    <tr className="border-t-2 border-gray-300 dark:border-gray-600 font-bold">
                      <td className="py-3 px-4 text-gray-900 dark:text-white" colSpan={2}>
                        TOTAL
                      </td>
                      <td className="py-3 px-4 text-right text-gray-900 dark:text-white">
                        {formatCurrency(totalDebits)}
                      </td>
                      <td className="py-3 px-4 text-right text-gray-900 dark:text-white">
                        {formatCurrency(totalCredits)}
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                      {isBalanced ? 'Trial Balance is Balanced!' : 'Trial Balance is NOT Balanced!'}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {isBalanced 
                        ? 'Total debits equal total credits. Your books are in balance.'
                        : 'Total debits do not equal total credits. Please review your entries.'
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Debits</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(totalDebits)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Credits</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(totalCredits)}
                  </div>
                  {!isBalanced && (
                    <div className="text-sm text-red-600 mt-1">
                      Difference: {formatCurrency(Math.abs(totalDebits - totalCredits))}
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
                Export your trial balance report in various formats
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