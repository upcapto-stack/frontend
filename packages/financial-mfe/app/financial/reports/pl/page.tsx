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

export default function ProfitLossReport() {
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  })

  const revenue = [
    { item: 'Sales Revenue', amount: '₹15,000,000' },
    { item: 'Service Revenue', amount: '₹3,200,000' },
    { item: 'Other Income', amount: '₹500,000' }
  ]

  const costOfGoodsSold = [
    { item: 'Direct Materials', amount: '₹6,000,000' },
    { item: 'Direct Labor', amount: '₹2,500,000' },
    { item: 'Manufacturing Overhead', amount: '₹1,500,000' }
  ]

  const operatingExpenses = [
    { item: 'Salaries and Wages', amount: '₹2,800,000' },
    { item: 'Rent and Utilities', amount: '₹600,000' },
    { item: 'Marketing and Advertising', amount: '₹400,000' },
    { item: 'Professional Services', amount: '₹300,000' },
    { item: 'Insurance', amount: '₹200,000' },
    { item: 'Depreciation', amount: '₹400,000' },
    { item: 'Other Operating Expenses', amount: '₹300,000' }
  ]

  const otherExpenses = [
    { item: 'Interest Expense', amount: '₹150,000' },
    { item: 'Tax Expense', amount: '₹450,000' }
  ]

  const totalRevenue = '₹18,700,000'
  const totalCostOfGoodsSold = '₹10,000,000'
  const grossProfit = '₹8,700,000'
  const totalOperatingExpenses = '₹5,000,000'
  const operatingIncome = '₹3,700,000'
  const totalOtherExpenses = '₹600,000'
  const netIncome = '₹3,100,000'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <FileText className="h-8 w-8 text-emerald-600" />
                Profit & Loss Statement
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Statement of profit and loss showing revenue, expenses, and net income
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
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

        {/* P&L Statement */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-gray-500" />
                Profit & Loss Statement
              </CardTitle>
              <CardDescription>
                For the year ended December 31, 2024
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Revenue Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">REVENUE</h3>
                  <div className="space-y-2">
                    {revenue.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Total Revenue</span>
                      <span className="text-green-600">{totalRevenue}</span>
                    </div>
                  </div>
                </div>

                {/* Cost of Goods Sold */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">COST OF GOODS SOLD</h3>
                  <div className="space-y-2">
                    {costOfGoodsSold.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Total Cost of Goods Sold</span>
                      <span className="text-red-600">{totalCostOfGoodsSold}</span>
                    </div>
                  </div>
                </div>

                {/* Gross Profit */}
                <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-xl">
                  <span className="text-gray-900 dark:text-white">GROSS PROFIT</span>
                  <span className="text-blue-600">{grossProfit}</span>
                </div>

                {/* Operating Expenses */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">OPERATING EXPENSES</h3>
                  <div className="space-y-2">
                    {operatingExpenses.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Total Operating Expenses</span>
                      <span className="text-red-600">{totalOperatingExpenses}</span>
                    </div>
                  </div>
                </div>

                {/* Operating Income */}
                <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-xl">
                  <span className="text-gray-900 dark:text-white">OPERATING INCOME</span>
                  <span className="text-blue-600">{operatingIncome}</span>
                </div>

                {/* Other Expenses */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">OTHER EXPENSES</h3>
                  <div className="space-y-2">
                    {otherExpenses.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300 ml-4">{item.item}</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{item.amount}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-lg">
                      <span className="text-gray-900 dark:text-white">Total Other Expenses</span>
                      <span className="text-red-600">{totalOtherExpenses}</span>
                    </div>
                  </div>
                </div>

                {/* Net Income */}
                <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600 font-bold text-2xl bg-gray-50 dark:bg-gray-800 px-4 py-3 rounded-lg">
                  <span className="text-gray-900 dark:text-white">NET INCOME</span>
                  <span className="text-green-600">{netIncome}</span>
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
                Total Revenue
              </CardTitle>
              <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
                <ArrowUpRight className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalRevenue}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">All income sources</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Gross Profit
              </CardTitle>
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{grossProfit}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Revenue - COGS</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Operating Income
              </CardTitle>
              <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                <BarChart3 className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{operatingIncome}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Before other expenses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Net Income
              </CardTitle>
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                <DollarSign className="h-5 w-5 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">{netIncome}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Final profit</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
