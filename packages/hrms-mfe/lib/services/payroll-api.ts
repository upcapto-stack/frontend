/**
 * Payroll API Service
 * All payroll-related API calls with environment variable configuration
 */

import { apiClient } from '@etelios/shared'
import { PAYROLL_API_URL, HR_SERVICE_URL, ATTENDANCE_SERVICE_URL } from '../api-config'
import {
  buildPayrollCycleRef,
  getPayrollCycleReconcile,
  postPayrollCycleToFinance,
} from './payroll-workflow-api'
import type { ApiResponse } from '../api-utils'
import { safeFetch } from '../api-utils'
import { getAuthHeaders } from '../api-auth'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface EmployeeSalary {
  employee_id: string
  gross_monthly: number
  basic_salary: number
  hra: number
  special_allowance: number
  total_earnings: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  monthly_ctc: number
  annual_ctc: number
  effective_date: string
  is_active: boolean
}

export interface SalaryCalculationRequest {
  employee_id: string
  gross_monthly: number
  variable_incentive?: number
  professional_tax?: number
  tds?: number
}

export interface SalaryCalculationResponse {
  basic_salary: number
  hra: number
  special_allowance: number
  total_earnings: number
  epf_employee: number
  esic_employee: number
  total_deductions: number
  net_take_home: number
  monthly_ctc: number
  annual_ctc: number
}

export interface UpdateSalaryRequest {
  gross_monthly?: number
  effective_date?: string
  reason?: string
}

export interface EmployeeMaster {
  employee_code: string
  name: string
  designation: string
  store_id: string
  joining_date: string
  category: string
  base_salary: number
  target_sales?: number
  pf_applicable: boolean
  esic_applicable: boolean
  pt_applicable: boolean
  tds_applicable: boolean
  state: string
  pan_number?: string
  leave_entitlements: {
    casual_leave: number
    sick_leave: number
    privilege_leave: number
  }
}

export interface AttendanceRecord {
  employee_code: string
  date: string
  clock_in?: string
  clock_out?: string
  break_duration?: number
  overtime_hours?: number
  status: 'Present' | 'Absent' | 'Leave' | 'Holiday'
  remarks?: string
}

export interface ProcessPayrollRequest {
  employee_code: string
  month: number
  year: number
  attendance_days: number
  overtime_hours?: number
  bonus?: number
  deductions?: any[]
  adjustments?: any[]
}

export interface PayrollRecord {
  employee_code: string
  month: number
  year: number
  base_salary: number
  adjusted_gross: number
  basic_salary: number
  hra: number
  special_allowance: number
  sales_percentage?: number
  performance_status?: string
  sales_deduction?: number
  sales_incentive?: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_employee_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  total_employer_contributions: number
  monthly_ctc: number
  annual_ctc: number
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'LOCKED'
}

export interface MonthlyPayrollRequest {
  month: number
  year: number
  include_inactive?: boolean
}

export interface MonthlyPayrollResponse {
  month: number
  year: number
  total_employees: number
  processed: number
  failed: number
  status: string
  total_gross: number
  total_net_pay: number
  total_employer_cost: number
  total_ctc: number
}

export interface PayrollSummary {
  month: number
  year: number
  total_employees: number
  total_gross: number
  total_net_pay: number
  total_employee_deductions: number
  total_employer_contributions: number
  total_ctc: number
  breakdown: {
    department?: Record<string, any>
    category?: Record<string, any>
    store?: Record<string, any>
  }
}

export interface PerformanceAnalytics {
  month: number
  year: number
  performance_distribution: {
    EXCELLENT: number
    GOOD: number
    AVERAGE: number
    BELOW_AVERAGE: number
    POOR: number
  }
  avg_achievement: number
  total_incentive: number
  total_deductions: number
  cost_analysis: {
    gross_salary: number
    employer_contributions: number
    total_ctc: number
  }
}

// ============================================================================
// Employee Salary Management APIs
// ============================================================================

/**
 * Get employee salary by ID
 */
export async function getEmployeeSalary(employeeId: string): Promise<ApiResponse<EmployeeSalary>> {
  return safeFetch<EmployeeSalary>(
    `${PAYROLL_API_URL}/salary/employee/${employeeId}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

/**
 * Calculate salary based on gross and components
 */
export async function calculateSalary(
  request: SalaryCalculationRequest
): Promise<ApiResponse<SalaryCalculationResponse>> {
  return safeFetch<SalaryCalculationResponse>(
    `${PAYROLL_API_URL}/salary/calculate`,
    {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(request)
    }
  )
}

/**
 * Update employee salary
 */
export async function updateEmployeeSalary(
  employeeId: string,
  request: UpdateSalaryRequest
): Promise<ApiResponse<EmployeeSalary>> {
  return safeFetch<EmployeeSalary>(
    `${PAYROLL_API_URL}/salary/employee/${employeeId}`,
    {
      method: 'PUT',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(request)
    }
  )
}

/**
 * Get salary history for employee
 */
export async function getSalaryHistory(
  employeeId: string,
  page: number = 1,
  limit: number = 10
): Promise<ApiResponse<{ records: EmployeeSalary[], pagination: { page: number, limit: number, total: number } }>> {
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/salary/employee/${employeeId}/history`,
      {
        params: { page, limit },
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch salary history',
      message: error.response?.data?.message || error.message || 'Failed to fetch salary history'
    }
  }
}

// ============================================================================
// Employee Master APIs
// ============================================================================

/**
 * Create employee master record
 */
export async function createEmployeeMaster(
  data: EmployeeMaster
): Promise<ApiResponse<EmployeeMaster>> {
  return safeFetch<EmployeeMaster>(
    `${PAYROLL_API_URL}/employee-master`,
    {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(data)
    }
  )
}

/**
 * Get employee master by code
 */
export async function getEmployeeMaster(employeeCode: string): Promise<ApiResponse<EmployeeMaster>> {
  return safeFetch<EmployeeMaster>(
    `${PAYROLL_API_URL}/employee-master/${employeeCode}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

// ============================================================================
// Attendance APIs
// ============================================================================

/**
 * Submit attendance record
 */
export async function submitAttendanceRecord(
  record: AttendanceRecord
): Promise<ApiResponse<AttendanceRecord>> {
  return safeFetch<AttendanceRecord>(
    `${PAYROLL_API_URL}/attendance`,
    {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(record)
    }
  )
}

/**
 * Approve attendance record
 */
export async function approveAttendance(attendanceId: string): Promise<ApiResponse<any>> {
  try {
    const response = await apiClient.put(
      `${PAYROLL_API_URL}/attendance/${attendanceId}/approve`,
      {},
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to approve attendance',
      message: error.response?.data?.message || error.message || 'Failed to approve attendance'
    }
  }
}

/**
 * Get attendance data for month
 */
export async function getAttendanceForMonth(
  month: number,
  year: number
): Promise<ApiResponse<AttendanceRecord[]>> {
  const params = new URLSearchParams({
    month: month.toString(),
    year: year.toString()
  })
  
  return safeFetch<AttendanceRecord[]>(
    `${ATTENDANCE_SERVICE_URL}?${params}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

// ============================================================================
// Monthly Payroll Processing APIs
// ============================================================================

/**
 * Process individual employee payroll
 */
export async function processIndividualPayroll(
  request: ProcessPayrollRequest
): Promise<ApiResponse<PayrollRecord>> {
  return safeFetch<PayrollRecord>(
    `${PAYROLL_API_URL}/employee/${request.employee_code}`,
    {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(request)
    }
  )
}

/**
 * Process monthly payroll for all employees
 */
export async function processMonthlyPayroll(
  request: MonthlyPayrollRequest
): Promise<ApiResponse<MonthlyPayrollResponse>> {
  return safeFetch<MonthlyPayrollResponse>(
    `${PAYROLL_API_URL}/monthly`,
    {
      method: 'POST',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify(request)
    }
  )
}

/**
 * Get employee payroll for specific month/year
 */
export async function getEmployeePayroll(
  employeeCode: string,
  month: number,
  year: number
): Promise<ApiResponse<PayrollRecord>> {
  return safeFetch<PayrollRecord>(
    `${PAYROLL_API_URL}/employee/${employeeCode}/${month}/${year}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

/**
 * Get payroll summary for month/year
 */
export async function getPayrollSummary(
  month: number,
  year: number
): Promise<ApiResponse<PayrollSummary>> {
  return safeFetch<PayrollSummary>(
    `${PAYROLL_API_URL}/summary/${month}/${year}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

/**
 * Lock monthly payroll
 */
export async function lockMonthlyPayroll(
  month: number,
  year: number
): Promise<ApiResponse<{ month: number, year: number, locked_by: string, locked_at: string }>> {
  try {
    const response = await apiClient.post(
      `${PAYROLL_API_URL}/lock/${month}/${year}`,
      {},
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to lock payroll',
      message: error.response?.data?.message || error.message || 'Failed to lock payroll'
    }
  }
}

/**
 * Submit payroll for approval
 */
export async function submitPayrollForApproval(
  employeeCode: string,
  month: number,
  year: number
): Promise<ApiResponse<PayrollRecord>> {
  return safeFetch<PayrollRecord>(
    `${PAYROLL_API_URL}/employee/${employeeCode}`,
    {
      method: 'PUT',
      headers: {
        ...getAuthHeaders()
      },
      body: JSON.stringify({
        status: 'SUBMITTED'
      })
    }
  )
}

/**
 * Approve payroll
 */
export async function approvePayroll(
  employeeCode: string,
  month: number,
  year: number
): Promise<ApiResponse<PayrollRecord>> {
  try {
    const response = await apiClient.post<PayrollRecord>(
      `${PAYROLL_API_URL}/approve`,
      {
        employee_code: employeeCode,
        month,
        year
      },
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to approve payroll',
      message: error.response?.data?.message || error.message || 'Failed to approve payroll'
    }
  }
}

// ============================================================================
// Payslip APIs
// ============================================================================

/**
 * Generate payslips
 */
export async function generatePayslips(
  request: {
    month: number
    year: number
    employee_codes?: string[]
    department?: string
    store?: string
    template?: string
    format?: 'PDF' | 'HTML' | 'EMAIL'
    options?: {
      include_logo?: boolean
      include_signature?: boolean
      include_qr_code?: boolean
      include_performance_summary?: boolean
      include_tax_statement?: boolean
      watermark?: boolean
    }
  }
): Promise<ApiResponse<{ generated: number, failed: number, payslip_ids: string[] }>> {
  try {
    const response = await apiClient.post(
      `${PAYROLL_API_URL}/generate-payslips`,
      request,
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to generate payslips',
      message: error.response?.data?.message || error.message || 'Failed to generate payslips'
    }
  }
}

/**
 * Get payslip by ID
 */
export async function getPayslip(payslipId: string): Promise<ApiResponse<any>> {
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/payslip/${payslipId}`,
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch payslip',
      message: error.response?.data?.message || error.message || 'Failed to fetch payslip'
    }
  }
}

/**
 * Send payslip via email
 */
export async function sendPayslip(
  payslipId: string,
  request: {
    send_to: {
      employee_email?: boolean
      manager_email?: boolean
      hr_email?: boolean
    }
    email_subject?: string
    email_template?: string
    message?: string
  }
): Promise<ApiResponse<any>> {
  try {
    const response = await apiClient.post(
      `${PAYROLL_API_URL}/send-payslip/${payslipId}`,
      request,
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to send payslip',
      message: error.response?.data?.message || error.message || 'Failed to send payslip'
    }
  }
}

/**
 * Download payslip
 */
export async function downloadPayslip(payslipId: string): Promise<Blob> {
  const response = await fetch(`${PAYROLL_API_URL}/payslip/${payslipId}/download`, {
    method: 'GET',
    headers: getAuthHeaders(),
    credentials: 'include',
  })
  
  if (!response.ok) {
    throw new Error('Failed to download payslip')
  }
  
  return response.blob()
}

// ============================================================================
// Reports & Analytics APIs
// ============================================================================

/**
 * Get performance analytics
 */
export async function getPerformanceAnalytics(
  month: number,
  year: number
): Promise<ApiResponse<PerformanceAnalytics>> {
  return safeFetch<PerformanceAnalytics>(
    `${PAYROLL_API_URL}/analytics/${month}/${year}`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

/**
 * Get salary register report
 */
export async function getSalaryRegisterReport(
  month: number,
  year: number,
  filters?: {
    department?: string
    category?: string
    store?: string
    status?: string
  }
): Promise<ApiResponse<any>> {
  const params = new URLSearchParams({
    month: month.toString(),
    year: year.toString(),
    ...Object.fromEntries(
      Object.entries(filters || {}).filter(([_, v]) => v !== undefined && v !== 'All')
    )
  })
  
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/reports/salary-register`,
      {
        params: Object.fromEntries(params),
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch salary register report',
      message: error.response?.data?.message || error.message || 'Failed to fetch salary register report'
    }
  }
}

/**
 * Get deductions register report
 */
export async function getDeductionsRegisterReport(
  month: number,
  year: number,
  filters?: {
    department?: string
    category?: string
    store?: string
  }
): Promise<ApiResponse<any>> {
  const params = new URLSearchParams({
    month: month.toString(),
    year: year.toString(),
    ...Object.fromEntries(
      Object.entries(filters || {}).filter(([_, v]) => v !== undefined && v !== 'All')
    )
  })
  
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/reports/deductions`,
      {
        params: Object.fromEntries(params),
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch deductions report',
      message: error.response?.data?.message || error.message || 'Failed to fetch deductions report'
    }
  }
}

/**
 * Get compliance report
 */
export async function getComplianceReport(
  month: number,
  year: number
): Promise<ApiResponse<any>> {
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/reports/compliance`,
      {
        params: { month, year },
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch compliance report',
      message: error.response?.data?.message || error.message || 'Failed to fetch compliance report'
    }
  }
}

// ============================================================================
// Dashboard & Activity APIs
// ============================================================================

/**
 * Get payroll dashboard stats
 */
export async function getPayrollStats(): Promise<ApiResponse<{
  total_employees: number
  processed_this_month: number
  pending_approvals: number
  locked_payrolls: number
  total_gross: number
  total_net_pay: number
  employer_cost: number
  total_ctc: number
}>> {
  try {
    const response = await apiClient.get(
      `${PAYROLL_API_URL}/stats`,
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch payroll stats',
      message: error.response?.data?.message || error.message || 'Failed to fetch payroll stats'
    }
  }
}

/**
 * Get recent payroll activity
 */
export async function getRecentActivity(): Promise<ApiResponse<any[]>> {
  try {
    const response = await apiClient.get<any[]>(
      `${PAYROLL_API_URL}/activity`,
      {
        headers: {
          ...getAuthHeaders()
        }
      }
    )
    return { success: true, data: response.data, error: null, message: null }
  } catch (error: any) {
    return {
      success: false,
      data: null,
      error: error.response?.data?.error || error.message || 'Failed to fetch recent activity',
      message: error.response?.data?.message || error.message || 'Failed to fetch recent activity'
    }
  }
}

/**
 * Get pending tasks
 */
export async function getPendingTasks(): Promise<ApiResponse<any[]>> {
  return safeFetch<any[]>(
    `${PAYROLL_API_URL}/pending-tasks`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders()
      }
    }
  )
}

// ============================================================================
// Financial Integration APIs
// ============================================================================

/**
 * Push processed payroll to finance via workflow (BFF: POST /api/payroll-workflow/cycle/:cycleRef/post), then reconcile.
 * Prefer this over direct `/api/financial/payroll/posting` for month-end alignment.
 */
export async function createJournalEntry(
  payrollData: PayrollSummary,
  finance?: { store_id: string; payment_method?: string }
): Promise<ApiResponse<any>> {
  const cycleRef = buildPayrollCycleRef(payrollData.month, payrollData.year)
  const storeId =
    finance?.store_id?.trim() ||
    (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_PAYROLL_FINANCE_STORE_ID?.trim() : '') ||
    ''
  if (!storeId) {
    return {
      success: false,
      data: null,
      error: 'store_id required',
      message:
        'Set NEXT_PUBLIC_PAYROLL_FINANCE_STORE_ID or pass finance.store_id for payroll→finance push.',
    }
  }
  const post = await postPayrollCycleToFinance(cycleRef, {
    store_id: storeId,
    payment_method: finance?.payment_method ?? 'BANK_TRANSFER',
  })
  if (!post.success) return post
  const rec = await getPayrollCycleReconcile(cycleRef)
  return {
    success: post.success && rec.success,
    data: { cycleRef, post: post.data, reconcile: rec.data },
    error: rec.success ? null : rec.error ?? 'Reconcile failed',
    message: rec.message ?? post.message,
  }
}






