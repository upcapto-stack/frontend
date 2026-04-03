'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Calendar, Upload, X, FileText, Phone, Mail, User, Plus, Zap } from 'lucide-react'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { apiClient, useAuthStore } from '@etelios/shared'
import { toDeptValue } from '@/lib/dept-utils'

/** Backend balance response ko leave type list mein convert (dropdown ke liye) */
function normalizeBalanceToLeaveTypes(raw: unknown): Array<{ value: string; label: string; available: number }> {
  const out: Array<{ value: string; label: string; available: number }> = []
  if (!raw || typeof raw !== 'object') return out

  const obj = raw as Record<string, unknown>
  const balanceArr = obj.balance as Array<Record<string, unknown>> | undefined
  if (Array.isArray(balanceArr)) {
    for (const item of balanceArr) {
      const name = (item.leaveType ?? item.leave_type ?? item.type ?? item.name ?? '') as string
      const avail = Number(item.available ?? item.balance ?? item.total ?? item.entitled ?? 0)
      const code = (item.code ?? item.leave_type ?? item.leaveType ?? name?.slice(0, 2) ?? '') as string
      const value = code && code.length <= 4 ? code : (name?.replace(/\s+/g, '')?.slice(0, 4) || 'L')
      const label = name ? `${name}${code ? ` (${code})` : ''} – ${avail} available` : `${value} – ${avail} available`
      out.push({ value: value || 'L', label, available: avail })
    }
    return out
  }
  const nameToCode: Record<string, string> = {
    casualLeave: 'CL', casual_leave: 'CL', casual: 'CL',
    sickLeave: 'SL', sick_leave: 'SL', sick: 'SL',
    earnedLeave: 'EL', earned_leave: 'EL', earned: 'EL',
    compensatory: 'CO', compOff: 'CO', comp_off: 'CO',
    maternity: 'ML', paternity: 'PL', wfh: 'WFH'
  }
  const codeToLabel: Record<string, string> = {
    CL: 'Casual Leave', SL: 'Sick Leave', EL: 'Earned Leave',
    CO: 'Compensatory Off', ML: 'Maternity Leave', PL: 'Paternity Leave', WFH: 'Work from Home'
  }
  for (const [key, val] of Object.entries(obj)) {
    if (!val || typeof val !== 'object') continue
    const v = val as Record<string, unknown>
    const avail = Number(v.available ?? v.balance ?? v.total ?? v.entitled ?? 0)
    const code = nameToCode[key] ?? key.replace(/([A-Z])/g, '_$1').toLowerCase().replace(/^_/, '')
    const codeUpper = (nameToCode[key] ?? key.slice(0, 2).toUpperCase()).toUpperCase()
    const label = (codeToLabel[codeUpper] ?? key) + ` (${codeUpper}) – ${avail} available`
    out.push({ value: codeUpper, label, available: avail })
  }
  return out
}

/** Backend se jo response aaye waisa hi dikhane ke liye – message / error / body use karta hai */
function getBackendErrorMessage(error: unknown): string {
  const err = error as { response?: { data?: unknown; status?: number }; message?: string }
  const data = err?.response?.data
  if (typeof data === 'string' && data.trim()) return data
  if (data && typeof data === 'object') {
    const o = data as Record<string, unknown>
    if (typeof o.message === 'string' && o.message.trim()) return o.message
    if (typeof o.error === 'string' && o.error.trim()) return o.error
    if (typeof o.detail === 'string' && o.detail.trim()) return o.detail
    if (typeof o.msg === 'string' && o.msg.trim()) return o.msg
  }
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export default function ApplyLeavePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [markTodayLoading, setMarkTodayLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [totalDays, setTotalDays] = useState(0)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [leaveTypesFromApi, setLeaveTypesFromApi] = useState<Array<{ value: string; label: string; available: number }>>([])
  const [balanceLoading, setBalanceLoading] = useState(true)
  const [handoverEmployees, setHandoverEmployees] = useState<Array<{ id: string; name: string; storeOrOffice: string }>>([])
  const [handoverEmployeesLoading, setHandoverEmployeesLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  
  const [formData, setFormData] = useState({
    leaveType: '',
    leaveDuration: 'single',
    startDate: '',
    endDate: '',
    halfDayOption: 'first',
    reason: '',
    phoneNumber: '',
    email: '',
    emergencyContact: '',
    handoverTo: '',
    workNotes: '',
    importantDeadlines: '',
    assignSubstitute: false,
    substituteEmployee: ''
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Fetch leave balance and build leave type dropdown (API se)
  useEffect(() => {
    if (!mounted) return
    let cancelled = false
    setBalanceLoading(true)
    apiClient
      .get('/api/leaves/balance')
      .then((res) => {
        if (cancelled) return
        const envelope = (res as { data?: unknown }).data
        const raw = (envelope && typeof envelope === 'object' && (envelope as Record<string, unknown>).data != null)
          ? (envelope as Record<string, unknown>).data
          : envelope
        const list = normalizeBalanceToLeaveTypes(raw)
        if (list.length > 0) setLeaveTypesFromApi(list)
      })
      .catch(() => {
        if (!cancelled) setLeaveTypesFromApi([])
      })
      .finally(() => {
        if (!cancelled) setBalanceLoading(false)
      })
    return () => { cancelled = true }
  }, [mounted])

  // Current user's department and employeeId for Handover To (same department colleagues only)
  const user = useAuthStore((s) => s.user)
  const userRec = user ? (user as unknown as Record<string, unknown>) : null
  const userDepartment = userRec
    ? toDeptValue(userRec.department as string | { id?: string; _id?: string; name?: string; code?: string } | null | undefined)
    : ''
  const userEmployeeId = user?.employeeId ?? (userRec?.employee_id as string | undefined)

  // Fetch employees for Handover To dropdown – same department only (employee view)
  useEffect(() => {
    if (!mounted) return
    let cancelled = false
    setHandoverEmployeesLoading(true)
    const params: Record<string, string | number> = { limit: 200, page: 1 }
    if (userDepartment?.trim()) {
      params.department = userDepartment.trim()
      params.departmentId = userDepartment.trim()
    }
    apiClient
      .get('/api/hr/employees', { params })
      .then((res) => {
        if (cancelled) return
        const envelope = (res as { data?: unknown }).data
        const raw = (envelope && typeof envelope === 'object' && (envelope as Record<string, unknown>).data != null)
          ? (envelope as Record<string, unknown>).data
          : envelope
        const list = Array.isArray(raw) ? raw : (raw as Record<string, unknown>)?.employees ?? (raw as Record<string, unknown>)?.data ?? []
        const employees = (list as Record<string, unknown>[]).map((emp: Record<string, unknown>) => {
          const rawName = (emp.fullName ?? emp.name ?? `${String(emp.firstName ?? '')} ${String(emp.lastName ?? '')}`.trim()) || emp.employeeId
          const name = String(rawName ?? '')
          const storeOrOffice = String(emp.storeName ?? emp.store ?? emp.office ?? emp.officeName ?? emp.workLocation ?? '')
          const id = String(emp.employeeId ?? emp.id ?? emp._id ?? name)
          return { id, name: name || 'Unknown', storeOrOffice: storeOrOffice || '–' }
        })
          .filter((e) => e.id && e.name !== 'Unknown')
          .filter((e) => !userEmployeeId || e.id !== userEmployeeId)
        setHandoverEmployees(employees)
      })
      .catch(() => {
        if (!cancelled) setHandoverEmployees([])
      })
      .finally(() => {
        if (!cancelled) setHandoverEmployeesLoading(false)
      })
    return () => { cancelled = true }
  }, [mounted, userDepartment, userEmployeeId])

  // Calculate total days when dates change
  useEffect(() => {
    if (formData.startDate && formData.endDate && formData.leaveDuration === 'multiple') {
      const start = new Date(formData.startDate)
      const end = new Date(formData.endDate)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
      setTotalDays(diffDays)
    } else if (formData.startDate && formData.leaveDuration === 'single') {
      setTotalDays(1)
    } else if (formData.startDate && formData.leaveDuration === 'half') {
      setTotalDays(0.5)
    } else {
      setTotalDays(0)
    }
  }, [formData.startDate, formData.endDate, formData.leaveDuration])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setSelectedFiles(prev => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    setLoading(true)
    try {
      const endDate = formData.endDate || formData.startDate
      const payload = {
        leaveType: formData.leaveType,
        fromDate: formData.startDate,
        toDate: endDate,
        reason: formData.reason,
        halfDay: formData.leaveDuration === 'half',
        halfDayOption: formData.leaveDuration === 'half' ? (formData.halfDayOption === 'first' ? 'FIRST_HALF' : 'SECOND_HALF') : undefined
      }
      const res = await apiClient.post('/api/attendance/leave', payload)
      const body = res.data as { success?: boolean; error?: string; message?: string; data?: unknown }
      const ok = body?.success ?? (body?.data != null && !body?.error)
      if (ok) {
        handleBackToShell('hrms_referrer')
      } else {
        setSubmitError((body?.message ?? body?.error) ?? 'Failed to submit leave request')
      }
    } catch (error: unknown) {
      console.error('Error submitting leave request:', error)
      const msg = getBackendErrorMessage(error)
      setSubmitError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkToday = async () => {
    if (!formData.leaveType || !formData.reason.trim()) {
      setSubmitError('Select leave type and enter reason for marking leave today.')
      return
    }
    setSubmitError(null)
    setMarkTodayLoading(true)
    try {
      const res = await apiClient.post('/api/hr/leave/mark-today', {
        leave_type: formData.leaveType,
        reason: formData.reason.trim()
      })
      const body = res.data as { success?: boolean; error?: string; message?: string; data?: unknown }
      const ok = body?.success ?? (body?.data != null && !body?.error)
      if (ok) {
        handleBackToShell('hrms_referrer')
      } else {
        setSubmitError(
          (body?.message ?? body?.error) ??
            (body?.error === 'ALREADY_EXISTS' ? 'You are already on leave for today.' : 'Failed to mark leave for today')
        )
      }
    } catch (error: unknown) {
      console.error('Error marking leave for today:', error)
      setSubmitError(getBackendErrorMessage(error))
    } finally {
      setMarkTodayLoading(false)
    }
  }

  const defaultLeaveTypes = [
    { value: 'EL', label: 'Earned Leave (EL) – 0 available', available: 0 },
    { value: 'CL', label: 'Casual Leave (CL) – 0 available', available: 0 },
    { value: 'SL', label: 'Sick Leave (SL) – 0 available', available: 0 },
    { value: 'CO', label: 'Compensatory Off (CO) – 0 available', available: 0 }
  ]
  const leaveTypes = leaveTypesFromApi.length > 0 ? leaveTypesFromApi : defaultLeaveTypes

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Simple Header - No Navbar/Sidebar */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  // Go back to shell dashboard
                  handleBackToShell('hrms_referrer')
                }}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Apply for Leave</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Fill in the details below to submit your leave application</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="space-y-6">

        {/* Form Header */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Plus className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Apply Leave Request</CardTitle>
            </div>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Fill in the details below to submit your leave application
            </CardDescription>
          </CardHeader>
        </Card>

        {submitError && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-800 dark:text-red-200">
            {submitError}
          </div>
        )}

        {/* Quick: Mark leave for today */}
        <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <Zap className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Quick: Mark leave for today</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleMarkToday}
                disabled={markTodayLoading || !formData.leaveType || !formData.reason.trim()}
                className="border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200"
              >
                {markTodayLoading ? 'Marking...' : 'Mark leave for today'}
              </Button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Select leave type and reason above, then use this to mark today only.</p>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Leave Type */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE TYPE <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.leaveType}
                onValueChange={(value) => setFormData({ ...formData, leaveType: value })}
                required
                disabled={mounted && balanceLoading}
              >
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder={mounted && balanceLoading ? 'Loading leave balance...' : 'Select Leave Type'} />
                </SelectTrigger>
                <SelectContent>
                  {leaveTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Leave Duration */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE DURATION <span className="text-red-500">*</span>
              </Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="single"
                    name="duration"
                    value="single"
                    checked={formData.leaveDuration === 'single'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="single" className="text-gray-700 dark:text-gray-300">Single Day</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="multiple"
                    name="duration"
                    value="multiple"
                    checked={formData.leaveDuration === 'multiple'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="multiple" className="text-gray-700 dark:text-gray-300">Multiple Days</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="half"
                    name="duration"
                    value="half"
                    checked={formData.leaveDuration === 'half'}
                    onChange={(e) => setFormData({ ...formData, leaveDuration: e.target.value })}
                    className="h-4 w-4 text-blue-600"
                  />
                  <Label htmlFor="half" className="text-gray-700 dark:text-gray-300">Half Day (First Half / Second Half)</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Date Selection */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                  START DATE <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              {formData.leaveDuration === 'multiple' && (
                <div>
                  <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                    END DATE <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                    min={formData.startDate}
                    className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Calculated Days: {totalDays} day{totalDays !== 1 ? 's' : ''}
                  </p>
                </div>
              )}

              {formData.leaveDuration === 'half' && (
                <div>
                  <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                    HALF DAY OPTION
                  </Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="first"
                        name="halfDay"
                        value="first"
                        checked={formData.halfDayOption === 'first'}
                        onChange={(e) => setFormData({ ...formData, halfDayOption: e.target.value })}
                        className="h-4 w-4 text-blue-600"
                      />
                      <Label htmlFor="first" className="text-gray-700 dark:text-gray-300">First Half (Morning)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id="second"
                        name="halfDay"
                        value="second"
                        checked={formData.halfDayOption === 'second'}
                        onChange={(e) => setFormData({ ...formData, halfDayOption: e.target.value })}
                        className="h-4 w-4 text-blue-600"
                      />
                      <Label htmlFor="second" className="text-gray-700 dark:text-gray-300">Second Half (Afternoon)</Label>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Total Days */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                TOTAL DAYS
              </Label>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total Working Days: <span className="font-semibold text-gray-900 dark:text-white">{totalDays} day(s)</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  (Excluding weekends and holidays)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Reason */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                REASON FOR LEAVE <span className="text-red-500">*</span>
              </Label>
              <Textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
                minLength={20}
                rows={4}
                placeholder="Enter detailed reason..."
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Character Count: {formData.reason.length}/500
              </p>
            </CardContent>
          </Card>

          {/* Contact Details */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                CONTACT DETAILS DURING LEAVE
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <Phone className="h-4 w-4 inline mr-2" />
                  Phone Number
                </Label>
                <Input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+91 ___________"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <Mail className="h-4 w-4 inline mr-2" />
                  Email
                </Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@company.com"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">
                  <User className="h-4 w-4 inline mr-2" />
                  Emergency Contact
                </Label>
                <Input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="Name, Phone"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            </CardContent>
          </Card>

          {/* Handover / Work Arrangements */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                HANDOVER / WORK ARRANGEMENTS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Handover To</Label>
                <Select
                  value={formData.handoverTo}
                  onValueChange={(value) => setFormData({ ...formData, handoverTo: value })}
                  disabled={mounted && handoverEmployeesLoading}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue placeholder={mounted && handoverEmployeesLoading ? 'Loading colleagues...' : 'Select Colleague'} />
                  </SelectTrigger>
                  <SelectContent>
                    {handoverEmployees.length === 0 && !handoverEmployeesLoading && (
                      <SelectItem value="_none" disabled>No colleagues found</SelectItem>
                    )}
                    {handoverEmployees.map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.name} {emp.storeOrOffice !== '–' ? `– ${emp.storeOrOffice}` : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Work Notes</Label>
                <Textarea
                  value={formData.workNotes}
                  onChange={(e) => setFormData({ ...formData, workNotes: e.target.value })}
                  rows={3}
                  placeholder="Describe pending work/tasks"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300 mb-2 block">Important Deadlines</Label>
                <Textarea
                  value={formData.importantDeadlines}
                  onChange={(e) => setFormData({ ...formData, importantDeadlines: e.target.value })}
                  rows={2}
                  placeholder="Any critical deadlines"
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                ATTACHMENTS (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-blue-600 dark:text-blue-400 hover:underline">Upload Files</span>
                </Label>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Supported: PDF, JPG, PNG (Max 5MB per file)
                </p>
              </div>
              
              {selectedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900/50 rounded">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{file.name}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Leave Balance Preview */}
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <Label className="text-gray-900 dark:text-white font-semibold mb-3 block">
                LEAVE BALANCE PREVIEW
              </Label>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Current Balance:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">12 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Applied Days:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{totalDays} days</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-blue-200 dark:border-blue-800">
                  <span className="text-gray-900 dark:text-white font-semibold">Remaining After Approval:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {12 - totalDays} days
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleBackToShell('hrms_referrer')}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-600"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                // Save as draft functionality
                }}
              className="dark:bg-gray-700 dark:text-white dark:border-gray-600"
            >
              Save as Draft
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </form>
        </div>
      </main>
    </div>
  )
}
