'use client'

import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Edit,
  Save,
  User,
  Calendar,
  CheckCircle,
  XCircle,
  RotateCcw,
  FileText,
  Send,
  DollarSign,
  BarChart3,
  Plus,
  Eye,
} from 'lucide-react'
import {
  getEmployeePayroll,
  getAttendanceForMonth,
  getEmployeeSalary,
} from '@/lib/services/payroll-api'
import { useAuthStore } from '@etelios/shared'

export default function IndividualEmployeePayrollCalculationPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const employeeId = params?.id as string
  // month/year are not in the route — read from query string with current-date fallback
  const month = Number(searchParams?.get('month') ?? new Date().getMonth() + 1)
  const year = Number(searchParams?.get('year') ?? new Date().getFullYear())

  const token = useAuthStore((state) => state.token)

  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const [payrollRes, attendanceRes, salaryRes] = await Promise.all([
          getEmployeePayroll(employeeId, month, year),
          getAttendanceForMonth(month, year),
          getEmployeeSalary(employeeId),
        ])

        // getAttendanceForMonth returns tenant-wide daily records — filter + aggregate for this employee
        const days = Array.isArray(attendanceRes.data)
          ? attendanceRes.data.filter((r: any) => r.employee_code === employeeId)
          : []
        const totalDays = days.length
        const presentDays = days.filter((r: any) => r.status === 'Present').length
        const paidLeaves = days.filter((r: any) => r.status === 'Leave').length
        const sickLeaves = 0
        const eligibleDays = presentDays + paidLeaves
        const attendancePercent =
          totalDays > 0 ? Math.round((eligibleDays / totalDays) * 1000) / 10 : 0

        setData({
          payroll: payrollRes.data,
          attendance: { totalDays, presentDays, paidLeaves, sickLeaves, eligibleDays, attendancePercent },
          salary: salaryRes.data,
        })
      } catch (e: any) {
        setError(e?.message || 'Data load nahi ho saka')
      } finally {
        setLoading(false)
      }
    }
    if (!employeeId) {
      setLoading(false)
      return
    }
    if (!token) {
      setError('Session expired. Please login again.')
      setLoading(false)
      return
    }
    load()
  }, [employeeId, month, year, token])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const adjustedGross = Number(data?.payroll?.adjusted_gross ?? 0)
  const totalDeductions = Number(data?.payroll?.total_employee_deductions ?? 0)
  const variablePay = Number(data?.payroll?.sales_incentive ?? 0)
  const netTakeHome = Number(data?.payroll?.net_take_home ?? adjustedGross - totalDeductions + variablePay)

  const employeeCode = data?.payroll?.employee_code ?? data?.salary?.employee_id ?? employeeId ?? 'N/A'
  const period =
    Number.isFinite(month) && Number.isFinite(year) ? `${month}/${year}` : 'N/A'

  if (loading) {
    return (
      <AppLayout>
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-12">
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading payroll details...</p>
        </div>
      </AppLayout>
    )
  }

  if (error) {
    return (
      <AppLayout>
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-6">
          <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 text-sm">
            {error}
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll/process">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {employeeCode} - {period}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Individual Employee Payroll Calculation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href={`/payroll/salaries/${employeeId}/edit`}>
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>

        {/* Employee & Attendance Info */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <User className="h-5 w-5 text-blue-600" />
              Employee & Attendance Info
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">👤 Employee:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {employeeCode}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">📅 Period:</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{period}</span>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  📊 Attendance Summary:
                </p>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Total Days:</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {data?.attendance?.totalDays ?? 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Present Days:</p>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {data?.attendance?.presentDays ?? 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Paid Leaves:</p>
                      <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                        {data?.attendance?.paidLeaves ?? 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Sick Leaves:</p>
                      <p className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                        {data?.attendance?.sickLeaves ?? 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Eligible Days:</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {data?.attendance?.eligibleDays ?? 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Attendance %:</p>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {data?.attendance?.attendancePercent ?? 'N/A'}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Salary Calculation Breakdown */}
        <div className="space-y-6 mb-6">
          {/* Base Salary Calculation */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                Base Salary Calculation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Base Salary:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(Number(data?.payroll?.base_salary ?? data?.salary?.gross_monthly ?? 0))}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Eligible Days:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {data?.attendance?.eligibleDays ?? 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Days:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {data?.attendance?.totalDays ?? 'N/A'}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Adjusted Gross:
                    </span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(adjustedGross)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    ₹{data?.payroll?.base_salary ?? 'N/A'} × ({data?.attendance?.eligibleDays ?? 'N/A'}/{data?.attendance?.totalDays ?? 'N/A'}) = ₹{adjustedGross}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Component Split */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Salary Component Split
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.basic_salary ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(50% of adjusted gross)</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.hra ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(50% of basic)</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.special_allowance ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(balance)</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Recalculate
                  </Button>
                  <Link href={`/payroll/salaries/${employeeId}/edit`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit Components
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Calculation (Sales Staff) */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Performance Calculation (Sales Staff)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Target Sales:</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                      {data?.payroll?.target_sales != null
                        ? formatCurrency(Number(data.payroll.target_sales))
                        : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Actual Sales:</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                      {data?.payroll?.actual_sales != null
                        ? formatCurrency(Number(data.payroll.actual_sales))
                        : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Achievement:</p>
                    <p className="text-base font-semibold text-blue-600 dark:text-blue-400">
                      {data?.payroll?.sales_percentage ?? 'N/A'}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status:</p>
                    <Badge className={
                      data?.payroll?.performance_status === 'GOOD'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }>
                      🟡 {data?.payroll?.performance_status ?? 'N/A'} (90-99% range)
                    </Badge>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Performance Impact:
                  </p>
                  <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    <p>• No deduction (≥90% threshold)</p>
                    <p>• No incentive ({'<'}100% threshold)</p>
                    <p>• Variable Pay: {formatCurrency(variablePay)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <Link href={`/payroll/performance/${employeeId}`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      <Eye className="h-3 w-3 mr-1" />
                      View Performance Details
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Recalculate
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Deductions */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-red-600" />
                Employee Deductions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.epf_employee ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(12% of basic, capped)</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.esic_employee ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(0.75% of adjusted gross)</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.professional_tax ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(Maharashtra)</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                  <div className="text-right">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(Number(data?.payroll?.tds ?? 0))}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(not applicable)</p>
                  </div>
                </div>
                <div className="pt-3 border-t-2 border-gray-300 dark:border-gray-600">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Total Deductions:
                    </span>
                    <span className="text-lg font-bold text-red-600 dark:text-red-400">
                      {formatCurrency(totalDeductions)}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-3">
                  <Link href={`/payroll/salaries/${employeeId}/deductions`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit Deductions
                    </Button>
                  </Link>
                  <Link href={`/payroll/salaries/${employeeId}/deductions/add`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Custom Deduction
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Net Take Home */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Net Take Home
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Adjusted Gross:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(adjustedGross)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Deductions:</span>
                  <span className="text-base font-semibold text-red-600 dark:text-red-400">
                    -{formatCurrency(totalDeductions)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                  <span className="text-base font-semibold text-green-600 dark:text-green-400">
                    +{formatCurrency(variablePay)}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-gray-300 dark:border-gray-600">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      Net Take Home:
                    </span>
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(netTakeHome)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employer Contributions */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-orange-600" />
                Employer Contributions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employer:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(Number(data?.payroll?.epf_employer ?? 0))}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employer:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(Number(data?.payroll?.esic_employer ?? 0))}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Gratuity:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(Number(data?.payroll?.gratuity ?? 0))}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-gray-300 dark:border-gray-600">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Total Employer Contributions:
                    </span>
                    <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                      {formatCurrency(Number(data?.payroll?.total_employer_contributions ?? 0))}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTC Calculation */}
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                CTC Calculation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Net Take Home:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(netTakeHome)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Employee Deductions:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(totalDeductions)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Employer Contributions:</span>
                  <span className="text-base font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(Number(data?.payroll?.total_employer_contributions ?? 0))}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-gray-300 dark:border-gray-600 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Monthly CTC:
                    </span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(Number(data?.payroll?.monthly_ctc ?? 0))}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      Annual CTC:
                    </span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(Number(data?.payroll?.annual_ctc ?? 0))}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Manual Adjustments */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Edit className="h-5 w-5 text-blue-600" />
              Manual Adjustments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-4">
              <Link href={`/payroll/salaries/${employeeId}/adjustments/add`}>
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Manual Adjustment
                </Button>
              </Link>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Adjustment History:
                </p>
                <div className="space-y-3">
                  {(data?.payroll?.manual_adjustments ?? []).map((adjustment: any, idx: number) => (
                    <div
                      key={adjustment.id ?? `${adjustment.component ?? 'adj'}-${adjustment.date ?? idx}`}
                      className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            • {adjustment.component ?? 'N/A'}
                          </p>
                          {adjustment.to ? (
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {formatCurrency(Number(adjustment.from ?? 0))} → {formatCurrency(Number(adjustment.to ?? 0))}
                            </p>
                          ) : (
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {adjustment.adjustment ?? 'N/A'}
                            </p>
                          )}
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            Reason: {adjustment.reason ?? 'N/A'} - By {adjustment.by ?? 'N/A'} ({adjustment.date ?? 'N/A'})
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link href={`/payroll/salaries/${employeeId}/adjustments`}>
                <Button variant="ghost" className="w-full mt-4 text-blue-600 hover:text-blue-700">
                  View All Adjustments
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3">
              <Link href="/payroll/process">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
              </Link>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                <RotateCcw className="h-4 w-4 mr-2" />
                Recalculate
              </Button>
              <Link href={`/payroll/review/${employeeId}/approve`}>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
              </Link>
              <Link href={`/payroll/review/${employeeId}/reject`}>
                <Button variant="outline" className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400">
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </Link>
              <Link href={`/payroll/payslips/${employeeId}`}>
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Payslip
                </Button>
              </Link>
              <Link href={`/payroll/payslips/${employeeId}/send`}>
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Send className="h-4 w-4 mr-2" />
                  Send Payslip
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
