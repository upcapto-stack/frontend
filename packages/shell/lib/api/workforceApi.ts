/**
 * Workforce API Wrapper
 * Typed API client for workforce-related endpoints
 * Uses mock provider if NEXT_PUBLIC_WORKFORCE_MOCK=true
 * 
 * Backend Contracts: See api-contract-workforce.json
 */

'use client'

import { apiClient } from '@etelios/shared'
import type {
  SalesEntryData,
  SalesEntryResponse,
  TodaySalesData,
  TodaySalesResponse,
  EndDayResponse,
} from '@/types/daily-sales'

// Mock: explicit flag only; never in production
const USE_MOCK =
  process.env.NEXT_PUBLIC_WORKFORCE_MOCK === 'true' && process.env.NODE_ENV !== 'production'

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Helper to convert apiClient response to ApiResponse format
async function apiRequest<T>(method: 'GET' | 'POST' | 'PATCH', url: string, data?: any, config?: { timeout?: number }): Promise<ApiResponse<T>> {
  try {
    const axiosConfig = config?.timeout ? { timeout: config.timeout } : {}
    let response: any
    if (method === 'GET') {
      response = await apiClient.get(url, axiosConfig)
    } else if (method === 'POST') {
      response = await apiClient.post(url, data, axiosConfig)
    } else if (method === 'PATCH') {
      response = await apiClient.patch(url, data, axiosConfig)
    }
    
    return {
      success: true,
      data: response.data || response,
      message: response.data?.message
    }
  } catch (error: any) {
    const msg = error.response?.data?.message ?? error.response?.data?.error ?? error.message ?? 'Request failed'
    return {
      success: false,
      error: msg,
      message: msg
    }
  }
}

// Import mock provider if in mock mode
let mockProvider: any = null
const initMockProvider = async () => {
  if (USE_MOCK && typeof window !== 'undefined' && !mockProvider) {
    const m = await import('@/providers/WorkforceMockProvider')
    mockProvider = m.workforceMockProvider
  }
  return mockProvider
}

export const workforceApi = {
  // Attendance
  /** Get today's single record (industry standard) – for Punch In/Out button state. Pass date (YYYY-MM-DD) to use client date and avoid timezone mismatch. */
  async getTodayAttendance(employeeId: string, date?: string): Promise<ApiResponse<any>> {
    const today = date || new Date().toISOString().split('T')[0]
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) {
        const res = await provider.getAttendance(employeeId, today)
        return { success: res.success, data: res.data?.[0] ?? null }
      }
    }
    const url = date
      ? `/api/attendance/today?employeeId=${encodeURIComponent(employeeId)}&date=${encodeURIComponent(date)}`
      : `/api/attendance/today?employeeId=${encodeURIComponent(employeeId)}`
    const res = await apiRequest<any>('GET', url)
    if (!res.success) return res
    const raw = res.data?.data ?? res.data
    if (!raw) return { ...res, data: null }
    return {
      success: true,
      data: {
        id: raw.id ?? raw._id,
        checkIn: raw.clockIn ?? raw.checkIn ?? raw.check_in ?? raw.check_in_time ?? undefined,
        checkOut: raw.clockOut ?? raw.checkOut ?? raw.check_out ?? raw.check_out_time ?? undefined,
        isClockedIn: raw.isClockedIn,
        date: raw.date,
        employeeId: raw.employeeId ?? employeeId,
        totalHours: raw.totalHours ?? raw.total_hours,
        status: raw.status,
        storeId: raw.storeId ?? raw.store_id,
        storeCode: raw.storeCode ?? raw.store_code
      }
    }
  },

  async getAttendance(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) {
        return provider.getAttendance(employeeId, date)
      }
    }
    return apiRequest('GET', `/api/attendance?employeeId=${employeeId}&date=${date}`)
  },

  async checkIn(
    _employeeId: string,
    location: { lat: number; lng: number; accuracy?: number; altitude?: number; heading?: number; speed?: number },
    photo?: string,
    options?: { notes?: string; timestamp?: number }
  ): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkIn(_employeeId, location, photo)
    }
    if (location?.lat == null || location?.lng == null) {
      console.error('[workforceApi.checkIn] Validation failed: location (lat, lng) required')
      return { success: false, error: 'Location is required', message: 'Location is required' }
    }
    // Use canonical check-in endpoint so HRMS can persist (HRMS requires employeeId).
    const payload: Record<string, unknown> = {
      latitude: location.lat,
      longitude: location.lng,
      notes: options?.notes ?? 'Punch in from dashboard',
      timestamp: options?.timestamp ?? Date.now(),
      employeeId: _employeeId,
    }
    if (photo) payload.photo = photo
    if (location.accuracy != null) payload.accuracy = location.accuracy
    if (location.altitude != null) payload.altitude = location.altitude
    if (location.heading != null) payload.heading = location.heading
    if (location.speed != null) payload.speed = location.speed
    console.log('[workforceApi.checkIn] Request payload:', { hasLocation: true, hasPhoto: !!photo, hasAccuracy: location.accuracy != null, employeeId: _employeeId })
    const result = await apiRequest<any>('POST', '/api/attendance/check-in', payload, { timeout: 60000 })
    if (!result.success) {
      console.error('[workforceApi.checkIn] API error:', result.error, result.message)
    }
    return result
  },

  /**
   * Clock out by attendance record id (PATCH). Prefer checkOutByEmployeeId with location when available (API guide: POST /api/attendance/clock-out with lat/long).
   */
  async checkOut(attendanceId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkOut(attendanceId)
    }
    return apiRequest('PATCH', `/api/attendance/${attendanceId}`, { checkOut: new Date().toISOString() })
  },

  /** Clock out by employeeId; preferred per API guide. Backend: POST /api/attendance/clock-out with latitude, longitude, notes. */
  async checkOutByEmployeeId(
    employeeId: string,
    location?: { lat: number; lng: number; accuracy?: number } | null,
    options?: { notes?: string }
  ): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkOut('')
    }
    const payload: Record<string, unknown> = {
      employeeId,
      timestamp: new Date().toISOString(),
      notes: options?.notes ?? 'Punch out from dashboard',
    }
    if (location?.lat != null && location?.lng != null) {
      payload.latitude = location.lat
      payload.longitude = location.lng
      if (location.accuracy != null) payload.accuracy = location.accuracy
    }
    return apiRequest('POST', '/api/attendance/check-out', payload, { timeout: 15000 })
  },

  async getAttendanceStats(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getAttendanceStats(employeeId)
    }
    return apiRequest('GET', `/api/attendance/stats?employeeId=${employeeId}`)
  },

  /**
   * Track employee location for geofence monitoring.
   * Call every 30 seconds when employee is clocked in.
   * 
   * @param location - Current GPS coordinates
   * @returns action: 'none' (safe), 'warning' (grace period), 'logout' (auto clock-out triggered)
   */
  async trackLocation(location: { lat: number; lng: number }): Promise<ApiResponse<{
    action: 'none' | 'warning' | 'logout'
    withinGeofence: boolean
    gracePeriodRemaining?: number
    distance?: number
    message?: string
  }>> {
    if (USE_MOCK) {
      return { 
        success: true, 
        data: { 
          action: 'none', 
          withinGeofence: true,
          message: 'Mock: always within geofence'
        } 
      }
    }
    return apiRequest('POST', '/api/attendance/track-location', {
      latitude: location.lat,
      longitude: location.lng,
    }, { timeout: 10000 })
  },

  /**
   * Get HR dashboard data with aggregated attendance stats and optional sales widget.
   * Backend may return data.widgets.sales (today totals + orders) for HR view.
   */
  async getHRDashboard(): Promise<ApiResponse<{
    attendance?: {
      totalEmployees: number
      presentToday: number
      absentToday: number
      onLeaveToday: number
      records: Array<{
        employeeId: string
        employeeName: string
        checkInTime: string | null
        checkOutTime: string | null
        totalHours: number
        status: 'present' | 'absent'
        isGeofenceViolation: boolean
      }>
    }
    widgets?: {
      sales?: {
        today?: { totalSales?: number; totalOrders?: number; totalItems?: number; formatted?: string }
        orders?: Array<{ order_number: string; total_amount: number; order_date: string; customer_name: string; items_count: number }>
      }
    }
  }>> {
    return apiRequest('GET', '/api/hr/dashboard')
  },

  // Time Tracking (backend: /api/hr/time-tracking per API guide; returns array of { startTime, endTime?, duration? })
  async getTimeEntries(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getTimeEntries(employeeId, date)
    }
    const res = await apiRequest<any>('GET', `/api/hr/time-tracking?employeeId=${employeeId}&date=${date}`)
    if (!res.success) return res
    const raw = res.data
    const list = Array.isArray(raw) ? raw : (raw?.data ?? raw?.entries ?? [])
    return { success: true, data: list }
  },

  async startTimer(employeeId: string, taskId?: string, projectName?: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.startTimer(employeeId, taskId, projectName)
    }
    return apiRequest('POST', '/api/hr/time-tracking/start', { employeeId, taskId, projectName })
  },

  async stopTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.stopTimer(timerId)
    }
    return apiRequest('POST', `/api/hr/time-tracking/${timerId}/stop`)
  },

  async pauseTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.pauseTimer(timerId)
    }
    return apiRequest('POST', `/api/hr/time-tracking/${timerId}/pause`)
  },

  // Roster
  async getRoster(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getRoster(employeeId, date)
    }
    return apiRequest('GET', `/api/roster?employeeId=${employeeId}&date=${date}`)
  },

  // Tasks (JTS)
  async getTasks(employeeId: string, status?: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getTasks(employeeId, status)
    }
    const url = status 
      ? `/api/tasks?employeeId=${employeeId}&status=${status}`
      : `/api/tasks?employeeId=${employeeId}`
    return apiRequest('GET', url)
  },

  async acceptTask(taskId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.acceptTask(taskId)
    }
    return apiRequest('POST', `/api/tasks/${taskId}/accept`)
  },

  // Leaves
  async getLeaveBalance(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getLeaveBalance(employeeId)
    }
    return apiRequest('GET', `/api/leaves/balance?employeeId=${employeeId}`)
  },

  async getLeaveApplications(employeeId: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getLeaveApplications(employeeId)
    }
    return apiRequest('GET', `/api/leaves/applications?employeeId=${employeeId}`)
  },

  // Performance (backend: /api/performance/employee/:id not working; use /api/hr/performance/me/metrics per API guide)
  async getPerformance(employeeId: string, period: 'weekly' | 'monthly' | 'quarterly' = 'monthly'): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getPerformance(employeeId)
    }
    return apiRequest('GET', `/api/hr/performance/me/metrics?period=${period}`)
  },

  // Payroll
  async getPayrollPreview(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getPayrollPreview(employeeId)
    }
    return apiRequest('GET', `/api/payroll/preview?employeeId=${employeeId}`)
  },

  async getDeductions(employeeId: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getDeductions(employeeId)
    }
    return apiRequest('GET', `/api/payroll/deductions?employeeId=${employeeId}`)
  },

  // Employee Daily Sales (backend: /api/sales/*) – always call real API, no mock
  async addSalesEntry(data: SalesEntryData): Promise<ApiResponse<SalesEntryResponse['data']>> {
    const res = await apiRequest<SalesEntryResponse>('POST', '/api/sales/daily-entry', data, { timeout: 15000 })
    if (!res.success) return res as unknown as ApiResponse<SalesEntryResponse['data']>
    return { success: true, data: res.data?.data as SalesEntryResponse['data'], message: res.data?.message }
  },

  async getTodaySales(): Promise<ApiResponse<TodaySalesData>> {
    const res = await apiRequest<TodaySalesResponse>('GET', '/api/sales/employee/today')
    if (!res.success) return res as unknown as ApiResponse<TodaySalesData>
    return {
      success: true,
      data: (res.data?.data ?? (res.data as TodaySalesData | undefined)) as TodaySalesData,
    }
  },

  async endDay(): Promise<ApiResponse<EndDayResponse['data']>> {
    const res = await apiRequest<EndDayResponse>('POST', '/api/sales/employee/end-day', undefined, { timeout: 15000 })
    if (!res.success) return res as unknown as ApiResponse<EndDayResponse['data']>
    return { success: true, data: res.data?.data as EndDayResponse['data'], message: res.data?.message }
  },
}

