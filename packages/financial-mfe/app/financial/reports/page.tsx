'use client'

import { useState } from 'react'
import { 
  FileText, 
  BarChart3, 
  PieChart,
  TrendingUp,
  Download,
  Calendar,
  Filter,
  Eye,
  DollarSign,
  Calculator,
  Target
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function FinancialReports() {
  const [selectedReport, setSelectedReport] = useState('')
  const [reportFilters, setReportFilters] = useState({
    dateRange: '',
    startDate: '',
    endDate: '',
    period: 'Monthly',
    currency: 'INR',
    format: 'PDF'
  })

  const reportTypes = [
    {
      id: 'profit-loss',
      title: 'Profit & Loss',
      description: 'Income statement showing revenue and expenses',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'balance-sheet',
      title: 'Balance Sheet',
      description: 'Assets, liabilities, and equity statement',
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'cash-flow',
      title: 'Cash Flow',
      description: 'Cash inflows and outflows statement',
      icon: PieChart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'trial-balance',
      title: 'Trial Balance',
      description: 'Summary of all account balances',
      icon: Calculator,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'income-statement',
      title: 'Income Statement',
      description: 'Detailed revenue and expense breakdown',
      icon: FileText,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'expense-report',
      title: 'Expense Report',
      description: 'Detailed expense analysis by category',
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 'tax-report',
      title: 'Tax Report',
      description: 'Tax calculations and payments summary',
      icon: DollarSign,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      id: 'custom-report',
      title: 'Custom Report',
      description: 'Create a custom financial report',
      icon: FileText,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  const profitLossData = {
    revenue: {
      salesRevenue: '₹15,200,000',
      serviceRevenue: '₹2,500,000',
      otherIncome: '₹300,000',
      totalRevenue: '₹18,000,000'
    },
    expenses: {
      costOfGoodsSold: '₹8,500,000',
      operatingExpenses: '₹3,200,000',
      administrativeExpenses: '₹1,800,000',
      totalExpenses: '₹13,500,000'
    },
    netProfit: '₹4,500,000'
  }

  const generateReport = () => {
    console.log('Generating report:', selectedReport, reportFilters)
    // Report generation logic would go here
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-600" />
                Financial Reports
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Generate comprehensive financial reports and statements
              </p>
            </div>
          </div>
        </div>

        {/* Report Types */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Report Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportTypes.map((report) => (
              <Card 
                key={report.id} 
                className={`${report.bgColor} hover:shadow-lg transition-all duration-200 cursor-pointer ${
                  selectedReport === report.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedReport(report.id)}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {report.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${report.bgColor}`}>
                    <report.icon className={`h-5 w-5 ${report.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {report.description}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    Generate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Report Filters */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Report Filters</h2>
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-blue-600" />
                Report Configuration
              </CardTitle>
              <CardDescription>
                Configure report parameters and filters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date Range
                  </label>
                  <select
                    value={reportFilters.dateRange}
                    onChange={(e) => setReportFilters({...reportFilters, dateRange: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="">Select date range</option>
                    <option value="last-month">Last Month</option>
                    <option value="last-quarter">Last Quarter</option>
                    <option value="last-year">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    From Date
                  </label>
                  <input
                    type="date"
                    value={reportFilters.startDate}
                    onChange={(e) => setReportFilters({...reportFilters, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    To Date
                  </label>
                  <input
                    type="date"
                    value={reportFilters.endDate}
                    onChange={(e) => setReportFilters({...reportFilters, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Period
                  </label>
                  <select
                    value={reportFilters.period}
                    onChange={(e) => setReportFilters({...reportFilters, period: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Currency
                  </label>
                  <select
                    value={reportFilters.currency}
                    onChange={(e) => setReportFilters({...reportFilters, currency: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Format
                  </label>
                  <select
                    value={reportFilters.format}
                    onChange={(e) => setReportFilters({...reportFilters, format: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="PDF">PDF</option>
                    <option value="Excel">Excel</option>
                    <option value="CSV">CSV</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button onClick={generateReport} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profit & Loss Statement */}
        {selectedReport === 'profit-loss' && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Profit & Loss Statement</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Income Statement
                </CardTitle>
                <CardDescription>
                  Revenue and expense breakdown for the selected period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Revenue Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">REVENUE</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Sales Revenue:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.revenue.salesRevenue}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Service Revenue:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.revenue.serviceRevenue}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Other Income:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.revenue.otherIncome}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600">
                        <span className="font-semibold text-gray-900 dark:text-white">Total Revenue:</span>
                        <span className="font-bold text-lg text-gray-900 dark:text-white">{profitLossData.revenue.totalRevenue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Expenses Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">EXPENSES</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Cost of Goods Sold:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.expenses.costOfGoodsSold}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Operating Expenses:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.expenses.operatingExpenses}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">Administrative Expenses:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">{profitLossData.expenses.administrativeExpenses}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b-2 border-gray-300 dark:border-gray-600">
                        <span className="font-semibold text-gray-900 dark:text-white">Total Expenses:</span>
                        <span className="font-bold text-lg text-gray-900 dark:text-white">{profitLossData.expenses.totalExpenses}</span>
                      </div>
                    </div>
                  </div>

                  {/* Net Profit */}
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">NET PROFIT:</span>
                      <span className="text-2xl font-bold text-green-600">{profitLossData.netProfit}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}