/**
 * Payroll dashboard reads (same-origin `PAYROLL_API_URL` paths as `@/lib/services/payroll-api`).
 * Centralized for TanStack Query; contracts unchanged.
 */
import { apiClient } from '@etelios/shared'
import { PAYROLL_API_URL } from '@/config'
import { getAuthHeaders } from '@/lib/api-auth'
import type { ApiResponse } from '@/utils'
import { safeFetch } from '@/utils'

export type PayrollDashboardStatsPayload = {
  total_employees: number
  processed_this_month: number
  pending_approvals: number
  locked_payrolls: number
  total_gross: number
  total_net_pay: number
  employer_cost: number
  total_ctc: number
}

export async function fetchPayrollDashboardStats(): Promise<ApiResponse<PayrollDashboardStatsPayload>> {
  try {
    const response = await apiClient.get(`${PAYROLL_API_URL}/stats`, {
      headers: { ...getAuthHeaders() },
    })
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: unknown) {
    const err = error as { response?: { data?: { error?: string; message?: string } }; message?: string }
    return {
      success: false,
      data: null,
      error: err.response?.data?.error || err.message || 'Failed to fetch payroll stats',
      message: err.response?.data?.message || err.message || 'Failed to fetch payroll stats',
    }
  }
}

export async function fetchPayrollRecentActivity(): Promise<ApiResponse<any[]>> {
  try {
    const response = await apiClient.get<any[]>(`${PAYROLL_API_URL}/activity`, {
      headers: { ...getAuthHeaders() },
    })
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: unknown) {
    const err = error as { response?: { data?: { error?: string; message?: string } }; message?: string }
    return {
      success: false,
      data: null,
      error: err.response?.data?.error || err.message || 'Failed to fetch recent activity',
      message: err.response?.data?.message || err.message || 'Failed to fetch recent activity',
    }
  }
}

export async function fetchPayrollPendingTasks(): Promise<ApiResponse<any[]>> {
  return safeFetch<any[]>(`${PAYROLL_API_URL}/pending-tasks`, {
    method: 'GET',
    headers: { ...getAuthHeaders() },
  })
}
