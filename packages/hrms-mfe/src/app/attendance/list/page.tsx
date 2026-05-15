'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiClient, apiUtils, toDisplayTime } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  pickAttendanceDepartmentLabel,
  pickAttendanceStoreLabel,
  toDeptValue,
} from '@/lib/dept-utils'
import { useDepartmentsList } from '@/hooks/useDepartmentsList'
import { useStoresList } from '@/hooks/useStoresList'
import { fetchAttendanceReports } from '@/core/api'


/** Backend + UI status → one key (e.g. present, on_leave) */
function normalizeAttendanceStatusKey(raw: unknown): string {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/-/g, '_')
    .replace(/\s+/g, '_')
}

const STATUS_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'present', label: 'Present' },
  { value: 'absent', label: 'Absent' },
  { value: 'late', label: 'Late' },
  { value: 'on_leave', label: 'On Leave' },
  { value: 'half_day', label: 'Half Day' },
  { value: 'holiday', label: 'Holiday' },
]

function statusLabelForKey(key: string): string {
  return STATUS_FILTER_OPTIONS.find((o) => o.value === key)?.label ?? key
}

/** Prefer API fields that actually carry status */
function pickRecordStatus(record: Record<string, unknown>): unknown {
  return (
    record?.status ??
    record?.attendanceStatus ??
    record?.attendance_status ??
    (record as { state?: unknown }).state
  )
}

function selectedStatusFilterKey(selected: string): string | null {
  if (!selected || selected === 'all') return null
  return selected
}

export default function AttendanceListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [selectedStore, setSelectedStore] = useState('All Stores')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedDateRange, setSelectedDateRange] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [attendanceRecords, setAttendanceRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  useEffect(() => {
    setPagination((p) => (p.page === 1 ? p : { ...p, page: 1 }))
  }, [searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedEmployee, selectedDateRange])

  const { departments: departmentsFromApi } = useDepartmentsList(true)
  const { stores: storesFromApi } = useStoresList(true)

  /** Value = Mongo id when present (so upstream filter works); else label-only for client-side match */
  const departmentSelectItems = useMemo(() => {
    const items: { value: string; label: string }[] = [{ value: 'All Departments', label: 'All Departments' }]
    for (const d of departmentsFromApi as Record<string, unknown>[]) {
      const label = String(d?.name ?? d?.code ?? '').trim()
      if (!label) continue
      const rawId = d?._id ?? d?.id
      const id = rawId != null ? String(rawId).trim() : ''
      const value = id && /^[a-f0-9]{24}$/i.test(id) ? id : label
      items.push({ value, label })
    }
    return items
  }, [departmentsFromApi])

  const storeOptions = useMemo(() => {
    const names = (storesFromApi as Record<string, unknown>[])
      .map((s) => String(s?.name ?? s?.storeName ?? s?.store_name ?? '').trim())
      .filter(Boolean)
    return ['All Stores', ...Array.from(new Set(names)).sort((a, b) => a.localeCompare(b))]
  }, [storesFromApi])

  const statusOptionsFromData = useMemo(() => {
    const keys = new Set<string>()
    for (const r of attendanceRecords as Record<string, unknown>[]) {
      if (r && typeof r === 'object') {
        const k = normalizeAttendanceStatusKey(pickRecordStatus(r))
        if (k) keys.add(k)
      }
    }
    const ordered = ['present', 'absent', 'late', 'on_leave', 'half_day', 'holiday']
    const rest = [...keys].filter((k) => !ordered.includes(k)).sort((a, b) => a.localeCompare(b))
    const sorted = [...ordered.filter((k) => keys.has(k)), ...rest]
    const fromApi = sorted.map((value) => ({
      value,
      label: statusLabelForKey(value),
    }))
    return [{ value: 'all', label: 'All' }, ...fromApi]
  }, [attendanceRecords])

  useEffect(() => {
    const fetchAttendanceRecords = async () => {
      try {
        setLoading(true)
        const hasFilter =
          selectedDepartment !== 'All Departments' ||
          selectedStore !== 'All Stores' ||
          selectedStatus !== 'all' ||
          Boolean(searchTerm?.trim())
        const requestLimit = hasFilter
          ? Math.min(500, Math.max(100, pagination.limit))
          : pagination.limit

        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: String(requestLimit),
        })

        if (searchTerm) params.append('search', searchTerm)
        // Many attendance APIs match `department` to an id, not a display name — sending a label returns 0 rows.
        if (selectedDepartment && selectedDepartment !== 'All Departments') {
          const d = selectedDepartment.trim()
          if (/^[a-f0-9]{24}$/i.test(d)) params.append('department', d)
        }
        if (selectedStore && selectedStore !== 'All Stores') params.append('store', selectedStore)
        const statusKey = selectedStatusFilterKey(selectedStatus)
        if (statusKey) params.append('status', statusKey)
        if (selectedEmployee && selectedEmployee !== 'All Employees') params.append('employeeId', selectedEmployee)
        if (selectedDateRange && selectedDateRange !== 'All Time') {
          const today = new Date()
          const start = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000))
          params.append('startDate', start.toISOString().split('T')[0])
          params.append('endDate', today.toISOString().split('T')[0])
        }

        const response = (await apiUtils.get('/api/attendance', {
          params: Object.fromEntries(params)
        })) as { data: unknown }
        const result = response.data

        if (result && typeof result === 'object') {
          const envelope = result as { data?: unknown; pagination?: unknown }
          const raw = Array.isArray(result) ? result : (envelope.data || [])
          // Normalize id: backend may send _id (e.g. MongoDB); list and view links need a single id
          const recordsData = Array.isArray(raw)
            ? raw.map((r: any) => ({ ...r, id: r?.id ?? r?._id }))
            : []
          setAttendanceRecords(recordsData)
          const pag = envelope.pagination as Record<string, number | boolean> | undefined
          if (pag && typeof pag === 'object') {
            setPagination((prev) => ({
              page: Number(pag.page ?? prev.page),
              limit: Number(pag.limit ?? prev.limit),
              totalRecords: Number(pag.totalRecords ?? pag.total ?? 0),
              totalPages: Number(pag.totalPages ?? pag.pages ?? 0),
              hasNext: Boolean(pag.hasNext),
              hasPrev: Boolean(pag.hasPrev),
            }))
          }
        }
      } catch (error) {
        console.error('Error fetching attendance records:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendanceRecords()
  }, [
    pagination.page,
    pagination.limit,
    searchTerm,
    selectedDepartment,
    selectedStore,
    selectedStatus,
    selectedEmployee,
    selectedDateRange,
  ])

  const statusSelectOptions = useMemo(() => {
    if (statusOptionsFromData.length > 1) return statusOptionsFromData
    return STATUS_FILTER_OPTIONS
  }, [statusOptionsFromData])

  const filteredRecords = useMemo(() => {
    return (attendanceRecords ?? []).filter((record) => {
      if (!record) return false
      const rec = record as Record<string, unknown>
      const employeeName = String(rec.employeeName ?? (rec.employee as { name?: string })?.name ?? '')
      const employeeId = String(rec.employeeId ?? (rec.employee as { employeeId?: string })?.employeeId ?? '')
      const rawStore = rec.store as unknown
      const storeFromField =
        typeof rawStore === 'string'
          ? rawStore
          : rawStore != null && typeof rawStore === 'object' && 'name' in (rawStore as object)
            ? String((rawStore as { name?: unknown }).name ?? '')
            : rawStore != null
              ? String(rawStore)
              : ''
      const storeLabel = (pickAttendanceStoreLabel(rec) || storeFromField).trim()

      const matchesSearch =
        !searchTerm ||
        employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        storeLabel.toLowerCase().includes(searchTerm.toLowerCase())

      const deptLabel = (
        pickAttendanceDepartmentLabel(rec) ||
        toDeptValue(rec.department as Parameters<typeof toDeptValue>[0])
      ).trim()
      const selectedDeptRow = departmentSelectItems.find((i) => i.value === selectedDepartment)
      const selectedLabel = (selectedDeptRow?.label ?? selectedDepartment).trim()
      const selectedIsId = /^[a-f0-9]{24}$/i.test(selectedDepartment.trim())
      // GET sends `department=<mongoId>`; list rows often have no `department` field — do not re-filter by label/id
      const matchesDepartment =
        !selectedDepartment ||
        selectedDepartment === 'All Departments' ||
        selectedIsId ||
        (Boolean(selectedLabel) && deptLabel.toLowerCase() === selectedLabel.toLowerCase())

      const matchesStore =
        !selectedStore ||
        selectedStore === 'All Stores' ||
        (() => {
          const sl = storeLabel.toLowerCase()
          if (!sl) return false
          const sel = selectedStore.trim().toLowerCase()
          if (sl.includes(sel) || sel.includes(sl)) return true
          const parts = selectedStore
            .split(' - ')
            .map((p) => p.trim().toLowerCase())
            .filter(Boolean)
          return parts.some((p) => p.length > 0 && sl.includes(p))
        })()

      const wantStatus = selectedStatusFilterKey(selectedStatus)
      const recordStatusKey = normalizeAttendanceStatusKey(pickRecordStatus(rec))
      const matchesStatus = wantStatus == null || recordStatusKey === wantStatus

      return matchesSearch && matchesDepartment && matchesStore && matchesStatus
    })
  }, [
    attendanceRecords,
    searchTerm,
    selectedDepartment,
    selectedStore,
    selectedStatus,
    departmentSelectItems,
  ])

  const getStatusBadge = (status: string) => {
    const k = normalizeAttendanceStatusKey(status)
    const label =
      k === 'present'
        ? 'Present'
        : k === 'absent'
          ? 'Absent'
          : k === 'late'
            ? 'Late'
            : k === 'on_leave'
              ? 'On Leave'
              : k === 'half_day'
                ? 'Half Day'
                : k === 'holiday'
                  ? 'Holiday'
                  : status || '—'
    switch (k) {
      case 'present':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{label}</Badge>
      case 'absent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">{label}</Badge>
      case 'late':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">{label}</Badge>
      case 'on_leave':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">{label}</Badge>
      case 'half_day':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">{label}</Badge>
      case 'holiday':
        return <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200">{label}</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{label}</Badge>
    }
  }

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(filteredRecords.map((record) => record.id).filter(Boolean) as string[])
      setSelectAll(true)
    }
  }

  const handleBulkApprove = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    try {
      const response = (await apiUtils.post('/api/attendance/bulk', {
        action: 'approve',
        employeeIds: selectedRecords
      })) as { data: { success?: boolean; error?: string; message?: string; data?: { successful?: number } } }
      const result = response.data
      if (result.success) {
        alert(`Bulk approved ${result.data?.successful || selectedRecords.length} records`)
        setSelectedRecords([])
        setSelectAll(false)
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error bulk approving records')
      }
    } catch (error) {
      console.error('Error bulk approving:', error)
      alert(getErrorMessage(error))
    }
  }

  const handleBulkReject = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    try {
      const response = (await apiUtils.post('/api/attendance/bulk', {
        action: 'reject',
        employeeIds: selectedRecords
      })) as { data: { success?: boolean; error?: string; message?: string; data?: { successful?: number } } }
      const result = response.data
      if (result.success) {
        alert(`Bulk rejected ${result.data?.successful || selectedRecords.length} records`)
        setSelectedRecords([])
        setSelectAll(false)
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error bulk rejecting records')
      }
    } catch (error) {
      console.error('Error bulk rejecting:', error)
      alert(getErrorMessage(error))
    }
  }

  const handleBulkExport = async () => {
    try {
      const response = ({ data: await fetchAttendanceReports({ format: 'csv' } as any) } as any)
      const blob = response.data as Blob
      if (blob && blob.size > 0) {
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `attendance-export-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        alert('No data to export')
      }
    } catch (error) {
      console.error('Error exporting:', error)
      alert(getErrorMessage(error) || 'Error exporting records')
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <Search className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-bold">Attendance Management</h1>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label>Search</Label>
                <Input
                  placeholder="Search by name, ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <Label>Department</Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    {departmentSelectItems.map((dept) => (
                      <SelectItem key={dept.value} value={dept.value}>
                        {dept.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Store</Label>
                <Select value={selectedStore} onValueChange={setSelectedStore}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Stores" />
                  </SelectTrigger>
                  <SelectContent>
                    {storeOptions.map((store) => (
                      <SelectItem key={store} value={store}>
                        {store}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Status</Label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusSelectOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedRecords.length > 0 && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <span className="font-medium">{selectedRecords.length} records selected</span>
                <div className="flex gap-2">
                  <Button onClick={handleBulkApprove} size="sm" variant="outline">
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button onClick={handleBulkReject} size="sm" variant="outline">
                    <XSquare className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button onClick={handleBulkExport} size="sm" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Attendance Records</CardTitle>
              <div className="flex items-center gap-2">
                <Checkbox checked={selectAll} onCheckedChange={handleSelectAll} />
                <Label>Select All</Label>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p>Loading...</p>
                </div>
              </div>
            ) : filteredRecords.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No attendance records found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="p-2 text-left"><Checkbox /></th>
                      <th className="p-2 text-left">Employee</th>
                      <th className="p-2 text-left">Date</th>
                      <th className="p-2 text-left">Check In</th>
                      <th className="p-2 text-left">Check Out</th>
                      <th className="p-2 text-left">Hours</th>
                      <th className="p-2 text-left">Status</th>
                      <th className="p-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((record, index) => (
                      <tr key={record.id ?? `row-${index}`} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2">
                          <Checkbox
                            checked={selectedRecords.includes(record.id)}
                            onCheckedChange={() => handleSelectRecord(record.id)}
                          />
                        </td>
                        <td className="p-2">
                          <div>
                            <div className="font-medium">{record.employeeName || record.employee?.name || 'N/A'}</div>
                            <div className="text-sm text-gray-500">{record.employeeId || record.employee?.employeeId || 'N/A'}</div>
                          </div>
                        </td>
                        <td className="p-2">{record.date || 'N/A'}</td>
                        <td className="p-2">
                          {toDisplayTime(
                            (record as { checkIn?: unknown }).checkIn ??
                              (record as { check_in_time?: unknown }).check_in_time ??
                              (record as { check_in?: unknown }).check_in
                          ) || '-'}
                        </td>
                        <td className="p-2">
                          {toDisplayTime(
                            (record as { checkOut?: unknown }).checkOut ??
                              (record as { check_out_time?: unknown }).check_out_time ??
                              (record as { check_out?: unknown }).check_out
                          ) || '-'}
                        </td>
                        <td className="p-2">
                          {(() => {
                            const th =
                              (record as { totalHours?: unknown }).totalHours ??
                              (record as { total_hours?: unknown }).total_hours
                            if (th == null || th === '') return '-'
                            if (typeof th === 'object') return '-'
                            return String(th)
                          })()}
                        </td>
                        <td className="p-2">
                          {getStatusBadge(
                            String(pickRecordStatus(record as Record<string, unknown>) ?? '')
                          )}
                        </td>
                        <td className="p-2">
                          <div className="flex gap-2">
                            <Link href={`/attendance/${record.id}/edit`}>
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                            </Link>
                            <Link href={`/attendance/${record.id}`}>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && filteredRecords.length > 0 && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-500">
                  Page {pagination.page} of {pagination.totalPages}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPagination({...pagination, page: pagination.page - 1})}
                    disabled={!pagination.hasPrev}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPagination({...pagination, page: pagination.page + 1})}
                    disabled={!pagination.hasNext}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}








