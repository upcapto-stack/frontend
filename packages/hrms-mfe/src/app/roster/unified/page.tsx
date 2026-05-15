'use client'

import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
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
  Store,
  Warehouse,
  User,
  Zap,
  TrendingUp,
  AlertTriangle,
  MapPin,
  Hash,
  Settings
} from 'lucide-react'

// Types
type Role = 'storeManager' | 'cityManager' | 'hr'

interface Employee {
  id: string
  name: string
  employeeId?: string
  shift: string
  leave: boolean
  storeId?: string
}

interface Store {
  id: string
  name: string
  city: string
  state: string
  manager: { name: string; leave: boolean }
  team: Employee[]
}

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

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const SHIFTS = [
  { value: 'MORNING', label: 'Morning', start: '09:00', end: '18:00', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  { value: 'EVENING', label: 'Evening', start: '14:00', end: '23:00', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
  { value: 'NIGHT', label: 'Night', start: '22:00', end: '06:00', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' }
]

// Helper function to get user role (client-side only)
// Import auth helpers (replaces localStorage reads)
import { getUserRole as getRoleFromStore } from '@/lib/auth-helpers'
import { fetchAttendanceStats, fetchBranches, fetchHrStoresWithParams, fetchLeavesGeneric, fetchPerformanceGeneric, fetchRoster as fetchRosterRecords, fetchRosterSettings as fetchRosterSettingsRead } from '@/core/api'


function getUserRole(): Role {
  if (typeof window === 'undefined') return 'hr'
  
  try {
    const role = getRoleFromStore()
    if (role) {
      const roleLower = role.toLowerCase()
      
      if (roleLower.includes('store') && roleLower.includes('manager')) return 'storeManager'
      if (roleLower.includes('city') && roleLower.includes('manager')) return 'cityManager'
      if (roleLower.includes('hr') || roleLower.includes('admin')) return 'hr'
    }
    
    // Fallback: check if role from store matches patterns
    const roleKey = getRoleFromStore() || ''
    if (roleKey) {
      const roleLower = roleKey.toLowerCase()
      if (roleLower.includes('store') && roleLower.includes('manager')) return 'storeManager'
      if (roleLower.includes('city') && roleLower.includes('manager')) return 'cityManager'
    }
  } catch (e) {
    // Silently fail and return default
  }
  
  return 'hr' // Default to HR for full access
}

export default function UnifiedRosterPage() {
  const [screen, setScreen] = useState<'dashboard' | 'calendar' | 'ai' | 'profile' | 'manual' | 'bulk'>('dashboard')
  const [role, setRole] = useState<Role>('hr')
  
  // Get user role on client-side only
  useEffect(() => {
    setRole(getUserRole())
  }, [])
  const [loading, setLoading] = useState(false)
  const [stores, setStores] = useState<Store[]>([])
  const [rosterEntries, setRosterEntries] = useState<RosterEntry[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedState, setSelectedState] = useState<string>('')
  const [selectedCity, setSelectedCity] = useState<string>('')
  const [selectedStoreId, setSelectedStoreId] = useState<string | 'all'>('all')
  const [selectedEmployee, setSelectedEmployee] = useState<{ storeId: string; employeeName: string; employeeId?: string } | null>(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [dragInfo, setDragInfo] = useState<{ storeId: string; empIndex: number } | null>(null)
  const [weeklyRoster, setWeeklyRoster] = useState<Record<string, RosterEntry[]>>({})
  const [employeeProfileData, setEmployeeProfileData] = useState<{
    attendance?: number
    performance?: number
    leaves?: Array<{ type: string; count: number }>
  } | null>(null)
  const [rosterSettings, setRosterSettings] = useState<Record<string, { minimumRequired: number; maximumAllowed: number }>>({})
  const storesRef = useRef<Store[]>([])
  useEffect(() => { storesRef.current = stores }, [stores])

  // Fetch roster settings for all stores (stable)
  const fetchRosterSettings = useCallback(async () => {
    try {
      const response = ({ data: await fetchRosterSettingsRead() } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const settingsData = Array.isArray(result.data) ? result.data : []
        const settingsMap: Record<string, { minimumRequired: number; maximumAllowed: number }> = {}
        settingsData.forEach((s: any) => {
          settingsMap[s.storeId] = {
            minimumRequired: s.minimumRequired || 3,
            maximumAllowed: s.maximumAllowed || 10
          }
        })
        setRosterSettings(settingsMap)
      }
    } catch (error) {
      console.error('Error fetching roster settings:', error)
    }
  }, [])

  const fetchStores = useCallback(async () => {
    try {
      setLoading(true)
      // OPTIMIZED: Use pagination for stores/branches list
      // Try /api/hr/stores first (HRMS MFE endpoint)
      let result: any = { success: false, data: null }
      try {
        const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
        result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      } catch (error) {
        try {
          const response = ({ data: await fetchBranches({ limit: 200, page: 1 } as any) } as any)
          result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        } catch (err) {
          result = { success: false, data: null }
        }
      }
      
      if (result.success && result.data) {
        const branches = Array.isArray(result.data) ? result.data : (result.data.stores || result.data.branches || [])
        // Transform branches to stores format
        const transformedStores: Store[] = branches.map((branch: any) => ({
          id: branch.id || branch.storeId || branch.code || '',
          name: branch.name || branch.storeName || '',
          city: branch.city || branch.location?.city || '',
          state: branch.state || branch.location?.state || '',
          manager: { name: branch.manager?.name || branch.managerName || 'Manager', leave: false },
          team: []
        })).filter((s: Store) => s.id && s.name) // Filter out invalid stores
        
        setStores(transformedStores)
        
        // Set default state/city if not set
        if (!selectedState && transformedStores.length > 0) {
          const firstState = transformedStores.find(s => s.state)?.state
          if (firstState) setSelectedState(firstState)
        }
        if (!selectedCity && transformedStores.length > 0) {
          const firstCity = transformedStores.find(s => s.city)?.city
          if (firstCity) setSelectedCity(firstCity)
        }
      } else {
        // No mock data - show error message
        setStores([])
        setMessage({ 
          type: 'error', 
          text: result.error || 'Failed to fetch stores from backend. Please check your connection.' 
        })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error fetching stores:', error)
      // No mock data - show error message
      setStores([])
      setMessage({ 
        type: 'error', 
        text: getErrorMessage(error) || 'Failed to fetch stores. Please try again.' 
      })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchRoster = useCallback(async () => {
    try {
      setLoading(true)
      const queryParams = new URLSearchParams()
      queryParams.set('startDate', selectedDate)
      queryParams.set('endDate', selectedDate)
      if (selectedStoreId !== 'all') queryParams.set('storeId', selectedStoreId)

      const response = ({ data: await fetchRosterRecords(Object.fromEntries(queryParams) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const raw = result.data
        const list: RosterEntry[] = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.roster)
            ? raw.roster
            : Array.isArray(raw?.data)
              ? raw.data
              : Array.isArray(raw?.items)
                ? raw.items
                : []
        setRosterEntries(list)

        // Transform roster entries to store team format (use ref for latest stores)
        const currentStores = storesRef.current
        if (currentStores.length > 0) {
          const storesWithTeam = currentStores.map(store => {
            const storeRoster = list.filter((r: RosterEntry) => r.storeId === store.id)
            const team: Employee[] = storeRoster.map((r: RosterEntry) => ({
              id: r.employeeId,
              name: r.employeeName,
              employeeId: r.employeeId,
              shift: `${r.shiftStart} – ${r.shiftEnd}`,
              leave: r.status === 'CANCELLED',
              storeId: r.storeId
            }))
            return { ...store, team }
          })
          setStores(storesWithTeam)
        }
      } else {
        // No mock data - show error message
        setRosterEntries([])
        setMessage({ 
          type: 'error', 
          text: result.error || 'Failed to fetch roster from backend. Please check your connection.' 
        })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error fetching roster:', error)
      // No mock data - show error message
      setRosterEntries([])
      setMessage({ 
        type: 'error', 
        text: getErrorMessage(error) || 'Failed to fetch roster. Please try again.' 
      })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }, [selectedDate, selectedStoreId])

  const fetchWeeklyRoster = useCallback(async () => {
    try {
      // Calculate start and end of current week
      const today = new Date(selectedDate)
      const dayOfWeek = today.getDay()
      const startOfWeek = new Date(today)
      startOfWeek.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1))
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)

      const queryParams = new URLSearchParams()
      queryParams.set('startDate', startOfWeek.toISOString().split('T')[0])
      queryParams.set('endDate', endOfWeek.toISOString().split('T')[0])
      if (selectedStoreId !== 'all') queryParams.set('storeId', selectedStoreId)

      const response = ({ data: await fetchRosterRecords(Object.fromEntries(queryParams) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const raw = result.data
        const list: RosterEntry[] = Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.roster)
            ? raw.roster
            : Array.isArray(raw?.data)
              ? raw.data
              : Array.isArray(raw?.items)
                ? raw.items
                : []
        // Group by date
        const grouped: Record<string, RosterEntry[]> = {}
        list.forEach((r: RosterEntry) => {
          if (!grouped[r.date]) grouped[r.date] = []
          grouped[r.date].push(r)
        })
        setWeeklyRoster(grouped)
      }
    } catch (error) {
      console.error('Error fetching weekly roster:', error)
      setWeeklyRoster({})
    }
  }, [selectedDate, selectedStoreId])

  const fetchEmployeeProfileData = useCallback(async (employeeId: string) => {
    try {
      setLoading(true)
      // Fetch attendance stats
      const attendanceResponse = ({ data: await fetchAttendanceStats({ employeeId, days: 30 } as any) } as any)
      const attendanceResult = { success: true, data: attendanceResponse.data } as import('@/lib/api-utils').ApiResponse
      
      // Fetch performance data
      const performanceResponse = ({ data: await fetchPerformanceGeneric({ employeeId } as any) } as any)
      const performanceResult = { success: true, data: performanceResponse.data } as import('@/lib/api-utils').ApiResponse
      
      // Fetch leave data
      const leavesResponse = ({ data: await fetchLeavesGeneric({ employeeId, months: 6 } as any) } as any)
      const leavesResult = { success: true, data: leavesResponse.data } as import('@/lib/api-utils').ApiResponse

      const attendance = attendanceResult.success && attendanceResult.data 
        ? (attendanceResult.data.attendanceRate || attendanceResult.data.percentage || 0)
        : undefined
      
      const performance = performanceResult.success && performanceResult.data
        ? (performanceResult.data.score || performanceResult.data.rating || 0)
        : undefined

      let leaves: Array<{ type: string; count: number }> | undefined
      if (leavesResult.success && leavesResult.data) {
        const leaveData = Array.isArray(leavesResult.data) ? leavesResult.data : (leavesResult.data.leaves || [])
        const leaveCounts: Record<string, number> = {}
        leaveData.forEach((leave: any) => {
          const type = leave.type || leave.leaveType || 'Casual'
          leaveCounts[type] = (leaveCounts[type] || 0) + 1
        })
        leaves = Object.entries(leaveCounts).map(([type, count]) => ({ type, count }))
      }

      setEmployeeProfileData({ attendance, performance, leaves })
    } catch (error) {
      console.error('Error fetching employee profile data:', error)
      setEmployeeProfileData(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch stores, settings, and weekly roster (when calendar)
  useEffect(() => {
    fetchStores()
    fetchRosterSettings()
    if (screen === 'calendar') {
      fetchWeeklyRoster()
    }
  }, [selectedDate, selectedStoreId, screen, fetchStores, fetchRosterSettings, fetchWeeklyRoster])

  // Fetch roster when date/store change or after stores loaded (roster maps entries to store teams)
  useEffect(() => {
    fetchRoster()
  }, [selectedDate, selectedStoreId, stores.length, fetchRoster])

  // Fetch employee profile data when employee is selected
  useEffect(() => {
    if (screen === 'profile' && selectedEmployee?.employeeId) {
      fetchEmployeeProfileData(selectedEmployee.employeeId)
    }
  }, [screen, selectedEmployee, fetchEmployeeProfileData])

  const filteredStores = useMemo(() => {
    return stores.filter(s => {
      if (selectedState && s.state !== selectedState) return false
      if (selectedCity && s.city !== selectedCity) return false
      if (selectedStoreId !== 'all' && s.id !== selectedStoreId) return false
      return true
    })
  }, [stores, selectedState, selectedCity, selectedStoreId])

  const states = useMemo(() => {
    const uniqueStates = new Set(stores.map(s => s.state).filter(Boolean))
    return Array.from(uniqueStates)
  }, [stores])

  const citiesByState = useMemo(() => {
    const cities: Record<string, string[]> = {}
    stores.forEach(s => {
      if (s.state && s.city) {
        if (!cities[s.state]) cities[s.state] = []
        if (!cities[s.state].includes(s.city)) {
          cities[s.state].push(s.city)
        }
      }
    })
    return cities
  }, [stores])

  const handleDragStart = (storeId: string, idx: number) => {
    if (role === 'storeManager') return
    setDragInfo({ storeId, empIndex: idx })
  }

  const handleDropOnStore = (targetStoreId: string) => {
    if (!dragInfo || role === 'storeManager' || dragInfo.storeId === targetStoreId) return

    const sourceStore = stores.find(s => s.id === dragInfo.storeId)
    const targetStore = stores.find(s => s.id === targetStoreId)
    if (!sourceStore || !targetStore) return

    const employee = sourceStore.team[dragInfo.empIndex]
    if (!employee) return

    // Move employee to target store
    setStores(prev => prev.map(s => {
      if (s.id === dragInfo.storeId) {
        return { ...s, team: s.team.filter((_, i) => i !== dragInfo.empIndex) }
      }
      if (s.id === targetStoreId) {
        return { ...s, team: [...s.team, { ...employee, storeId: targetStoreId }] }
      }
      return s
    }))

    setDragInfo(null)
    setMessage({ type: 'success', text: `Moved ${employee.name} to ${targetStore.name}` })
    setTimeout(() => setMessage(null), 3000)
  }

  const toggleLeave = (storeId: string, idx: number) => {
    if (role === 'storeManager') return
    
    setStores(prev => prev.map(s => {
      if (s.id !== storeId) return s
      const team = s.team.map((e, i) => (i === idx ? { ...e, leave: !e.leave } : e))
      return { ...s, team }
    }))
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setMessage(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const httpRes = await fetch('/api/roster/upload', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: formData,
      })

      const data = (await httpRes.json()) as {
        success?: boolean
        data?: { created?: number }
        error?: string
      }

      if (data.success) {
        setMessage({
          type: 'success',
          text: `Roster uploaded successfully! ${data.data?.created ?? 0} entries created.`
        })
        fetchRoster()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to upload roster' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
              <Link href="/roster">
                <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Roster</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <CalendarIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Unified Roster Management
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/roster/settings">
                  <Button variant="outline" className="bg-white dark:bg-slate-800 text-black dark:text-white">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </Link>
                <Select value={role} onValueChange={(value) => setRole(value as Role)}>
                  <SelectTrigger className="w-[200px] bg-white dark:bg-slate-800 text-black dark:text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-slate-800">
                    <SelectItem value="storeManager" className="text-black dark:text-white">Store Manager</SelectItem>
                    <SelectItem value="cityManager" className="text-black dark:text-white">City Manager</SelectItem>
                    <SelectItem value="hr" className="text-black dark:text-white">HR / Head Office</SelectItem>
                  </SelectContent>
                </Select>
                <label className="cursor-pointer">
                  <Button asChild variant="outline" className="bg-white dark:bg-slate-800">
                    <span>
                      <Upload className="w-4 h-4 mr-2" />
                      Bulk Import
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
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
              Role-aware multi-screen control for HR, City & Store Managers
            </p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-4 p-4 rounded-lg flex items-center gap-3 shadow-sm ${
              message.type === 'success' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-sm">{message.text}</span>
            </div>
          )}

          {/* Screen Tabs */}
          <div className="flex gap-3 mb-4 flex-wrap">
            <TabButton label="Dashboard" active={screen === 'dashboard'} onClick={() => setScreen('dashboard')} />
            <TabButton label="Calendar" active={screen === 'calendar'} onClick={() => setScreen('calendar')} />
            <TabButton label="AI Conflict Center" active={screen === 'ai'} onClick={() => setScreen('ai')} />
            <TabButton label="Employee Profile" active={screen === 'profile'} onClick={() => setScreen('profile')} />
            <TabButton label="Manual Roster" active={screen === 'manual'} onClick={() => setScreen('manual')} />
            <TabButton label="Bulk Import" active={screen === 'bulk'} onClick={() => setScreen('bulk')} />
          </div>

          {/* Filters Bar */}
          <FiltersBar
            role={role}
            states={states}
            citiesByState={citiesByState}
            stores={stores}
            selectedState={selectedState}
            selectedCity={selectedCity}
            selectedStoreId={selectedStoreId}
            onChangeState={setSelectedState}
            onChangeCity={setSelectedCity}
            onChangeStore={setSelectedStoreId}
          />

          {/* Screens */}
          {screen === 'dashboard' && (
            <DashboardScreen
              role={role}
              stores={filteredStores}
              setStores={setStores}
              rosterSettings={rosterSettings}
              onOpenProfile={(storeId, employeeName, employeeId) => {
                setSelectedEmployee({ storeId, employeeName, employeeId })
                setScreen('profile')
              }}
              onDragStart={handleDragStart}
              onDrop={handleDropOnStore}
              onToggleLeave={toggleLeave}
            />
          )}

          {screen === 'calendar' && (
            <CalendarScreen role={role} stores={filteredStores} weeklyRoster={weeklyRoster} rosterSettings={rosterSettings} />
          )}

          {screen === 'ai' && (
            <AIConflictCenter role={role} stores={filteredStores} />
          )}

          {screen === 'profile' && (
            <EmployeeProfileScreen
              role={role}
              stores={stores}
              selectedEmployee={selectedEmployee}
              profileData={employeeProfileData}
              loading={loading}
            />
          )}

          {screen === 'manual' && (
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black dark:text-white font-semibold">Manual Roster Entry</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Create individual roster entries manually
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/roster">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Go to Manual Roster Page
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}

          {screen === 'bulk' && (
            <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black dark:text-white font-semibold">Bulk Import Roster</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  Upload CSV/Excel file to import multiple roster entries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <label className="cursor-pointer">
                    <Button asChild variant="outline" className="w-full bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700">
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        {uploading ? 'Uploading...' : 'Choose File to Upload'}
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
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Supported formats: CSV, XLSX, XLS. File should contain columns: Employee ID, Employee Name, Store ID, Date, Shift, Shift Start, Shift End
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
    </AppLayout>
  )
}

// Tab Button Component
function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-medium shadow-sm border transition-all ${
        active 
          ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500 shadow-md' 
          : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 hover:shadow-md'
      }`}
    >
      {label}
    </button>
  )
}

// Filters Bar Component
function FiltersBar({
  role,
  states,
  citiesByState,
  stores,
  selectedState,
  selectedCity,
  selectedStoreId,
  onChangeState,
  onChangeCity,
  onChangeStore,
}: {
  role: Role
  states: string[]
  citiesByState: Record<string, string[]>
  stores: Store[]
  selectedState: string
  selectedCity: string
  selectedStoreId: string | 'all'
  onChangeState: (s: string) => void
  onChangeCity: (c: string) => void
  onChangeStore: (id: string | 'all') => void
}) {
  const cityOptions = selectedState ? (citiesByState[selectedState] || []) : []
  const storeOptions = stores.filter(s => s.state === selectedState && s.city === selectedCity)
  const disabledForStoreManager = role === 'storeManager'

  return (
    <div className="grid grid-cols-4 gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4">
      <Select value={selectedState} onValueChange={onChangeState} disabled={disabledForStoreManager}>
        <SelectTrigger className="bg-white dark:bg-slate-700 text-black dark:text-white border-gray-300 dark:border-slate-600">
          <SelectValue placeholder="Select State" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          {states.map(st => (
            <SelectItem key={st} value={st} className="text-black dark:text-white focus:bg-gray-100 dark:focus:bg-slate-700">{st}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedCity} onValueChange={onChangeCity} disabled={disabledForStoreManager}>
        <SelectTrigger className="bg-white dark:bg-slate-700 text-black dark:text-white border-gray-300 dark:border-slate-600">
          <SelectValue placeholder="Select City" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          {cityOptions.map(c => (
            <SelectItem key={c} value={c} className="text-black dark:text-white focus:bg-gray-100 dark:focus:bg-slate-700">{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedStoreId} onValueChange={(value) => onChangeStore(value === 'all' ? 'all' : value)} disabled={disabledForStoreManager}>
        <SelectTrigger className="bg-white dark:bg-slate-700 text-black dark:text-white border-gray-300 dark:border-slate-600">
          <SelectValue placeholder="All Stores" />
        </SelectTrigger>
        <SelectContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <SelectItem value="all" className="text-black dark:text-white focus:bg-gray-100 dark:focus:bg-slate-700">All Stores</SelectItem>
          {storeOptions.map(st => (
            <SelectItem key={st.id} value={st.id} className="text-black dark:text-white focus:bg-gray-100 dark:focus:bg-slate-700">{st.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center justify-end text-xs text-gray-500 dark:text-gray-400">
        {role === 'storeManager' && <span>Store Manager – limited to own store</span>}
        {role === 'cityManager' && <span>City Manager – multi-store in this city</span>}
        {role === 'hr' && <span>HR – full access across cities</span>}
      </div>
    </div>
  )
}

// Dashboard Screen Component
function DashboardScreen({
  role,
  stores,
  setStores,
  rosterSettings,
  onOpenProfile,
  onDragStart,
  onDrop,
  onToggleLeave,
}: {
  role: Role
  stores: Store[]
  setStores: React.Dispatch<React.SetStateAction<Store[]>>
  rosterSettings: Record<string, { minimumRequired: number; maximumAllowed: number }>
  onOpenProfile: (storeId: string, employeeName: string, employeeId?: string) => void
  onDragStart: (storeId: string, idx: number) => void
  onDrop: (storeId: string) => void
  onToggleLeave: (storeId: string, idx: number) => void
}) {
  const totalAbsent = stores.flatMap(s => s.team).filter(e => e.leave).length
  const totalPresent = stores.flatMap(s => s.team).filter(e => !e.leave).length
  const managersAbsent = stores.filter(s => s.manager.leave).length
  const managersPresent = stores.length - managersAbsent
  
  // Get minimum required for a store (from settings or default)
  const getMinRequired = (storeId: string): number => {
    return rosterSettings[storeId]?.minimumRequired || 3
  }
  
  const criticalStores = stores.filter(st => {
    const minRequired = getMinRequired(st.id)
    return st.team.filter(e => !e.leave).length + (st.manager.leave ? 0 : 1) < minRequired
  })

  // Calculate extra manpower suggestions
  const extraManpowerSuggestions = useMemo(() => {
    const suggestions: Array<{
      storeId: string
      storeName: string
      present: number
      required: number
      extra: number
      extraEmployees: Array<{ id: string; name: string; employeeId?: string; shift: string }>
      suggestedStores: Array<{ storeId: string; storeName: string; needed: number }>
    }> = []

    stores.forEach(store => {
      const present = store.team.filter(e => !e.leave).length + (store.manager.leave ? 0 : 1)
      const required = getMinRequired(store.id)
      
      if (present > required) {
        const extra = present - required
        const extraEmployees = store.team
          .filter(e => !e.leave)
          .slice(0, extra) // Get first N extra employees
          .map(e => ({
            id: e.id,
            name: e.name,
            employeeId: e.employeeId,
            shift: e.shift
          }))

        // Find stores that need more staff
        const storesNeedingStaff = stores
          .filter(s => {
            const sPresent = s.team.filter(e => !e.leave).length + (s.manager.leave ? 0 : 1)
            const sRequired = getMinRequired(s.id)
            return s.id !== store.id && sPresent < sRequired
          })
          .map(s => {
            const sPresent = s.team.filter(e => !e.leave).length + (s.manager.leave ? 0 : 1)
            const sRequired = getMinRequired(s.id)
            return {
              storeId: s.id,
              storeName: s.name,
              needed: sRequired - sPresent
            }
          })
          .sort((a, b) => b.needed - a.needed) // Sort by most needed first

        if (extraEmployees.length > 0) {
          suggestions.push({
            storeId: store.id,
            storeName: store.name,
            present,
            required,
            extra,
            extraEmployees,
            suggestedStores: storesNeedingStaff
          })
        }
      }
    })

    return suggestions
  }, [stores, rosterSettings])

  const canDragBetweenStores = role !== 'storeManager'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT – Store Roster List */}
      <div className="lg:col-span-2 space-y-4 max-h-[75vh] overflow-y-auto pr-2">
        {stores.map((store) => (
          <div
            key={(store as { _id?: string; id: string })._id || store.id}
            className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 hover:shadow-md transition border border-gray-200 dark:border-slate-700"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(store.id)}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="font-semibold text-lg text-black dark:text-white">{store.name}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {store.city}, {store.state}
                </p>
              </div>
              <div className="text-right text-xs">
                <div className="flex items-center gap-2 justify-end mb-1">
                  {(() => {
                    const present = store.team.filter(e => !e.leave).length + (store.manager.leave ? 0 : 1)
                    const required = getMinRequired(store.id)
                    const extra = present - required
                    if (extra > 0) {
                      return (
                        <Badge className="bg-blue-600 text-white text-[10px]">
                          +{extra} Extra
                        </Badge>
                      )
                    }
                    return null
                  })()}
                </div>
                <p className="text-black dark:text-white">
                  Manager: <span className={store.manager.leave ? 'text-red-600 dark:text-red-400' : 'text-green-700 dark:text-green-400'}>{store.manager.name}</span>
                  {store.manager.leave && <span className="text-red-500 dark:text-red-400"> (On Leave)</span>}
                </p>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Present: {store.team.filter(e => !e.leave).length + (store.manager.leave ? 0 : 1)} / {store.team.length + 1}
                  {(() => {
                    const present = store.team.filter(e => !e.leave).length + (store.manager.leave ? 0 : 1)
                    const required = getMinRequired(store.id)
                    return ` (Required: ${required})`
                  })()}
                </p>
              </div>
            </div>

            <table className="w-full text-xs">
              <thead className="border-b border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="py-1 text-left">Employee</th>
                  <th className="text-left">Shift</th>
                  <th className="text-left">Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {store.team.map((emp, idx) => (
                  <tr
                    key={emp.id}
                    className="border-b border-gray-100 dark:border-slate-700 last:border-0 hover:bg-gray-50 dark:hover:bg-slate-700"
                    draggable={canDragBetweenStores}
                    onDragStart={() => onDragStart(store.id, idx)}
                  >
                    <td 
                      className="py-1 cursor-pointer text-black dark:text-white" 
                      onClick={() => onOpenProfile(store.id, emp.name, emp.employeeId)}
                    >
                      {emp.name}
                    </td>
                    <td className="text-gray-600 dark:text-gray-400">{emp.shift}</td>
                    <td className={emp.leave ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}>
                      {emp.leave ? 'On Leave' : 'Present'}
                    </td>
                    <td className="text-right space-x-1">
                      {role !== 'storeManager' && (
                        <button
                          className="px-2 py-0.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs"
                          onClick={() => onToggleLeave(store.id, idx)}
                        >
                          Toggle
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {stores.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 text-sm mt-10">
            No stores found for this filter.
          </div>
        )}
      </div>

      {/* RIGHT – Insights */}
      <div className="lg:col-span-1 space-y-4">
        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <CardHeader>
            <CardTitle className="text-black dark:text-white text-lg font-semibold">Today&apos;s Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-gray-700 dark:text-gray-300">Present: <span className="font-semibold text-green-600 dark:text-green-400">{totalPresent}</span></p>
            <p className="text-gray-700 dark:text-gray-300">Absent: <span className="font-semibold text-red-600 dark:text-red-400">{totalAbsent}</span></p>
            <p className="text-gray-700 dark:text-gray-300">Managers Present: <span className="font-semibold text-blue-600 dark:text-blue-400">{managersPresent}</span></p>
            <p className="text-gray-700 dark:text-gray-300">Managers Absent: <span className="font-semibold text-orange-600 dark:text-orange-400">{managersAbsent}</span></p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <CardHeader>
            <CardTitle className="text-black dark:text-white text-lg font-semibold">Critical Stores</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300 text-xs">
              Stores below minimum required staff
            </CardDescription>
          </CardHeader>
          <CardContent>
            {criticalStores.length === 0 && (
              <p className="text-xs text-gray-500 dark:text-gray-400">All stores sufficiently staffed.</p>
            )}
            {criticalStores.map((st) => {
              const present = st.team.filter(e => !e.leave).length + (st.manager.leave ? 0 : 1)
              const required = getMinRequired(st.id)
              return (
                <div key={st.id} className="mb-2">
                  <p className="text-xs text-red-600 dark:text-red-400 font-medium">
                    {st.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {present} / {required} required
                  </p>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <CardHeader>
            <CardTitle className="text-black dark:text-white text-lg font-semibold">Extra Manpower Suggestions</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300 text-xs">
              Employees present but extra (more than required)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {extraManpowerSuggestions.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                No extra manpower detected. All stores are optimally staffed.
              </p>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {extraManpowerSuggestions.map((suggestion) => (
                  <div
                    key={suggestion.storeId}
                    className="border border-blue-200 dark:border-blue-800 rounded-lg p-3 bg-blue-50 dark:bg-blue-900/20"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-black dark:text-white">
                        {suggestion.storeName}
                      </h4>
                      <Badge className="bg-blue-600 text-white text-xs">
                        +{suggestion.extra} Extra
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                      Present: {suggestion.present} | Required: {suggestion.required}
                    </p>
                    
                    <div className="mb-2">
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Extra Employees:
                      </p>
                      <div className="space-y-1">
                        {suggestion.extraEmployees.map((emp) => (
                          <div
                            key={emp.id}
                            className="text-xs bg-white dark:bg-slate-700 rounded px-2 py-1 flex items-center justify-between"
                          >
                            <span className="text-gray-700 dark:text-gray-300">{emp.name}</span>
                            <span className="text-gray-500 dark:text-gray-400 text-[10px]">{emp.shift}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {suggestion.suggestedStores.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Suggested Transfers:
                        </p>
                        <div className="space-y-1">
                          {suggestion.suggestedStores.slice(0, 3).map((store) => (
                            <div
                              key={store.storeId}
                              className="text-xs bg-green-50 dark:bg-green-900/20 rounded px-2 py-1 flex items-center justify-between border border-green-200 dark:border-green-800"
                            >
                              <span className="text-gray-700 dark:text-gray-300">{store.storeName}</span>
                              <Badge variant="outline" className="text-[10px] border-green-600 text-green-700 dark:text-green-400">
                                Needs {store.needed}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <CardHeader>
            <CardTitle className="text-black dark:text-white text-lg font-semibold">Role Permissions</CardTitle>
          </CardHeader>
          <CardContent>
            {role === 'storeManager' && (
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                • View only own store roster<br />
                • Approve/reject basic leaves<br />
                • No cross-store movements
              </p>
            )}
            {role === 'cityManager' && (
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                • Manage all stores in this city<br />
                • Can move staff between stores<br />
                • Handle escalated leave conflicts
              </p>
            )}
            {role === 'hr' && (
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                • Full multi-city visibility<br />
                • Approve bulk changes & policies<br />
                • Configure AI roster rules
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Calendar Screen Component
function CalendarScreen({ 
  role, 
  stores, 
  weeklyRoster,
  rosterSettings 
}: { 
  role: Role
  stores: Store[]
  weeklyRoster: Record<string, RosterEntry[]>
  rosterSettings: Record<string, { minimumRequired: number; maximumAllowed: number }>
}) {
  const getMinRequired = (storeId: string): number => {
    return rosterSettings[storeId]?.minimumRequired || 3
  }

  const data = useMemo(() => {
    // Calculate week dates
    const today = new Date()
    const dayOfWeek = today.getDay()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1))
    
    return stores.map((store) => ({
      storeId: store.id,
      storeName: store.name,
      days: weekDays.map((d, idx) => {
        const date = new Date(startOfWeek)
        date.setDate(startOfWeek.getDate() + idx)
        const dateStr = date.toISOString().split('T')[0]
        
        // Get roster entries for this store and date from API data
        const dayRoster = weeklyRoster[dateStr]?.filter(r => r.storeId === store.id) || []
        const present = dayRoster.filter(r => r.status !== 'CANCELLED').length + (store.manager.leave ? 0 : 1)
        const required = getMinRequired(store.id)
        const absent = Math.max(0, required - present)
        return { day: d, present, absent, required }
      }),
    }))
  }, [stores, weeklyRoster, rosterSettings])

  return (
    <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
      <CardHeader>
        <CardTitle className="text-black dark:text-white text-xl font-semibold">Weekly Roster View</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">Role: {role}</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">No stores available for this filter.</p>
        )}

        {data.map((row) => (
          <div key={row.storeId} className="mb-4 border-t border-gray-200 dark:border-slate-700 pt-3">
            <p className="text-sm font-semibold mb-2 text-black dark:text-white">{row.storeName}</p>
            <div className="grid grid-cols-7 gap-2 text-xs">
              {row.days.map((d) => {
                const critical = d.present < d.required
                return (
                  <div
                    key={d.day}
                    className={`rounded-lg p-2 border ${
                      critical 
                        ? 'bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700' 
                        : 'bg-green-50 dark:bg-green-900/30 border-green-300 dark:border-green-700'
                    }`}
                  >
                    <p className="font-semibold mb-1 text-black dark:text-white">{d.day}</p>
                    <p className="text-gray-700 dark:text-gray-300">Present: {d.present}</p>
                    <p className="text-gray-700 dark:text-gray-300">Required: {d.required}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Absent (gap): {d.absent}</p>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

// AI Conflict Center Component
function AIConflictCenter({ role, stores }: { role: Role; stores: Store[] }) {
  const conflicts = stores
    .flatMap((store) => {
      const present = store.team.filter(e => !e.leave).length + (store.manager.leave ? 0 : 1)
      const issues: { key: string; storeName: string; severity: 'high' | 'med'; message: string }[] = []
      if (store.manager.leave) {
        issues.push({
          key: store.id + '-mgr',
          storeName: store.name,
          severity: 'med',
          message: 'Manager on leave – assign acting manager.',
        })
      }
      if (present < 3) {
        issues.push({
          key: store.id + '-staff',
          storeName: store.name,
          severity: 'high',
          message: 'Understaffed shift – move staff from nearby store.',
        })
      }
      return issues
    })
    .sort((a, b) => (a.severity === 'high' && b.severity === 'med' ? -1 : 1))

  const canApplyChanges = role !== 'storeManager'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 border border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold text-black dark:text-white">AI Conflict & Risk View</h2>
          <span className="text-xs text-gray-500 dark:text-gray-400">{conflicts.length} issues detected</span>
        </div>

        {conflicts.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">No conflicts detected for the current selection.</p>
        )}

        <div className="space-y-2 text-sm">
          {conflicts.map((c) => (
            <div
              key={c.key}
              className={`p-3 rounded border ${
                c.severity === 'high' 
                  ? 'bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700' 
                  : 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700'
              }`}
            >
              <p className="font-semibold text-black dark:text-white">
                {c.storeName} – {c.severity === 'high' ? 'High' : 'Medium'} Priority
              </p>
              <p className="text-xs text-gray-700 dark:text-gray-300">{c.message}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 flex flex-col justify-between border border-gray-200 dark:border-slate-700">
        <div>
          <h3 className="font-semibold mb-2 text-black dark:text-white">AI Actions</h3>
          {canApplyChanges ? (
            <>
              <Button className="w-full mb-2 bg-blue-600 hover:bg-blue-700 text-white">
                Apply All AI Fixes
              </Button>
              <Button className="w-full mb-2 bg-purple-600 hover:bg-purple-700 text-white">
                Review per Store
              </Button>
              <Button variant="outline" className="w-full bg-white dark:bg-slate-700 text-black dark:text-white">
                Export Risk Report
              </Button>
            </>
          ) : (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Store Manager mode – view only. AI actions can be applied by City Manager / HR.
            </p>
          )}
        </div>

        <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-slate-700 pt-2">
          <p>AI looks at:</p>
          <p>• Manager leave + low headcount</p>
          <p>• Store-wise minimum strength</p>
          <p>• Daily pattern of absenteeism</p>
        </div>
      </div>
    </div>
  )
}

// Employee Profile Screen Component
function EmployeeProfileScreen({
  role,
  stores,
  selectedEmployee,
  profileData,
  loading: profileLoading,
}: {
  role: Role
  stores: Store[]
  selectedEmployee: { storeId: string; employeeName: string; employeeId?: string } | null
  profileData: { attendance?: number; performance?: number; leaves?: Array<{ type: string; count: number }> } | null
  loading: boolean
}) {
  let store: Store | undefined
  let employee: Employee | undefined

  if (selectedEmployee) {
    store = stores.find(s => s.id === selectedEmployee.storeId)
    employee = store?.team.find(e => e.name === selectedEmployee.employeeName)
  }

  if (!store || !employee) {
    store = stores[0]
    employee = store?.team[0]
  }

  if (!store || !employee) {
    return (
      <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 mt-4">
        <CardContent className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">No employee data available.</p>
        </CardContent>
      </Card>
    )
  }

  // Use live API data, fallback to 0 if not available
  const attendancePct = profileData?.attendance ?? 0
  const performanceScore = profileData?.performance ?? 0

  return (
    <Card className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
      <CardContent className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-slate-700 pb-4 lg:pb-0 lg:pr-4">
          <h2 className="text-xl font-semibold mb-3 text-black dark:text-white">Employee Profile</h2>
          <p className="text-sm font-semibold text-black dark:text-white">{employee.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Store: {store.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">City: {store.city}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Shift: {employee.shift}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Current Status: {employee.leave ? 'On Leave' : 'Present'}
          </p>

          <div className="mt-4 text-xs text-gray-600 dark:text-gray-400">
            <p className="font-semibold mb-1 text-black dark:text-white">Role Visibility</p>
            {role === 'storeManager' && <p>• Can view and request changes to this employee&apos;s roster.</p>}
            {role === 'cityManager' && <p>• Can suggest transfers / adjust shifts within city.</p>}
            {role === 'hr' && <p>• Can change designation, shift policy, and escalation rules.</p>}
          </div>
        </div>

        <div className="lg:col-span-1">
          <h3 className="font-semibold mb-2 text-black dark:text-white">Attendance & Performance</h3>
          <div className="mb-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Attendance (Last 30 days)</p>
            <div className="h-3 rounded bg-gray-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-3 bg-green-500"
                style={{ width: `${attendancePct}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{attendancePct}% present</p>
          </div>

          <div className="mb-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Performance Score</p>
            <div className="h-3 rounded bg-gray-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-3 bg-blue-500"
                style={{ width: `${performanceScore}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{performanceScore}/100 (AI evaluated)</p>
          </div>

          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Leave Pattern (last 6 months)</p>
            {profileLoading ? (
              <p className="text-xs text-gray-600 dark:text-gray-400">Loading...</p>
            ) : profileData?.leaves && profileData.leaves.length > 0 ? (
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {profileData.leaves.map((leave, idx) => (
                  <span key={idx}>
                    • {leave.count} {leave.type} {leave.type.toLowerCase().includes('leave') ? '' : 'leave'}{leave.count > 1 ? 's' : ''}<br />
                  </span>
                ))}
                {profileData.leaves.filter(l => l.type.toLowerCase().includes('unapproved')).length === 0 && (
                  <span>• 0 unapproved leaves</span>
                )}
              </p>
            ) : (
              <p className="text-xs text-gray-600 dark:text-gray-400">No leave data available</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <h3 className="font-semibold mb-2 text-black dark:text-white">AI Shift Recommendations</h3>
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Based on performance, attendance and store footfall pattern.
          </p>

          {profileLoading ? (
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">Loading recommendations...</p>
          ) : (
            <ul className="text-xs text-gray-700 dark:text-gray-300 list-disc pl-4 space-y-1 mb-3">
              <li>Recommendations will be available once performance and attendance data is synced.</li>
              <li>AI analysis is based on real-time employee performance metrics.</li>
            </ul>
          )}

          <div className="space-y-2 text-xs">
            {role !== 'storeManager' && (
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Apply AI Shift Plan
              </Button>
            )}
            <Button variant="outline" className="w-full bg-white dark:bg-slate-700 text-black dark:text-white">
              Download Profile Summary
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

