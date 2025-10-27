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
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.startDate}
                    onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.endDate}
                    onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="flex items-end">
                  <Button className="w-full">
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cash Flow Statement */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-gray-500" />
                Statement of Cash Flows
              </CardTitle>
              <CardDescription>
                For the year ended December 31, 2024
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Operating Activities */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">CASH FLOWS FROM OPERATING ACTIVITIES</h3>
                  <div className="space-y-2">
                    {operatingActivities.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Net Cash from Operating Activities</span>
                      <span className="text-green-600">{netOperatingCashFlow}</span>
                    </div>
                  </div>
                </div>

                {/* Investing Activities */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">CASH FLOWS FROM INVESTING ACTIVITIES</h3>
                  <div className="space-y-2">
                    {investingActivities.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Net Cash from Investing Activities</span>
                      <span className="text-red-600">{netInvestingCashFlow}</span>
                    </div>
                  </div>
                </div>

                {/* Financing Activities */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">CASH FLOWS FROM FINANCING ACTIVITIES</h3>
                  <div className="space-y-2">
                    {financingActivities.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Net Cash from Financing Activities</span>
                      <span className="text-blue-600">{netFinancingCashFlow}</span>
                    </div>
                  </div>
                </div>

                {/* Net Cash Flow */}
                <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-xl">
                  <span className="text-gray-900 dark:text-white">Net Increase in Cash</span>
                  <span className="text-gray-900 dark:text-white">{netCashFlow}</span>
                </div>

                {/* Beginning and Ending Cash */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                    <span className="text-gray-700 dark:text-gray-300">Cash at Beginning of Period</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{beginningCash}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-xl bg-gray-50 dark:bg-gray-800 px-4 py-3 rounded-lg">
                    <span className="text-gray-900 dark:text-white">Cash at End of Period</span>
                    <span className="text-gray-900 dark:text-white">{endingCash}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Operating Cash Flow
              </CardTitle>
              <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
                <ArrowUpRight className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{netOperatingCashFlow}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">From operations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Investing Cash Flow
              </CardTitle>
              <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                <ArrowDownRight className="h-5 w-5 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{netInvestingCashFlow}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">From investments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Financing Cash Flow
              </CardTitle>
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <CreditCard className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{netFinancingCashFlow}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">From financing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Net Cash Flow
              </CardTitle>
              <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{netCashFlow}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Total change</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
