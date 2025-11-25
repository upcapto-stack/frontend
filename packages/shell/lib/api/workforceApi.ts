/**
 * Workforce API Wrapper
 * Typed API client for workforce-related endpoints
 * Uses mock provider if NEXT_PUBLIC_WORKFORCE_MOCK=true
 * 
 * Backend Contracts: See api-contract-workforce.json
 */

'use client'

import { safeFetch } from '@/lib/api-utils'

// Enable mock by default for local development if API_BASE_URL is not set
const USE_MOCK = process.env.NEXT_PUBLIC_WORKFORCE_MOCK === 'true' || 
                 (!process.env.NEXT_PUBLIC_API_BASE_URL && typeof window !== 'undefined')

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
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
  async getAttendance(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) {
        return provider.getAttendance(employeeId, date)
      }
    }
    return safeFetch(`/api/attendance?employeeId=${employeeId}&date=${date}`)
  },

  async checkIn(employeeId: string, location: { lat: number; lng: number }, photo?: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkIn(employeeId, location, photo)
    }
    return safeFetch('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ employeeId, location, photo })
    })
  },

  async checkOut(attendanceId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkOut(attendanceId)
    }
    return safeFetch(`/api/attendance/${attendanceId}`, {
      method: 'PATCH',
      body: JSON.stringify({ checkOut: new Date().toISOString() })
    })
  },

  async getAttendanceStats(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getAttendanceStats(employeeId)
    }
    return safeFetch(`/api/attendance/stats?employeeId=${employeeId}`)
  },

  // Time Tracking
  async getTimeEntries(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getTimeEntries(employeeId, date)
    }
    return safeFetch(`/api/time-tracking?employeeId=${employeeId}&date=${date}`)
  },

  async startTimer(employeeId: string, taskId?: string, projectName?: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.startTimer(employeeId, taskId, projectName)
    }
    return safeFetch('/api/time-tracking/start', {
      method: 'POST',
      body: JSON.stringify({ employeeId, taskId, projectName })
    })
  },

  async stopTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.stopTimer(timerId)
    }
    return safeFetch(`/api/time-tracking/${timerId}/stop`, {
      method: 'POST'
    })
  },

  async pauseTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.pauseTimer(timerId)
    }
    return safeFetch(`/api/time-tracking/${timerId}/pause`, {
      method: 'POST'
    })
  },

  // Roster
  async getRoster(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getRoster(employeeId, date)
    }
    return safeFetch(`/api/roster?employeeId=${employeeId}&date=${date}`)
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
    return safeFetch(url)
  },

  async acceptTask(taskId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.acceptTask(taskId)
    }
    return safeFetch(`/api/tasks/${taskId}/accept`, {
      method: 'POST'
    })
  },

  // Leaves
  async getLeaveBalance(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getLeaveBalance(employeeId)
    }
    return safeFetch(`/api/leaves/balance?employeeId=${employeeId}`)
  },

  async getLeaveApplications(employeeId: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getLeaveApplications(employeeId)
    }
    return safeFetch(`/api/leaves/applications?employeeId=${employeeId}`)
  },

  // Performance
  async getPerformance(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getPerformance(employeeId)
    }
    return safeFetch(`/api/performance/employee/${employeeId}`)
  },

  // Payroll
  async getPayrollPreview(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getPayrollPreview(employeeId)
    }
    return safeFetch(`/api/payroll/preview?employeeId=${employeeId}`)
  },

  async getDeductions(employeeId: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getDeductions(employeeId)
    }
    return safeFetch(`/api/payroll/deductions?employeeId=${employeeId}`)
  }
}

