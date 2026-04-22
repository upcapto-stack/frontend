'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useLayoutEffect, useRef, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiUtils, useAuthReady, useAuthStore, usePermissions } from '@etelios/shared'
import { getCodeFromUrl, exchangeCodeForToken, removeCodeFromUrl } from '@etelios/shared'
import { toDisplayTime, toDisplayLocation } from '@etelios/shared/lib/format-attendance'
import { getAccessToken, getRefreshToken, readUserDataJson, setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { ArrowLeft, Users, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, UserX, Plus, Edit, Settings, BarChart3, Search, Filter, Download, Mail, Bell, MapPin, Calendar, Eye, CalendarDays, Timer, DollarSign, LogIn, LogOut, TrendingUp, Camera, X, RotateCcw } from 'lucide-react'
import { CrossModuleLink } from '@etelios/shared/components/navigation'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { toDeptValue } from '@/lib/dept-utils'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { attachStreamToVideo, openFrontCameraStream, waitForVideoElement } from '@/lib/attendance-camera'
import {
  extractLatLngFromRecord,
  extractPunchInSelfie,
  normalizeAttendanceStatus,
} from '@/lib/attendance-record-fields'
import { ReverseGeocodeCell } from '@/components/attendance/ReverseGeocodeCell'
import { PunchInSelfieThumb } from '@/components/attendance/PunchInSelfieThumb'
import {
  geolocationErrorMessage,
  getCurrentPositionAsync,
  getGeoOptions,
} from '@/lib/geolocation-helpers'

/** Narrow codes so HR/managers with broad `attendance:read` are not forced into self-service UI. */
const ATTENDANCE_SELF_VIEW_CODES = [
  'attendance:self',
  'my_attendance',
  'clock_in_self',
  'self_service_attendance',
]
const ATTENDANCE_TEAM_VIEW_CODES = [
  'attendance:team',
  'attendance:approve',
  'attendance:manage',
  'hr:attendance',
]

/** Last calendar day of `YYYY-MM` as `YYYY-MM-DD` (invalid `…-31` breaks Feb/API filters). */
function lastDayOfMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number)
  if (!y || !m) return `${ym}-28`
  const last = new Date(y, m, 0).getDate()
  return `${ym}-${String(last).padStart(2, '0')}`
}

/** Mon–Fri count in a calendar month (standard denominator when roster/holidays are not loaded). */
function countWeekdaysInMonth(ym: string): number {
  const [y, m] = ym.split('-').map(Number)
  if (!y || !m) return 0
  const last = new Date(y, m, 0).getDate()
  let n = 0
  for (let d = 1; d <= last; d++) {
    const day = new Date(y, m - 1, d).getDay()
    if (day !== 0 && day !== 6) n++
  }
  return n
}

/**
 * Weekdays from month start through `end` (inclusive). Use for current month so denominator
 * reflects "working days so far" instead of the full month.
 */
function countWeekdaysInRange(ym: string, endDay: number): number {
  const [y, m] = ym.split('-').map(Number)
  if (!y || !m) return 0
  const last = new Date(y, m, 0).getDate()
  const cap = Math.min(Math.max(1, endDay), last)
  let n = 0
  for (let d = 1; d <= cap; d++) {
    const day = new Date(y, m - 1, d).getDay()
    if (day !== 0 && day !== 6) n++
  }
  return n
}

/** Denominator for "present / total working days": full-month weekdays; current month uses weekdays elapsed (Mon–Fri through today). */
function getTotalWorkingDaysForDisplay(ym: string): number {
  const full = countWeekdaysInMonth(ym)
  const now = new Date()
  const curYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  if (ym !== curYm) return full
  return countWeekdaysInRange(ym, now.getDate())
}

/** When /api/attendance/stats returns zeros or a different shape, fill cards from attendance rows. */
function deriveEmployeeStatsFromHistory(records: any[], monthYm: string) {
  const empty = {
    thisMonthPresent: 0,
    thisMonthAbsent: 0,
    totalPresent: 0,
    averageHours: 0,
    totalHours: 0,
  }
  if (!Array.isArray(records) || records.length === 0) return empty

  const inMonth = records.filter((r) => {
    const raw = r?.date ?? r?.attendanceDate ?? r?.day ?? r?.workDate ?? r?.attendance_date
    if (raw == null) return false
    const s = String(raw).slice(0, 10)
    return s.length >= 7 && s.slice(0, 7) === monthYm
  })
  // API may already scope by month but omit date — use full list if month filter is empty
  const scope = inMonth.length > 0 ? inMonth : records

  let present = 0
  let absent = 0
  let totalHours = 0

  for (const r of scope) {
    const st = String(r?.status ?? r?.attendanceStatus ?? r?.attendance_status ?? '')
      .toLowerCase()
      .replace(/\s+/g, '_')
    const absentLike = st === 'absent' || st === 'on_leave' || st === 'on-leave' || st === 'holiday'
    const leaveOnly =
      st === 'on_leave' ||
      st === 'on-leave' ||
      (st.includes('leave') && st !== 'half_day' && st !== 'half-day')
    const cin = r?.checkIn ?? r?.check_in ?? r?.check_in_time ?? r?.checkInTime
    const hasCheckIn =
      cin != null &&
      (typeof cin === 'object' ? Object.keys(cin).length > 0 : String(cin).length > 0)
    const presentLike =
      st === 'present' ||
      st === 'half_day' ||
      st === 'half-day' ||
      st === 'late' ||
      st === 'work_from_home' ||
      st === 'wfh'

    if (leaveOnly) continue
    if (absentLike) {
      absent++
      continue
    }
    if (presentLike || hasCheckIn) {
      present++
      const h = Number(r?.totalHours ?? r?.total_hours ?? r?.workingHours ?? r?.hoursWorked ?? 0)
      if (Number.isFinite(h) && h > 0) totalHours += h
    }
  }

  const avg = present > 0 && totalHours > 0 ? totalHours / present : 0
  return {
    thisMonthPresent: present,
    thisMonthAbsent: absent,
    totalPresent: present,
    averageHours: Math.round(avg * 10) / 10,
    totalHours: Math.round(totalHours * 10) / 10,
  }
}

function pickEmployeeStatsFromApi(d: Record<string, unknown> | null | undefined) {
  if (!d || typeof d !== 'object') return null
  const nested = (d.stats as Record<string, unknown>) ?? (d.summary as Record<string, unknown>) ?? (d.monthly as Record<string, unknown>) ?? {}
  const src: Record<string, unknown> = { ...d, ...nested }
  const n = (v: unknown) => {
    const x = Number(v)
    return Number.isFinite(x) ? x : 0
  }
  return {
    thisMonthPresent: n(src.thisMonthPresent ?? src.presentDays ?? src.daysPresent ?? src.present),
    thisMonthAbsent: n(src.thisMonthAbsent ?? src.absentDays ?? src.absent),
    totalPresent: n(src.totalPresent ?? src.totalDaysPresent ?? src.presentCount ?? src.present),
    averageHours: n(src.averageHours ?? src.avgHours ?? src.avg_hours),
    totalHours: n(src.totalHours ?? src.total_hours ?? src.hoursWorked),
  }
}

function AttendanceDashboardContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const isAuthReady = useAuthReady()
  const { hasAny } = usePermissions()
  const authUserForTier = useAuthStore((s) => s.user)
  const navTier = getNavTierForUser(authUserForTier ?? null)
  const attendanceIsManagerLike =
    hasAny(ATTENDANCE_TEAM_VIEW_CODES) ||
    navTier === 'manager' ||
    navTier === 'hr' ||
    navTier === 'admin'
  const { setAuth } = useAuthStore()
  const [tokenAvailable, setTokenAvailable] = useState(false)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7))
  const [attendanceStats, setAttendanceStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    lateArrivals: 0,
    onLeave: 0,
    pendingApprovals: 0,
    overtime: 0,
    earlyDeparture: 0
  })
  const [employeeStats, setEmployeeStats] = useState({
    thisMonthPresent: 0,
    thisMonthAbsent: 0,
    totalPresent: 0,
    averageHours: 0,
    totalHours: 0
  })
  const [loading, setLoading] = useState(true)
  const [todayAttendance, setTodayAttendance] = useState<any[]>([])
  const [myTodayAttendance, setMyTodayAttendance] = useState<any | null>(null)
  const [attendanceHistory, setAttendanceHistory] = useState<any[]>([])
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{ lat: number, lng: number } | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showCheckInModal, setShowCheckInModal] = useState(false)
  const [photo, setPhoto] = useState<string | null>(null)
  const [showCamera, setShowCamera] = useState(false)
  const [capturingPhoto, setCapturingPhoto] = useState(false)
  const [showCheckOutModal, setShowCheckOutModal] = useState(false)
  const [photoCheckOut, setPhotoCheckOut] = useState<string | null>(null)
  const [checkoutNotes, setCheckoutNotes] = useState('Clock out from office')
  const [mounted, setMounted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Employee self-service view: query param, self-service permission hints, or nav tier (permission-first).
  const isEmployee =
    viewParam === 'employee' ||
    hasAny(ATTENDANCE_SELF_VIEW_CODES) ||
    (navTier === 'employee' && !attendanceIsManagerLike)

  /** Weekdays used as denominator: full month for past/future months; current month = weekdays Mon–Fri through today. */
  const totalWorkingDaysInCalendarMonth = useMemo(
    () => getTotalWorkingDaysForDisplay(selectedMonth),
    [selectedMonth]
  )

  // CRITICAL: Process code/token from URL first so clock in/out works when opening via app.etelios.com/hrms/attendance?code=etelios_auth_...
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code') ?? getCodeFromUrl()
    const tokenFromUrl = params.get('token')
    if (code && code.startsWith('etelios_auth_')) {
      const { token, user, refreshToken } = exchangeCodeForToken(code)
      if (token && token.length > 20) {
        setAccessToken(token)
        if (refreshToken && refreshToken.length > 20) setRefreshToken(refreshToken)
        if (user) {
          try {
            setUserDataJson(JSON.stringify(user))
            if (typeof setAuth === 'function') setAuth(user, token, refreshToken || '')
          } catch (_) {}
        } else {
          const store = useAuthStore.getState()
          if (typeof store?.setAuth === 'function') {
            store.setAuth(
              { id: 'temp', email: 'loading@example.com', name: 'Loading...', role: 'employee', permissions: [] } as any,
              token,
              refreshToken || ''
            )
          }
        }
        removeCodeFromUrl()
      }
      setTokenAvailable(true)
      return
    }
    if (tokenFromUrl && tokenFromUrl.length > 20 && !tokenFromUrl.includes('mock')) {
      setAccessToken(tokenFromUrl)
      const userData = readUserDataJson()
      if (userData) {
        try {
          const user = JSON.parse(userData)
          if (user?.email && typeof setAuth === 'function') setAuth(user, tokenFromUrl, getRefreshToken() || '')
        } catch (_) {}
      }
      params.delete('token')
      window.history.replaceState({}, '', window.location.pathname + (params.toString() ? '?' + params.toString() : ''))
      setTokenAvailable(true)
      return
    }
    const existing = getAccessToken()
    if (existing && existing.length > 20 && !existing.includes('mock')) setTokenAvailable(true)
  }, [])

  useEffect(() => {
    if (!isAuthReady && !tokenAvailable) return
    const empId = getCurrentEmployeeId()
    setEmployeeId(empId)
    if (empId) void getCurrentLocation()
  }, [isAuthReady, tokenAvailable])

  // Avoid hydration mismatch: only show client-only UI (e.g. badges) after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const getCurrentLocation = async (): Promise<{ lat: number; lng: number } | null> => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError('Geolocation not supported')
      return null
    }

    const apply = (position: GeolocationPosition) => {
      const loc = { lat: position.coords.latitude, lng: position.coords.longitude }
      setCurrentLocation(loc)
      setLocationError(null)
      return loc
    }

    try {
      const p = await getCurrentPositionAsync(getGeoOptions('fast'))
      return apply(p)
    } catch (first: unknown) {
      const err = first as GeolocationPositionError
      // Code 2 = POSITION_UNAVAILABLE (common on desktop / indoors). Code 3 = TIMEOUT. Retry once with relaxed cache.
      if (err?.code === 2 || err?.code === 3) {
        try {
          const p2 = await getCurrentPositionAsync(getGeoOptions('relaxed'))
          return apply(p2)
        } catch (second: unknown) {
          const e2 = second as GeolocationPositionError
          setLocationError(geolocationErrorMessage(e2?.code ?? 0))
          if (process.env.NODE_ENV === 'development') {
            console.warn('[geolocation]', e2?.code, e2?.message)
          }
          return null
        }
      }
      setLocationError(geolocationErrorMessage(err?.code ?? 0))
      if (process.env.NODE_ENV === 'development') {
        console.warn('[geolocation]', err?.code, err?.message)
      }
      return null
    }
  }

  // Start camera — location runs in parallel (do not await GPS before camera; mobile fix)
  const startCamera = async () => {
    try {
      setShowCamera(true)
      setPhoto(null)

      void getCurrentLocation()

      const video = await waitForVideoElement(() => videoRef.current, 6000)
      if (!video) {
        throw new Error('Camera preview not ready. Close and try again.')
      }

      const stream = await openFrontCameraStream()
      streamRef.current = stream

      await attachStreamToVideo(stream, video)
    } catch (error: any) {
      console.error('Error accessing camera:', error)
      setShowCamera(false)

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
        streamRef.current = null
      }

      const errorMessage = error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError'
        ? 'Camera access denied. Please enable camera permissions in your browser settings.'
        : error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError'
          ? 'No camera found. Please connect a camera and try again.'
          : error.message || 'Failed to access camera. Please try again.'

      alert(errorMessage)
    }
  }

  // Capture photo
  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return

    setCapturingPhoto(true)
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (context && video.videoWidth > 0 && video.videoHeight > 0) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)

      const photoData = canvas.toDataURL('image/jpeg', 0.8)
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

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setShowCamera(false)
  }

  // Cleanup camera on unmount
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

  // Live session timer — updates every second when an open session exists
  const [liveElapsedMs, setLiveElapsedMs] = useState<number>(0)
  useEffect(() => {
    const getCheckInTime = (rec: any): string | null => {
      if (!rec) return null
      const raw = rec.checkIn ?? rec.check_in ?? rec.check_in_time ?? null
      if (!raw) return null
      if (typeof raw === 'string') return raw
      if (typeof raw === 'object' && raw !== null) return raw.time ?? raw.timestamp ?? null
      return null
    }
    const isSessionOpen = (rec: any): boolean => {
      if (!rec) return false
      const checkIn = getCheckInTime(rec)
      const rawOut = rec.checkOut ?? rec.check_out ?? rec.check_out_time ?? null
      const hasOut = rawOut != null && (
        typeof rawOut === 'string' ? rawOut.length > 0
          : typeof rawOut === 'object' && rawOut !== null
            ? (rawOut as any).time != null || Object.keys(rawOut).length > 0
            : false
      )
      return !!checkIn && !hasOut
    }
    if (!isSessionOpen(myTodayAttendance)) {
      setLiveElapsedMs(0)
      return
    }
    const inTime = getCheckInTime(myTodayAttendance)
    if (!inTime) { setLiveElapsedMs(0); return }
    const checkInDate = new Date(inTime)
    if (Number.isNaN(checkInDate.getTime())) { setLiveElapsedMs(0); return }
    const tick = () => setLiveElapsedMs(Date.now() - checkInDate.getTime())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [myTodayAttendance])

  // Normalize API response to array (handles data, records, items, results, or raw array)
  const getAttendanceList = (res: any): any[] => {
    if (res == null) return []
    if (Array.isArray(res)) return res
    const raw = res?.data ?? res?.records ?? res?.items ?? res?.results ?? res
    return Array.isArray(raw) ? raw : []
  }

  /** Distinct employees marked present (or checked in) in today's list — aligns cards with the table when stats API is off. */
  const countPresentFromAttendanceList = (records: any[]): number => {
    if (!Array.isArray(records) || records.length === 0) return 0
    const seen = new Set<string>()
    let n = 0
    for (const r of records) {
      const empKey = String(
        r?.employeeId ?? r?.employee_id ?? r?.employeeCode ?? r?.employee_code ?? r?._id ?? ''
      )
      const st = String(r?.status ?? r?.attendanceStatus ?? r?.attendance_status ?? '')
        .toLowerCase()
        .replace(/\s+/g, '_')
      const absentLike = st === 'absent' || st === 'on_leave' || st === 'on-leave' || st === 'holiday'
      const presentLike =
        st === 'present' ||
        st === 'half_day' ||
        st === 'half-day' ||
        st === 'late' ||
        st === 'work_from_home' ||
        st === 'wfh'
      const cin = r?.checkIn ?? r?.check_in ?? r?.check_in_time ?? r?.checkInTime
      const hasCheckIn = cin != null && (typeof cin === 'object' ? Object.keys(cin).length > 0 : String(cin).length > 0)
      const isPresent = !absentLike && (presentLike || hasCheckIn)
      if (!isPresent) continue
      const key = empKey || `anon:${n}`
      if (seen.has(key)) continue
      seen.add(key)
      n++
    }
    return n
  }

  /** Tenant employee headcount from GET /api/hr/employees. `requestedLimit` must match the request's limit. */
  const extractHrEmployeeTotal = (empRes: any, requestedLimit: number): number => {
    if (!empRes || typeof empRes !== 'object') return 0
    if (empRes.success === false) return 0
    const data = empRes.data
    const list = Array.isArray(data) ? data : []
    const pag =
      empRes.pagination ??
      empRes.meta?.pagination ??
      (data && typeof data === 'object' && !Array.isArray(data) ? data.pagination : undefined)
    const meta = empRes.meta ?? (data && typeof data === 'object' && !Array.isArray(data) ? data.meta : undefined)

    const lim =
      Number(pag?.limit ?? pag?.pageSize ?? requestedLimit) ||
      (Number.isFinite(requestedLimit) && requestedLimit > 0 ? requestedLimit : 0)

    const hasNextPage = (() => {
      if (!pag || typeof pag !== 'object') return false
      if (pag.hasNext === true || pag.has_next === true || pag.hasMore === true || pag.has_more === true) return true
      if (pag.hasNext === false || pag.has_next === false) return false
      const p = Number(pag.page ?? pag.currentPage ?? 1)
      const totalPages = Number(pag.pages ?? pag.totalPages ?? 0)
      return totalPages > 0 && p < totalPages
    })()

    const fromUnambiguousPag = Number(
      pag?.totalRecords ??
        pag?.totalCount ??
        pag?.total_items ??
        pag?.totalItems ??
        pag?.totalEmployees ??
        0
    )

    const fromMeta = Number(
      meta?.totalRecords ?? meta?.totalCount ?? meta?.total_records ?? 0
    )

    let fromNested = 0
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      fromNested = Number(data.totalRecords ?? data.totalEmployees ?? data.totalCount ?? 0)
    }

    let v = fromUnambiguousPag || fromMeta || fromNested

    // `pagination.total` only when it cannot be "current page" (e.g. total=51, page=1).
    if (!v && pag && pag.total != null) {
      const pt = Number(pag.total)
      const pPage = Number(pag.page ?? pag.currentPage ?? 1)
      if (Number.isFinite(pt) && Number.isFinite(pPage) && pt > pPage) v = pt
    }

    const pages = Number(pag?.pages ?? pag?.totalPages ?? 0)
    if (v > 0 && lim > 0 && v === lim && pages > 1) {
      v = 0
    }

    // No further pages: row count on this response is the full tenant count (fixes bogus 1 / 50 from broken totals).
    if (list.length > 0 && !hasNextPage) {
      v = Math.max(v || 0, list.length)
    }

    return Number.isFinite(v) && v > 0 ? v : 0
  }

  // Fetch attendance data from backend (wait for auth; resolve employeeId inside so store hydration is not missed)
  useEffect(() => {
    if (!isAuthReady) return
    const fetchAttendanceData = async () => {
      try {
        setLoading(true)
        const today = new Date().toISOString().split('T')[0]
        const empId = employeeId || getCurrentEmployeeId() || null

        if (isEmployee && empId) {
          // Employee view: Fetch only their own data
          // Try /api/attendance/today first, then fallback to list by date
          let todayRecord: any = null
          try {
            const todayRes = await apiUtils.get<any>('/api/attendance/today', { params: { employeeId: empId } })
            const todayData = (todayRes as any)?.data ?? todayRes
            if (todayData && typeof todayData === 'object') {
              todayRecord = Array.isArray(todayData) ? todayData[0] : todayData
            }
          } catch (_) {
            // ignore, will use list endpoint
          }
          if (!todayRecord) {
            const todayResponse = await apiUtils.get<any>('/api/attendance', {
              params: { employeeId: empId, date: today }
            })
            const todayList = getAttendanceList((todayResponse as any)?.data ?? todayResponse)
            todayRecord = todayList.length > 0 ? todayList[0] : null
          }
          setMyTodayAttendance(todayRecord)

          const monthStart = `${selectedMonth}-01`
          const monthEnd = lastDayOfMonth(selectedMonth)
          const historyResponse = await apiUtils.get<any>('/api/attendance', {
            params: {
              employeeId: empId,
              dateFrom: monthStart,
              dateTo: monthEnd,
              limit: 200,
              page: 1,
            },
          })
          const historyListRaw = getAttendanceList((historyResponse as any)?.data ?? historyResponse)
          const historyList = [...historyListRaw].sort((a, b) => {
            const da = new Date(a.date ?? a.attendanceDate ?? 0).getTime()
            const db = new Date(b.date ?? b.attendanceDate ?? 0).getTime()
            return (Number.isFinite(db) ? db : 0) - (Number.isFinite(da) ? da : 0)
          })
          setAttendanceHistory(historyList)

          const derived = deriveEmployeeStatsFromHistory(historyList, selectedMonth)

          let fromApi = {
            thisMonthPresent: 0,
            thisMonthAbsent: 0,
            totalPresent: 0,
            averageHours: 0,
            totalHours: 0,
          }
          try {
            const statsResponse = await apiUtils.get<any>('/api/attendance/stats', {
              params: {
                employeeId: empId,
                dateFrom: monthStart,
                dateTo: monthEnd,
              },
            })
            const statsResult = (statsResponse as any)?.data ?? statsResponse
            const raw = (statsResult?.success && statsResult?.data) ? statsResult.data : statsResult
            const picked = pickEmployeeStatsFromApi(raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : null)
            if (picked) fromApi = picked
          } catch (_) {
            /* use derived only */
          }

          const mx = (a: number, b: number) => Math.max(Number.isFinite(a) ? a : 0, Number.isFinite(b) ? b : 0)
          setEmployeeStats({
            thisMonthPresent: mx(derived.thisMonthPresent, fromApi.thisMonthPresent),
            thisMonthAbsent: mx(derived.thisMonthAbsent, fromApi.thisMonthAbsent),
            totalPresent: mx(derived.totalPresent, fromApi.totalPresent),
            averageHours:
              derived.averageHours > 0 && historyList.length > 0
                ? derived.averageHours
                : fromApi.averageHours > 0
                  ? fromApi.averageHours
                  : derived.averageHours,
            totalHours: mx(derived.totalHours, fromApi.totalHours),
          })
        } else if (!isEmployee) {
          // Admin/Manager: stats API often returns org-wide totals (e.g. 172) while /api/hr/employees is tenant-scoped (e.g. 51).
          let hrEmployeeTotal = 0
          try {
            // One page with a high limit: real count often only reliable from row list or totalRecords; limit=1/50 both broke APIs.
            const empHeadLimit = 200
            const empRes = await apiUtils.get<any>('/api/hr/employees', {
              params: { page: 1, limit: empHeadLimit },
            })
            hrEmployeeTotal = extractHrEmployeeTotal(empRes, empHeadLimit)
          } catch (_) {
            /* use stats-only totals */
          }

          let merged: Record<string, any> = {
            totalEmployees: 0,
            presentToday: 0,
            absentToday: 0,
            lateArrivals: 0,
            onLeave: 0,
            pendingApprovals: 0,
            overtime: 0,
            earlyDeparture: 0
          }
          try {
            const statsResponse = await apiUtils.get<any>('/api/attendance/stats')
            const statsResult = (statsResponse as any)?.data ?? statsResponse
            const overall =
              statsResult?.overall ?? statsResult?.data?.overall ?? statsResult?.data ?? statsResult
            if (overall && typeof overall === 'object') {
              merged = { ...merged, ...overall }
            }
          } catch (_) {
            /* keep merged as defaults */
          }

          const attendanceResponse = await apiUtils.get<any>('/api/attendance', {
            params: { page: 1, limit: 25, date: selectedDate }
          })
          const list = getAttendanceList((attendanceResponse as any)?.data ?? attendanceResponse)
          setTodayAttendance(list)

          const presentFromList = countPresentFromAttendanceList(list)
          const onLeave = Number(merged.onLeave ?? 0)
          const presentToday = Math.max(Number(merged.presentToday ?? 0), presentFromList)
          const totalEmployees =
            hrEmployeeTotal > 0 ? hrEmployeeTotal : Number(merged.totalEmployees ?? 0)
          const absentToday =
            totalEmployees > 0
              ? Math.max(0, totalEmployees - presentToday - onLeave)
              : Number(merged.absentToday ?? 0)

          setAttendanceStats({
            totalEmployees,
            presentToday,
            absentToday,
            lateArrivals: Number(merged.lateArrivals ?? 0),
            onLeave,
            pendingApprovals: Number(merged.pendingApprovals ?? 0),
            overtime: Number(merged.overtime ?? 0),
            earlyDeparture: Number(merged.earlyDeparture ?? 0),
          })
        } else {
          setMyTodayAttendance(null)
          setAttendanceHistory([])
          setTodayAttendance([])
        }
      } catch (error) {
        console.error('Error fetching attendance data:', error)
        setMyTodayAttendance(null)
        setAttendanceHistory([])
        setTodayAttendance([])
      } finally {
        setLoading(false)
      }
    }

    fetchAttendanceData()
  }, [selectedDate, selectedMonth, isEmployee, employeeId, isAuthReady])

  // Open check-in modal
  const openCheckInModal = async () => {
    setShowCheckInModal(true)
    setPhoto(null)
    setCurrentLocation(null)
    setLocationError(null)
    await startCamera()
  }

  // Close check-in modal
  const closeCheckInModal = () => {
    stopCamera()
    setShowCheckInModal(false)
    setPhoto(null)
    setLocationError(null)
  }

  // Open check-out modal (optional selfie + location + notes)
  const openCheckOutModal = async () => {
    setShowCheckOutModal(true)
    setPhotoCheckOut(null)
    setCheckoutNotes('Clock out from office')
    setCurrentLocation(null)
    setLocationError(null)
    void getCurrentLocation()
    await startCamera()
  }

  // Close check-out modal
  const closeCheckOutModal = () => {
    stopCamera()
    setShowCheckOutModal(false)
    setPhotoCheckOut(null)
    setLocationError(null)
  }

  // Capture photo for check-out (optional selfie)
  const capturePhotoForCheckOut = async () => {
    if (!videoRef.current || !canvasRef.current) return
    setCapturingPhoto(true)
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (context && video.videoWidth > 0 && video.videoHeight > 0) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)
      setPhotoCheckOut(canvas.toDataURL('image/jpeg', 0.8))
      stopCamera()
    }
    setCapturingPhoto(false)
  }

  const handleCheckIn = async () => {
    if (!employeeId) return

    if (!photo) {
      alert('Please capture a photo first')
      return
    }

    if (!currentLocation) {
      alert('Please allow location access')
      return
    }

    setIsCheckingIn(true)
    try {
      const today = new Date().toISOString().split('T')[0]

      // Use correct API: POST /api/attendance/clock-in (shell/canonical endpoint)
      const response = await apiUtils.post<{ success?: boolean; data?: unknown; error?: string; message?: string }>(
        '/api/attendance/clock-in',
        {
          employeeId,
          selfie: photo,
          latitude: currentLocation.lat,
          longitude: currentLocation.lng,
          location: `${currentLocation.lat}, ${currentLocation.lng}`
        }
      )
      const result = response?.data ?? response
      const success = (result as any)?.success !== false && (result as any)?.data != null || (result as any)?.id != null

      if (success || (result as any)?.success === true) {
        closeCheckInModal()
        // Refresh today's record (from list or /today)
        try {
          const todayRes = await apiUtils.get<any>('/api/attendance/today', { params: { employeeId } })
          const todayData = (todayRes as any)?.data ?? todayRes
          if (todayData && typeof todayData === 'object') {
            setMyTodayAttendance(Array.isArray(todayData) ? todayData[0] : todayData)
          } else {
            const todayResponse = await apiUtils.get('/api/attendance', {
              params: { employeeId, date: today }
            })
            const todayResult = (todayResponse as any)?.data ?? todayResponse
            const todayList = Array.isArray(todayResult) ? todayResult : (todayResult?.data ?? [])
            if (todayList.length > 0) setMyTodayAttendance(todayList[0])
          }
        } catch (_) {
          /* refresh best-effort */
        }
        alert('Check-in successful!')
      } else {
        alert((result as any)?.error || (result as any)?.message || 'Failed to check in. Please try again.')
      }
    } catch (error) {
      console.error('Error checking in:', error)
      const msg = getErrorMessage(error)
      alert(msg || 'An error occurred while checking in. Please try again.')
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleCheckOut = async (selfie?: string | null, notes?: string) => {
    if (!employeeId) {
      alert('Employee not found. Please refresh the page.')
      return
    }

    const location = currentLocation ?? (await getCurrentLocation())
    if (!location) {
      alert('Location is required for clock-out. Please enable location permissions and try again.')
      return
    }

    closeCheckOutModal()
    setIsCheckingOut(true)
    try {
      const body = {
        employeeId,
        latitude: location.lat,
        longitude: location.lng,
        notes: notes ?? checkoutNotes ?? 'Clock out from office'
      } as Record<string, unknown>
      if (myTodayAttendance?.id) body.attendanceId = myTodayAttendance.id
      if (selfie) body.selfie = selfie

      const response = await apiUtils.post<{ success?: boolean; data?: unknown; error?: string; message?: string }>(
        '/api/attendance/check-out',
        body
      )
      const result = response?.data ?? response
      const success = (result as any)?.success === true || (result as any)?.data != null

      if (success) {
        const today = new Date().toISOString().split('T')[0]
        try {
          const todayRes = await apiUtils.get<any>('/api/attendance/today', { params: { employeeId } })
          const todayData = (todayRes as any)?.data ?? todayRes
          if (todayData && typeof todayData === 'object') {
            setMyTodayAttendance(Array.isArray(todayData) ? todayData[0] : todayData)
          } else {
            const todayResponse = await apiUtils.get('/api/attendance', {
              params: { employeeId, date: today }
            })
            const todayResult = (todayResponse as any)?.data ?? todayResponse
            const todayList = Array.isArray(todayResult) ? todayResult : (todayResult?.data ?? [])
            if (todayList.length > 0) setMyTodayAttendance(todayList[0])
          }
        } catch (_) {
          setMyTodayAttendance(null)
        }
        alert('Check-out successful!')
      } else {
        // Show backend error e.g. "No open clock-in session found."
        alert((result as any)?.error || (result as any)?.message || 'Failed to check out. Please try again.')
      }
    } catch (error) {
      console.error('Error checking out:', error)
      const msg = getErrorMessage(error)
      alert(msg || 'An error occurred while checking out. Please try again.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  // Export attendance data
  const handleExport = () => {
    if (attendanceHistory.length === 0) {
      alert('No attendance data to export')
      return
    }

    // Create CSV content
    const headers = ['Date', 'Check In', 'Check Out', 'Hours', 'Status', 'Location', 'Selfie']
    const rows = attendanceHistory.map((record) => {
      const rec = record as Record<string, unknown>
      const selfie = extractPunchInSelfie(rec)
      return [
        new Date((record.date ?? record.attendanceDate) as string).toLocaleDateString('en-US'),
        toDisplayTime(record.checkIn) || '--',
        toDisplayTime(record.checkOut) || '--',
        record.totalHours ? `${record.totalHours}h` : '--',
        normalizeAttendanceStatus(record.status ?? record.attendanceStatus),
        toDisplayLocation(record.location) || (extractLatLngFromRecord(rec) ? 'GPS' : '--'),
        selfie ? (selfie.length > 80 ? `${selfie.slice(0, 80)}…` : selfie) : '--',
      ]
    })

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `attendance_${selectedMonth}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getStatusBadge = (status: unknown) => {
    const s = normalizeAttendanceStatus(status)
    if (s === '—') {
      return <Badge className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">—</Badge>
    }
    switch (s) {
      case 'Present':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Present</Badge>
      case 'Absent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Absent</Badge>
      case 'Late':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Late</Badge>
      case 'On Leave':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">On Leave</Badge>
      case 'Half Day':
        return <Badge className="bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">Half Day</Badge>
      case 'Holiday':
        return <Badge className="bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200">Holiday</Badge>
      case 'WFH':
        return <Badge className="bg-cyan-100 text-cyan-900 dark:bg-cyan-900/40 dark:text-cyan-200">WFH</Badge>
      case 'Week Off':
        return <Badge className="bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200">Week Off</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{s}</Badge>
    }
  }

  const formatTime = (time: string | null | unknown) => {
    const str = toDisplayTime(time)
    if (!str) return '--'
    const date = new Date(str)
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }
    return str
  }

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col gap-4 mb-4">
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBackToShell()}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  My Attendance
                </h1>
                <div className="w-[100px] sm:w-auto"></div>
              </div>
            </div>
          </div>

          {/* Today's Attendance Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Today's Attendance
                {/* Live session indicator */}
                {myTodayAttendance?.checkIn && !myTodayAttendance?.checkOut && (
                  <span className="flex items-center gap-1 ml-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-normal text-green-600 dark:text-green-400">Live</span>
                  </span>
                )}
              </CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Status + Total Hours row */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                      {myTodayAttendance ? (
                        myTodayAttendance.checkIn && !myTodayAttendance.checkOut
                          ? <Badge className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">Clocked In</Badge>
                          : getStatusBadge(myTodayAttendance.status ?? 'Present')
                      ) : (
                        <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">Not Marked</Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white font-mono tabular-nums">
                        {(() => {
                          // For open session: live elapsed; for closed: backend totalHours or calculated
                          if (myTodayAttendance?.checkIn && !myTodayAttendance?.checkOut && liveElapsedMs > 0) {
                            const h = Math.floor(liveElapsedMs / 3600000)
                            const m = Math.floor((liveElapsedMs % 3600000) / 60000)
                            const s = Math.floor((liveElapsedMs % 60000) / 1000)
                            return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
                          }
                          if (myTodayAttendance?.totalHours != null && Number(myTodayAttendance.totalHours) > 0) {
                            return `${Number(myTodayAttendance.totalHours).toFixed(2)}h`
                          }
                          // Fallback: calculate from checkIn.time to checkOut.time
                          const inRaw = myTodayAttendance?.checkIn
                          const outRaw = myTodayAttendance?.checkOut
                          if (inRaw) {
                            const inStr = typeof inRaw === 'object' ? (inRaw as any)?.time : inRaw
                            const outStr = outRaw ? (typeof outRaw === 'object' ? (outRaw as any)?.time : outRaw) : null
                            if (inStr) {
                              const ms = (outStr ? new Date(outStr).getTime() : Date.now()) - new Date(inStr).getTime()
                              if (ms > 0) {
                                const h = Math.floor(ms / 3600000)
                                const m = Math.floor((ms % 3600000) / 60000)
                                return `${h}h ${String(m).padStart(2, '0')}m`
                              }
                            }
                          }
                          return '--'
                        })()}
                      </p>
                    </div>
                  </div>

                  {/* Check In / Check Out times */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className={`p-4 border rounded-lg ${myTodayAttendance?.checkIn ? 'border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/10' : 'border-gray-200 dark:border-gray-700'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <LogIn className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">First Check In</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {formatTime(myTodayAttendance?.checkIn || null)}
                      </p>
                      {(() => {
                        const loc = myTodayAttendance?.checkIn?.location ?? myTodayAttendance?.location
                        const locStr = toDisplayLocation(loc) || (typeof loc === 'string' ? loc : '')
                        return locStr ? (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {locStr}
                          </p>
                        ) : null
                      })()}
                    </div>
                    <div className={`p-4 border rounded-lg ${myTodayAttendance?.checkOut ? 'border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10' : myTodayAttendance?.checkIn ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50/30 dark:bg-yellow-900/10' : 'border-gray-200 dark:border-gray-700'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <LogOut className="h-4 w-4 text-red-600" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Check Out</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {myTodayAttendance?.checkIn && !myTodayAttendance?.checkOut
                          ? <span className="text-yellow-600 dark:text-yellow-400 text-lg">Still clocked in…</span>
                          : formatTime(myTodayAttendance?.checkOut || null)
                        }
                      </p>
                      {(() => {
                        const loc = myTodayAttendance?.checkOut?.location
                        const locStr = toDisplayLocation(loc) || (typeof loc === 'string' ? loc : '')
                        return locStr ? (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {locStr}
                          </p>
                        ) : null
                      })()}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {!myTodayAttendance?.checkIn && (
                      <Button
                        onClick={openCheckInModal}
                        disabled={isCheckingIn}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        <LogIn className="h-4 w-4 mr-2" />
                        {isCheckingIn ? 'Checking In...' : 'Check In'}
                      </Button>
                    )}
                    {myTodayAttendance?.checkIn && !myTodayAttendance?.checkOut && (
                      <Button
                        onClick={openCheckOutModal}
                        disabled={isCheckingOut}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {isCheckingOut ? 'Checking Out...' : 'Check Out'}
                      </Button>
                    )}
                    {myTodayAttendance?.checkIn && myTodayAttendance?.checkOut && (
                      <div className="flex-1 flex flex-col sm:flex-row items-center gap-2">
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>Session closed — need to clock in again?</span>
                        </div>
                        <Button
                          onClick={openCheckInModal}
                          disabled={isCheckingIn}
                          variant="outline"
                          className="flex-shrink-0 border-green-500 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20"
                        >
                          <LogIn className="h-4 w-4 mr-2" />
                          {isCheckingIn ? 'Checking In...' : 'Clock In Again'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
                    <p
                      className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums"
                      title="Present days ÷ working days (Mon–Fri; current month counts weekdays through today)"
                    >
                      {employeeStats.thisMonthPresent} / {totalWorkingDaysInCalendarMonth}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Present / working days
                      {(() => {
                        const t = new Date()
                        const ym = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}`
                        return selectedMonth === ym ? ' (weekdays, month to date)' : ' (weekdays in month)'
                      })()}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Present</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalPresent}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Days</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Average Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.averageHours.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Per Day</p>
                  </div>
                  <Timer className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{employeeStats.totalHours.toFixed(0)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">This Month</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Attendance History — filtered by current employee (employeeId in fetch) */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarDays className="h-5 w-5" />
                    Attendance History
                    {mounted && employeeId && (
                      <Badge variant="secondary" className="text-xs font-normal">
                        Your records
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>
                    View your attendance records for the selected month
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <Button variant="outline" size="sm" onClick={handleExport} disabled={attendanceHistory.length === 0}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : attendanceHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No attendance records found for this month
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Date</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Check In</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Check Out</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Hours</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[200px]">Location</th>
                        <th className="text-left py-3 px-3 text-sm font-medium text-gray-700 dark:text-gray-300">Selfie</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceHistory.map((record, idx) => {
                        const rec = record as Record<string, unknown>
                        const rowKey = String(record.id ?? `${record.date ?? record.attendanceDate ?? idx}-${idx}`)
                        const selfieSrc = extractPunchInSelfie(rec)
                        const ll = extractLatLngFromRecord(rec)
                        return (
                          <tr key={rowKey} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white whitespace-nowrap">
                              {(() => {
                                const raw = record.date ?? record.attendanceDate
                                if (!raw) return '—'
                                const d = new Date(raw as string)
                                return Number.isNaN(d.getTime())
                                  ? String(raw)
                                  : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                              })()}
                            </td>
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white">{formatTime(record.checkIn)}</td>
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white">{formatTime(record.checkOut)}</td>
                            <td className="py-3 px-3 text-sm text-gray-900 dark:text-white">
                              {record.totalHours != null && Number(record.totalHours) > 0 ? `${record.totalHours}h` : '--'}
                            </td>
                            <td className="py-3 px-3">{getStatusBadge(record.status ?? record.attendanceStatus)}</td>
                            <td className="py-3 px-3 text-sm align-top">
                              {ll ? (
                                <ReverseGeocodeCell lat={ll.lat} lng={ll.lng} />
                              ) : (
                                (() => {
                                  const fallback =
                                    toDisplayLocation(record.location) ||
                                    (typeof record.location === 'string' ? record.location : '') ||
                                    (typeof rec.checkIn === 'object' &&
                                    rec.checkIn !== null &&
                                    toDisplayLocation((rec.checkIn as Record<string, unknown>).location))
                                  return fallback ? (
                                    <span className="flex items-start gap-1 text-gray-600 dark:text-gray-400 max-w-[220px] line-clamp-3">
                                      <MapPin className="h-3 w-3 shrink-0 mt-0.5" />
                                      {fallback}
                                    </span>
                                  ) : (
                                    <span className="text-gray-400">—</span>
                                  )
                                })()
                              )}
                            </td>
                            <td className="py-3 px-3 align-top">
                              {selfieSrc ? (
                                <PunchInSelfieThumb src={selfieSrc} />
                              ) : (
                                <span className="text-gray-400 text-sm">—</span>
                              )}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Check-In Modal */}
          <Modal
            isOpen={showCheckInModal}
            onClose={closeCheckInModal}
            title="Check In"
            size="lg"
          >
            <div className="space-y-4">
              {/* Camera/Photo Section */}
              {!photo ? (
                <div className="space-y-4">
                  {showCamera && (
                    <div className="relative bg-black rounded-lg overflow-hidden">
                      <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="w-full h-auto max-h-[400px]"
                      />
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                        <Button
                          onClick={capturePhoto}
                          disabled={capturingPhoto}
                          className="bg-white text-black hover:bg-gray-200"
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          {capturingPhoto ? 'Capturing...' : 'Capture Photo'}
                        </Button>
                      </div>
                    </div>
                  )}
                  {!showCamera && (
                    <div className="text-center py-8">
                      <p className="text-gray-600 dark:text-gray-400">Starting camera...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <img src={photo} alt="Captured" className="w-full h-auto max-h-[400px] object-contain" />
                  </div>
                  <Button
                    onClick={retakePhoto}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retake Photo
                  </Button>
                </div>
              )}

              {/* Location Section */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-900 dark:text-white">Location</span>
                </div>
                {currentLocation ? (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                  </p>
                ) : locationError ? (
                  <p className="text-sm text-red-600 dark:text-red-400">{locationError}</p>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-500">Fetching location...</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={closeCheckInModal}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCheckIn}
                  disabled={!photo || !currentLocation || isCheckingIn}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  {isCheckingIn ? 'Checking In...' : 'Confirm Check In'}
                </Button>
              </div>
            </div>
          </Modal>

          {/* Check-Out Modal — optional selfie, location, notes */}
          <Modal
            isOpen={showCheckOutModal}
            onClose={closeCheckOutModal}
            title="Check Out"
            size="lg"
          >
            <div className="space-y-4">
              {/* Optional selfie */}
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Selfie (optional)</p>
                {!photoCheckOut ? (
                  <div className="space-y-2">
                    {showCamera && (
                      <div className="relative bg-black rounded-lg overflow-hidden">
                        <video ref={videoRef} autoPlay muted playsInline className="w-full h-auto max-h-[320px]" />
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                          <Button onClick={capturePhotoForCheckOut} disabled={capturingPhoto} className="bg-white text-black hover:bg-gray-200">
                            <Camera className="h-4 w-4 mr-2" />
                            {capturingPhoto ? 'Capturing...' : 'Capture Photo'}
                          </Button>
                        </div>
                      </div>
                    )}
                    {!showCamera && <p className="text-sm text-gray-500">Starting camera...</p>}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <img src={photoCheckOut} alt="Check out" className="w-full h-auto max-h-[280px] object-contain rounded-lg bg-black" />
                    <Button variant="outline" size="sm" onClick={() => { setPhotoCheckOut(null); startCamera(); }}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retake
                    </Button>
                  </div>
                )}
              </div>
              {/* Location */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-900 dark:text-white">Location</span>
                </div>
                {currentLocation ? (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                  </p>
                ) : locationError ? (
                  <p className="text-sm text-red-600 dark:text-red-400">{locationError}</p>
                ) : (
                  <p className="text-sm text-gray-500">Fetching location...</p>
                )}
              </div>
              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                <input
                  type="text"
                  value={checkoutNotes}
                  onChange={(e) => setCheckoutNotes(e.target.value)}
                  placeholder="e.g. Clock out from office"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" onClick={closeCheckOutModal} className="flex-1 min-w-[120px]">
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleCheckOut(null, checkoutNotes)}
                  disabled={!currentLocation || isCheckingOut}
                  className="flex-1 min-w-[160px]"
                >
                  Check out without photo
                </Button>
                <Button
                  onClick={() => handleCheckOut(photoCheckOut || undefined, checkoutNotes)}
                  disabled={!currentLocation || isCheckingOut}
                  className="flex-1 min-w-[140px] bg-red-600 hover:bg-red-700 text-white"
                >
                  {isCheckingOut ? 'Checking Out...' : 'Confirm Check Out'}
                </Button>
              </div>
            </div>
          </Modal>

          {/* Hidden canvas for photo capture */}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
      </div>
    )
  }

  // Admin/Manager View (existing code)
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col gap-4 mb-4">
            {/* Top row: Back button and Title */}
            <div className="flex items-center justify-between">
              <Link href="/">
                <Button variant="outline" size="sm" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Attendance Dashboard
              </h1>
              <div className="w-[100px] sm:w-auto"></div> {/* Spacer for alignment */}
            </div>

            {/* Bottom row: Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-2">
              <Link href="/attendance/mark" className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-200">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">Mark Attendance</span>
                </Button>
              </Link>
              <Link href="/attendance/list" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center space-x-2 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">View All</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Total Employees</CardTitle>
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{attendanceStats.totalEmployees}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">All registered employees</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-green-300 dark:hover:border-green-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Present Today</CardTitle>
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{attendanceStats.presentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {attendanceStats.totalEmployees > 0
                  ? ((attendanceStats.presentToday / attendanceStats.totalEmployees) * 100).toFixed(1)
                  : '0.0'}
                % attendance rate
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-red-300 dark:hover:border-red-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Absent Today</CardTitle>
              <XCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{attendanceStats.absentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Requires attention</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-yellow-300 dark:hover:border-yellow-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Late Arrivals</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{attendanceStats.lateArrivals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Arrived after time</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">On Leave</CardTitle>
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{attendanceStats.onLeave}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Approved leave</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-orange-300 dark:hover:border-orange-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Pending Approvals</CardTitle>
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{attendanceStats.pendingApprovals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting review</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-purple-300 dark:hover:border-purple-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Overtime</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{attendanceStats.overtime}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Employees today</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-pink-300 dark:hover:border-pink-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Early Departure</CardTitle>
              <UserX className="h-4 w-4 sm:h-5 sm:w-5 text-pink-600 dark:text-pink-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-pink-600 dark:text-pink-400">{attendanceStats.earlyDeparture}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Left early today</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Attendance */}
        <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Today's Attendance</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Recent attendance records for {selectedDate}</CardDescription>
              </div>
              <div className="flex items-center flex-wrap gap-2 w-full sm:w-auto">
                <Link href="/attendance/list" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    View All
                  </Button>
                </Link>
                <Link href="/attendance/reports" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Reports
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
              </div>
            ) : todayAttendance.length > 0 ? (
              <div className="space-y-3 sm:space-y-4">
                {todayAttendance.map((record: any, index: number) => (
                  <div key={record.id ?? index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-900/30 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm sm:text-base truncate text-gray-900 dark:text-white">{record.employeeName || record.employee?.name || record.employeeId || 'Unknown'}</p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                          {toDeptValue(record.department ?? record.employee?.department) || record.employeeId || '—'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                      <div className="text-left sm:text-right w-full sm:w-auto">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check In:</span> <span className="text-gray-600 dark:text-gray-400">{formatTime(record.checkIn)}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check Out:</span> <span className="text-gray-600 dark:text-gray-400">{formatTime(record.checkOut)}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="flex-1 sm:flex-none">
                          {getStatusBadge(record.status || 'Unknown')}
                        </div>
                        <Link href={`/attendance/${record.id || index}`} className="flex-shrink-0">
                          <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-10 sm:w-10 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">No attendance records found for today.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
          <Link href="/attendance/mark">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                  <span>Mark Attendance</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Record check-in/check-out for employees</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/list">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-green-300 dark:hover:border-green-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                  <span>View All Records</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Browse and filter attendance records</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/reports">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                  <span>Reports & Analytics</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Generate attendance reports and insights</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Cross-Module Links */}
        <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mt-4 sm:mt-6">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Related Modules</CardTitle>
            <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Quick access to related workforce modules</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <CrossModuleLink module="hrms" href="/roster">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                      <span>View Roster</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Manage employee schedules and shifts</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>

              <CrossModuleLink module="hrms" href="/hr/time-tracking">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700 shadow-sm hover:shadow-md hover:border-green-300 dark:hover:border-green-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                      <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
                      <span>Time Tracking</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Track detailed work hours and projects</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>

              <CrossModuleLink module="hrms" href="/payroll">
                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700 shadow-sm hover:shadow-md hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center space-x-2 text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
                      <span>Payroll</span>
                    </CardTitle>
                    <CardDescription className="text-xs mt-2 text-gray-600 dark:text-gray-400">Process payroll based on attendance</CardDescription>
                  </CardHeader>
                </Card>
              </CrossModuleLink>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function AttendanceDashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <AttendanceDashboardContent />
    </Suspense>
  )
}
