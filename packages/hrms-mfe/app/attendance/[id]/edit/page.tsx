'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiUtils } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save, X, CheckCircle, XCircle, Clock, MapPin, User, Building, Calendar } from 'lucide-react'
import { toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { pickAttendanceDepartmentLabel, pickAttendanceStoreLabel, toDeptValue } from '@/lib/dept-utils'

function attendanceStatusToSelectValue(status: string): string {
  const k = String(status ?? '')
    .trim()
    .toLowerCase()
    .replace(/-/g, '_')
    .replace(/\s+/g, '_')
  const m: Record<string, string> = {
    present: 'Present',
    absent: 'Absent',
    half_day: 'Half Day',
    on_leave: 'On Leave',
    holiday: 'Holiday',
  }
  return m[k] || ''
}

export default function AttendanceEditPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [attendance, setAttendance] = useState({
    employee: {
      name: '',
      employeeId: '',
      department: '',
      store: '',
      manager: ''
    },
    date: '',
    status: '',
    checkIn: '',
    checkOut: '',
    totalHours: '',
    breakStart: '',
    breakEnd: '',
    totalBreakTime: '',
    overtimeHours: '',
    overtimeReason: '',
    checkInLocation: '',
    checkOutLocation: '',
    hrComments: ''
  })

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true)
      try {
        const res = await apiUtils.get<unknown>(`/api/attendance/${resolvedParams.id}`)
        const raw = (res as any)?.data ?? res
        const data = raw?.data ?? raw
        if (data) {
          const dateStr = typeof data.date === 'string' ? data.date.slice(0, 10) : ''
          setAttendance({
            employee: {
              name: data.employee?.name || data.employeeName || '',
              employeeId: data.employee?.employeeId || data.employeeId || '',
              department: pickAttendanceDepartmentLabel(data),
              store: pickAttendanceStoreLabel(data),
              manager: toDeptValue(data.employee?.manager ?? data.manager) || '',
            },
            date: dateStr || '',
            status: attendanceStatusToSelectValue(String(data.status ?? '')) || '',
            checkIn: toDisplayTime(data.check_in_time ?? data.checkIn) || (typeof data.check_in_time === 'string' ? data.check_in_time?.slice(11, 16) : '') || (typeof data.checkIn === 'string' ? data.checkIn : ''),
            checkOut: toDisplayTime(data.check_out_time ?? data.checkOut) || (typeof data.check_out_time === 'string' ? data.check_out_time?.slice(11, 16) : '') || (typeof data.checkOut === 'string' ? data.checkOut : ''),
            totalHours: (data.total_hours?.toString() ?? data.totalHours?.toString()) || '',
            breakStart: data.breakStart || '',
            breakEnd: data.breakEnd || '',
            totalBreakTime: data.totalBreakTime?.toString() || '',
            overtimeHours: data.overtimeHours?.toString() || data.overtime?.toString() || '',
            overtimeReason: data.overtimeReason || '',
            checkInLocation: toDisplayLocation(data.checkInLocation ?? data.location) || (typeof (data.checkInLocation ?? data.location) === 'string' ? (data.checkInLocation ?? data.location) : ''),
            checkOutLocation: toDisplayLocation(data.checkOutLocation ?? data.location) || (typeof (data.checkOutLocation ?? data.location) === 'string' ? (data.checkOutLocation ?? data.location) : ''),
            hrComments: (data.notes ?? data.hrComments) || ''
          })
        }
      } catch (error) {
        console.error('Error fetching attendance:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendance()
  }, [resolvedParams.id])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setAttendance(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }))
    } else {
      setAttendance(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  // Map UI status to backend: present | absent | on_leave | holiday | half_day
  const statusToBackend: Record<string, string> = {
    Present: 'present',
    present: 'present',
    Absent: 'absent',
    absent: 'absent',
    'Half Day': 'half_day',
    half_day: 'half_day',
    'On Leave': 'on_leave',
    on_leave: 'on_leave',
    Holiday: 'holiday',
    holiday: 'holiday',
  }

  // Build ISO instant from local calendar date + wall time (avoid `${d}T...Z` which treats hours as UTC).
  const toISOTime = (dateStr: string, timeStr: string): string | null => {
    if (!dateStr?.trim() || !timeStr?.trim()) return null
    const d = dateStr.trim().slice(0, 10)
    const t = timeStr.trim()
    const match = t.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i)
    if (!match) return null
    let h = parseInt(match[1], 10)
    const m = parseInt(match[2], 10)
    const ap = (match[4] || '').toUpperCase()
    if (ap === 'PM' && h !== 12) h += 12
    if (ap === 'AM' && h === 12) h = 0
    const HH = String(h).padStart(2, '0')
    const mm = String(m).padStart(2, '0')
    const ss = match[3] ? String(parseInt(match[3], 10)).padStart(2, '0') : '00'
    const local = new Date(`${d}T${HH}:${mm}:${ss}`)
    if (Number.isNaN(local.getTime())) return null
    return local.toISOString()
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const rawStatus = statusToBackend[attendance.status] || attendance.status || 'present'
      const payload: Record<string, string> = {
        status: rawStatus,
      }
      const c = attendance.hrComments?.trim()
      if (c) payload.notes = c

      // Backends often reject check-in/out when status is leave/absent/holiday (mutually exclusive).
      const clockStatuses = new Set(['present', 'half_day'])
      if (clockStatuses.has(rawStatus)) {
        const checkInIso = toISOTime(attendance.date, attendance.checkIn)
        const checkOutIso = toISOTime(attendance.date, attendance.checkOut)
        if (checkInIso) {
          payload.check_in_time = checkInIso
          payload.checkIn = checkInIso
        }
        if (checkOutIso) {
          payload.check_out_time = checkOutIso
          payload.checkOut = checkOutIso
        }
      }

      const res = await apiUtils.put<unknown>(`/api/attendance/${resolvedParams.id}`, payload)
      const body = res as { success?: boolean; data?: unknown; message?: string; error?: string }
      const success = body?.success !== false && body?.data != null
      if (success) {
        router.push(`/attendance/${resolvedParams.id}`)
      } else {
        alert(body?.message || body?.error || 'Failed to save attendance')
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.response?.data?.error || getErrorMessage(error)
      alert(msg)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    router.push('/attendance')
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading attendance data...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </Link>
            <div className="flex space-x-2">
              <Button onClick={handleCancel} variant="outline">
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
          <h1 className="text-2xl font-bold">Edit Attendance</h1>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Employee Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Employee: {attendance.employee.name}</Label>
              </div>
              <div>
                <Label>Department: {toDeptValue(attendance.employee.department)}</Label>
              </div>
              <div>
                <Label>Store: {attendance.employee.store || '—'}</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={attendance.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Present">Present</SelectItem>
                    <SelectItem value="Absent">Absent</SelectItem>
                    <SelectItem value="Half Day">Half Day</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Holiday">Holiday</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="checkIn">Check In</Label>
                  <Input
                    id="checkIn"
                    value={typeof attendance.checkIn === 'string' ? attendance.checkIn : (toDisplayTime(attendance.checkIn) || '')}
                    onChange={(e) => handleInputChange('checkIn', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="checkOut">Check Out</Label>
                  <Input
                    id="checkOut"
                    value={typeof attendance.checkOut === 'string' ? attendance.checkOut : (toDisplayTime(attendance.checkOut) || '')}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="hrComments">HR Comments</Label>
                <Textarea
                  id="hrComments"
                  value={attendance.hrComments}
                  onChange={(e) => handleInputChange('hrComments', e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}