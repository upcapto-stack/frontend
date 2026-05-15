'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { fetchPayrollSalaryDeductionsList } from '@/core/api'
import { 

  ArrowLeft, 
  Plus,
  DollarSign,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Edit,
  Trash2,
  Eye
} from 'lucide-react'

interface Deduction {
  id: string
  type: string
  amount: number
  description: string
  category: string
  effectiveDate: string
  isActive: boolean
}

function SalaryDeductionsContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const [loading, setLoading] = useState(true)
  const [deductions, setDeductions] = useState<Deduction[]>([])
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const employeeCode = searchParams.get('employeeCode') || searchParams.get('code')
  const month = searchParams.get('month') || new Date().getMonth() + 1
  const year = searchParams.get('year') || new Date().getFullYear()

  useEffect(() => {
    fetchDeductions()
  }, [])

  const fetchDeductions = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (employeeCode) params.append('employeeCode', employeeCode)
      if (month) params.append('month', month.toString())
      if (year) params.append('year', year.toString())

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = ({ data: await fetchPayrollSalaryDeductionsList() } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result

      if (result.success) {
        setDeductions(result.data || [])
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to fetch deductions' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error fetching deductions:', error)
      setMessage({ type: 'error', text: 'An error occurred while fetching deductions' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this deduction?')) {
      return
    }

    try {
      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.delete('/api/payroll/salary/deductions', {
        params: { id }
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result

      if (result.success) {
        setMessage({ type: 'success', text: 'Deduction deleted successfully!' })
        setTimeout(() => {
          setMessage(null)
          fetchDeductions()
        }, 2000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to delete deduction' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error deleting deduction:', error)
      setMessage({ type: 'error', text: 'An error occurred while deleting deduction' })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'statutory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Statutory</Badge>
      case 'voluntary':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Voluntary</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{category}</Badge>
    }
  }

  const totalDeductions = deductions.reduce((sum, d) => sum + d.amount, 0)

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Link href={`/payroll/salaries/preview/edit?employeeCode=${employeeCode}&month=${month}&year=${year}`}>
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Salary Deductions
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage employee salary deductions
                </p>
              </div>
            </div>
            <Link href={`/payroll/salaries/preview/deductions/add?employeeCode=${employeeCode}&month=${month}&year=${year}`}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Deduction
              </Button>
            </Link>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <Card className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <CardContent className="p-4">
              <div className={`flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'text-green-800 dark:text-green-200' 
                  : 'text-red-800 dark:text-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400">Total Deductions</Label>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(totalDeductions)}
                </p>
              </div>
              <div className="text-right">
                <Label className="text-sm text-gray-600 dark:text-gray-400">Number of Deductions</Label>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {deductions.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deductions List */}
        {loading ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading deductions...</p>
              </div>
            </CardContent>
          </Card>
        ) : deductions.length === 0 ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <DollarSign className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                  No deductions found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Add deductions to manage employee salary components
                </p>
                <Link href={`/payroll/salaries/preview/deductions/add?employeeCode=${employeeCode}&month=${month}&year=${year}`}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Deduction
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Deductions List
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deductions.map((deduction) => (
                  <div
                    key={deduction.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {deduction.type}
                          </h3>
                          {getCategoryBadge(deduction.category)}
                          {!deduction.isActive && (
                            <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                              Inactive
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {deduction.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                          <span>Amount: <span className="font-semibold text-red-600 dark:text-red-400">{formatCurrency(deduction.amount)}</span></span>
                          <span>Effective: {formatDate(deduction.effectiveDate)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(deduction.id)}
                          className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

export default function SalaryDeductionsPage() {
  return (
    <Suspense fallback={
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    }>
      <SalaryDeductionsContent />
    </Suspense>
  )
}

