'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { buildPayrollCycleRef, getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'
import { apiClient } from '@etelios/shared'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft, 
  Search, 
  Download, 
  Lock, 
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Filter,
  DollarSign,
  BarChart3,
  FileText,
  Send
} from 'lucide-react'

interface EmployeePayroll {
  id: string
  name: string
  code: string
  gross: number
  net: number
  status: 'ready' | 'review' | 'rejected' | 'pending'
}

function PayrollReviewContent() {
  const searchParams = useSearchParams()
  const monthNum = useMemo(() => {
    const m = searchParams?.get('month')
    return m ? parseInt(m, 10) : new Date().getMonth() + 1
  }, [searchParams])
  const yearNum = useMemo(() => {
    const y = searchParams?.get('year')
    return y ? parseInt(y, 10) : new Date().getFullYear()
  }, [searchParams])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [employees, setEmployees] = useState<EmployeePayroll[]>([])
  const [filteredEmployees, setFilteredEmployees] = useState<EmployeePayroll[]>([])
  const [listLoading, setListLoading] = useState(true)
  const [listError, setListError] = useState<string | null>(null)

  const [payrollPeriod, setPayrollPeriod] = useState({
    period: '',
    status: '—',
    submitted: false,
    approved: false,
    totalEmployees: 0,
    processed: 0,
    pendingApproval: 0,
  })
  const [payrollSummary, setPayrollSummary] = useState({
    totalGross: 0,
    totalNetPay: 0,
    totalDeductions: 0,
    totalEmployerCost: 0,
    approvalStatus: {
      approved: 0,
      pendingReview: 0,
      rejected: 0,
    },
  })

  useEffect(() => {
    const monthName = new Date(yearNum, monthNum - 1, 1).toLocaleString('en-US', { month: 'long' })
    setPayrollPeriod((p) => ({
      ...p,
      period: `${monthName} ${yearNum}`,
    }))
  }, [monthNum, yearNum])

  useEffect(() => {
    const load = async () => {
      setListLoading(true)
      setListError(null)
      try {
        const cycleRef = buildPayrollCycleRef(monthNum, yearNum)
        const [cycleRes, sumRes, empRes] = await Promise.allSettled([
          getPayrollCycle(cycleRef),
          apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`),
          apiClient.get('/api/payroll/employees', { params: { limit: 500, page: 1 } }),
        ])

        if (cycleRes.status === 'fulfilled' && cycleRes.value.success && cycleRes.value.data) {
          const c = cycleRes.value.data as PayrollCycleSnapshot
          const st = String(c.status ?? '—')
          setPayrollPeriod((p) => ({
            ...p,
            status: st,
            submitted: /HR_|SUBMIT/i.test(st),
            approved: /FINANCE_|APPROVED|FROZEN|POSTED|RECONCILED/i.test(st),
            totalEmployees: Number(c.employeeCount ?? 0),
          }))
        } else if (cycleRes.status === 'fulfilled' && !cycleRes.value.success) {
          setPayrollPeriod((p) => ({ ...p, status: '—' }))
        }

        if (sumRes.status === 'fulfilled') {
          const root = sumRes.value.data as { data?: Record<string, unknown> }
          const s = root?.data ?? {}
          const fin = (s.financial ?? s.summary ?? s) as Record<string, unknown>
          const appr = (s.approvalStatus ?? {}) as Record<string, number>
          setPayrollSummary({
            totalGross: Number(fin.totalGross ?? fin.totalGrossSalary ?? 0),
            totalNetPay: Number(fin.totalNetPay ?? fin.netPayroll ?? 0),
            totalDeductions: Number(fin.totalDeductions ?? 0),
            totalEmployerCost: Number(fin.totalEmployerCost ?? fin.employerCost ?? 0),
            approvalStatus: {
              approved: Number(appr.approved ?? 0),
              pendingReview: Number(appr.pendingReview ?? appr.pending ?? 0),
              rejected: Number(appr.rejected ?? 0),
            },
          })
        }

        if (empRes.status === 'fulfilled') {
          const root = empRes.value.data as {
            data?: unknown
            unavailable?: boolean
            success?: boolean
          }
          if (root?.unavailable || root?.success === false) {
            setListError('Payroll employee list unavailable.')
            setEmployees([])
            setFilteredEmployees([])
          } else {
            const rows = Array.isArray(root?.data) ? root?.data : []
            const mapped: EmployeePayroll[] = (rows as Record<string, unknown>[]).map((r, i) => ({
              id: String(r.id ?? r.employeeId ?? i),
              name: String(r.name ?? r.fullName ?? r.employeeName ?? '—'),
              code: String(r.employeeId ?? r.code ?? r.employee_code ?? '—'),
              gross: Number(r.grossSalary ?? r.gross ?? r.totalGross ?? 0),
              net: Number(r.netSalary ?? r.net ?? r.netPay ?? 0),
              status: 'ready',
            }))
            setEmployees(mapped)
            setFilteredEmployees(mapped)
            setPayrollPeriod((p) => ({
              ...p,
              totalEmployees: mapped.length,
              processed: mapped.length,
            }))
          }
        } else {
          setListError('Payroll employee list unavailable.')
        }
      } catch (e) {
        setListError(e instanceof Error ? e.message : 'Failed to load review data')
      } finally {
        setListLoading(false)
      }
    }
    void load()
  }, [monthNum, yearNum])

  useEffect(() => {
    if (searchTerm) {
      const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.code.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredEmployees(filtered)
    } else {
      setFilteredEmployees(employees)
    }
  }, [searchTerm, employees])

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
    setSelectAll(false)
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(filteredEmployees.map(emp => emp.id))
      setSelectAll(true)
    }
  }

  const handleBulkApprove = () => {
    if (selectedRecords.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Approving ${selectedRecords.length} employees`)
  }

  const handleBulkReject = () => {
    if (selectedRecords.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Rejecting ${selectedRecords.length} employees`)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">✅ Ready</Badge>
      case 'review':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">⚠️ Review Required</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">❌ Rejected</Badge>
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">⏳ Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'review':
        return <Eye className="h-4 w-4 text-yellow-600" />
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />
      case 'pending':
        return <Eye className="h-4 w-4 text-gray-400" />
      default:
        return <Eye className="h-4 w-4 text-gray-400" />
    }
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
                  Payroll Review
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Review and approve payroll calculations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/review/export">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                <Lock className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Lock</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Payroll Period Info */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  📅 {payrollPeriod.period} Payroll - Review & Approval
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Status:</span>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    📝 {payrollPeriod.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Submitted:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {payrollPeriod.submitted ? 'Yes' : 'Not Yet'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Approved:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {payrollPeriod.approved ? 'Yes' : 'Not Yet'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Total Employees:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {payrollPeriod.totalEmployees}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Processed:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {payrollPeriod.processed}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">Pending Approval:</span>
                  <span className="font-medium text-yellow-600 dark:text-yellow-400">
                    {payrollPeriod.pendingApproval}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employee Payroll List */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Employee Payroll List
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search employee..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-gray-300 dark:border-gray-700"
                  />
                </div>
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>

              {listError && (
                <p className="text-sm text-amber-700 dark:text-amber-300">{listError}</p>
              )}
              {/* Table */}
              <div className="overflow-x-auto">
                {listLoading && (
                  <p className="text-sm text-gray-500 py-6">Loading payroll rows…</p>
                )}
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900/50 border-b-2 border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <Checkbox
                          checked={selectAll}
                          onCheckedChange={handleSelectAll}
                          className="border-gray-300 dark:border-gray-600"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Code
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Gross
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Net
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredEmployees.map((employee) => (
                      <tr
                        key={employee.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <td className="px-4 py-4">
                          <Checkbox
                            checked={selectedRecords.includes(employee.id)}
                            onCheckedChange={() => handleSelectRecord(employee.id)}
                            className="border-gray-300 dark:border-gray-600"
                          />
                        </td>
                        <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">
                          {employee.name}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {employee.code}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(employee.gross)}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-green-600 dark:text-green-400">
                          {formatCurrency(employee.net)}
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(employee.status)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <Link href={`/payroll/process/${employee.id}`}>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <Eye className="h-4 w-4 text-blue-600" />
                              </Button>
                            </Link>
                            <Link href={`/payroll/review/${employee.id}/approve`}>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </Button>
                            </Link>
                            <Link href={`/payroll/review/${employee.id}/reject`}>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Status Legend */}
              <div className="flex flex-wrap items-center gap-4 text-sm pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-900 dark:text-white">Status Legend:</span>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">✅ Ready</Badge>
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">⚠️ Review Required</Badge>
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">❌ Rejected</Badge>
                <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">⏳ Pending</Badge>
              </div>

              {/* Selected Records Actions */}
              {selectedRecords.length > 0 && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Selected: {selectedRecords.length} employees
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={handleBulkApprove}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve Selected
                      </Button>
                      <Button
                        variant="outline"
                        className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                        onClick={handleBulkReject}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject Selected
                      </Button>
                      <Link href="/payroll/review/bulk-edit">
                        <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                          <Edit className="h-4 w-4 mr-2" />
                          Bulk Edit
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              Payroll Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Gross:</span>
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(payrollSummary.totalGross)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Net Pay:</span>
                    <span className="text-base font-semibold text-green-600 dark:text-green-400">
                      {formatCurrency(payrollSummary.totalNetPay)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Deductions:</span>
                    <span className="text-base font-semibold text-red-600 dark:text-red-400">
                      {formatCurrency(payrollSummary.totalDeductions)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Employer Cost:</span>
                    <span className="text-base font-semibold text-orange-600 dark:text-orange-400">
                      {formatCurrency(payrollSummary.totalEmployerCost)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Approval Status:
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• Approved:</span>
                      <span className="font-medium text-green-600 dark:text-green-400">
                        {payrollSummary.approvalStatus.approved} employees ({Math.round(payrollSummary.approvalStatus.approved / payrollPeriod.totalEmployees * 100)}%)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• Pending Review:</span>
                      <span className="font-medium text-yellow-600 dark:text-yellow-400">
                        {payrollSummary.approvalStatus.pendingReview} employees ({Math.round(payrollSummary.approvalStatus.pendingReview / payrollPeriod.totalEmployees * 100)}%)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• Rejected:</span>
                      <span className="font-medium text-red-600 dark:text-red-400">
                        {payrollSummary.approvalStatus.rejected} employees
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/payroll/review/summary">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Summary
                  </Button>
                </Link>
                <Link href="/payroll/review/export">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Download className="h-4 w-4 mr-2" />
                    Export Summary
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Approval Actions */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3">
              <Link href="/payroll/process">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                <BarChart3 className="h-4 w-4 mr-2" />
                Review All
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve All
              </Button>
              <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                <Lock className="h-4 w-4 mr-2" />
                Lock Payroll
              </Button>
              <Button variant="outline" className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400">
                <XCircle className="h-4 w-4 mr-2" />
                Reject All
              </Button>
              <Link href="/payroll/payslips">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Payslips
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function PayrollReviewPage() {
  return (
    <Suspense
      fallback={
        <AppLayout>
          <div className="p-8 text-center text-gray-500">Loading…</div>
        </AppLayout>
      }
    >
      <PayrollReviewContent />
    </Suspense>
  )
}



