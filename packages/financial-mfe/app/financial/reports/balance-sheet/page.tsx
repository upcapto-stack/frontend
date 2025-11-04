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
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Balance Sheet</CardTitle>
            <CardDescription>As of {asOfDate}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-blue-600">Assets</h3>
                <div className="space-y-2">
                  <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <p className="font-bold">Current Assets: {formatCurrency(currentAssetsTotal)}</p>
                    <p className="font-bold">Fixed Assets: {formatCurrency(fixedAssetsTotal)}</p>
                    <p className="font-bold">Investments: {formatCurrency(investmentsTotal)}</p>
                  </div>
                  <div className="flex justify-between p-2 border-t-2 border-blue-600 mt-2">
                    <span className="font-bold">Total Assets</span>
                    <span className="font-bold text-blue-600">{formatCurrency(totalAssets)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-600">Liabilities & Equity</h3>
                <div className="space-y-2">
                  <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <p className="font-bold">Total Liabilities: {formatCurrency(totalLiabilities)}</p>
                    <p className="font-bold">Total Equity: {formatCurrency(totalEquity)}</p>
                  </div>
                  <div className="flex justify-between p-2 border-t-2 border-red-600 mt-2">
                    <span className="font-bold">Total Liabilities & Equity</span>
                    <span className="font-bold text-red-600">{formatCurrency(totalLiabilitiesAndEquity)}</span>
                  </div>
                </div>
              </div>

              {isBalanced && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-green-600 font-bold">✓ Balance Sheet is Balanced</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}