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
          </div>
        </div>

        {/* Report Content */}
        <Card>
          <CardHeader>
            <CardTitle>Profit & Loss Report</CardTitle>
            <CardDescription>
              Financial period: {dateRange.startDate || 'N/A'} to {dateRange.endDate || 'N/A'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Revenue Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-600">Revenue</h3>
                <div className="space-y-2">
                  {revenue.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-green-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-green-600 mt-2">
                    <span className="font-bold">Total Revenue</span>
                    <span className="font-bold text-green-600">{totalRevenue}</span>
                  </div>
                </div>
              </div>

              {/* Cost of Goods Sold */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-600">Cost of Goods Sold</h3>
                <div className="space-y-2">
                  {costOfGoodsSold.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-red-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-red-600 mt-2">
                    <span className="font-bold">Total COGS</span>
                    <span className="font-bold text-red-600">{totalCostOfGoodsSold}</span>
                  </div>
                </div>
              </div>

              {/* Gross Profit */}
              <div className="flex justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-lg font-bold">Gross Profit</span>
                <span className="text-lg font-bold text-blue-600">{grossProfit}</span>
              </div>

              {/* Operating Expenses */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-orange-600">Operating Expenses</h3>
                <div className="space-y-2">
                  {operatingExpenses.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-orange-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-orange-600 mt-2">
                    <span className="font-bold">Total Operating Expenses</span>
                    <span className="font-bold text-orange-600">{totalOperatingExpenses}</span>
                  </div>
                </div>
              </div>

              {/* Operating Income */}
              <div className="flex justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <span className="text-lg font-bold">Operating Income</span>
                <span className="text-lg font-bold text-purple-600">{operatingIncome}</span>
              </div>

              {/* Other Expenses */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-red-600">Other Expenses</h3>
                <div className="space-y-2">
                  {otherExpenses.map((item, index) => (
                    <div key={index} className="flex justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span>{item.item}</span>
                      <span className="font-semibold text-red-600">{item.amount}</span>
                    </div>
                  ))}
                  <div className="flex justify-between p-2 border-t-2 border-red-600 mt-2">
                    <span className="font-bold">Total Other Expenses</span>
                    <span className="font-bold text-red-600">{totalOtherExpenses}</span>
                  </div>
                </div>
              </div>

              {/* Net Income */}
              <div className="flex justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border-2 border-emerald-600">
                <span className="text-xl font-bold">Net Income</span>
                <span className="text-xl font-bold text-emerald-600">{netIncome}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}