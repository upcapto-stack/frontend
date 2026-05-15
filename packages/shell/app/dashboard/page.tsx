'use client'

import { useEffect, useState, useMemo, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import Layout from '@/components/layout/Layout'
import { Loader2 } from 'lucide-react'
import {
  useAuthClient as useAuth,
  useAuthReadyClient as useAuthReady,
  useAuthStore,
  toDisplayTime,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'
import { Card, CardContent, CardHeader, CardTitle } from '@etelios/shared/components/ui'
import { Button } from '@etelios/shared/components/ui'
import { Badge } from '@etelios/shared/components/ui'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@etelios/shared/components/ui'
import { Modal } from '@etelios/shared/components/ui'
import { StatusBadge, SLAIndicator, SLAChip } from '@etelios/shared/components/jts'
import { useTimerStore } from '@etelios/shared/stores'
import {
  Clock,
  Calendar,
  TrendingUp,
  TrendingDown,
  Bell,
  Search,
  User,
  Plus,
  Target,
  Award,
  DollarSign,
  LogIn,
  LogOut,
  AlertCircle,
  CheckCircle2,
  FileText,
  Download,
  Users,
  BarChart3,
  Activity,
  ChevronRight,
  MapPin,
  Coffee,
  Play,
  Pause,
  Square,
  Sparkles,
  Zap,
  Star,
  Camera,
  X,
  RotateCcw,
  CheckCircle,
  AlertCircle as AlertCircleIcon,
  Flag,
  ShoppingBag
} from 'lucide-react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getHRMSUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'
import { displayDepartmentForUser, pickDepartmentFromProfile, toDeptValue } from '@/lib/dept-utils'
import { buildMicroserviceUrlWithToken } from '@/lib/microservice-urls-with-token'
import { workforceApi } from '@/lib/api/workforceApi'
import { useShellAuthMeProfile } from '@/hooks/useShellAuthMeProfile'
import { useGeofenceTracking } from '@/hooks/useGeofenceTracking'
import type { AttendanceSession } from '@/types/attendance'
import type { SalesEntryData } from '@/types/daily-sales'
import {
  getGeoOptions,
  geolocationErrorMessage,
  getPunchVideoConstraints,
  waitForVideoElement,
  type GeoAccuracyMode,
} from '@/lib/punch-media'

// Dynamic imports for widgets
const CheckInWidget = dynamic(() => import('@/widgets/CheckInWidget'), { ssr: false })
const ActiveTimerWidget = dynamic(() => import('@/widgets/ActiveTimerWidget'), { ssr: false })
const PerformanceGamifiedWidget = dynamic(() => import('@/widgets/PerformanceGamifiedWidget'), { ssr: false })
const PayrollPreviewWidget = dynamic(() => import('@/widgets/PayrollPreviewWidget'), { ssr: false })
const LeaveBalanceWidget = dynamic(() => import('@/widgets/LeaveBalanceWidget'), { ssr: false })
const TodayTasksWidget = dynamic(() => import('@/widgets/TodayTasksWidget'), { ssr: false })
const NotificationsWidget = dynamic(() => import('@/widgets/NotificationsWidget'), { ssr: false })

const GeofenceWarning = dynamic(
  () => import('@/components/GeofenceWarning').then((m) => ({ default: m.GeofenceWarning })),
  { ssr: false }
)
const GeofenceStatusBadge = dynamic(
  () => import('@/components/GeofenceWarning').then((m) => ({ default: m.GeofenceStatusBadge })),
  { ssr: false }
)
const SessionsTimeline = dynamic(
  () => import('@/components/SessionsTimeline').then((m) => ({ default: m.SessionsTimeline })),
  { ssr: false }
)
const SessionsSummary = dynamic(
  () => import('@/components/SessionsTimeline').then((m) => ({ default: m.SessionsSummary })),
  { ssr: false }
)
const SalesEntryForm = dynamic(
  () => import('@/components/dashboard/SalesEntryForm').then((m) => ({ default: m.SalesEntryForm })),
  { ssr: false }
)

/** Today's date in user's local timezone (YYYY-MM-DD). Use this instead of toISOString().split('T')[0] which is UTC. */
function getLocalDateString(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

// API Functions
const fetchAttendanceStats = async (employeeId: string) => {
  const result = await workforceApi.getAttendanceStats(employeeId)
  if (result.success) return result.data
  return {
    today: { status: 'Not Available', checkIn: null, checkOut: null, hours: 0 },
    weekly: { present: 0, total: 0, late: 0, early: 0 },
    monthly: { present: 0, total: 0, late: 0, early: 0 },
    regularityScore: 0
  }
}

const fetchPerformance = async (employeeId: string) => {
  const result = await workforceApi.getPerformance(employeeId)
  if (result.success) return result.data
  return {
    score: 0,
    rating: 0,
    lastReview: null,
    nextReview: null,
    xpScore: 0,
    level: 0,
    trends: []
  }
}

const fetchRoster = async (employeeId: string) => {
  const today = getLocalDateString()
  const result = await workforceApi.getRoster(employeeId, today)
  const empty = { today: { shiftStart: null, shiftEnd: null, storeName: 'Not Assigned', storeId: '' }, upcoming: [] }
  if (!result.success) return empty
  // API returns { success, data: [...] }; apiRequest also wraps so result.data may be { success, data: [] }
  const raw = Array.isArray(result.data)
    ? result.data
    : (result.data && typeof result.data === 'object' && (result.data as { data?: unknown }).data !== undefined)
      ? (result.data as { data: unknown[] }).data
      : result.data
  // Backend returns array of roster entries: [{ date, shiftStart, shiftEnd, storeName, storeId, ... }]
  if (Array.isArray(raw) && raw.length > 0) {
    const entry = raw.find((e: { date?: string }) => e?.date === today) ?? raw[0]
    const e = entry as Record<string, unknown>
    const shiftStart = e?.shiftStart ?? e?.shift_start ?? e?.startTime ?? e?.start_time ?? null
    const shiftEnd = e?.shiftEnd ?? e?.shift_end ?? e?.endTime ?? e?.end_time ?? null
    const storeName = (e?.storeName ?? e?.store_name ?? '') as string
    const storeId = (e?.storeId ?? e?.store_id ?? '') as string
    return {
      today: { shiftStart, shiftEnd, storeName: storeName || 'Not Assigned', storeId: storeId || '' },
      upcoming: raw.slice(1).map((item: Record<string, unknown>) => ({
        shiftStart: item?.shiftStart ?? item?.shift_start ?? item?.startTime ?? null,
        shiftEnd: item?.shiftEnd ?? item?.shift_end ?? item?.endTime ?? null,
        storeName: (item?.storeName ?? item?.store_name ?? 'Not Assigned') as string
      }))
    }
  }
  // If backend already returns { today, upcoming } shape, use it
  if (raw && typeof raw === 'object' && !Array.isArray(raw) && (raw as { today?: unknown }).today) {
    const r = raw as { today?: Record<string, unknown>; upcoming?: unknown[] }
    const t = r.today
    return {
      today: {
        shiftStart: (t?.shiftStart ?? t?.shift_start ?? null) as string | null,
        shiftEnd: (t?.shiftEnd ?? t?.shift_end ?? null) as string | null,
        storeName: (t?.storeName ?? t?.store_name ?? 'Not Assigned') as string,
        storeId: (t?.storeId ?? t?.store_id ?? '') as string,
      },
      upcoming: Array.isArray(r.upcoming) ? r.upcoming : [],
    }
  }
  return empty
}

const fetchPayroll = async (employeeId: string) => {
  const result = await workforceApi.getPayrollPreview(employeeId)
  if (result.success) return result.data
  return {
    grossSalary: 0,
    deductions: 0,
    netSalary: 0,
    nextPayout: null,
    earnings: [],
    deductionsList: []
  }
}

const fetchTimeTracking = async (employeeId: string) => {
  const today = getLocalDateString()
  const result = await workforceApi.getTimeEntries(employeeId, today)
  if (result.success) return result.data || []
  return []
}

const fetchTasks = async (employeeId: string) => {
  const result = await workforceApi.getTasks(employeeId)
  if (result.success) return result.data || []
  return []
}

const fetchGoals = async (employeeId: string) => {
  return {
    assigned: 0,
    completed: 0,
    inProgress: 0,
    pending: 0,
    goals: []
  }
}

// Normalize leave balance from API (handles array format or object with different key names)
function normalizeLeaveBalance(raw: any): {
  casualLeave: { available: number; total?: number; used?: number }
  sickLeave: { available: number; total?: number; used?: number }
  earnedLeave?: { available: number; total?: number; used?: number }
} {
  const defaultLeave = { available: 0, total: 0, used: 0 }
  const out = {
    casualLeave: { ...defaultLeave },
    sickLeave: { ...defaultLeave },
    earnedLeave: { ...defaultLeave }
  }
  if (!raw || typeof raw !== 'object') return out

  // Already in expected shape (camelCase or snake_case)
  const casual = raw.casualLeave ?? raw.casual_leave
  const sick = raw.sickLeave ?? raw.sick_leave
  const earned = raw.earnedLeave ?? raw.earned_leave
  if (casual && typeof casual.available === 'number') {
    out.casualLeave = { available: casual.available, total: casual.total, used: casual.used }
  }
  if (sick && typeof sick.available === 'number') {
    out.sickLeave = { available: sick.available, total: sick.total, used: sick.used }
  }
  if (earned && typeof earned.available === 'number') {
    out.earnedLeave = { available: earned.available, total: earned.total, used: earned.used }
  }

  // Array format: { balance: [ { leaveType: "Casual Leave", available: 8 }, ... ] }
  const list = Array.isArray(raw.balance) ? raw.balance : Array.isArray(raw) ? raw : []
  const toKey = (name: string) => {
    const n = (name || '').toLowerCase()
    if (n.includes('earned') || n === 'el') return 'earnedLeave'
    if (n.includes('casual') || n === 'cl') return 'casualLeave'
    if (n.includes('sick') || n === 'sl') return 'sickLeave'
    return null
  }
  for (const item of list) {
    const name = item.leaveType ?? item.leave_type ?? item.type ?? item.name ?? ''
    const key = toKey(name)
    if (!key) continue
    const available = typeof item.available === 'number' ? item.available : (item.balance ?? item.total ?? 0)
    const total = typeof item.total === 'number' ? item.total : item.entitled ?? 0
    const used = typeof item.used === 'number' ? item.used : (total - available)
    if (key === 'casualLeave') out.casualLeave = { available, total, used }
    else if (key === 'sickLeave') out.sickLeave = { available, total, used }
    else if (key === 'earnedLeave') out.earnedLeave = { available, total, used }
  }

  return out
}

const fetchLeaves = async (employeeId: string) => {
  const balanceResult = await workforceApi.getLeaveBalance(employeeId)
  const applicationsResult = await workforceApi.getLeaveApplications(employeeId)
  // API returns { success, data: { casualLeave, sickLeave, ... } }; client gets balanceResult.data = that whole body, so actual balance is in .data.data
  const rawBalance = balanceResult.success && balanceResult.data
    ? (typeof balanceResult.data === 'object' && balanceResult.data !== null && 'data' in balanceResult.data && balanceResult.data.data != null
        ? balanceResult.data.data
        : balanceResult.data)
    : null
  if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
    console.debug('[Dashboard fetchLeaves] employeeId:', employeeId, 'balanceResult.data keys:', balanceResult.data ? Object.keys(balanceResult.data) : [], 'rawBalance keys:', rawBalance ? Object.keys(rawBalance) : [], 'normalized EL/CL/Sick:', rawBalance ? [rawBalance.earnedLeave?.available, rawBalance.casualLeave?.available, rawBalance.sickLeave?.available] : [])
  }
  return {
    balance: normalizeLeaveBalance(rawBalance),
    recent: applicationsResult.success ? (applicationsResult.data || []).slice(0, 3) : []
  }
}

const fetchNotifications = async () => {
  return {
    system: 0,
    hr: 0,
    department: 0,
    total: 0
  }
}

// Helper Components
const Progress = ({ value, className = '' }: { value: number; className?: string }) => (
  <div className={`relative h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-slate-700 ${className}`}>
    <div
      className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
      style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
    />
  </div>
)

const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-gray-200 dark:bg-slate-700 ${className}`} />
)

const GoalCard = ({ title, progress, index }: { title: string; progress: number; index: number }) => {
  const colors = [
    { from: 'from-blue-500', to: 'to-cyan-500', text: 'text-blue-600 dark:text-blue-300', bg: 'bg-blue-50 dark:bg-blue-500/10', border: 'border-blue-200 dark:border-blue-500/30' },
    { from: 'from-purple-500', to: 'to-pink-500', text: 'text-purple-600 dark:text-purple-300', bg: 'bg-purple-50 dark:bg-purple-500/10', border: 'border-purple-200 dark:border-purple-500/30' },
    { from: 'from-orange-500', to: 'to-red-500', text: 'text-orange-600 dark:text-orange-300', bg: 'bg-orange-50 dark:bg-orange-500/10', border: 'border-orange-200 dark:border-orange-500/30' },
    { from: 'from-green-500', to: 'to-emerald-500', text: 'text-green-600 dark:text-green-300', bg: 'bg-green-50 dark:bg-green-500/10', border: 'border-green-200 dark:border-green-500/30' },
  ]
  const color = colors[index % colors.length]

  return (
    <div className={`mb-3 p-3 rounded-lg border ${color.bg} ${color.border} hover:scale-105 transition-transform duration-200`}>
      <div className={`text-sm font-medium ${color.text} mb-2 flex items-center justify-between`}>
        <span>{title}</span>
        <span className="text-xs font-bold">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-slate-700/50 h-2.5 rounded-full mt-1 overflow-hidden relative">
        <div
          style={{ width: `${progress}%` }}
          className={`h-full bg-gradient-to-r ${color.from} ${color.to} transition-all duration-500 rounded-full relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-white/20 dark:bg-white/20 animate-pulse"></div>
        </div>
      </div>
      {progress === 100 && (
        <div className="flex items-center gap-1 mt-2 text-xs text-green-600 dark:text-green-400">
          <CheckCircle2 className="h-3 w-3" />
          <span>Completed!</span>
        </div>
      )}
    </div>
  )
}

const KPICard = ({ title, children, variant }: { title: string; children: React.ReactNode; variant?: 'default' | 'attendance' }) => (
  <div className={`rounded-xl p-5 border transition-all duration-200
    ${variant === 'attendance'
      ? 'bg-gradient-to-br from-slate-700 to-slate-800 dark:from-slate-800 dark:to-slate-900 border-slate-500/30 dark:border-slate-500/40 shadow-xl shadow-slate-900/10'
      : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 shadow-md'
    }`}>
    <div className={`mb-3 text-xs font-semibold uppercase tracking-wider
      ${variant === 'attendance' ? 'text-slate-400' : 'text-gray-500 dark:text-slate-400'}
    `}>{title}</div>
    <div className={`text-base font-semibold leading-snug
      ${variant === 'attendance' ? 'text-white space-y-1' : 'text-gray-900 dark:text-slate-100'}
    `}>{children}</div>
  </div>
)

const ModuleCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="p-5 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-lg shadow-gray-200/50 dark:shadow-slate-900/30">
    <div className="text-sm font-semibold mb-3 border-b border-gray-200 dark:border-slate-700 pb-2.5 text-gray-900 dark:text-slate-200 tracking-tight">
      {title}
    </div>
    {children}
  </div>
)

export default function DashboardPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const isAuthReady = useAuthReady() // PERFORMANCE: Check auth readiness once
  const router = useRouter()
  const { activeTimer } = useTimerStore()
  const HRMS_URL = getHRMSUrl()

  // Client-side mounted state to prevent hydration mismatch
  const [isMounted, setIsMounted] = useState(false)
  const [e2eMode, setE2eMode] = useState(false)
  useEffect(() => {
    if (typeof window !== 'undefined') setE2eMode(new URLSearchParams(window.location.search).get('e2e') === '1')
  }, [])

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Punch In/Out Modal State
  const [showPunchModal, setShowPunchModal] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const [capturingPhoto, setCapturingPhoto] = useState(false)
  const [isPunching, setIsPunching] = useState(false)
  const [attendanceRecordId, setAttendanceRecordId] = useState<string | null>(null)
  const [todayAttendance, setTodayAttendance] = useState<any>(null)
  // Leave balance for KPI – fetched separately so UI always updates (avoids React Query cache/closure issues)
  const [leaveBalanceKpi, setLeaveBalanceKpi] = useState<{ el: number; cl: number; sick: number; loaded: boolean }>({ el: 0, cl: 0, sick: 0, loaded: false })
  
  // Geofence tracking state
  const [showGeofenceWarning, setShowGeofenceWarning] = useState(false)
  const [geofenceMinutesRemaining, setGeofenceMinutesRemaining] = useState(0)
  const [sessions, setSessions] = useState<AttendanceSession[]>([])

  // Daily Sales state
  const [showSalesForm, setShowSalesForm] = useState(false)
  const [salesError, setSalesError] = useState<string | null>(null)
  const [dayEnded, setDayEnded] = useState(false)
  const [endingDay, setEndingDay] = useState(false)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // CRITICAL: No client-side redirect logic
  // Middleware handles authentication and redirects
  // Client components should never decide auth on first render
  // If user reaches this page, middleware has already validated them

  // Removed: Client-side redirect logic
  // Middleware is authoritative - if user is here, they're authenticated

  // Handle super-admin redirects only (admin can stay on dashboard)
  // CRITICAL: Wait for auth store to be ready before checking auth state
  useEffect(() => {
    // Don't check auth until store is hydrated
    if (!isAuthReady || authLoading) {
      return
    }

    if (isAuthenticated && user) {
      if (hasAnyPermission(user as { permissions?: string[] }, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
        const adminMfe = getConfiguredAdminMfeBaseUrl()
        if (adminMfe) {
          window.location.href = `${adminMfe.replace(/\/+$/, '')}/super-admin`
        } else {
          router.push(resolvePostLoginShellPath(user as { permissions?: string[] }))
        }
        return
      }
      // NOTE: Admin and tenant-admin can stay on /dashboard
      // Removed automatic redirect to /tenant-admin to allow admin to use dashboard
      // If you want admin to go to /tenant-admin, change the login redirect logic instead
    }
  }, [isAuthReady, authLoading, isAuthenticated, user, router])

  // Hydrate employeeId and storeId from profile when missing (backend may not send in login response)
  const [employeeIdHydrated, setEmployeeIdHydrated] = useState(false)
  const authUserForHydrate = user as {
    employeeId?: string
    employee_id?: string
    storeId?: string
    store_id?: string
    department?: unknown
    departmentName?: unknown
    dept?: unknown
    departmentRef?: unknown
  } | null | undefined
  const hasEmpIdForHydrate = !!(authUserForHydrate?.employeeId ?? authUserForHydrate?.employee_id)
  const shouldHydrateFromMe =
    isAuthReady && isAuthenticated && !!user && !hasEmpIdForHydrate && !employeeIdHydrated

  const meHydration = useShellAuthMeProfile({ enabled: shouldHydrateFromMe })

  useEffect(() => {
    if (!isAuthReady || !isAuthenticated || !user) return
    if (hasEmpIdForHydrate || employeeIdHydrated) {
      if (hasEmpIdForHydrate) setEmployeeIdHydrated(true)
    }
  }, [isAuthReady, isAuthenticated, user, hasEmpIdForHydrate, employeeIdHydrated])

  useEffect(() => {
    if (!meHydration.data) return
    const profile = meHydration.data as Record<string, unknown>
    const empId = profile?.employeeId ?? profile?.employee_id
    const profileDept = pickDepartmentFromProfile(profile)
    const storeRaw = profile?.store
    const storeId =
      typeof storeRaw === 'string'
        ? storeRaw
        : storeRaw && typeof storeRaw === 'object'
          ? (storeRaw as Record<string, unknown>)._id ??
            (storeRaw as Record<string, unknown>).id ??
            (storeRaw as Record<string, unknown>).storeId ??
            (storeRaw as Record<string, unknown>).store_id
          : undefined
    const setUser = useAuthStore.getState().setUser
    const currentUser = useAuthStore.getState().user
    if (currentUser) {
      const updates: Partial<typeof currentUser> = {}
      if (empId && typeof empId === 'string' && (!currentUser.employeeId || currentUser.employeeId === (currentUser as { id?: string }).id)) {
        updates.employeeId = empId
        setEmployeeIdHydrated(true)
      }
      if (storeId && typeof storeId === 'string' && !(currentUser as { storeId?: string }).storeId) {
        updates.storeId = storeId
      }
      const cu = currentUser as unknown as Record<string, unknown>
      if (
        profileDept &&
        !toDeptValue(cu.department) &&
        !toDeptValue(cu.departmentName) &&
        !toDeptValue(cu.dept) &&
        !toDeptValue(cu.departmentRef)
      ) {
        ;(updates as Record<string, unknown>).department = profileDept
        ;(updates as Record<string, unknown>).departmentRef = profile?.departmentRef ?? profileDept
        ;(updates as Record<string, unknown>).departmentName =
          typeof profile?.departmentName === 'string'
            ? profile.departmentName
            : typeof profileDept === 'string'
              ? profileDept
              : undefined
      }
      if (Object.keys(updates).length > 0) setUser({ ...currentUser, ...updates })
    }
  }, [meHydration.data])

  // React Query hooks – use EMP-style employeeId for attendance/today so backend and clock-in state match
  const employeeId = user?.employeeId ?? (user as { employee_id?: string })?.employee_id ?? user?.id ?? ''

  // Fetch leave balance directly for KPI so display always updates (independent of useQuery)
  useEffect(() => {
    if (!employeeId || !isAuthenticated) return
    let cancelled = false
    workforceApi.getLeaveBalance(employeeId).then((res) => {
      if (cancelled || !res.success) return
      const raw = res.data && typeof res.data === 'object' && 'data' in res.data && res.data.data != null ? res.data.data : res.data
      const b = normalizeLeaveBalance(raw)
      setLeaveBalanceKpi({
        el: Number(b.earnedLeave?.available ?? 0),
        cl: Number(b.casualLeave?.available ?? 0),
        sick: Number(b.sickLeave?.available ?? 0),
        loaded: true
      })
    }).catch(() => {})
    return () => { cancelled = true }
  }, [employeeId, isAuthenticated])

  const { data: attendanceStats, isLoading: attendanceLoading, error: attendanceError } = useQuery({
    queryKey: ['attendance-stats', employeeId],
    queryFn: () => fetchAttendanceStats(employeeId),
    enabled: !!employeeId && isAuthenticated && isAuthReady,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  // Punch button state (Punch In vs Punch Out) comes from these APIs only:
  // 1) GET /api/attendance/today?employeeId=&date= — primary (shell → backend .../attendance/today)
  // 2) GET /api/attendance?employeeId=&date= — fallback list when today returns null
  const queryClient = useQueryClient()
  const todayStr = useMemo(() => getLocalDateString(), [])
  const ATTENDANCE_STATUS_QUERY_KEY = ['attendanceStatus', employeeId, todayStr] as const
  const {
    data: todayAttendanceData,
    isLoading: todayAttendanceLoading,
    isFetched: todayAttendanceFetched,
    isError: todayAttendanceError,
    error: todayAttendanceErrorDetail,
    refetch: refetchAttendanceStatus,
  } = useQuery({
    queryKey: ATTENDANCE_STATUS_QUERY_KEY,
    queryFn: async () => {
      const todayRes = await workforceApi.getTodayAttendance(employeeId, todayStr)
      if (todayRes.success && todayRes.data) return todayRes.data
      const listRes = await workforceApi.getAttendance(employeeId, todayStr)
      const raw = (listRes.data as any)
      const list = Array.isArray(raw)
        ? raw
        : Array.isArray((raw as any)?.data)
          ? (raw as any).data
          : Array.isArray((raw as any)?.records)
            ? (raw as any).records
            : Array.isArray((raw as any)?.data?.records)
              ? (raw as any).data.records
              : []
      if (list?.length > 0) {
        const hasOpen = (r: any) => {
          const in_ = r.clockIn ?? r.checkIn ?? r.check_in ?? r.check_in_time
          const out_ = r.clockOut ?? r.checkOut ?? r.check_out ?? r.check_out_time
          const hasIn = in_ != null && (typeof in_ !== 'object' || (in_ as { time?: string })?.time != null)
          const hasOut = out_ != null && (typeof out_ !== 'object' || (out_ as { time?: string })?.time != null)
          return hasIn && !hasOut
        }
        const r = list.find((x: any) => hasOpen(x)) ?? list[0]
        const rawIn = r.clockIn ?? r.checkIn ?? r.check_in ?? r.check_in_time
        const rawOut = r.clockOut ?? r.checkOut ?? r.check_out ?? r.check_out_time
        const hasIn = rawIn != null && (typeof rawIn !== 'object' || (rawIn as { time?: string })?.time != null)
        const hasOut = rawOut != null && (typeof rawOut !== 'object' || (rawOut as { time?: string })?.time != null)
        return {
          id: r.id ?? r._id,
          checkIn: rawIn ?? null,
          checkOut: rawOut ?? null,
          date: r.date,
          employeeId: r.employeeId ?? r.employee_id ?? employeeId,
          isClockedIn: hasIn && !hasOut,
        }
      }
      return null
    },
    enabled: !!employeeId && isAuthenticated && isAuthReady,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchInterval: 30000,
    retry: 2,
    retryDelay: 1000,
  })

  // Update today's attendance when data changes (punch state is derived as isClockedIn, no local setIsPunchedIn)
  useEffect(() => {
    if (todayAttendanceData) {
      setTodayAttendance(todayAttendanceData)
      setAttendanceRecordId(todayAttendanceData.id || null)
    } else {
      setTodayAttendance(null)
      setAttendanceRecordId(null)
    }
  }, [todayAttendanceData])

  const { data: performance, isLoading: perfLoading, error: perfError } = useQuery({
    queryKey: ['performance', employeeId],
    queryFn: () => fetchPerformance(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: roster, isLoading: rosterLoading, error: rosterError, refetch: refetchRoster } = useQuery({
    queryKey: ['roster', employeeId],
    queryFn: () => fetchRoster(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 10 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: payroll, isLoading: payrollLoading, error: payrollError } = useQuery({
    queryKey: ['payroll', employeeId],
    queryFn: () => fetchPayroll(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 30 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: timeEntries = [], isLoading: timeLoading, error: timeError } = useQuery({
    queryKey: ['time-tracking', employeeId],
    queryFn: () => fetchTimeTracking(employeeId),
    enabled: !!employeeId && isAuthenticated,
    refetchInterval: 60000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: tasks = [], isLoading: tasksLoading, error: tasksError } = useQuery({
    queryKey: ['tasks', employeeId],
    queryFn: () => fetchTasks(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 30 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: goals, isLoading: goalsLoading, error: goalsError } = useQuery({
    queryKey: ['goals', employeeId],
    queryFn: () => fetchGoals(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: leaves, isLoading: leavesLoading, error: leavesError } = useQuery({
    queryKey: ['leaves', employeeId],
    queryFn: () => fetchLeaves(employeeId),
    enabled: !!employeeId && isAuthenticated,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    retryDelay: 1000,
  })

  const { data: notifications, isLoading: notifLoading, error: notifError } = useQuery({
    queryKey: ['notifications'],
    queryFn: fetchNotifications,
    enabled: isAuthenticated,
    refetchInterval: 30000,
    retry: 1,
    retryDelay: 1000,
  })

  const SALES_API_PERMISSION_CODES = [
    'manage_sales',
    'view_sales_data',
    'view_sales_dashboard',
    'create_sales_orders',
    'update_sales_orders',
  ]
  const salesRole = String((user as { role?: string } | null)?.role || '').toLowerCase()
  const canUseSalesApi =
    !!user &&
    (salesRole.includes('sales') || hasAnyPermission(user as { permissions?: string[] }, SALES_API_PERMISSION_CODES))

  // Employee Daily Sales – today's totals and orders
  const TODAY_SALES_QUERY_KEY = ['today-sales', employeeId] as const
  const {
    data: todaySalesData,
    isLoading: todaySalesLoading,
    refetch: refetchTodaySales,
  } = useQuery({
    queryKey: TODAY_SALES_QUERY_KEY,
    queryFn: () => workforceApi.getTodaySales(),
    enabled: !!employeeId && isAuthenticated && isAuthReady && canUseSalesApi,
    staleTime: 30 * 1000,
    refetchInterval: 60000,
  })
  const todaySales = todaySalesData?.success ? todaySalesData.data : null

  // Cleanup camera on unmount - MUST be before any conditional returns
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }
  }, [])

  // Normalize in case API returns { data: [...] } instead of array
  const timeEntriesRaw = timeEntries as unknown[] | { data?: unknown[] } | null | undefined
  const timeEntriesList = Array.isArray(timeEntriesRaw)
    ? timeEntriesRaw
    : (timeEntriesRaw && typeof timeEntriesRaw === 'object' && 'data' in timeEntriesRaw
        ? ((timeEntriesRaw as { data?: unknown[] }).data ?? [])
        : [])
  const tasksRaw = tasks as unknown[] | { data?: unknown[] } | null | undefined
  const tasksList = Array.isArray(tasksRaw)
    ? tasksRaw
    : (tasksRaw && typeof tasksRaw === 'object' && 'data' in tasksRaw
        ? ((tasksRaw as { data?: unknown[] }).data ?? [])
        : [])

  // Calculate values — use time-tracking when available (duration in hours, or from startTime/endTime), else attendance checkIn/checkOut
  const totalHoursToday = timeEntriesList.reduce((sum: number, entry: any) => {
    const dur = entry.duration
    if (dur != null && typeof dur === 'number') {
      // Backend may send duration in hours (decimal) or minutes; if > 24 assume minutes
      return sum + (dur > 24 ? dur / 60 : dur)
    }
    const start = entry.startTime ?? entry.start_time
    const end = entry.endTime ?? entry.end_time ?? (entry.status === 'running' ? new Date().toISOString() : null)
    if (start && end) {
      return sum + (new Date(end).getTime() - new Date(start).getTime()) / 3600000
    }
    return sum
  }, 0)
  const hoursFromTimeTracking = totalHoursToday
  // Punch-in time: prefer first time-tracking entry start (login/session), else attendance checkIn
  const punchInFromTimeTracking = timeEntriesList.length > 0
    ? (() => {
        const withStart = timeEntriesList
          .map((e: any) => ({ ...e, start: e.startTime ?? e.start_time }))
          .filter((e: any) => e.start)
        if (withStart.length === 0) return null
        withStart.sort((a: any, b: any) => new Date(a.start).getTime() - new Date(b.start).getTime())
        return withStart[0].start
      })()
    : null
  const punchInDisplayValue = punchInFromTimeTracking ?? todayAttendance?.checkIn ?? attendanceStats?.today?.checkIn
  // Fallback: calculate hours from checkIn/checkOut when time-tracking API fails (returns 500)
  const hoursFromAttendance = useMemo(() => {
    const rawIn = todayAttendance?.checkIn ?? attendanceStats?.today?.checkIn
    if (!rawIn) return 0
    const inStr = typeof rawIn === 'object' ? rawIn?.time : rawIn
    if (!inStr) return 0
    const rawOut = todayAttendance?.checkOut ?? attendanceStats?.today?.checkOut
    const outStr = rawOut ? (typeof rawOut === 'object' ? rawOut?.time : rawOut) : null
    try {
      const today = getLocalDateString()
      const checkInDate = new Date(inStr.includes('T') ? inStr : `${today}T${inStr}`)
      if (Number.isNaN(checkInDate.getTime())) return 0
      const endDate = outStr
        ? new Date(outStr.includes('T') ? outStr : `${today}T${outStr}`)
        : new Date()
      if (Number.isNaN(endDate.getTime())) return 0
      return Math.max(0, (endDate.getTime() - checkInDate.getTime()) / 3600000)
    } catch { return 0 }
  }, [todayAttendance?.checkIn, todayAttendance?.checkOut, attendanceStats?.today?.checkIn, attendanceStats?.today?.checkOut])
  const hoursWorked = hoursFromTimeTracking > 0 ? hoursFromTimeTracking : hoursFromAttendance
  const hoursWorkedPercent = Math.min((hoursWorked / 8) * 100, 100)

  const dueTasks = tasksList.filter((t: any) => ['ASSIGNED', 'IN_PROGRESS'].includes(t.status))
  const completedTasks = tasksList.filter((t: any) => t.status === 'COMPLETED')

  // AI Insights
  const aiInsights = useMemo(() => {
    const insights = []
    const shiftStartRaw = roster?.today?.shiftStart
    if (typeof shiftStartRaw === 'string' && shiftStartRaw.includes(':')) {
      const shiftTime = new Date()
      const [hours, minutes] = shiftStartRaw.split(':')
      shiftTime.setHours(parseInt(hours), parseInt(minutes), 0)
      const hoursUntilShift = (shiftTime.getTime() - Date.now()) / (1000 * 60 * 60)
      if (hoursUntilShift > 0 && hoursUntilShift <= 2) {
        insights.push(`Shift in ${Math.round(hoursUntilShift)}h`)
      }
    }
    if (dueTasks.length > 0) {
      insights.push(`${dueTasks.length} task${dueTasks.length > 1 ? 's' : ''} due`)
    }
    if (!todayAttendance?.checkIn && !attendanceStats?.today?.checkIn) {
      insights.push("You haven't punched in yet")
    }
    return insights
  }, [roster, dueTasks, attendanceStats])

  // Helper functions - defined before conditional returns
  const getLocation = async (mode: GeoAccuracyMode = 'accurate'): Promise<{ lat: number; lng: number } | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setLocationError('Geolocation not supported')
        resolve(null)
        return
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setCurrentLocation(loc)
          setLocationError(null)
          resolve(loc)
        },
        (error: GeolocationPositionError) => {
          setLocationError(geolocationErrorMessage(error.code))
          if (process.env.NODE_ENV === 'development') {
            console.warn('[geolocation]', error.code, error.message)
          }
          resolve(null)
        },
        getGeoOptions(mode)
      )
    })
  }

  /** Stop camera tracks only (keep modal open if needed). */
  const stopCameraTracksOnly = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }

  /** Attach live preview — no duplicate GPS (call getLocation in parallel from open modal). */
  const attachLiveCameraStream = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Camera not supported in this browser')
    }

    setShowCamera(true)
    setPhoto(null)
    stopCameraTracksOnly()

    const video = await waitForVideoElement(() => videoRef.current)
    const stream = await navigator.mediaDevices.getUserMedia({
      video: getPunchVideoConstraints(),
      audio: false,
    })

    streamRef.current = stream
    video.srcObject = stream

    await new Promise<void>((resolve, reject) => {
      const onLoadedMetadata = () => {
        video.removeEventListener('loadedmetadata', onLoadedMetadata)
        video.removeEventListener('error', onError)
        resolve()
      }
      const onError = (err: Event) => {
        video.removeEventListener('loadedmetadata', onLoadedMetadata)
        video.removeEventListener('error', onError)
        reject(err)
      }
      video.addEventListener('loadedmetadata', onLoadedMetadata)
      video.addEventListener('error', onError)
      video.play().catch(reject)
    })
  }

  const showCameraErrorAlert = (error: unknown) => {
    setShowCamera(false)
    stopCameraTracksOnly()
    const err = error as { name?: string; message?: string }
    const errorMessage =
      err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError'
        ? 'Camera access denied. Allow camera for this site in browser settings.'
        : err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError'
          ? 'No camera found. Connect a camera or try another browser.'
          : err?.message || 'Failed to access camera. Please try again.'
    alert(errorMessage)
  }

  // Retake / reopen camera (no second GPS fetch)
  const startCamera = async () => {
    try {
      await attachLiveCameraStream()
    } catch (error: unknown) {
      console.error('Error accessing camera:', error)
      showCameraErrorAlert(error)
    }
  }

  // Capture photo — compress to prevent server crash (max 640px, quality 0.5)
  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return

    setCapturingPhoto(true)
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (context && video.videoWidth > 0 && video.videoHeight > 0) {
      // Resize to max 640px to reduce base64 payload (~50KB vs ~500KB)
      const MAX_DIM = 640
      let w = video.videoWidth
      let h = video.videoHeight
      if (w > MAX_DIM || h > MAX_DIM) {
        const scale = MAX_DIM / Math.max(w, h)
        w = Math.round(w * scale)
        h = Math.round(h * scale)
      }
      canvas.width = w
      canvas.height = h
      context.drawImage(video, 0, 0, w, h)

      const photoData = canvas.toDataURL('image/jpeg', 0.5)
      setPhoto(photoData)
      stopCamera()
    }
    setCapturingPhoto(false)
  }

  // Retake photo
  const retakePhoto = () => {
    setPhoto(null)
    startCamera()
  }

  const stopCamera = () => {
    stopCameraTracksOnly()
    setShowCamera(false)
  }

  // Handle Punch In/Out (punch state from isClockedIn, derived from todayAttendanceData)
  const handlePunchInOut = async () => {
    if (isClockedIn) {
      // Punch Out — backend expects latitude/longitude (same as script). Use current location or fetch once.
      setIsPunching(true)
      try {
        const eid = user?.employeeId ?? user?.employee_id ?? user?.id
        let loc = currentLocation ? { lat: currentLocation.lat, lng: currentLocation.lng } : undefined
        if (!loc) {
          const fetched = await getLocation('accurate')
          loc = fetched ? { lat: fetched.lat, lng: fetched.lng } : undefined
        }
        let result: { success: boolean; error?: string; message?: string; data?: any }
        if (attendanceRecordId) {
          result = await workforceApi.checkOut(attendanceRecordId)
          if (!result.success && eid) {
            result = await workforceApi.checkOutByEmployeeId(eid, loc, { notes: 'Punch out from dashboard' })
          }
        } else if (eid) {
          result = await workforceApi.checkOutByEmployeeId(eid, loc, { notes: 'Punch out from dashboard' })
        } else {
          result = { success: false, error: 'No attendance record or employee ID. Refresh and try again.' }
        }
        if (result.success) {
          setAttendanceRecordId(null)
          setShowPunchModal(false)
          await refetchAttendanceStatus()
        } else {
          alert(result.error || 'Failed to punch out. Please try again.')
        }
      } catch (error) {
        console.error('Punch out error:', error)
        alert('An error occurred while punching out. Please try again.')
      } finally {
        setIsPunching(false)
      }
    } else {
      // Punch In - location required; photo required unless ?e2e=1 (for E2E tests)
      if (!e2eMode && !photo) {
        alert('Please capture a photo first')
        return
      }

      if (!currentLocation) {
        alert('Please allow location access')
        return
      }

      setIsPunching(true)
      try {
        const employeeId = (user?.employeeId ?? user?.employee_id ?? user?.id) || ''
        let result = await workforceApi.checkIn(employeeId, currentLocation, photo ?? undefined)

        // Handle stale session: backend says "clock out from current session" even though
        // /api/attendance/today says isClockedIn=false. Auto-close the stale session & retry.
        const errMsg = (result.error || result.message || '').toLowerCase()
        if (!result.success && (errMsg.includes('clock out from your current session') || errMsg.includes('already clocked in'))) {
          console.warn('[handlePunchInOut] Backend has stale session — auto-closing then retrying clock-in...')
          const loc = currentLocation ? { lat: currentLocation.lat, lng: currentLocation.lng } : undefined
          const closeResult = await workforceApi.checkOutByEmployeeId(employeeId, loc, { notes: 'Auto-close stale session before new punch in' })
          console.log('[handlePunchInOut] Auto clock-out result:', closeResult.success, closeResult.message)
          // Retry clock-in after closing stale session
          result = await workforceApi.checkIn(employeeId, currentLocation, photo ?? undefined)
        }

        if (result.success) {
          setAttendanceRecordId(result.data?.id || null)
          setShowPunchModal(false)
          // Invalidate cache and refetch from backend so button state and Attendance Today come from backend only
          queryClient.invalidateQueries({ queryKey: ATTENDANCE_STATUS_QUERY_KEY })
          await refetchAttendanceStatus()
        } else {
          // Show backend error; API route now appends hints for generic "Bad Request"
          alert(result.error || result.message || 'Failed to punch in. Please try again.')
        }
      } catch (error) {
        console.error('Punch in error:', error)
        alert('An error occurred while punching in. Please try again.')
      } finally {
        setIsPunching(false)
      }
    }
  }

  // Open punch modal. Mode (in vs out) is derived from server state only (todayAttendance / isClockedIn).
  const openPunchModal = async () => {
    setShowPunchModal(true)
    setPhoto(null)
    setCurrentLocation(null)
    setLocationError(null)
    if (todayAttendance?.checkIn && !todayAttendance?.checkOut) {
      setAttendanceRecordId(todayAttendance.id || null)
      await getLocation('accurate')
      return
    }
    setAttendanceRecordId(null)
    // Let modal paint before attaching stream (fixes missing <video> on slow phones)
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve())
      })
    })
    try {
      await Promise.all([getLocation('accurate'), attachLiveCameraStream()])
    } catch (e) {
      console.error('[openPunchModal] camera/location', e)
      showCameraErrorAlert(e)
    }
  }

  // Close modal and cleanup
  const closePunchModal = () => {
    stopCameraTracksOnly()
    setShowCamera(false)
    setShowPunchModal(false)
    setPhoto(null)
  }

  // Punch state from /api/attendance/today response (backend may send checkIn/checkOut as { time?, timestamp?, date? } or string)
  const recordDate = todayAttendanceData?.date ?? todayAttendance?.date
  const isRecordForToday = !recordDate || recordDate === todayStr || String(recordDate).slice(0, 10) === todayStr
  const rawCheckIn = isRecordForToday ? (todayAttendanceData?.checkIn ?? todayAttendanceData?.check_in ?? todayAttendanceData?.check_in_time) : null
  const rawCheckOut = isRecordForToday ? (todayAttendanceData?.checkOut ?? todayAttendanceData?.check_out ?? todayAttendanceData?.check_out_time) : null
  const hasTimeValue = (v: unknown) =>
    v != null &&
    (typeof v !== 'object'
      ? true
      : ((o: Record<string, unknown>) =>
          o.time != null || o.timestamp != null || o.date != null || Object.keys(o).length > 0)(v as Record<string, unknown>))
  const hasCheckIn = hasTimeValue
  const hasCheckOut = hasTimeValue
  const hasBothForToday =
    isRecordForToday && hasCheckIn(rawCheckIn) && hasCheckOut(rawCheckOut)
  const derivedClockedIn =
    (hasCheckIn(rawCheckIn) && !hasCheckOut(rawCheckOut)) ||
    (hasCheckIn(todayAttendance?.checkIn) && !hasCheckOut(todayAttendance?.checkOut) && (!recordDate || recordDate === todayStr)) ||
    (hasCheckIn(attendanceStats?.today?.checkIn) && !hasCheckOut(attendanceStats?.today?.checkOut))
  // Completed session (both in+out) → Punch In; open session (in, no out) or API isClockedIn true → Punch Out (trust API first)
  const isClockedIn =
    todayAttendanceData?.isClockedIn === true
      ? true
      : hasBothForToday
        ? false
        : derivedClockedIn

  // Geofence tracking - only active when employee is clocked in
  const { isWithinGeofence, gracePeriodRemaining, error: geofenceError } = useGeofenceTracking({
    enabled: isClockedIn && isMounted,
    intervalMs: 30000, // 30 seconds
    onWarning: (minutes) => {
      setShowGeofenceWarning(true)
      setGeofenceMinutesRemaining(minutes)
    },
    onAutoLogout: async () => {
      // Backend has auto-clocked out, refresh status
      setShowGeofenceWarning(false)
      await refetchAttendanceStatus()
    },
    onBackWithinGeofence: () => {
      setShowGeofenceWarning(false)
      setGeofenceMinutesRemaining(0)
    },
  })

  // Extract sessions from attendance data if available
  useEffect(() => {
    if (todayAttendanceData?.sessions && Array.isArray(todayAttendanceData.sessions)) {
      setSessions(todayAttendanceData.sessions)
    } else {
      setSessions([])
    }
  }, [todayAttendanceData])

  // User already completed today (punched in + out) – show "Completed for today" only from today's attendance record.
  const completedForToday =
    (hasCheckIn(rawCheckIn) && hasCheckOut(rawCheckOut)) ||
    (hasCheckIn(todayAttendance?.checkIn) && hasCheckOut(todayAttendance?.checkOut) && (!recordDate || recordDate === todayStr)) ||
    (hasCheckIn(attendanceStats?.today?.checkIn) && hasCheckOut(attendanceStats?.today?.checkOut))

  // Do not render punch button until attendance status has been fetched from backend (no flash of wrong state).
  const punchStateReady = todayAttendanceFetched

  const isLoading = authLoading || attendanceLoading || perfLoading || rosterLoading ||
    payrollLoading || timeLoading || tasksLoading || goalsLoading ||
    leavesLoading || notifLoading

  // Check for critical errors
  const hasCriticalError = attendanceError || perfError || rosterError || payrollError ||
    timeError || tasksError || goalsError || leavesError || notifError

  // PERFORMANCE: Render shell immediately, load data optimistically
  // Don't block entire dashboard on isAuthReady

  // Show loading skeleton only for data, not entire page
  if (authLoading || !isMounted) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
          <div className="max-w-[1300px] mx-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                  <div className="h-4 w-1/2 mb-2 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                  <div className="h-8 w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  // Render dashboard shell immediately, data loads optimistically
  if (!isAuthenticated || !user) {
    // Only block if definitely not authenticated (after isReady)
    if (isAuthReady && isMounted) {
      return null
    }
    // Otherwise show loading (auth still hydrating)
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
          <div className="max-w-[1300px] mx-auto p-6">
            <div className="h-8 w-1/3 mb-4 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
                  <div className="h-4 w-1/2 mb-2 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                  <div className="h-8 w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  // Show error banner if there are API errors (but still render dashboard with fallback data)
  const showErrorBanner = hasCriticalError && !isLoading

  // Get user initials for avatar
  const userInitials = user.name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'

  // Get greeting
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <Layout>
      {/* Geofence Warning - Floating notification */}
      {showGeofenceWarning && isClockedIn && geofenceMinutesRemaining > 0 && (
        <GeofenceWarning 
          minutesRemaining={geofenceMinutesRemaining}
          dismissible={false}
        />
      )}

      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-slate-100 transition-colors duration-200">
        <div className="max-w-[1300px] mx-auto p-4 sm:p-6 space-y-6 sm:space-y-8">
          {/* HEADER — Fancy but formal */}
          <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 shadow-sm p-4 sm:p-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 
                flex items-center justify-center text-white text-lg font-semibold shadow-lg ring-2 ring-white/20 dark:ring-slate-700/50">
                {userInitials}
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-900 dark:text-slate-100 tracking-tight">
                  {getGreeting()}, {user.name?.split(' ')[0] || 'User'}
                </div>
                <div className="text-sm text-gray-600 dark:text-slate-400 capitalize flex items-center gap-2 mt-0.5">
                  <span>
                    {user.role || 'Employee'} • {displayDepartmentForUser(user)}
                  </span>
                  {/* Geofence Status Badge - only show when clocked in */}
                  {isClockedIn && (
                    <GeofenceStatusBadge 
                      isWithinGeofence={isWithinGeofence} 
                      gracePeriodRemaining={gracePeriodRemaining} 
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg border-0"
                onClick={openPunchModal}
              >
                {isClockedIn ? (
                  <>
                    <LogOut className="h-4 w-4 mr-2" />
                    Punch Out
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4 mr-2" />
                    Punch In
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 border-gray-300 dark:border-slate-600 rounded-lg"
                asChild
              >
                <Link href={isAuthenticated ? buildMicroserviceUrlWithToken(HRMS_URL, '/leaves/apply') : buildMicroserviceUrl(HRMS_URL, '/leaves/apply')}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Apply Leave
                </Link>
              </Button>
            </div>
          </header>

          {/* Error Banner */}
          {showErrorBanner && (
            <div className="w-full bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-sm flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-amber-900 dark:text-amber-200 mb-1">
                  Some data is temporarily unavailable
                </div>
                <div className="text-amber-700 dark:text-amber-300">
                  We&apos;re showing you cached or default data. The dashboard is still functional, but some features may be limited. Please try refreshing the page.
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
                className="border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40"
              >
                Refresh
              </Button>
            </div>
          )}

          {/* AI STRIP */}
          {aiInsights.length > 0 && (
            <div className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500 dark:text-yellow-400" />
                <span className="text-gray-700 dark:text-slate-300">{aiInsights.join(' • ')}</span>
              </div>
              <div className="text-gray-500 dark:text-slate-400 text-xs sm:text-sm">Hello, {user.name?.split(' ')[0] || 'User'}</div>
            </div>
          )}

          {/* KPI GRID — Fancy but formal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard title="Attendance Today" variant="attendance">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-slate-300 dark:text-slate-300">Punch in:</span>
                  <span className="text-white font-bold">{toDisplayTime(punchInDisplayValue) || '--:--'}</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-slate-300 dark:text-slate-300">Punch out:</span>
                  <span className="text-white font-bold">
                    {toDisplayTime(todayAttendance?.checkOut ?? attendanceStats?.today?.checkOut) || (punchInDisplayValue ? 'In progress' : '--:--')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-300 dark:text-slate-300">Hours: </span>
                  <span className="text-white font-bold">{hoursWorked.toFixed(1)}</span>
                </div>
                {/* 10-hour rule — yellow status */}
                {isClockedIn && hoursWorked > 0 && hoursWorked < 10 && (
                  <p className="text-sm font-medium text-amber-400 dark:text-amber-400 mt-1">
                    Need {(10 - hoursWorked).toFixed(1)}h more for &quot;present&quot;
                  </p>
                )}
                {hoursWorked >= 10 && (
                  <p className="text-sm font-medium text-emerald-400 dark:text-emerald-400 mt-1">
                    ✓ 10-hour requirement met
                  </p>
                )}
                {sessions.length > 1 && (
                  <span className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
                    {sessions.length} sessions today
                  </span>
                )}
              </div>
            </KPICard>
            <KPICard title="Leave Balance">
              {!leaveBalanceKpi.loaded ? 'Loading...' : `EL: ${leaveBalanceKpi.el} • CL: ${leaveBalanceKpi.cl} • Sick: ${leaveBalanceKpi.sick}`}
            </KPICard>
            <KPICard title="Shift Today">
              {roster?.today?.shiftStart && roster?.today?.shiftEnd
                ? `${roster.today.shiftStart} — ${roster.today.shiftEnd} • ${roster.today.storeName || 'No Store Assigned'}`
                : 'No shift assigned'}
            </KPICard>
            <KPICard title="Tasks Summary">
              {dueTasks.length} Due • {completedTasks.length} Completed
            </KPICard>
          </div>

          {/* ATTENDANCE SECTION */}
          <section className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">Attendance</h3>
                <p className="text-sm text-gray-600 dark:text-slate-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div className="text-right">
                <Button
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md"
                  asChild
                >
                  <Link href={isAuthenticated ? buildMicroserviceUrlWithToken(HRMS_URL, '/attendance?view=employee') : buildMicroserviceUrl(HRMS_URL, '/attendance?view=employee')}>
                    {isClockedIn ? 'Punch Out' : 'Punch In'}
                  </Link>
                </Button>
                <div className="text-sm text-gray-600 dark:text-slate-400 mt-2">Total: {hoursWorked.toFixed(1)} hrs</div>
              </div>
            </div>
            <div>
              {/* Timeline */}
              <div className="w-full h-8 bg-gray-200 dark:bg-slate-700 rounded-full relative overflow-hidden">
                <div
                  style={{ width: `${hoursWorkedPercent}%` }}
                  className="h-8 bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500"
                />
              </div>
              <div className="mt-2 text-xs text-gray-600 dark:text-slate-400">
                Timeline: {toDisplayTime(punchInDisplayValue) ? `Punch in ${toDisplayTime(punchInDisplayValue)}` : 'Not punched in'} — {toDisplayTime(todayAttendance?.checkOut ?? attendanceStats?.today?.checkOut) ? `Punch out ${toDisplayTime(todayAttendance?.checkOut ?? attendanceStats?.today?.checkOut)}` : (toDisplayTime(punchInDisplayValue) ? 'In progress' : '')}
              </div>
            </div>
          </section>

          {/* PERFORMANCE — GAMIFIED */}
          <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border-2 border-purple-200 dark:border-purple-500/20 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-blue-500/5 animate-pulse"></div>
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="h-5 w-5 text-yellow-500 dark:text-yellow-400 animate-pulse" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">Performance</h3>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-slate-400">Gamified monthly progress • Level up your game! 🚀</div>
                </div>
                {/* Enhanced XP Score Badge */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 px-6 py-4 rounded-2xl text-center border-2 border-white/20 shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Zap className="h-5 w-5 text-yellow-300 animate-pulse" />
                      <div className="text-4xl font-extrabold text-white drop-shadow-lg">
                        {performance?.xpScore || performance?.score || 0}
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-yellow-100 uppercase tracking-wider">XP Score</div>
                    <div className="mt-2 text-xs text-white/80">Level {Math.floor((performance?.xpScore || performance?.score || 0) / 10) || 0}</div>
                  </div>
                </div>
              </div>

              {/* Graph + goals */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Enhanced BAR GRAPH */}
                <div className="md:col-span-2 h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-900 dark:to-slate-950 rounded-xl flex items-end px-4 gap-2 p-4 border border-purple-200 dark:border-purple-500/20 relative overflow-hidden">
                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-10 dark:opacity-10">
                    {[0, 25, 50, 75, 100].map((line) => (
                      <div
                        key={line}
                        className="absolute left-0 right-0 border-t border-purple-400 dark:border-purple-400"
                        style={{ bottom: `${line}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 flex items-end gap-2 w-full h-full">
                    {(performance?.trends && performance.trends.length > 0 ? performance.trends : []).map((v: number, i: number) => {
                      const colors = [
                        'from-blue-500 via-cyan-500 to-teal-500',
                        'from-purple-500 via-pink-500 to-rose-500',
                        'from-orange-500 via-red-500 to-pink-500',
                        'from-green-500 via-emerald-500 to-teal-500',
                        'from-indigo-500 via-purple-500 to-pink-500',
                        'from-yellow-500 via-orange-500 to-red-500',
                        'from-cyan-500 via-blue-500 to-indigo-500',
                      ]
                      const color = colors[i % colors.length]
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center group cursor-pointer">
                          <div
                            style={{ height: `${v}%` }}
                            className={`w-full bg-gradient-to-t ${color} rounded-t-xl transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50 relative overflow-hidden group-hover:opacity-90`}
                            title={`Week ${i + 1}: ${v} XP`}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent"></div>
                          </div>
                          <div className="mt-2 text-xs text-gray-600 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors font-medium">
                            W{i + 1}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div>
                  {goals?.goals?.slice(0, 3).map((goal: any, index: number) => (
                    <GoalCard key={goal.id} title={goal.title} progress={goal.progress} index={index} />
                  ))}
                  {/* Enhanced AI Insights */}
                  <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-purple-100/80 via-pink-100/80 to-orange-100/80 dark:from-purple-500/20 dark:via-pink-500/20 dark:to-orange-500/20 border border-purple-200 dark:border-purple-500/30 backdrop-blur-sm">
                    <div className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 text-yellow-500 dark:text-yellow-400 flex-shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <div className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">✨ AI Insight</div>
                        <div className="text-xs text-gray-700 dark:text-slate-300 italic leading-relaxed">
                          You are improving faster than last month! Keep up the momentum! 🚀
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced LEVEL PROGRESS */}
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-semibold text-gray-900 dark:text-slate-200">Level Progress</span>
                  </div>
                  <div className="text-xs font-bold text-purple-600 dark:text-purple-300">
                    {performance?.xpScore || performance?.score || 0}% Complete
                  </div>
                </div>
                <div className="relative w-full h-4 bg-gray-200 dark:bg-slate-700/50 rounded-full overflow-hidden border border-gray-300 dark:border-slate-600">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transition-all duration-1000 ease-out relative overflow-hidden"
                    style={{ width: `${performance?.xpScore || performance?.score || 0}%` }}
                  >
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-purple-400/50 blur-sm"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-gray-600 dark:text-slate-400">
                    <span className="font-semibold text-purple-600 dark:text-purple-300">Level {Math.floor((performance?.xpScore || performance?.score || 0) / 10) || 0}</span>
                    <span className="mx-2">→</span>
                    <span className="font-semibold text-pink-600 dark:text-pink-300">Level {(Math.floor((performance?.xpScore || performance?.score || 0) / 10) || 0) + 1}</span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-slate-400">
                    {100 - (performance?.xpScore || performance?.score || 0)} XP to next level
                  </div>
                </div>
                {/* Motivational message */}
                <div className="mt-3 p-2 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-500/10 dark:to-emerald-500/10 border border-green-200 dark:border-green-500/20">
                  <div className="text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
                    <TrendingUp className="h-3 w-3" />
                    <span>You&apos;re on fire! 🔥 Keep pushing forward!</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4 BLOCK GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* ROSTER */}
            <ModuleCard title="Shift & Roster">
              <div className="text-sm text-gray-700 dark:text-slate-300 mb-1">
                Next Shift: {(() => {
                  const up0 = roster?.upcoming?.[0] as Record<string, unknown> | undefined
                  const today = roster?.today as Record<string, unknown> | undefined
                  const upStart = up0?.shiftStart ?? up0?.shift_start
                  const upEnd = up0?.shiftEnd ?? up0?.shift_end
                  const tStart = today?.shiftStart ?? today?.shift_start
                  const tEnd = today?.shiftEnd ?? today?.shift_end
                  if (upStart && upEnd) return `${upStart} – ${upEnd}`
                  if (tStart && tEnd) return `${tStart} – ${tEnd}`
                  return 'No shift assigned'
                })()}
              </div>
              <div className="text-xs text-gray-600 dark:text-slate-400 mb-3">
                Location: {(() => {
                  const up0 = roster?.upcoming?.[0] as Record<string, unknown> | undefined
                  const today = roster?.today as Record<string, unknown> | undefined
                  return (up0?.storeName ?? up0?.store_name ?? today?.storeName ?? today?.store_name ?? 'Not Assigned') as string
                })()}
              </div>
              <Button
                variant="outline"
                className="px-3 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 border-gray-300 dark:border-slate-600 rounded-md text-sm"
                asChild
              >
                <Link href={isAuthenticated ? buildMicroserviceUrlWithToken(HRMS_URL, '/roster?view=employee') : buildMicroserviceUrl(HRMS_URL, '/roster?view=employee')}>
                  View Monthly Roster
                </Link>
              </Button>
            </ModuleCard>

            {/* JTS */}
            <ModuleCard title="Tasks (JTS)">
              <div className="text-sm text-gray-700 dark:text-slate-300 mb-2">
                {dueTasks.length} Task{dueTasks.length !== 1 ? 's' : ''} Due Today
              </div>
              <ul className="mt-2 text-xs space-y-1 mb-3">
                {dueTasks.slice(0, 2).map((task: any) => (
                  <li key={task.id} className="text-gray-600 dark:text-slate-400">- {task.title}</li>
                ))}
                {dueTasks.length === 0 && (
                  <li className="text-gray-600 dark:text-slate-400">- No tasks due today</li>
                )}
              </ul>
              <Button
                variant="outline"
                className="px-3 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 border-gray-300 dark:border-slate-600 rounded-md text-sm"
                onClick={() => {
                  const target = isAuthenticated
                    ? buildMicroserviceUrlWithToken(HRMS_URL, '/tasks?view=employee')
                    : buildMicroserviceUrl(HRMS_URL, '/tasks?view=employee')
                  // Force full-page navigation so token params survive unchanged.
                  window.location.href = target
                }}
              >
                Open Tasks
              </Button>
            </ModuleCard>

            {/* PAYROLL */}
            <ModuleCard title="Payroll">
              <div className="text-sm text-gray-700 dark:text-slate-300 mb-1">
                Next Payout: {payroll?.nextPayout ? new Date(payroll.nextPayout).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : 'Not scheduled'}
              </div>
              <div className="text-xs text-gray-600 dark:text-slate-400 mb-3">
                Last Net Pay: {payroll?.netSalary ? `₹${payroll.netSalary.toLocaleString('en-IN')}` : '₹0'}
              </div>
              <Button
                variant="outline"
                className="px-3 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 border-gray-300 dark:border-slate-600 rounded-md text-sm"
                asChild
              >
                <Link href={isAuthenticated ? buildMicroserviceUrlWithToken(HRMS_URL, '/payroll/payslips?view=employee') : buildMicroserviceUrl(HRMS_URL, '/payroll/payslips?view=employee')}>
                  View Payslips
                </Link>
              </Button>
            </ModuleCard>

            {/* DOCUMENTS */}
            <ModuleCard title="Documents & Announcements">
              <div className="text-sm text-gray-700 dark:text-slate-300 mb-2">
                {(notifications?.total ?? 0) > 0
                  ? `${notifications?.total ?? 0} new circulars available`
                  : 'No new circulars'}
              </div>
              <ul className="mt-2 text-xs space-y-1 mb-3">
                {(notifications?.total ?? 0) > 0 ? (
                  <>
                    <li className="text-gray-600 dark:text-slate-400">- Check documents section for updates</li>
                  </>
                ) : (
                  <li className="text-gray-600 dark:text-slate-400">- No announcements at this time</li>
                )}
              </ul>
              <Button
                variant="outline"
                className="px-3 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-slate-100 border-gray-300 dark:border-slate-600 rounded-md text-sm"
                asChild
              >
                <Link href={isAuthenticated ? buildMicroserviceUrlWithToken(HRMS_URL, '/hr/documents?view=employee') : buildMicroserviceUrl(HRMS_URL, '/hr/documents?view=employee')}>
                  Open Documents
                </Link>
              </Button>
            </ModuleCard>
          </div>

          {/* DAILY SALES */}
          {canUseSalesApi && (
          <section className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">Daily Sales</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                  onClick={() => { setSalesError(null); refetchRoster(); setShowSalesForm(true); }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Sales Entry
                </Button>
                <Button
                  variant="outline"
                  className="border-amber-500 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                  disabled={!todaySales || todaySales.totalSales === 0 || endingDay || dayEnded}
                  onClick={async () => {
                    if (!confirm('End the day? Sales data will be pushed to the dashboard. You can clock out after this.')) return
                    setSalesError(null)
                    setEndingDay(true)
                    try {
                      const res = await workforceApi.endDay()
                      if (res.success) {
                        setDayEnded(true)
                        await refetchTodaySales()
                        alert(res.data?.summary?.message ?? 'Day ended successfully.')
                      } else {
                        setSalesError(res.message ?? res.error ?? 'Failed to end day')
                      }
                    } catch (e: any) {
                      setSalesError(e?.message ?? 'Failed to end day')
                    } finally {
                      setEndingDay(false)
                    }
                  }}
                >
                  {endingDay ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Flag className="h-4 w-4 mr-2" />}
                  {endingDay ? 'Ending...' : 'End Day'}
                </Button>
              </div>
            </div>
            {salesError && (
              <div className="mb-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-700 dark:text-red-300 flex items-center justify-between">
                <span>{salesError}</span>
                <button type="button" onClick={() => setSalesError(null)} className="text-red-500 hover:text-red-700">
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
            {todaySalesLoading ? (
              <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400 py-4">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading sales...
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-4 border border-gray-200 dark:border-slate-600">
                    <div className="text-xs text-gray-500 dark:text-slate-400 mb-1">Total Sales</div>
                    <div className="text-xl font-bold text-gray-900 dark:text-slate-100">
                      ₹{(todaySales?.totalSales ?? 0).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-4 border border-gray-200 dark:border-slate-600">
                    <div className="text-xs text-gray-500 dark:text-slate-400 mb-1">Orders</div>
                    <div className="text-xl font-bold text-gray-900 dark:text-slate-100">{todaySales?.totalOrders ?? 0}</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700/50 rounded-lg p-4 border border-gray-200 dark:border-slate-600">
                    <div className="text-xs text-gray-500 dark:text-slate-400 mb-1">Items</div>
                    <div className="text-xl font-bold text-gray-900 dark:text-slate-100">{todaySales?.totalItems ?? 0}</div>
                  </div>
                </div>
                {todaySales?.orders && todaySales.orders.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                      Today&apos;s Orders ({todaySales.orders.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {todaySales.orders.map((order, idx) => (
                        <div
                          key={order.order_number ?? idx}
                          className="flex flex-wrap items-center justify-between gap-2 py-2 px-3 rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50/50 dark:bg-slate-700/30 text-sm"
                        >
                          <span className="font-medium text-gray-900 dark:text-slate-100">{order.order_number}</span>
                          <span className="text-gray-600 dark:text-slate-400">{order.customer_name}</span>
                          <span className="font-medium text-emerald-600 dark:text-emerald-400">
                            ₹{order.total_amount.toLocaleString('en-IN')}
                          </span>
                          <span className="text-gray-500 dark:text-slate-500">{order.items_count} item(s)</span>
                          <span className="text-xs text-gray-500 dark:text-slate-500">
                            {order.order_date ? new Date(order.order_date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {dayEnded && (
                  <div className="mt-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300">
                    Day ended. You can clock out now. Sales have been pushed to the dashboard.
                  </div>
                )}
              </>
            )}
          </section>
          )}
        </div>
      </div>

      {/* Sales Entry Modal */}
      {canUseSalesApi && (
      <SalesEntryForm
        isOpen={showSalesForm}
        onClose={() => setShowSalesForm(false)}
        storeId={user?.storeId ?? (user as { storeId?: string; store_id?: string })?.store_id ?? (roster?.today as { storeId?: string })?.storeId ?? ''}
        storeIdLoading={rosterLoading}
        error={salesError}
        clearError={() => setSalesError(null)}
        onSubmit={async (data: SalesEntryData) => {
          setSalesError(null)
          const res = await workforceApi.addSalesEntry(data)
          if (!res.success) {
            throw new Error(res.message ?? res.error ?? 'Failed to add sales entry')
          }
          await refetchTodaySales()
        }}
      />
      )}

      {/* Punch In/Out Modal */}
      <Modal
        isOpen={showPunchModal}
        onClose={closePunchModal}
        title={isClockedIn ? "Punch Out" : "Punch In"}
        size="lg"
        closeOnOverlayClick={false}
      >
        <div className="space-y-6">
          {/* Shift Info */}
          {roster && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Shift Information
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Shift Time:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {roster?.today?.shiftStart && roster?.today?.shiftEnd
                      ? `${roster.today.shiftStart} - ${roster.today.shiftEnd}`
                      : 'Not assigned'}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Location:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {roster?.today?.storeName || 'Not assigned'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Location Display */}
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Current Location {isClockedIn && <span className="text-xs text-gray-500 dark:text-gray-400">(Optional)</span>}
            </h4>
            {currentLocation ? (
              <div className="text-sm">
                <p className="text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Latitude:</span> {currentLocation.lat.toFixed(6)}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Longitude:</span> {currentLocation.lng.toFixed(6)}
                </p>
                <div className="mt-2 flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-xs">Location captured successfully</span>
                </div>
              </div>
            ) : locationError ? (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-amber-600 dark:text-amber-400">
                  <AlertCircleIcon className="h-4 w-4 shrink-0" />
                  <span className="text-sm">{isClockedIn ? 'Location not available (optional for punch out)' : locationError}</span>
                </div>
                {!isClockedIn && (
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Geofencing uses high-accuracy GPS. Enable device location, then close and open Punch In again, or move to a spot with a clear sky / window.
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Clock className="h-4 w-4 animate-spin" />
                <span className="text-sm">Fetching location...</span>
              </div>
            )}
          </div>

          {/* Camera Section */}
          {!isClockedIn && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Camera className="h-4 w-4" />
                Photo Verification
              </h4>

              {showCamera && !photo && (
                <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full max-h-[50vh] min-h-[200px] object-cover sm:h-64"
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <Button
                      onClick={capturePhoto}
                      disabled={capturingPhoto}
                      className="bg-white text-gray-900 hover:bg-gray-100 rounded-full p-4"
                    >
                      <Camera className="h-6 w-6" />
                    </Button>
                  </div>
                </div>
              )}

              {photo && (
                <div className="space-y-3">
                  <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                    <img
                      src={photo}
                      alt="Captured photo"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={retakePhoto}
                      variant="outline"
                      className="flex-1"
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retake
                    </Button>
                    <div className="flex-1 flex items-center justify-center text-green-600 dark:text-green-400 text-sm">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Photo captured
                    </div>
                  </div>
                </div>
              )}

              {!showCamera && !photo && (
                <div className="text-center py-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Camera will start automatically...
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Punch In/Out Button */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            {isClockedIn ? (
              // Punch Out Button
              <div className="space-y-3">
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Punched In: {toDisplayTime(todayAttendance?.checkIn ?? attendanceStats?.today?.checkIn) || '--:--'}</span>
                  </div>
                </div>
                <Button
                  onClick={handlePunchInOut}
                  disabled={isPunching}
                  className="w-full bg-red-600 hover:bg-red-500 text-white py-3 text-lg font-semibold"
                >
                  {isPunching ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <LogOut className="h-5 w-5 mr-2" />
                      Punch Out
                    </>
                  )}
                </Button>
              </div>
            ) : (
              // Punch In Button
              <div className="space-y-3">
                <Button
                  onClick={handlePunchInOut}
                  disabled={isPunching || !currentLocation || (!photo && !e2eMode)}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPunching ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <LogIn className="h-5 w-5 mr-2" />
                      Punch In
                    </>
                  )}
                </Button>
                {(!photo && !e2eMode) || !currentLocation ? (
                  <div className="space-y-1">
                    {!photo && !e2eMode && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 text-center flex items-center justify-center gap-1">
                        <AlertCircleIcon className="h-3 w-3" />
                        Please capture photo
                      </p>
                    )}
                    {!currentLocation && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 text-center flex items-center justify-center gap-1">
                        <AlertCircleIcon className="h-3 w-3" />
                        Please allow location access
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </Layout>
  )
}
