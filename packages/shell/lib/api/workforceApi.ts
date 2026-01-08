/**
 * Workforce API Wrapper
 * Typed API client for workforce-related endpoints
 * Uses mock provider if NEXT_PUBLIC_WORKFORCE_MOCK=true
 * 
 * Backend Contracts: See api-contract-workforce.json
 */

'use client'

import { apiClient } from '@etelios/shared'

// Enable mock by default for local development if API_BASE_URL is not set
const USE_MOCK = process.env.NEXT_PUBLIC_WORKFORCE_MOCK === 'true' || 
                 (!process.env.NEXT_PUBLIC_API_BASE_URL && typeof window !== 'undefined')

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Helper to convert apiClient response to ApiResponse format
async function apiRequest<T>(method: 'GET' | 'POST' | 'PATCH', url: string, data?: any): Promise<ApiResponse<T>> {
  try {
    let response: any
    if (method === 'GET') {
      response = await apiClient.get(url)
    } else if (method === 'POST') {
      response = await apiClient.post(url, data)
    } else if (method === 'PATCH') {
      response = await apiClient.patch(url, data)
    }
    
    // Convert Axios response to ApiResponse format
    return {
      success: true,
      data: response.data || response,
      message: response.data?.message
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Request failed',
      message: error.response?.data?.message || error.message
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
  async getAttendance(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) {
        return provider.getAttendance(employeeId, date)
      }
    }
    return apiRequest('GET', `/api/attendance?employeeId=${employeeId}&date=${date}`)
  },

  async checkIn(employeeId: string, location: { lat: number; lng: number }, photo?: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkIn(employeeId, location, photo)
    }
    return apiRequest('POST', '/api/attendance', { employeeId, location, photo })
  },

  async checkOut(attendanceId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.checkOut(attendanceId)
    }
    return apiRequest('PATCH', `/api/attendance/${attendanceId}`, { checkOut: new Date().toISOString() })
  },

  async getAttendanceStats(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getAttendanceStats(employeeId)
    }
    return apiRequest('GET', `/api/attendance/stats?employeeId=${employeeId}`)
  },

  // Time Tracking
  async getTimeEntries(employeeId: string, date: string): Promise<ApiResponse<any[]>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getTimeEntries(employeeId, date)
    }
    return apiRequest('GET', `/api/time-tracking?employeeId=${employeeId}&date=${date}`)
  },

  async startTimer(employeeId: string, taskId?: string, projectName?: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.startTimer(employeeId, taskId, projectName)
    }
    return apiRequest('POST', '/api/time-tracking/start', { employeeId, taskId, projectName })
  },

  async stopTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.stopTimer(timerId)
    }
    return apiRequest('POST', `/api/time-tracking/${timerId}/stop`)
  },

  async pauseTimer(timerId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.pauseTimer(timerId)
    }
    return apiRequest('POST', `/api/time-tracking/${timerId}/pause`)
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

  // Performance
  async getPerformance(employeeId: string): Promise<ApiResponse<any>> {
    if (USE_MOCK) {
      const provider = await initMockProvider()
      if (provider) return provider.getPerformance(employeeId)
    }
    return apiRequest('GET', `/api/performance/employee/${employeeId}`)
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
  }
}

