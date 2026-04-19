'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Edit, 
  DollarSign, 
  Eye, 
  FileText, 
  Send, 
  Download, 
  TrendingUp,
  BarChart3,
  CheckCircle,
  User,
  Building,
  Calendar,
  MapPin,
  UserCheck
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

interface SalaryHistory {
  effectiveDate: string
  grossSalary: number
  netTakeHome: number
  status: string
}

const EMPTY_EMPLOYEE = {
  id: '',
  name: '',
  code: '',
  department: '',
  category: '',
  designation: '',
  store: '',
  joiningDate: '',
  status: '',
  reportingManager: '',
}

const EMPTY_SALARY_DATA = {
  earnings: {
    basicSalary: 0,
    hra: 0,
    specialAllowance: 0,
    variablePay: 0,
  },
  deductions: {
    epfEmployee: 0,
    esicEmployee: 0,
    professionalTax: 0,
    tds: 0,
  },
  employerContributions: {
    epfEmployer: 0,
    esicEmployer: 0,
    gratuity: 0,
  },
  statutory: {
    pfApplicable: false,
    esicApplicable: false,
    ptApplicable: false,
    tdsApplicable: false,
  },
}

export default function EmployeeSalaryDetailPage() {
  const params = useParams()
  const employeeId = params?.id as string
  
  const [loading, setLoading] = useState(true)
  const [employee, setEmployee] = useState(EMPTY_EMPLOYEE)
  const [salaryData, setSalaryData] = useState(EMPTY_SALARY_DATA)
  const [salaryHistory, setSalaryHistory] = useState<SalaryHistory[]>([])
  const [performanceData, setPerformanceData] = useState({
    targetSales: 0,
    actualSales: 0,
    achievement: 0,
    status: '',
    variablePay: 0,
    currentPeriod: '',
  })
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEmployeeSalary = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await apiClient.get(`/api/payroll/salary/employee/${employeeId}`)
        const result = response.data
        const payload = result?.data ?? result
        
        if (payload) {
          setEmployee(payload.employee || EMPTY_EMPLOYEE)
          setSalaryData(payload.salary || EMPTY_SALARY_DATA)
          setSalaryHistory(Array.isArray(payload.history) ? payload.history : [])
          setPerformanceData(
            payload.performance || {
              targetSales: 0,
              actualSales: 0,
              achievement: 0,
              status: '',
              variablePay: 0,
              currentPeriod: '',
            }
          )
        }
      } catch (error) {
        console.error('Error fetching employee salary:', error)
        setEmployee(EMPTY_EMPLOYEE)
        setSalaryData(EMPTY_SALARY_DATA)
        setSalaryHistory([])
        setError('Unable to load salary details from backend')
      } finally {
        setLoading(false)
      }
    }

    if (employeeId) {
      fetchEmployeeSalary()
    }
  }, [employeeId])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const totalEarnings = 
    salaryData.earnings.basicSalary +
    salaryData.earnings.hra +
    salaryData.earnings.specialAllowance +
    salaryData.earnings.variablePay

  const totalDeductions = 
    salaryData.deductions.epfEmployee +
    salaryData.deductions.esicEmployee +
    salaryData.deductions.professionalTax +
    salaryData.deductions.tds

  const netTakeHome = totalEarnings - totalDeductions

  const totalEmployerCost = 
    salaryData.employerContributions.epfEmployer +
    salaryData.employerContributions.esicEmployer +
    salaryData.employerContributions.gratuity

  const monthlyCTC = totalEarnings + totalEmployerCost
  const annualCTC = monthlyCTC * 12

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll/salaries">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {employee.name}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Employee Salary Details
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
              <Link href={`/payroll/process?employee=${employeeId}`}>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Process Payroll
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-600 dark:text-gray-400">Loading...</div>
          </div>
        ) : (
          <div className="space-y-6 pb-6">
            {error && (
              <Card className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                <CardContent className="pt-4 text-sm text-red-700 dark:text-red-300">{error}</CardContent>
              </Card>
            )}
            {/* Employee Info Header */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Employee Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Name:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Employee ID:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.code}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Department:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{toDeptValue(employee.department)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Category:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.category}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Designation:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.designation}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Store:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.store}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Joining Date:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.joiningDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {employee.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Reporting Manager:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.reportingManager}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Salary Breakdown Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Earnings */}
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.earnings.basicSalary)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(50% of gross)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.earnings.hra)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(50% of basic)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.earnings.specialAllowance)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(balance)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.earnings.variablePay)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(performance-based)</p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-semibold text-gray-900 dark:text-white">Total Earnings</span>
                      <span className="text-xl font-bold text-green-600 dark:text-green-400">
                        {formatCurrency(totalEarnings)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Deductions */}
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Deductions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.deductions.epfEmployee)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(12% of basic)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.deductions.esicEmployee)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(0.75% of gross)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.deductions.professionalTax)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(state-wise)</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS</span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(salaryData.deductions.tds)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">(if applicable)</p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-semibold text-gray-900 dark:text-white">Total Deductions</span>
                      <span className="text-xl font-bold text-red-600 dark:text-red-400">
                        {formatCurrency(totalDeductions)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Net Salary & CTC */}
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm opacity-90 mb-2">💵 Net Take Home</p>
                    <p className="text-4xl font-bold">{formatCurrency(netTakeHome)}</p>
                  </div>

                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm font-semibold mb-3">📊 CTC Breakdown</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="opacity-90">Monthly CTC:</span>
                        <span className="font-semibold">{formatCurrency(monthlyCTC)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-90">(including employer contributions)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-90">Annual CTC:</span>
                        <span className="font-semibold">{formatCurrency(annualCTC)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm font-semibold mb-3">🏢 Employer Contributions</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="opacity-90">EPF Employer:</span>
                        <span className="font-semibold">{formatCurrency(salaryData.employerContributions.epfEmployer)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-90">ESIC Employer:</span>
                        <span className="font-semibold">{formatCurrency(salaryData.employerContributions.esicEmployer)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-90">Gratuity:</span>
                        <span className="font-semibold">{formatCurrency(salaryData.employerContributions.gratuity)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/20">
                        <span className="opacity-90 font-semibold">Total:</span>
                        <span className="font-bold">{formatCurrency(totalEmployerCost)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Salary History Table */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Salary History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          Effective Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          Gross Salary
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          Net Take Home
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {salaryHistory.map((history, index) => (
                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{history.effectiveDate}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">
                            {formatCurrency(history.grossSalary)}
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold text-green-600 dark:text-green-400">
                            {formatCurrency(history.netTakeHome)}
                          </td>
                          <td className="px-4 py-3">
                            <Badge className={
                              history.status === 'Active' 
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                            }>
                              {history.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Eye className="h-4 w-4 text-blue-600" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4 text-green-600" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <Link href={`/payroll/employees/${employeeId}/salary/history`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      View All History
                    </Button>
                  </Link>
                  <Link href={`/payroll/employees/${employeeId}/salary/export`}>
                    <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                      <Download className="h-4 w-4 mr-2" />
                      Export History
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Statutory Applicability */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="flex flex-wrap items-center gap-4">
                  {salaryData.statutory.pfApplicable && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm px-4 py-2">
                      ✅ PF Applicable
                    </Badge>
                  )}
                  {salaryData.statutory.esicApplicable && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm px-4 py-2">
                      ✅ ESIC Applicable
                    </Badge>
                  )}
                  {salaryData.statutory.ptApplicable && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm px-4 py-2">
                      ✅ PT Applicable
                    </Badge>
                  )}
                  {salaryData.statutory.tdsApplicable && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm px-4 py-2">
                      ✅ TDS Applicable
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Performance Data (for Sales employees) */}
            {toDeptValue(employee.department) === 'Sales' && (
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    Performance Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Target Sales:</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(performanceData.targetSales)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Actual Sales:</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(performanceData.actualSales)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Achievement:</p>
                        <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                          {performanceData.achievement}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Status:</p>
                        <Badge className={
                          performanceData.status === 'GOOD'
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        }>
                          🟡 {performanceData.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                        Incentive Slabs:
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        <li>• 90-99%: No deduction, No incentive</li>
                        <li>• 100%+: 10% incentive applicable</li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Current Period: {performanceData.currentPeriod}
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          Variable Pay: {formatCurrency(performanceData.variablePay)} ({performanceData.achievement}% achievement)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-3">
                  <Link href={`/payroll/salaries/${employeeId}/edit`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Salary
                    </Button>
                  </Link>
                  <Link href={`/payroll/process?employee=${employeeId}`}>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Process Payroll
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
                  <Link href={`/payroll/reports?employee=${employeeId}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Reports
                    </Button>
                  </Link>
                  {toDeptValue(employee.department) === 'Sales' && (
                    <Link href={`/payroll/performance/${employeeId}`}>
                      <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Performance
                      </Button>
                    </Link>
                  )}
                  <Link href={`/payroll/employees/${employeeId}/salary/export`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  )
}






