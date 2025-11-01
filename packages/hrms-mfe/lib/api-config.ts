/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'
export const HRMS_API_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10)
export const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

/**
 * API Endpoints for HRMS Module
 */
export const HRMS_ENDPOINTS = {
  // Employees
  employees: `${HRMS_API_URL}/employees`,
  employee: (id: string) => `${HRMS_API_URL}/employees/${id}`,
  employeeProfile: (id: string) => `${HRMS_API_URL}/employees/${id}/profile`,
  
  // Attendance
  attendance: `${HRMS_API_URL}/attendance`,
  attendanceRecord: (id: string) => `${HRMS_API_URL}/attendance/${id}`,
  attendanceCheckIn: `${HRMS_API_URL}/attendance/check-in`,
  attendanceCheckOut: `${HRMS_API_URL}/attendance/check-out`,
  attendanceToday: `${HRMS_API_URL}/attendance/today`,
  attendanceStats: `${HRMS_API_URL}/attendance/stats`,
  attendanceReports: `${HRMS_API_URL}/attendance/reports`,
  attendanceAnalytics: `${HRMS_API_URL}/attendance/analytics`,
  
  // Leave Management
  leaves: `${HRMS_API_URL}/leaves`,
  leaveRequest: (id: string) => `${HRMS_API_URL}/leaves/${id}`,
  leaveApprove: (id: string) => `${HRMS_API_URL}/leaves/${id}/approve`,
  leaveReject: (id: string) => `${HRMS_API_URL}/leaves/${id}/reject`,
  
  // Payroll
  payroll: `${HRMS_API_URL}/payroll`,
  payrollStats: `${HRMS_API_URL}/payroll/stats`,
  payrollEmployees: `${HRMS_API_URL}/payroll/employees`,
  payrollPayslips: `${HRMS_API_URL}/payroll/payslips`,
  payrollProcess: `${HRMS_API_URL}/payroll/process`,
  payrollAnalytics: `${HRMS_API_URL}/payroll/analytics`,
  
  // Benefits
  benefits: `${HRMS_API_URL}/benefits`,
  benefitsStats: `${HRMS_API_URL}/benefits/stats`,
  benefitsEnrollment: `${HRMS_API_URL}/benefits/enrollment`,
  benefitsAnalytics: `${HRMS_API_URL}/benefits/analytics`,
  
  // Training
  training: `${HRMS_API_URL}/training`,
  trainingPrograms: `${HRMS_API_URL}/training/programs`,
  trainingStats: `${HRMS_API_URL}/training/stats`,
  trainingProgress: `${HRMS_API_URL}/training/progress`,
  trainingReports: `${HRMS_API_URL}/training/reports`,
  
  // Performance
  performance: `${HRMS_API_URL}/performance`,
  performanceReviews: `${HRMS_API_URL}/performance/reviews`,
  performanceAnalytics: `${HRMS_API_URL}/performance/analytics`,
  
  // Recruitment
  recruitment: `${HRMS_API_URL}/recruitment`,
  recruitmentJobs: `${HRMS_API_URL}/recruitment/jobs`,
  recruitmentCandidates: `${HRMS_API_URL}/recruitment/candidates`,
  recruitmentApplications: `${HRMS_API_URL}/recruitment/applications`,
  
  // Health Check
  health: `${API_BASE_URL}/api/health`,
}

/**
 * Helper to build full API URL
 */
export function getApiUrl(endpoint: string): string {
  // If endpoint already includes http, return as is
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
    return endpoint
  }
  // Otherwise, prepend base URL if needed
  if (endpoint.startsWith('/')) {
    return `${API_BASE_URL}${endpoint}`
  }
  return `${API_BASE_URL}/${endpoint}`
}

