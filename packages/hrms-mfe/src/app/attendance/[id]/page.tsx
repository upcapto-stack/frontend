'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { getErrorMessage } from '@/lib/api-utils'
import { apiUtils, toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { pickAttendanceDepartmentLabel, pickAttendanceStoreLabel, toDeptValue } from '@/lib/dept-utils'
import { extractPunchInSelfie, extractPunchOutSelfie } from '@/lib/attendance-record-fields'
import { PunchInSelfieThumb } from '@/components/attendance/PunchInSelfieThumb'
import { ReverseGeocodeCell } from '@/components/attendance/ReverseGeocodeCell'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Clock,
  ChevronRight,
  Edit,
  Trash2,
  LogIn,
  LogOut,
  MapPin,
  Calendar,
  Timer,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  Award,
  Camera,
  Image as ImageIcon,
  Copy,
  Loader2,
  Hash,
  Briefcase,
} from 'lucide-react'

function stringField(v: unknown): string {
  if (v == null) return ''
  if (typeof v === 'string') return v.trim()
  if (typeof v === 'number') return String(v)
  return ''
}

function latLngFromLocation(loc: unknown): { lat: number; lng: number } | null {
  if (!loc || typeof loc !== 'object') return null
  const o = loc as Record<string, unknown>
  const latRaw = o.latitude ?? o.lat
  const lngRaw = o.longitude ?? o.lng ?? o.lon
  const lat = typeof latRaw === 'number' ? latRaw : typeof latRaw === 'string' ? parseFloat(latRaw) : NaN
  const lng = typeof lngRaw === 'number' ? lngRaw : typeof lngRaw === 'string' ? parseFloat(lngRaw) : NaN
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

function formatLongDate(iso: string): string {
  if (!iso) return ''
  const s = iso.slice(0, 10)
  try {
    const d = new Date(`${s}T12:00:00`)
    if (Number.isNaN(d.getTime())) return iso
    return d.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}

function parseNotesSegments(notes: string): string[] {
  if (!notes?.trim()) return []
  return notes
    .split(/\s*\|\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function formatIsoDateTime(v: unknown): string {
  if (v == null || v === '') return ''
  const s = typeof v === 'string' ? v : String(v)
  try {
    const d = new Date(s)
    if (Number.isNaN(d.getTime())) return s
    return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return s
  }
}

export default function AttendanceDetailPage() {
  const router = useRouter()
  const params = useParams()
  const attendanceId = params?.id
  const [isLoading, setIsLoading] = useState(true)
  const [notification, setNotification] = useState({ type: '', message: '' })
  const [attendance, setAttendance] = useState<Record<string, any> | null>(null)
  const [rawRecord, setRawRecord] = useState<Record<string, unknown> | null>(null)
  const [deptEnriching, setDeptEnriching] = useState(false)

  // Map backend record — gateways use clockIn/check_in_time, nested employee, S3 selfie URLs, etc.
  const mapRecordToDisplay = (record: any): Record<string, any> => {
    if (!record || typeof record !== 'object') return {}
    const r = record as Record<string, unknown>
    const emp = r.employee != null && typeof r.employee === 'object' ? (r.employee as Record<string, unknown>) : null

    const checkInRaw =
      r.checkIn ??
      r.check_in ??
      r.clockIn ??
      r.clock_in ??
      r.check_in_time ??
      r.checkInTime ??
      r.punchIn ??
      null
    const checkOutRaw =
      r.checkOut ??
      r.check_out ??
      r.clockOut ??
      r.clock_out ??
      r.check_out_time ??
      r.checkOutTime ??
      r.punchOut ??
      null

    const dateRaw = r.date ?? r.attendanceDate ?? r.workDate
    const dateStr = dateRaw
      ? typeof dateRaw === 'string'
        ? dateRaw.slice(0, 10)
        : String(dateRaw).slice(0, 10)
      : ''

    const cinObj =
      checkInRaw && typeof checkInRaw === 'object' ? (checkInRaw as Record<string, unknown>) : null
    const locationStr =
      toDisplayLocation(r.location) ||
      (typeof r.location === 'string' ? r.location : '') ||
      (r.location && typeof r.location === 'object' && (r.location as { address?: string }).address) ||
      toDisplayLocation(cinObj?.location) ||
      ''

    const deptLabel =
      pickAttendanceDepartmentLabel(r) ||
      toDeptValue((r.department ?? emp?.department) as Parameters<typeof toDeptValue>[0]) ||
      '—'

    const recFlat = r as Record<string, unknown>
    const inSelfie = extractPunchInSelfie(recFlat)
    const outSelfie = extractPunchOutSelfie(recFlat)
    const checkInPhoto =
      inSelfie ??
      (cinObj?.selfie as string | undefined) ??
      (cinObj?.photo as string | undefined) ??
      null
    const coutObj =
      checkOutRaw && typeof checkOutRaw === 'object' ? (checkOutRaw as Record<string, unknown>) : null
    const checkOutPhoto =
      outSelfie ??
      (coutObj?.selfie as string | undefined) ??
      (coutObj?.photo as string | undefined) ??
      null

    const th = r.totalHours ?? r.total_hours ?? r.hoursWorked ?? r.durationHours
    const totalHours = typeof th === 'number' ? th : typeof th === 'string' ? parseFloat(th) || 0 : Number(th) || 0

    const employeeIdResolved =
      stringField(r.employeeId) ||
      stringField(r.employee_id) ||
      stringField(emp?.id) ||
      stringField(emp?._id) ||
      ''

    return {
      id: r.id ?? r._id ?? r.attendanceId,
      employeeId: employeeIdResolved || undefined,
      employeeCode:
        stringField(r.employeeCode) ||
        stringField(r.empCode) ||
        stringField(emp?.employeeCode) ||
        stringField(emp?.empCode) ||
        stringField(emp?.code),
      storeLabel: pickAttendanceStoreLabel(r),
      recordCreatedAt: r.createdAt ?? r.created_at,
      recordUpdatedAt: r.updatedAt ?? r.updated_at,
      source: stringField(r.source ?? r.punchSource ?? r.entrySource ?? r.createdBy),
      employee:
        (typeof r.employeeName === 'string' && r.employeeName) ||
        (typeof r.employee_name === 'string' && r.employee_name) ||
        (typeof emp?.name === 'string' && emp.name) ||
        (typeof emp?.fullName === 'string' && emp.fullName) ||
        String(r.employeeId ?? r.employee_id ?? '—'),
      department: deptLabel,
      checkIn: checkInRaw ?? null,
      checkOut: checkOutRaw ?? null,
      totalHours,
      status: r.status ?? r.attendanceStatus ?? 'present',
      location: locationStr || r.location,
      overtime: r.overtime ?? r.overtimeHours ?? 0,
      rating: r.rating ?? null,
      date: dateStr,
      notes: (r.notes ?? r.remarks ?? r.comment ?? '') as string,
      breakStart: r.breakStart ?? null,
      breakEnd: r.breakEnd ?? null,
      breakDuration: r.breakDuration ?? null,
      checkInPhoto,
      checkOutPhoto,
      checkInLocation: cinObj?.location ?? (r.checkInLocation as object | undefined) ?? null,
      checkOutLocation: coutObj?.location ?? (r.checkOutLocation as object | undefined) ?? null,
    }
  }

  function unwrapAttendancePayload(res: unknown): Record<string, unknown> | null {
    if (res == null || typeof res !== 'object') return null
    const o = res as Record<string, unknown>
    const d = o.data
    if (d != null && typeof d === 'object' && !Array.isArray(d)) {
      const inner = d as Record<string, unknown>
      if (inner.data != null && typeof inner.data === 'object' && !Array.isArray(inner.data)) {
        return inner.data as Record<string, unknown>
      }
      return inner
    }
    return o as Record<string, unknown>
  }

  const fetchAttendanceData = async () => {
    if (!attendanceId) return
    try {
      setIsLoading(true)
      setNotification({ type: '', message: '' })
      const response = await apiUtils.get<any>(`/api/attendance/${attendanceId}`)
      const record = unwrapAttendancePayload(response)
      if (record && (record.id || record._id || record.attendanceId)) {
        setRawRecord(record)
        setAttendance(mapRecordToDisplay(record))
      } else {
        setRawRecord(null)
        setAttendance(null)
        setNotification({ type: 'error', message: 'Record not found' })
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
      setRawRecord(null)
      setAttendance(null)
      setNotification({ type: 'error', message: getErrorMessage(error) || 'Failed to load attendance record' })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendanceData()
  }, [attendanceId])

  /** When attendance payload omits department, hydrate from HR employee profile. */
  useEffect(() => {
    if (!rawRecord || !attendance) return
    const dept = String(attendance.department ?? '').trim()
    const missingDept = !dept || dept === '—' || dept === '-'
    if (!missingDept) return

    const empObj =
      rawRecord.employee != null && typeof rawRecord.employee === 'object'
        ? (rawRecord.employee as Record<string, unknown>)
        : null
    const empId =
      stringField(attendance.employeeId) ||
      stringField(rawRecord.employeeId) ||
      stringField(rawRecord.employee_id) ||
      stringField(empObj?.id) ||
      stringField(empObj?._id)

    if (!empId) return

    let cancelled = false
    setDeptEnriching(true)
    apiUtils
      .get<unknown>(`/api/hr/employees/${encodeURIComponent(empId)}`)
      .then((res) => {
        const row = unwrapAttendancePayload(res)
        if (!row || typeof row !== 'object') return
        const merged = { ...(row as Record<string, unknown>), employee: row }
        const label =
          pickAttendanceDepartmentLabel(merged) ||
          toDeptValue((row as Record<string, unknown>).department as Parameters<typeof toDeptValue>[0])
        const s = String(label ?? '').trim()
        if (!cancelled && s && s !== '—') {
          setAttendance((a) => (a ? { ...a, department: s } : a))
        }
      })
      .catch(() => {
        /* keep placeholder */
      })
      .finally(() => {
        if (!cancelled) setDeptEnriching(false)
      })
    return () => {
      cancelled = true
    }
  }, [rawRecord, attendance?.id])

  const getStatusColor = (status: string) => {
    const key = status.toLowerCase().replace(/\s+/g, '-').replace(/_/g, '-')
    switch (key) {
      case 'present':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'late':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'absent':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'half-day':
      case 'halfday':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this attendance record?')) return
    try {
      await apiUtils.delete(`/api/attendance/${attendanceId}`)
      setNotification({ type: 'success', message: 'Attendance record deleted successfully' })
      setTimeout(() => router.push('/attendance'), 1500)
    } catch (error) {
      console.error('Error deleting attendance:', error)
      setNotification({ type: 'error', message: getErrorMessage(error) || 'Failed to delete attendance record' })
    }
  }

  // Auto-hide notifications
  const hideNotification = () => {
    setNotification({ type: '', message: '' })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading attendance details...</p>
        </div>
      </div>
    )
  }

  if (!attendance) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Record not found</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-6">This attendance record may have been removed or the ID is invalid.</p>
          <Link
            href="/attendance"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            <span>Back to Attendance</span>
          </Link>
        </div>
      </div>
    )
  }

  const statusKey = String(attendance.status ?? 'present')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/_/g, '-')
  const deptLine = toDeptValue(attendance.department)
  const notesParts = parseNotesSegments(String(attendance.notes ?? ''))
  const inCoords = latLngFromLocation(attendance.checkInLocation)
  const outCoords = latLngFromLocation(attendance.checkOutLocation)
  const totalH = Number(attendance.totalHours)
  const otH = Number(attendance.overtime)

  const copyId = () => {
    const id = String(attendance.id ?? '')
    if (id && typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Notification */}
      {notification.message && (
        <div className="fixed top-4 right-4 z-50">
          <div className={`flex items-center space-x-2 px-4 py-3 rounded-lg shadow-lg ${
            notification.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
            notification.type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
            notification.type === 'info' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
            'bg-gray-100 text-gray-800 border border-gray-200'
          }`}>
            {notification.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {notification.type === 'error' && <XCircle className="w-5 h-5" />}
            {notification.type === 'info' && <AlertCircle className="w-5 h-5" />}
            <span className="text-sm font-medium">{notification.message}</span>
            <button onClick={hideNotification} className="ml-2 text-gray-500 hover:text-gray-700">
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/attendance" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Attendance</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Attendance Details</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">View attendance information</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link
                href={`/attendance/${attendanceId}/edit`}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit Attendance
              </Link>
              <button
                onClick={handleDelete}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 pb-12">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card className="border-slate-200/80 bg-white/80 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/60">
            <CardHeader className="pb-2">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-xl font-bold text-white shadow-md">
                    {(attendance.employee || '—')
                      .toString()
                      .split(' ')
                      .filter(Boolean)
                      .map((n: string) => n[0])
                      .join('')
                      .slice(0, 2) || '—'}
                  </div>
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-2xl tracking-tight">{attendance.employee}</CardTitle>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${getStatusColor(statusKey)}`}
                      >
                        {String(attendance.status ?? '—').replace(/_/g, ' ').toUpperCase()}
                      </span>
                      {attendance.rating != null && attendance.rating !== '' && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                          <Award className="h-3.5 w-3.5" />
                          {String(attendance.rating)}
                        </span>
                      )}
                    </div>
                    <CardDescription className="text-base text-slate-600 dark:text-slate-300">
                      {formatLongDate(attendance.date)}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {attendance.employeeCode ? (
                        <Badge variant="secondary" className="font-normal">
                          <Hash className="mr-1 h-3 w-3" />
                          {attendance.employeeCode}
                        </Badge>
                      ) : null}
                      {attendance.storeLabel ? (
                        <Badge variant="secondary" className="font-normal">
                          <Briefcase className="mr-1 h-3 w-3" />
                          {attendance.storeLabel}
                        </Badge>
                      ) : null}
                      {attendance.id ? (
                        <button
                          type="button"
                          onClick={copyId}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                          title="Copy record ID"
                        >
                          <Copy className="h-3 w-3" />
                          <span className="max-w-[200px] truncate font-mono">{String(attendance.id)}</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Department
                  </p>
                  <p className="max-w-[min(100%,20rem)] text-right text-lg font-semibold text-slate-900 dark:text-white">
                    {deptEnriching && (!deptLine || deptLine === '—') ? (
                      <span className="inline-flex items-center gap-2 text-base font-normal text-slate-500">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Resolving from employee profile…
                      </span>
                    ) : (
                      deptLine || '—'
                    )}
                  </p>
                </div>
              </div>
            </CardHeader>
            {(attendance.recordCreatedAt || attendance.recordUpdatedAt || attendance.source) && (
              <CardContent className="grid gap-3 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400 sm:grid-cols-3">
                {attendance.recordCreatedAt ? (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Created</p>
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {formatIsoDateTime(attendance.recordCreatedAt)}
                    </p>
                  </div>
                ) : null}
                {attendance.recordUpdatedAt ? (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Updated</p>
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {formatIsoDateTime(attendance.recordUpdatedAt)}
                    </p>
                  </div>
                ) : null}
                {attendance.source ? (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Source</p>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{attendance.source}</p>
                  </div>
                ) : null}
              </CardContent>
            )}
          </Card>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardContent className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Check in
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  {toDisplayTime(attendance.checkIn) || '—'}
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardContent className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Check out
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                  {toDisplayTime(attendance.checkOut) || '—'}
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardContent className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Net hours
                </p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
                  {Number.isFinite(totalH) ? totalH.toFixed(2) : '—'}h
                </p>
              </CardContent>
            </Card>
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardContent className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Overtime
                </p>
                <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
                  {Number.isFinite(otH) ? otH.toFixed(2) : '—'}h
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-lg">Time</CardTitle>
                <CardDescription>Clock events and worked duration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <LogIn className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Check in</p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {toDisplayTime(attendance.checkIn) || '—'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <LogOut className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Check out</p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {toDisplayTime(attendance.checkOut) || '—'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Timer className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Total hours</p>
                    <p className="font-medium tabular-nums text-slate-900 dark:text-white">
                      {Number.isFinite(totalH) ? totalH.toFixed(2) : '—'}h
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Overtime</p>
                    <p className="font-medium tabular-nums text-slate-900 dark:text-white">
                      {Number.isFinite(otH) ? otH.toFixed(2) : '—'}h
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-lg">Workplace & location</CardTitle>
                <CardDescription>Where this day was logged</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Location label</p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {toDisplayLocation(attendance.location) ||
                        (typeof attendance.location === 'string' ? attendance.location : '') ||
                        '—'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Department</p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {deptEnriching && (!deptLine || deptLine === '—') ? (
                        <span className="inline-flex items-center gap-2 text-slate-500">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Loading…
                        </span>
                      ) : (
                        deptLine || '—'
                      )}
                    </p>
                  </div>
                </div>
                {attendance.storeLabel ? (
                  <div className="flex gap-3">
                    <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">Store / site</p>
                      <p className="font-medium text-slate-900 dark:text-white">{attendance.storeLabel}</p>
                    </div>
                  </div>
                ) : null}
                <div className="flex gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">Work date</p>
                    <p className="font-medium text-slate-900 dark:text-white">{attendance.date}</p>
                    <p className="text-xs text-slate-500">{formatLongDate(attendance.date)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {attendance.notes ? (
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-lg">Notes & system messages</CardTitle>
                <CardDescription>Split from pipe-separated audit text when available</CardDescription>
              </CardHeader>
              <CardContent>
                {notesParts.length > 1 ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-800 dark:text-slate-200">
                    {notesParts.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">{attendance.notes}</p>
                )}
              </CardContent>
            </Card>
          ) : null}

          <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
            <CardHeader className="flex flex-row items-center gap-2 space-y-0">
              <Camera className="h-5 w-5 text-blue-600" />
              <div>
                <CardTitle className="text-lg">Photo verification</CardTitle>
                <CardDescription>Check-in and check-out captures (if provided)</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <LogIn className="h-4 w-4" />
                    <p className="text-sm font-semibold">Check in</p>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80">
                    {attendance.checkInPhoto ? (
                      <div className="flex justify-center p-3">
                        <PunchInSelfieThumb src={String(attendance.checkInPhoto)} />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
                        <ImageIcon className="h-10 w-10 text-slate-400" />
                        <p className="text-sm text-slate-500 dark:text-slate-400">No check-in photo</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    <p>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Punch time: </span>
                      {toDisplayTime(attendance.checkIn) || '—'}
                    </p>
                    {inCoords ? (
                      <ReverseGeocodeCell lat={inCoords.lat} lng={inCoords.lng} />
                    ) : attendance.checkInLocation ? (
                      <span className="text-slate-500">Location metadata present (no coordinates).</span>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                    <LogOut className="h-4 w-4" />
                    <p className="text-sm font-semibold">Check out</p>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80">
                    {attendance.checkOutPhoto ? (
                      <div className="flex justify-center p-3">
                        <PunchInSelfieThumb src={String(attendance.checkOutPhoto)} />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
                        <ImageIcon className="h-10 w-10 text-slate-400" />
                        <p className="text-sm text-slate-500 dark:text-slate-400">No check-out photo</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    <p>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Punch time: </span>
                      {toDisplayTime(attendance.checkOut) || '—'}
                    </p>
                    {outCoords ? (
                      <ReverseGeocodeCell lat={outCoords.lat} lng={outCoords.lng} />
                    ) : attendance.checkOutLocation ? (
                      <span className="text-slate-500">Location metadata present (no coordinates).</span>
                    ) : null}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {attendance.breakStart && attendance.breakEnd && (
            <Card className="border-slate-200/80 bg-white/70 dark:border-slate-700/80 dark:bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-lg">Break</CardTitle>
                <CardDescription>Recorded break window</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
                    <LogOut className="mx-auto mb-2 h-6 w-6 text-orange-600" />
                    <p className="text-xs uppercase tracking-wide text-slate-500">Start</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakStart}</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
                    <LogIn className="mx-auto mb-2 h-6 w-6 text-emerald-600" />
                    <p className="text-xs uppercase tracking-wide text-slate-500">End</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakEnd}</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
                    <Timer className="mx-auto mb-2 h-6 w-6 text-sky-600" />
                    <p className="text-xs uppercase tracking-wide text-slate-500">Duration</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{attendance.breakDuration}h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
