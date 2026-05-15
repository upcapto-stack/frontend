'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Download, 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ArrowRightLeft,
  CheckCircle,
  AlertTriangle,
  Eye
} from 'lucide-react'

export default function PayrollComparePage() {
  const [period1Month, setPeriod1Month] = useState('January')
  const [period1Year, setPeriod1Year] = useState('2024')
  const [period2Month, setPeriod2Month] = useState('December')
  const [period2Year, setPeriod2Year] = useState('2023')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const calculatePercentageChange = (current: number, previous: number) => {
    if (previous === 0) return 0
    return ((current - previous) / previous) * 100
  }

  // Sample data for Period 1 (Current)
  const period1Data = {
    totalCost: 4520000,
    employeeCount: 245,
    avgSalary: 85000,
    grossSalary: 3750000,
    employerContributions: 770000,
    incentives: 245000,
    deductions: 85000,
    compliance: { epf: 100, esic: 45, pt: 100, tds: 85 },
    performance: { excellent: 12, good: 18, average: 10, belowAverage: 3, poor: 2 }
  }

  // Sample data for Period 2 (Previous)
  const period2Data = {
    totalCost: 4200000,
    employeeCount: 240,
    avgSalary: 82000,
    grossSalary: 3500000,
    employerContributions: 700000,
    incentives: 220000,
    deductions: 80000,
    compliance: { epf: 100, esic: 42, pt: 100, tds: 82 },
    performance: { excellent: 10, good: 16, average: 12, belowAverage: 4, poor: 2 }
  }

  // Calculate changes
  const changes = {
    totalCost: calculatePercentageChange(period1Data.totalCost, period2Data.totalCost),
    employeeCount: calculatePercentageChange(period1Data.employeeCount, period2Data.employeeCount),
    avgSalary: calculatePercentageChange(period1Data.avgSalary, period2Data.avgSalary),
    grossSalary: calculatePercentageChange(period1Data.grossSalary, period2Data.grossSalary),
    employerContributions: calculatePercentageChange(period1Data.employerContributions, period2Data.employerContributions),
    incentives: calculatePercentageChange(period1Data.incentives, period2Data.incentives),
    deductions: calculatePercentageChange(period1Data.deductions, period2Data.deductions)
  }

  const getChangeColor = (value: number) => {
    if (value > 0) return 'text-green-600 dark:text-green-400'
    if (value < 0) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getChangeIcon = (value: number) => {
    if (value > 0) return <TrendingUp className="h-4 w-4" />
    if (value < 0) return <TrendingDown className="h-4 w-4" />
    return null
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link href="/payroll/analytics">
                  <Button variant="ghost" size="sm" className="p-2">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Compare Periods
                </h1>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Compare payroll metrics across different periods
              </p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/analytics/compare/export">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Export Report</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Period Selection */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-blue-600" />
              Select Periods to Compare
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Period 1 */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-blue-600 text-white">Period 1</Badge>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">(Current Period)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Month:</label>
                    <Select value={period1Month} onValueChange={setPeriod1Month}>
                      <SelectTrigger className="w-[140px] border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m) => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Year:</label>
                    <Select value={period1Year} onValueChange={setPeriod1Year}>
                      <SelectTrigger className="w-[100px] border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['2024', '2023', '2022', '2021'].map((y) => (
                          <SelectItem key={y} value={y}>{y}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Period 2 */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-gray-600 text-white">Period 2</Badge>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">(Previous Period)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Month:</label>
                    <Select value={period2Month} onValueChange={setPeriod2Month}>
                      <SelectTrigger className="w-[140px] border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m) => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Year:</label>
                    <Select value={period2Year} onValueChange={setPeriod2Year}>
                      <SelectTrigger className="w-[100px] border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['2024', '2023', '2022', '2021'].map((y) => (
                          <SelectItem key={y} value={y}>{y}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Comparison */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Key Metrics Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Cost */}
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Payroll Cost</div>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(period1Data.totalCost)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      vs {formatCurrency(period2Data.totalCost)}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getChangeColor(changes.totalCost)}`}>
                    {getChangeIcon(changes.totalCost)}
                    <span className="text-sm font-semibold">
                      {changes.totalCost > 0 ? '+' : ''}{changes.totalCost.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Employee Count */}
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Employee Count</div>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {period1Data.employeeCount}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      vs {period2Data.employeeCount}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getChangeColor(changes.employeeCount)}`}>
                    {getChangeIcon(changes.employeeCount)}
                    <span className="text-sm font-semibold">
                      {changes.employeeCount > 0 ? '+' : ''}{changes.employeeCount.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Average Salary */}
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Average Salary</div>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(period1Data.avgSalary)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      vs {formatCurrency(period2Data.avgSalary)}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getChangeColor(changes.avgSalary)}`}>
                    {getChangeIcon(changes.avgSalary)}
                    <span className="text-sm font-semibold">
                      {changes.avgSalary > 0 ? '+' : ''}{changes.avgSalary.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Incentives */}
              <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Incentives</div>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {formatCurrency(period1Data.incentives)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      vs {formatCurrency(period2Data.incentives)}
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${getChangeColor(changes.incentives)}`}>
                    {getChangeIcon(changes.incentives)}
                    <span className="text-sm font-semibold">
                      {changes.incentives > 0 ? '+' : ''}{changes.incentives.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Cost Breakdown Comparison */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                Cost Breakdown Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Gross Salary</span>
                    <div className={`flex items-center gap-1 ${getChangeColor(changes.grossSalary)}`}>
                      {getChangeIcon(changes.grossSalary)}
                      <span className="text-xs font-semibold">
                        {changes.grossSalary > 0 ? '+' : ''}{changes.grossSalary.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 1: {formatCurrency(period1Data.grossSalary)}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 2: {formatCurrency(period2Data.grossSalary)}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Employer Contributions</span>
                    <div className={`flex items-center gap-1 ${getChangeColor(changes.employerContributions)}`}>
                      {getChangeIcon(changes.employerContributions)}
                      <span className="text-xs font-semibold">
                        {changes.employerContributions > 0 ? '+' : ''}{changes.employerContributions.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 1: {formatCurrency(period1Data.employerContributions)}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 2: {formatCurrency(period2Data.employerContributions)}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Deductions</span>
                    <div className={`flex items-center gap-1 ${getChangeColor(changes.deductions)}`}>
                      {getChangeIcon(changes.deductions)}
                      <span className="text-xs font-semibold">
                        {changes.deductions > 0 ? '+' : ''}{changes.deductions.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 1: {formatCurrency(period1Data.deductions)}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      Period 2: {formatCurrency(period2Data.deductions)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compliance Comparison */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                Compliance Metrics Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">EPF Compliance</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {period1Data.compliance.epf}% vs {period2Data.compliance.epf}%
                      </span>
                      {period1Data.compliance.epf === period2Data.compliance.epf ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">ESIC Compliance</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {period1Data.compliance.esic}% vs {period2Data.compliance.esic}%
                      </span>
                      {period1Data.compliance.esic >= period2Data.compliance.esic ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">PT Compliance</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {period1Data.compliance.pt}% vs {period2Data.compliance.pt}%
                      </span>
                      {period1Data.compliance.pt === period2Data.compliance.pt ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">TDS Compliance</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {period1Data.compliance.tds}% vs {period2Data.compliance.tds}%
                      </span>
                      {period1Data.compliance.tds >= period2Data.compliance.tds ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Comparison */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Performance Distribution Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Excellent</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {period1Data.performance.excellent}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    vs {period2Data.performance.excellent}
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Good</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {period1Data.performance.good}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    vs {period2Data.performance.good}
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Average</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {period1Data.performance.average}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    vs {period2Data.performance.average}
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Below Avg</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {period1Data.performance.belowAverage}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    vs {period2Data.performance.belowAverage}
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Poor</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {period1Data.performance.poor}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    vs {period2Data.performance.poor}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

