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
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Trial Balance</CardTitle>
            <CardDescription>As of {asOfDate}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Account Code</th>
                      <th className="text-left p-2">Account Name</th>
                      <th className="text-right p-2">Debit</th>
                      <th className="text-right p-2">Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trialBalanceData.map((item, index) => {
                      const Icon = getTypeIcon(item.type)
                      return (
                        <tr key={index} className="border-b">
                          <td className="p-2">{item.code}</td>
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <Icon className={`h-4 w-4 ${getTypeColor(item.type)}`} />
                              <span>{item.name}</span>
                            </div>
                          </td>
                          <td className={`p-2 text-right ${getTypeColor(item.type)}`}>
                            {item.debit > 0 ? formatCurrency(item.debit) : '-'}
                          </td>
                          <td className={`p-2 text-right ${getTypeColor(item.type)}`}>
                            {item.credit > 0 ? formatCurrency(item.credit) : '-'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 font-bold">
                      <td colSpan={2} className="p-2">Total</td>
                      <td className="p-2 text-right text-blue-600">{formatCurrency(totalDebits)}</td>
                      <td className="p-2 text-right text-red-600">{formatCurrency(totalCredits)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {isBalanced && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg mt-4">
                  <p className="text-green-600 font-bold">✓ Trial Balance is Balanced</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}