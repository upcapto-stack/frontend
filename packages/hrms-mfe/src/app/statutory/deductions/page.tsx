'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { fetchHrStatutoryDeductions } from '@/core/api'
import { 

  ArrowLeft,
  Loader2,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Download
} from 'lucide-react'

interface Deduction {
  id: string
  type: 'pf' | 'esi' | 'tds' | 'lwf' | 'pt'
  name: string
  amount: number
  employerContribution?: number
  employeeContribution?: number
  totalContribution?: number
  period: string
  year: string
}

interface DeductionSummary {
  totalPF: number
  totalESI: number
  totalTDS: number
  totalLWF: number
  totalPT: number
  grandTotal: number
  currentYearTotal: number
  lastYearTotal: number
}

export default function StatutoryDeductionsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [deductions, setDeductions] = useState<Deduction[]>([])
  const [summary, setSummary] = useState<DeductionSummary>({
    totalPF: 0,
    totalESI: 0,
    totalTDS: 0,
    totalLWF: 0,
    totalPT: 0,
    grandTotal: 0,
    currentYearTotal: 0,
    lastYearTotal: 0
  })
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString())
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all')

  useEffect(() => {
    fetchDeductions()
  }, [selectedYear, selectedPeriod])

  const fetchDeductions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedYear) params.append('year', selectedYear)
      if (selectedPeriod !== 'all') params.append('period', selectedPeriod)

      const response = ({ data: await fetchHrStatutoryDeductions(Object.fromEntries(params) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        const data = result.data.deductions || []
        const summaryData = result.data.summary || {}
        setDeductions(data)
        setSummary(summaryData)
      } else {
        // Mock data
        const mockDeductions: Deduction[] = [
          {
            id: '1',
            type: 'pf',
            name: 'Provident Fund',
            amount: 1800,
            employerContribution: 1800,
            employeeContribution: 1800,
            totalContribution: 3600,
            period: '2024-03',
            year: '2024'
          },
          {
            id: '2',
            type: 'esi',
            name: 'Employee State Insurance',
            amount: 375,
            employerContribution: 1250,
            employeeContribution: 375,
            totalContribution: 1625,
            period: '2024-03',
            year: '2024'
          },
          {
            id: '3',
            type: 'tds',
            name: 'Tax Deducted at Source',
            amount: 5000,
            period: '2024-03',
            year: '2024'
          },
          {
            id: '4',
            type: 'pt',
            name: 'Professional Tax',
            amount: 200,
            period: '2024-03',
            year: '2024'
          }
        ]
        setDeductions(mockDeductions)
        setSummary({
          totalPF: 21600,
          totalESI: 4500,
          totalTDS: 60000,
          totalLWF: 0,
          totalPT: 2400,
          grandTotal: 88500,
          currentYearTotal: 88500,
          lastYearTotal: 82000
        })
      }
    } catch (error) {
      console.error('Error fetching deductions:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      pf: 'Provident Fund (PF)',
      esi: 'Employee State Insurance (ESI)',
      tds: 'Tax Deducted at Source (TDS)',
      lwf: 'Labour Welfare Fund (LWF)',
      pt: 'Professional Tax (PT)'
    }
    return typeMap[type] || type
  }

  const getTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      pf: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      esi: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      tds: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      lwf: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      pt: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
    }
    return colorMap[type] || 'bg-gray-100 text-gray-800'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const availableYears = Array.from(new Set(deductions.map(d => d.year))).sort().reverse()
  const availablePeriods = Array.from(new Set(deductions.map(d => d.period))).sort().reverse()

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/statutory/my-documents')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Statutory Deductions
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                View your PF, ESI, TDS, and other statutory deductions
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                {availableYears.length > 0 ? (
                  availableYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))
                ) : (
                  <option value={new Date().getFullYear().toString()}>{new Date().getFullYear()}</option>
                )}
              </select>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              >
                <option value="all">All Periods</option>
                {availablePeriods.map(period => (
                  <option key={period} value={period}>{period}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total PF</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.totalPF)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total ESI</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.totalESI)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total TDS</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.totalTDS)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total PT</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(summary.totalPT)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Grand Total</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{formatCurrency(summary.grandTotal)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Deductions Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Deduction Details</CardTitle>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
            ) : deductions.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No deductions found for the selected period
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Type</th>
                      <th className="text-left p-3 font-semibold">Period</th>
                      <th className="text-right p-3 font-semibold">Employee Contribution</th>
                      <th className="text-right p-3 font-semibold">Employer Contribution</th>
                      <th className="text-right p-3 font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deductions.map((deduction) => (
                      <tr key={deduction.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">
                          <Badge className={getTypeColor(deduction.type)}>
                            {getTypeLabel(deduction.type)}
                          </Badge>
                        </td>
                        <td className="p-3">{deduction.period}</td>
                        <td className="p-3 text-right">
                          {deduction.employeeContribution ? formatCurrency(deduction.employeeContribution) : formatCurrency(deduction.amount)}
                        </td>
                        <td className="p-3 text-right">
                          {deduction.employerContribution ? formatCurrency(deduction.employerContribution) : '-'}
                        </td>
                        <td className="p-3 text-right font-semibold">
                          {deduction.totalContribution ? formatCurrency(deduction.totalContribution) : formatCurrency(deduction.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

