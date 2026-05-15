'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  ArrowLeft, 
  Save,
  DollarSign,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Eye,
  Calculator
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchPayrollSalaryPreview } from '@/core/api'


interface SalaryPreview {
  employeeId: string
  employeeCode: string
  employeeName: string
  department: string
  store: string
  month: number
  year: number
  period: string
  baseSalary: number
  adjustedGross: number
  earnings: {
    basicSalary: number
    hra: number
    specialAllowance: number
    overtime: number
    bonus: number
    incentives: number
    totalEarnings: number
  }
  totals: {
    totalEarnings: number
    totalDeductions: number
    netSalary: number
  }
}

function SalaryPreviewEditContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [salaryPreview, setSalaryPreview] = useState<SalaryPreview | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  // Form state
  const [baseSalary, setBaseSalary] = useState(0)
  const [basicSalary, setBasicSalary] = useState(0)
  const [hra, setHra] = useState(0)
  const [specialAllowance, setSpecialAllowance] = useState(0)
  const [overtime, setOvertime] = useState(0)
  const [bonus, setBonus] = useState(0)
  const [incentives, setIncentives] = useState(0)
  const [remarks, setRemarks] = useState('')

  useEffect(() => {
    fetchSalaryPreview()
  }, [])

  const fetchSalaryPreview = async () => {
    try {
      setLoading(true)
      const employeeCode = searchParams.get('employeeCode') || searchParams.get('code')
      const month = searchParams.get('month') || new Date().getMonth() + 1
      const year = searchParams.get('year') || new Date().getFullYear()

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = ({ data: await fetchPayrollSalaryPreview({ employeeCode, month, year } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result

      if (result.success && result.data) {
        const preview = result.data
        setSalaryPreview(preview)
        setBaseSalary(preview.baseSalary)
        setBasicSalary(preview.earnings.basicSalary)
        setHra(preview.earnings.hra)
        setSpecialAllowance(preview.earnings.specialAllowance)
        setOvertime(preview.earnings.overtime)
        setBonus(preview.earnings.bonus)
        setIncentives(preview.earnings.incentives)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to fetch salary preview' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error fetching salary preview:', error)
      setMessage({ type: 'error', text: 'An error occurred while fetching salary preview' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleCalculate = () => {
    // Basic calculation: 50% basic, 25% HRA, rest special allowance
    const totalEarnings = baseSalary + overtime + bonus + incentives
    const calculatedBasic = totalEarnings * 0.5
    const calculatedHra = totalEarnings * 0.25
    const calculatedSpecialAllowance = totalEarnings - calculatedBasic - calculatedHra

    setBasicSalary(calculatedBasic)
    setHra(calculatedHra)
    setSpecialAllowance(calculatedSpecialAllowance)
    
    setMessage({ type: 'success', text: 'Salary components calculated successfully!' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setMessage(null)

      const employeeCode = searchParams.get('employeeCode') || searchParams.get('code')
      const month = searchParams.get('month') || new Date().getMonth() + 1
      const year = searchParams.get('year') || new Date().getFullYear()

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.put('/api/payroll/salary/preview', {
        employeeCode,
        month: parseInt(month.toString(), 10),
        year: parseInt(year.toString(), 10),
        baseSalary,
        basicSalary,
        hra,
        specialAllowance,
        overtime,
        bonus,
        incentives,
        remarks,
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setMessage({ type: 'success', text: 'Salary preview updated successfully!' })
        setTimeout(() => {
          setMessage(null)
          fetchSalaryPreview()
        }, 2000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to update salary preview' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error saving salary preview:', error)
      setMessage({ type: 'error', text: 'An error occurred while saving' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setSaving(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const totalEarnings = baseSalary + overtime + bonus + incentives

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href={`/payroll/salaries${salaryPreview ? `?employeeCode=${salaryPreview.employeeCode}` : ''}`}>
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Edit Salary Preview
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {salaryPreview ? `${salaryPreview.employeeName} - ${salaryPreview.period}` : 'Edit salary components and calculations'}
              </p>
            </div>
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

        {loading ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading salary preview...</p>
              </div>
            </CardContent>
          </Card>
        ) : salaryPreview ? (
          <>
            {/* Employee Info */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Employee Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Employee Code</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{salaryPreview.employeeCode}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Department</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{toDeptValue(salaryPreview.department)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Period</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{salaryPreview.period}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Salary Earnings */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    Earnings
                  </CardTitle>
                  <Button
                    onClick={handleCalculate}
                    variant="outline"
                    size="sm"
                    className="border-gray-300 dark:border-gray-700"
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Base Salary
                  </Label>
                  <Input
                    type="number"
                    value={baseSalary}
                    onChange={(e) => setBaseSalary(parseFloat(e.target.value) || 0)}
                    className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Basic Salary
                    </Label>
                    <Input
                      type="number"
                      value={basicSalary}
                      onChange={(e) => setBasicSalary(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      HRA
                    </Label>
                    <Input
                      type="number"
                      value={hra}
                      onChange={(e) => setHra(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Special Allowance
                    </Label>
                    <Input
                      type="number"
                      value={specialAllowance}
                      onChange={(e) => setSpecialAllowance(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Overtime
                    </Label>
                    <Input
                      type="number"
                      value={overtime}
                      onChange={(e) => setOvertime(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Bonus
                    </Label>
                    <Input
                      type="number"
                      value={bonus}
                      onChange={(e) => setBonus(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Incentives
                    </Label>
                    <Input
                      type="number"
                      value={incentives}
                      onChange={(e) => setIncentives(parseFloat(e.target.value) || 0)}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Total Earnings
                    </Label>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(totalEarnings)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Remarks */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Remarks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add any remarks or notes..."
                  className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  rows={4}
                />
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                  <Link href={`/payroll/salaries/preview/deductions?employeeCode=${salaryPreview.employeeCode}&month=${salaryPreview.month}&year=${salaryPreview.year}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <Eye className="h-4 w-4 mr-2" />
                      View Deductions
                    </Button>
                  </Link>
                  <Link href={`/payroll/salaries${salaryPreview ? `?employeeCode=${salaryPreview.employeeCode}` : ''}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <AlertTriangle className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                  Salary preview not found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Please select an employee to view salary preview
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

export default function SalaryPreviewEditPage() {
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
      <SalaryPreviewEditContent />
    </Suspense>
  )
}

