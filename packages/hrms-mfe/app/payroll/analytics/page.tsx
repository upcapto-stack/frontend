'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Download, 
  Settings, 
  BarChart3,
  TrendingUp,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Eye
} from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [month, setMonth] = useState('January')
  const [year, setYear] = useState('2024')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const performanceDistribution = {
    excellent: { count: 12, percentage: 27, threshold: '≥100%' },
    good: { count: 18, percentage: 40, threshold: '90-99%' },
    average: { count: 10, percentage: 22, threshold: '75-89%' },
    belowAverage: { count: 3, percentage: 7, threshold: '50-74%' },
    poor: { count: 2, percentage: 4, threshold: '<50%' }
  }

  const costData = [
    { month: 'Jul', value: 4200000 },
    { month: 'Aug', value: 4350000 },
    { month: 'Sep', value: 4450000 },
    { month: 'Oct', value: 4480000 },
    { month: 'Nov', value: 4500000 },
    { month: 'Dec', value: 4520000 }
  ]

  const maxCost = Math.max(...costData.map(d => d.value))

  const complianceMetrics = {
    epf: { percentage: 100, status: 'complete', employees: 'All employees covered' },
    esic: { percentage: 45, status: 'partial', employees: '67 employees eligible' },
    pt: { percentage: 100, status: 'complete', employees: 'All employees covered' },
    tds: { percentage: 85, status: 'warning', employees: 'Pending for 23 employees' }
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Payroll Analytics
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Comprehensive payroll analytics and insights
              </p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/analytics/export">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </Link>
              <Link href="/payroll/analytics/settings">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Settings className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Analytics Period Selection */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Analytics Period
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Month:</label>
                  <Select value={month} onValueChange={setMonth}>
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
                  <Select value={year} onValueChange={setYear}>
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
              <div className="flex gap-2 mt-4 sm:mt-0">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Link href="/payroll/analytics/compare">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    Compare Periods
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Analytics (Sales Staff) */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Sales Performance Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Performance Distribution:
              </p>
              
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">🟢</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Excellent ({performanceDistribution.excellent.threshold}): {performanceDistribution.excellent.count} employees ({performanceDistribution.excellent.percentage}%)
                      </span>
                    </div>
                  </div>
                  <Progress value={performanceDistribution.excellent.percentage} className="h-2 bg-gray-200 dark:bg-gray-700" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-600">🟡</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Good ({performanceDistribution.good.threshold}): {performanceDistribution.good.count} employees ({performanceDistribution.good.percentage}%)
                      </span>
                    </div>
                  </div>
                  <Progress value={performanceDistribution.good.percentage} className="h-2 bg-gray-200 dark:bg-gray-700" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-600">🟡</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Average ({performanceDistribution.average.threshold}): {performanceDistribution.average.count} employees ({performanceDistribution.average.percentage}%)
                      </span>
                    </div>
                  </div>
                  <Progress value={performanceDistribution.average.percentage} className="h-2 bg-gray-200 dark:bg-gray-700" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-red-600">🔴</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Below Average ({performanceDistribution.belowAverage.threshold}): {performanceDistribution.belowAverage.count} employees ({performanceDistribution.belowAverage.percentage}%)
                      </span>
                    </div>
                  </div>
                  <Progress value={performanceDistribution.belowAverage.percentage} className="h-2 bg-gray-200 dark:bg-gray-700" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-red-600">🔴</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Poor ({performanceDistribution.poor.threshold}): {performanceDistribution.poor.count} employees ({performanceDistribution.poor.percentage}%)
                      </span>
                    </div>
                  </div>
                  <Progress value={performanceDistribution.poor.percentage} className="h-2 bg-gray-200 dark:bg-gray-700" />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Average Achievement:</p>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">92%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Incentive Paid:</p>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(245000)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Deductions:</p>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(85000)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/payroll/analytics/performance">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Performance
                  </Button>
                </Link>
                <Link href="/payroll/analytics/performance/export">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Download className="h-4 w-4 mr-2" />
                    Export Performance Report
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost Analysis */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              Cost Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Payroll Cost Trend (Last 6 Months):
              </p>
              
              {/* Simple Bar Chart Representation */}
              <div className="space-y-2">
                {costData.map((data, index) => {
                  const barWidth = (data.value / maxCost) * 100
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-12 text-xs text-gray-600 dark:text-gray-400">
                        {data.month}
                      </div>
                      <div className="flex-1 relative">
                        <div className="flex items-center">
                          <div 
                            className="bg-blue-600 h-6 rounded flex items-center justify-end pr-2"
                            style={{ width: `${barWidth}%`, minWidth: '20px' }}
                          >
                            {barWidth > 15 && (
                              <span className="text-xs text-white font-medium">
                                {formatCurrency(data.value)}
                              </span>
                            )}
                          </div>
                          {barWidth <= 15 && (
                            <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">
                              {formatCurrency(data.value)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Cost Breakdown:
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">• Gross Salary:</span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">83%</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">• Employer Contributions:</span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">17%</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/payroll/analytics/cost">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Cost Analysis
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance Metrics */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              Compliance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {complianceMetrics.epf.status === 'complete' ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        EPF Compliance: {complianceMetrics.epf.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-7">
                      ({complianceMetrics.epf.employees})
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {complianceMetrics.esic.status === 'complete' ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        ESIC Compliance: {complianceMetrics.esic.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-7">
                      ({complianceMetrics.esic.employees})
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {complianceMetrics.pt.status === 'complete' ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        PT Compliance: {complianceMetrics.pt.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-7">
                      ({complianceMetrics.pt.employees})
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {complianceMetrics.tds.status === 'warning' ? (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        TDS Compliance: {complianceMetrics.tds.percentage}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-7">
                      ({complianceMetrics.tds.employees})
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Compliance Alerts:
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      • 23 employees need TDS calculation
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">
                      • 5 employees need PAN verification
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/payroll/analytics/compliance">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Eye className="h-4 w-4 mr-2" />
                    View Compliance Details
                  </Button>
                </Link>
                <Link href="/payroll/analytics/compliance/fix">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Fix Issues
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
