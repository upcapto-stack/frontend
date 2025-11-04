'use client'

import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Banknote
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function CashFlowReport() {
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  })

  const operatingActivities = [
    { item: 'Net Income', amount: '₹2,700,000' },
    { item: 'Depreciation Expense', amount: '₹400,000' },
    { item: 'Accounts Receivable Increase', amount: '₹-200,000' },
    { item: 'Inventory Increase', amount: '₹-100,000' },
    { item: 'Accounts Payable Increase', amount: '₹300,000' },
    { item: 'Accrued Expenses Increase', amount: '₹50,000' }
  ]

  const investingActivities = [
    { item: 'Purchase of Equipment', amount: '₹-500,000' },
    { item: 'Sale of Equipment', amount: '₹100,000' },
    { item: 'Purchase of Investments', amount: '₹-200,000' },
    { item: 'Sale of Investments', amount: '₹150,000' }
  ]

  const financingActivities = [
    { item: 'Proceeds from Long-term Debt', amount: '₹1,000,000' },
    { item: 'Repayment of Long-term Debt', amount: '₹-300,000' },
    { item: 'Dividends Paid', amount: '₹-200,000' },
    { item: 'Share Capital Issued', amount: '₹500,000' }
  ]

  const netOperatingCashFlow = '₹3,150,000'
  const netInvestingCashFlow = '₹-450,000'
  const netFinancingCashFlow = '₹1,000,000'
  const netCashFlow = '₹3,700,000'
  const beginningCash = '₹800,000'
  const endingCash = '₹4,500,000'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <FileText className="h-8 w-8 text-green-600" />
                Cash Flow Statement
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Statement of cash flows showing cash inflows and outflows
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Cash Flow Statement</CardTitle>
            <CardDescription>
              Period: {dateRange.startDate || 'N/A'} to {dateRange.endDate || 'N/A'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-blue-600">Operating Activities</h3>
                <div className="space-y-2">
                  {operatingActivities.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-blue-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-blue-600 mt-2">
                    <span className="font-bold">Net Operating Cash Flow</span>
                    <span className="font-bold text-blue-600">{netOperatingCashFlow}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-600">Investing Activities</h3>
                <div className="space-y-2">
                  {investingActivities.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-green-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-green-600 mt-2">
                    <span className="font-bold">Net Investing Cash Flow</span>
                    <span className="font-bold text-green-600">{netInvestingCashFlow}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-purple-600">Financing Activities</h3>
                <div className="space-y-2">
                  {financingActivities.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-purple-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-purple-600 mt-2">
                    <span className="font-bold">Net Financing Cash Flow</span>
                    <span className="font-bold text-purple-600">{netFinancingCashFlow}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border-2 border-emerald-600">
                <span className="text-xl font-bold">Net Cash Flow</span>
                <span className="text-xl font-bold text-emerald-600">{netCashFlow}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}