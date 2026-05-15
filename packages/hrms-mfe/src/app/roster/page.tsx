'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useCallback, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import { apiClient, useAuthStore, usePermissions } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { 
  ArrowLeft, 
  Calendar as CalendarIcon,
  Clock,
  Building2,
  Users,
  Upload,
  Download,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Search,
  Filter,
  RefreshCw,
  Bell,
  FileText,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react'
import { CrossModuleLink } from '@etelios/shared/components/navigation'

import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { fetchHrEmployeesResponse, fetchHrStoresWithParams, fetchRoster as fetchRosterRecords } from '@/core/api'


const ROSTER_SELF_VIEW_CODES = ['roster:self', 'my_roster', 'self_service_roster']
const ROSTER_TEAM_VIEW_CODES = ['roster:team', 'roster:manage', 'hr:roster', 'roster:approve']

interface RosterEntry {
  id: string
  employeeId: string
  employeeName: string
  storeId: string
  storeName: string
  date: string
  shift: 'MORNING' | 'EVENING' | 'NIGHT'
  shiftStart: string
  shiftEnd: string
  status: 'ASSIGNED' | 'CONFIRMED' | 'CANCELLED'
}

interface Employee {
  id?: string
  employeeId: string
  fullName: string
  workLocation?: {
    storeId?: string
    storeName?: string
  }
}

/** Stable string value for Employee used in Select/list key (API may return id or only employeeId). */
function getEmployeeKey(emp: Employee, index: number): string {
  const raw = emp.id ?? emp.employeeId
  if (raw != null && raw !== '') return String(raw)
  return `emp-${index}`
}

interface Store {
  id?: string
  storeId?: string
  _id?: string
  name: string
  storeName?: string
  city?: string
}

/** Stable string value for Store used in Select (Radix requires string; API may return id/storeId/_id as number or missing). */
function getStoreValue(store: Store, index: number): string {
  const raw = store.id ?? store.storeId ?? store._id
  if (raw != null && raw !== '') return String(raw)
  return `store-${index}`
}

const SHIFTS = [
  { value: 'MORNING', label: 'Morning', start: '09:00', end: '18:00', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  { value: 'EVENING', label: 'Evening', start: '14:00', end: '23:00', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
  { value: 'NIGHT', label: 'Night', start: '22:00', end: '06:00', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' }
]

/** Returns [roster, setRoster]. roster is always an array, never object. */
function useRosterState(initial: RosterEntry[] = []): [RosterEntry[], (value: unknown) => void] {
  const [state, setState] = useState<RosterEntry[]>(initial)
  const setRoster = useCallback((value: unknown) => {
    setState(Array.isArray(value) ? value : [])
  }, [])
  const roster = useMemo(() => (Array.isArray(state) ? state : []), [state])
  return [roster, setRoster]
}

function RosterManagementContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const { hasAny } = usePermissions()
  const authUserForTier = useAuthStore((s) => s.user)
  const navTier = getNavTierForUser(authUserForTier ?? null)
  const rosterIsManagerLike =
    hasAny(ROSTER_TEAM_VIEW_CODES) ||
    navTier === 'manager' ||
    navTier === 'hr' ||
    navTier === 'admin'
  const [loading, setLoading] = useState(false)
  const [rosterList, setRoster] = useRosterState([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedStore, setSelectedStore] = useState<string>('all')
  const [selectedShift, setSelectedShift] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingRoster, setEditingRoster] = useState<RosterEntry | null>(null)
  const [uploading, setUploading] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [formattedDate, setFormattedDate] = useState<string>('')

  const isEmployee =
    viewParam === 'employee' ||
    hasAny(ROSTER_SELF_VIEW_CODES) ||
    (navTier === 'employee' && !rosterIsManagerLike)

  const [formData, setFormData] = useState({
    employeeId: '',
    storeId: '',
    date: selectedDate,
    shift: 'MORNING' as 'MORNING' | 'EVENING' | 'NIGHT',
    shiftStart: '09:00',
    shiftEnd: '18:00'
  })

  // Format date for display (client-side only to avoid hydration mismatch)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const date = new Date(selectedDate)
      const formatted = date.toLocaleDateString('en-IN', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
      setFormattedDate(formatted)
    }
  }, [selectedDate])

  const fetchEmployees = useCallback(async () => {
    try {
      // Optimized: Use pagination - fetch first 200 active employees
      // For roster, we can implement lazy loading or search if more needed
      const response = ({ data: await fetchHrEmployeesResponse({ limit: 200, page: 1, status: 'ACTIVE' } as any) } as any)
      const result = response.data
      if (result) {
        const empList = Array.isArray(result) ? result : (result.employees || result.data || [])
        setEmployees(empList)
      }
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }, [])

  const fetchStores = useCallback(async () => {
    try {
      // OPTIMIZED: Use pagination for stores list
      const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
      const result = response.data
      if (result.success && result.data) {
        const storeList = Array.isArray(result.data) ? result.data : []
        setStores(storeList)
      } else {
        // Fallback stores
        setStores([
          { id: 'STORE001', name: 'Mumbai Central Store' },
          { id: 'STORE002', name: 'Delhi NCR Store' },
          { id: 'STORE003', name: 'Bangalore Central Store' },
          { id: 'STORE004', name: 'Chennai Express Store' },
          { id: 'STORE005', name: 'Kolkata Store' },
          { id: 'STORE006', name: 'Pune Office' },
          { id: 'STORE007', name: 'Hyderabad Store' },
          { id: 'STORE008', name: 'Ahmedabad Store' },
          { id: 'STORE009', name: 'Jaipur Store' },
          { id: 'STORE010', name: 'Lucknow Store' }
        ])
      }
    } catch (error) {
      console.error('Error fetching stores:', error)
    }
  }, [])

  const fetchRoster = useCallback(async () => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams()
      queryParams.set('startDate', selectedDate)
      queryParams.set('endDate', selectedDate)
      if (selectedStore !== 'all') queryParams.set('storeId', selectedStore)
      if (selectedShift !== 'all') queryParams.set('shift', selectedShift)
      
      // For employee view, add employeeId to filter
      if (isEmployee) {
        const employeeId = getCurrentEmployeeId()
        if (employeeId) {
          queryParams.set('employeeId', employeeId)
        }
      }

      const response = ({ data: await fetchRosterRecords(Object.fromEntries(queryParams) as any) } as any)
      const result = response.data
      let rosterList: RosterEntry[] = []
      if (Array.isArray(result)) {
        rosterList = result
      } else if (result && typeof result === 'object') {
        const raw = result.roster ?? result.data ?? result.items ?? result.list ?? result.records
        rosterList = Array.isArray(raw) ? raw : []
      }
      setRoster(rosterList)
    } catch (error) {
      console.error('Error fetching roster:', error)
    } finally {
      setLoading(false)
    }
  }, [selectedDate, selectedStore, selectedShift, isEmployee])

  // Fetch employees and stores on mount
  useEffect(() => {
    fetchEmployees()
    fetchStores()
  }, [fetchEmployees, fetchStores])

  // Fetch roster when filters change
  useEffect(() => {
    fetchRoster()
  }, [fetchRoster])

  // Refresh roster when page becomes visible or window regains focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') fetchRoster()
    }
    const handleFocus = () => fetchRoster()
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('focus', handleFocus)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleFocus)
    }
  }, [fetchRoster])
  
  // getCurrentEmployeeId is now imported from auth-helpers (uses Zustand store)

  const handleShiftChange = (shift: string) => {
    const shiftConfig = SHIFTS.find(s => s.value === shift)
    if (shiftConfig) {
      setFormData(prev => ({
        ...prev,
        shift: shift as 'MORNING' | 'EVENING' | 'NIGHT',
        shiftStart: shiftConfig.start,
        shiftEnd: shiftConfig.end
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const url = editingRoster ? '/api/roster' : '/api/roster'
      const method = editingRoster ? 'PUT' : 'POST'
      const body = editingRoster ? { id: editingRoster.id, ...formData } : formData

      const response = editingRoster 
        ? await apiClient.put(url, body)
        : await apiClient.post(url, body)
      const result = response.data

      if (result) {
        setMessage({ type: 'success', text: editingRoster ? 'Roster updated successfully!' : 'Roster created successfully!' })
        setShowForm(false)
        setEditingRoster(null)
        setFormData({
          employeeId: '',
          storeId: '',
          date: selectedDate,
          shift: 'MORNING',
          shiftStart: '09:00',
          shiftEnd: '18:00'
        })
        fetchRoster()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to save roster' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (entry: RosterEntry) => {
    setEditingRoster(entry)
    setFormData({
      employeeId: entry.employeeId,
      storeId: entry.storeId,
      date: entry.date,
      shift: entry.shift,
      shiftStart: entry.shiftStart,
      shiftEnd: entry.shiftEnd
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this roster entry?')) return

    try {
      const response = await apiClient.delete(`/api/roster?id=${id}`)
      const result = response.data
      if (result) {
        setMessage({ type: 'success', text: 'Roster deleted successfully!' })
        fetchRoster()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: 'Failed to delete roster' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/roster/upload', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: formData,
      })

      const data = await response.json().catch(() => null)
      if (!data || typeof data !== 'object') {
        setMessage({ type: 'error', text: 'Invalid upload response from server' })
        setTimeout(() => setMessage(null), 5000)
        return
      }

      if (response.ok && data.success) {
        const created = Number(data?.data?.created ?? 0)
        setMessage({ 
          type: 'success', 
          text: `Roster uploaded successfully! ${created} entries created. Notifications sent to employees.` 
        })
        fetchRoster()
        setTimeout(() => setMessage(null), 5000)
      } else {
        const msg =
          String(data?.error || data?.message || `Failed to upload roster (${response.status})`)
        setMessage({ type: 'error', text: msg })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setUploading(false)
      e.target.value = '' // Reset file input
    }
  }

  const handleSyncAttendance = async () => {
    setSyncing(true)
    setMessage(null)

    try {
      const response = await apiClient.post('/api/roster/sync-attendance', { date: selectedDate })
      const result = response.data

      if (result) {
        setMessage({ 
          type: 'success', 
          text: `Attendance synced successfully! ${result.data.successful} successful, ${result.data.failed} failed.` 
        })
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to sync attendance' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setSyncing(false)
    }
  }

  // Single source of truth: never use rosterList directly for .filter/.map/.length
  const safeList = useMemo<RosterEntry[]>(() => (Array.isArray(rosterList) ? rosterList : []), [rosterList])
  const filteredRoster = useMemo(() => {
    return safeList.filter((entry: RosterEntry) => {
      const name = (entry?.employeeName ?? '').toString()
      const id = (entry?.employeeId ?? '').toString()
      const store = (entry?.storeName ?? '').toString()
      const term = (searchTerm ?? '').toLowerCase()
      return name.toLowerCase().includes(term) || id.toLowerCase().includes(term) || store.toLowerCase().includes(term)
    })
  }, [safeList, searchTerm])

  const getShiftBadge = (shift: string) => {
    const shiftConfig = SHIFTS.find(s => s.value === shift)
    return shiftConfig ? (
      <Badge className={shiftConfig.color}>{shiftConfig.label}</Badge>
    ) : <Badge>{shift}</Badge>
  }

  const navigateDate = (days: number) => {
    const date = new Date(selectedDate)
    date.setDate(date.getDate() + days)
    setSelectedDate(date.toISOString().split('T')[0])
  }

  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    My Roster
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    View your shift schedule and roster
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Date Selector */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Date</Label>
                </div>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="max-w-xs"
                />
              </div>
            </CardContent>
          </Card>

          {/* Roster Calendar View */}
          <Card>
            <CardHeader>
              <CardTitle>My Roster Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={`skeleton-${i}`} className="p-4 border rounded-lg animate-pulse">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-600" />
                          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-600" />
                          <div className="h-3 w-40 rounded bg-gray-200 dark:bg-gray-600" />
                        </div>
                        <div className="h-5 w-20 rounded bg-gray-200 dark:bg-gray-600" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : safeList.length > 0 ? (
                <div className="space-y-4">
                  {safeList.map((entry, idx) => {
                    const shiftConfig = SHIFTS.find(s => s.value === entry.shift)
                    const entryKey = entry?.id ?? `roster-entry-${idx}-${entry?.employeeId ?? 'e'}-${entry?.date ?? 'd'}-${entry?.storeId ?? 's'}`
                    return (
                      <div key={entryKey} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={shiftConfig?.color || ''}>
                                {shiftConfig?.label || entry.shift}
                              </Badge>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {entry.shiftStart} - {entry.shiftEnd}
                              </span>
                            </div>
                            <p className="font-medium text-gray-900 dark:text-white">{entry.storeName}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                          </div>
                          <Badge variant={entry.status === 'CONFIRMED' ? 'default' : 'outline'}>
                            {entry.status}
                          </Badge>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No roster entries found for this date</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-3 sm:p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Banner for New Unified Workforce System */}
          <div className="mb-4 p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex-1">
                <h2 className="text-lg font-bold text-white mb-1">
                  New Unified Workforce Engine Available!
                </h2>
                <p className="text-sm text-indigo-100">
                  Experience the next-generation roster management with AI-powered optimization, multi-environment support (Retail, Office, Warehouse, Lab), drag & drop transfers, and real-time performance metrics.
                </p>
              </div>
              <Link href="/roster/workforce">
                <Button className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold">
                  <Zap className="w-4 h-4 mr-2" />
                  Try Unified Workforce
                </Button>
              </Link>
            </div>
          </div>

          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
              <Link href="/employees">
                <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Employees</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <CalendarIcon className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600 dark:text-indigo-400" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Roster Management
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setShowForm(!showForm)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
                >
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Roster</span>
                  <span className="sm:hidden">Add</span>
                </Button>
                <label className="cursor-pointer">
                  <Button
                    asChild
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
                  >
                    <span>
                      <Upload className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Upload</span>
                      <span className="sm:hidden">Upload</span>
                    </span>
                  </Button>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
                <Button
                  onClick={() => fetchRoster()}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
                >
                  <RefreshCw className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Refresh</span>
                  <span className="sm:hidden">Refresh</span>
                </Button>
                <Button
                  onClick={handleSyncAttendance}
                  disabled={syncing}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
                >
                  {syncing ? (
                    <Loader2 className="w-4 h-4 mr-1 sm:mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4 mr-1 sm:mr-2" />
                  )}
                  <span className="hidden sm:inline">Sync Attendance</span>
                  <span className="sm:hidden">Sync</span>
                </Button>
              </div>
            </div>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
              Manage employee schedules across stores with automatic attendance sync
            </p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg flex items-center gap-3 ${
              message.type === 'success' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-sm sm:text-base">{message.text}</span>
            </div>
          )}

          {/* Date Navigation */}
          <Card className="mb-4 sm:mb-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateDate(-1)}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-auto text-center font-semibold text-sm sm:text-base"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateDate(1)}
                    className="h-8 w-8 p-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
                    className="text-xs sm:text-sm"
                  >
                    Today
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-9 w-full sm:w-[200px] text-sm"
                    />
                  </div>
                      <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="h-9 w-full sm:w-[180px] text-sm">
                      <Building2 className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="All Stores" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="all-stores" value="all">All Stores</SelectItem>
                      {stores.map((store, index) => {
                        const storeValue = getStoreValue(store, index)
                        return (
                          <SelectItem key={`store-${storeValue}`} value={storeValue}>
                            {store.name || store.storeName}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                  <Select value={selectedShift} onValueChange={setSelectedShift}>
                    <SelectTrigger className="h-9 w-full sm:w-[150px] text-sm">
                      <Clock className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="All Shifts" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="all-shifts" value="all">All Shifts</SelectItem>
                      {SHIFTS.map(shift => (
                        <SelectItem key={shift.value} value={shift.value}>
                          {shift.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Roster Form */}
          {showForm && (
            <Card key="roster-form-card" className="mb-4 sm:mb-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
              <CardHeader key="roster-form-header">
                <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  {editingRoster ? 'Edit Roster Entry' : 'Create Roster Entry'}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                  Assign employee to store with shift timing. Employee will receive automatic notification.
                </CardDescription>
              </CardHeader>
              <CardContent key="roster-form-content">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee *</Label>
                      <Select value={formData.employeeId} onValueChange={(value) => setFormData(prev => ({ ...prev, employeeId: value }))}>
                        <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base">
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent>
                          {employees.map((emp, index) => {
                            const empKey = getEmployeeKey(emp, index)
                            return (
                              <SelectItem key={empKey} value={emp.id ?? emp.employeeId ?? empKey}>
                                {emp.fullName} ({emp.employeeId})
                              </SelectItem>
                            )
                          })}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store *</Label>
                      <Select value={formData.storeId ?? ''} onValueChange={(value) => setFormData(prev => ({ ...prev, storeId: value ?? '' }))}>
                        <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base">
                          <SelectValue placeholder="Select store" />
                        </SelectTrigger>
                        <SelectContent>
                          {stores.map((store, index) => {
                            const storeValue = getStoreValue(store, index)
                            return (
                              <SelectItem key={`form-store-${index}`} value={storeValue}>
                                {store.name || store.storeName} {store.city ? `- ${store.city}` : ''}
                              </SelectItem>
                            )
                          })}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date *</Label>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Shift *</Label>
                      <Select value={formData.shift} onValueChange={handleShiftChange}>
                        <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base">
                          <SelectValue placeholder="Select shift" />
                        </SelectTrigger>
                        <SelectContent>
                          {SHIFTS.map(shift => (
                            <SelectItem key={shift.value} value={shift.value}>
                              {shift.label} ({shift.start} - {shift.end})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Shift Start *</Label>
                      <Input
                        type="time"
                        value={formData.shiftStart}
                        onChange={(e) => setFormData(prev => ({ ...prev, shiftStart: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Shift End *</Label>
                      <Input
                        type="time"
                        value={formData.shiftEnd}
                        onChange={(e) => setFormData(prev => ({ ...prev, shiftEnd: e.target.value }))}
                        className="h-10 sm:h-12 text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {editingRoster ? 'Update Roster' : 'Create Roster'}
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowForm(false)
                        setEditingRoster(null)
                        setFormData({
                          employeeId: '',
                          storeId: '',
                          date: selectedDate,
                          shift: 'MORNING',
                          shiftStart: '09:00',
                          shiftEnd: '18:00'
                        })
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Roster List */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Roster Entries ({filteredRoster.length})
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Employee assignments for {formattedDate || selectedDate}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <div key={`skeleton-row-${i}`} className="flex items-center gap-4 border-b border-gray-100 dark:border-gray-700 pb-3 animate-pulse">
                      <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-600" />
                      <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-600" />
                      <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-600" />
                      <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-600" />
                      <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-600" />
                      <div className="h-4 w-16 rounded bg-gray-200 dark:bg-gray-600 ml-auto" />
                    </div>
                  ))}
                </div>
              ) : filteredRoster.length === 0 ? (
                <div className="text-center py-12">
                  <CalendarIcon className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No roster entries found for this date</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Employee</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Store</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Shift</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Timing</th>
                        <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-right p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRoster.map((entry, idx) => (
                        <tr key={entry?.id ?? `roster-${idx}-${entry?.employeeId ?? 'e'}-${entry?.date ?? 'd'}-${entry?.storeId ?? 's'}`} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="p-3">
                            <div>
                              <div className="font-medium text-sm text-gray-900 dark:text-white">{entry.employeeName}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{entry.employeeId}</div>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{entry.storeName}</span>
                            </div>
                          </td>
                          <td className="p-3">
                            {getShiftBadge(entry.shift)}
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                              <Clock className="w-4 h-4 text-gray-400" />
                              {entry.shiftStart} - {entry.shiftEnd}
                            </div>
                          </td>
                          <td className="p-3">
                            <Badge className={
                              entry.status === 'ASSIGNED' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                              entry.status === 'CONFIRMED' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                            }>
                              {entry.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEdit(entry)}
                                className="h-8 w-8 p-0"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDelete(entry.id)}
                                className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cross-Module Links */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="border-b border-gray-200 dark:border-gray-700">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Related Modules</CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">Quick access to related workforce modules</CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { key: 'attendance', module: 'hrms' as const, href: '/attendance', title: 'View Attendance', description: 'Check attendance records for scheduled employees', icon: Clock },
                ].map((link) => (
                  <div key={link.key} className="contents">
                    <CrossModuleLink module={link.module} href={link.href}>
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
                        <CardHeader className="p-4">
                          <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            <link.icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                            <span>{link.title}</span>
                          </CardTitle>
                          <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">{link.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    </CrossModuleLink>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

export default function RosterManagementPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <RosterManagementContent />
    </Suspense>
  )
}

