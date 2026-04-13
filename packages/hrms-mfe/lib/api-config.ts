/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ''
  )
}

/**
 * Construct service URL from base URL
 * All services use the same base URL: NEXT_PUBLIC_API_BASE_URL
 * Format: {BASE_URL}/api/{service}
 */
const constructServiceUrl = (servicePath: string): string => {
  const base = getBaseUrl()
  if (!base) {
    return ''
  }
  
  // If base already includes /api, use it directly
  if (base.includes('/api')) {
    // If servicePath already starts with /api, remove /api from base
    if (servicePath.startsWith('/api')) {
      const cleanBase = base.replace(/\/api\/?$/, '')
      return `${cleanBase}${servicePath}`
    }
    // If servicePath doesn't start with /api, append to base
    return `${base}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
  }
  
  // If base doesn't have /api, add it
  return `${base}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
}

export const API_BASE_URL = getBaseUrl()
// All service URLs are constructed from the same base URL
export const HRMS_API_URL = constructServiceUrl('/api/hr')
// Optimized timeout configurations
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000', 10) // 10 seconds default (reduced from 30s)
export const API_TIMEOUT_GET = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT_GET || '8000', 10) // 8 seconds for GET requests
export const API_TIMEOUT_POST = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT_POST || '15000', 10) // 15 seconds for POST requests
export const API_TIMEOUT_HEALTH = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT_HEALTH || '3000', 10) // 3 seconds for health checks
// Force real-time data - no mock data fallbacks
export const USE_MOCK_API = false // Always use real backend APIs

// All service URLs constructed from base URL
export const PAYROLL_API_URL = constructServiceUrl('/api/payroll')
export const HR_SERVICE_URL = constructServiceUrl('/api/hr')
export const ATTENDANCE_SERVICE_URL = constructServiceUrl('/api/attendance')
export const FINANCIAL_SERVICE_URL = constructServiceUrl('/api/financial')

/**
 * API Endpoints for HRMS Module
 */
export const HRMS_ENDPOINTS = {
  // Employees
  employees: `${HRMS_API_URL}/employees`,
  employee: (id: string) => `${HRMS_API_URL}/employees/${id}`,
  employeeProfile: (id: string) => `${HRMS_API_URL}/employees/${id}/profile`,
  orgChart: `${HRMS_API_URL}/employees/org-chart`,
  orgChartHierarchy: `${HRMS_API_URL}/employees/hierarchy`,
  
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
  
  // Payroll (using dedicated payroll service)
  payroll: `${PAYROLL_API_URL}`,
  payrollStats: `${PAYROLL_API_URL}/stats`,
  payrollEmployees: `${PAYROLL_API_URL}/salary`,
  payrollPayslips: `${PAYROLL_API_URL}/payslips`,
  payrollProcess: `${PAYROLL_API_URL}/process`,
  payrollAnalytics: `${PAYROLL_API_URL}/analytics`,
  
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
  
  // Time Tracking
  timeTracking: `${HRMS_API_URL}/time-tracking`,
  timeTrackingEntry: (id: string) => `${HRMS_API_URL}/time-tracking/${id}`,
  timeTrackingStart: `${HRMS_API_URL}/time-tracking/start`,
  timeTrackingStop: (id: string) => `${HRMS_API_URL}/time-tracking/${id}/stop`,
  timeTrackingPause: (id: string) => `${HRMS_API_URL}/time-tracking/${id}/pause`,
  timeTrackingResume: (id: string) => `${HRMS_API_URL}/time-tracking/${id}/resume`,
  timeTrackingStats: `${HRMS_API_URL}/time-tracking/stats`,
  timeTrackingReports: `${HRMS_API_URL}/time-tracking/reports`,
  
  // Health Check
  health: `${API_BASE_URL}/health`,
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

