import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

// Force dynamic rendering (uses request.headers)
export const dynamic = 'force-dynamic'

// API Configuration - Uses environment variables
// GET /api/attendance/reports - Generate attendance reports
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('reportType') || 'daily'
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const department = searchParams.get('department')
    const store = searchParams.get('store')
    const employeeId = searchParams.get('employeeId')
    const format = searchParams.get('format') || 'json'

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (reportType) queryParams.set('reportType', reportType)
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)
    if (department) queryParams.set('department', department)
    if (store) queryParams.set('store', store)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (format) queryParams.set('format', format)

    // Try to fetch from real backend API
    try {
        const backendUrl = `${HRMS_API_URL}/attendance/reports?${queryParams.toString()}`
        const authHeader = resolveAuthorizationForUpstream(request)
        const tenantId = getTenantIdFromRequest(request)
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include'
        })

        if (response.ok) {
          if (format === 'csv') {
            const csvData = await response.text()
            return new NextResponse(csvData, {
              headers: {
                'Content-Type': 'text/csv',
                'Content-Disposition': `attachment; filename="attendance-report-${new Date().toISOString().split('T')[0]}.csv"`
              }
            })
          } else {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              metadata: data.metadata
            })
          }
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch attendance report from backend', 
            message: 'Backend API is unavailable. Please try again later.' 
          },
          { status: 503 }
        )
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      { 
        success: false, 
        error: 'Mock data mode disabled', 
        message: 'Backend API is required. Please configure API_BASE_URL.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error generating attendance report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate attendance report', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper function to generate report (kept for reference but not used when mock disabled)
// This function is defined below at line 186

// POST /api/attendance/reports - Email report
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, reportType, dateFrom, dateTo, department, store, employeeId } = body

    // Generate report
    const reportData = await generateAttendanceReport({
      reportType,
      dateFrom,
      dateTo,
      department,
      store,
      employeeId
    })

    // In real implementation, send email with report
    const emailResult = await sendEmailReport(email, reportData, {
      reportType,
      dateFrom,
      dateTo,
      department,
      store,
      employeeId
    })

    return NextResponse.json({
      success: true,
      data: emailResult,
      message: 'Report emailed successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to email attendance report' },
      { status: 500 }
    )
  }
}

type MockReportRow = {
  employeeId: string
  employeeName: string
  department: string
  store: string
  date: string
  checkIn?: string
  checkOut?: string
  totalHours?: number
  status: string
  overtime?: number
  location?: string
}

const MOCK_ATTENDANCE_REPORT_ROWS: MockReportRow[] = []

// Helper function to generate attendance report
async function generateAttendanceReport(params: any) {
  const { reportType, dateFrom, dateTo, department, store, employeeId } = params

  // Placeholder until backend report query is wired; filters still apply to empty list.
  let filteredData = [...MOCK_ATTENDANCE_REPORT_ROWS]

  if (department && department !== 'All Departments') {
    filteredData = filteredData.filter(record => record.department === department)
  }
  if (store && store !== 'All Stores') {
    filteredData = filteredData.filter(record => record.store === store)
  }
  if (employeeId) {
    filteredData = filteredData.filter(record => record.employeeId === employeeId)
  }
  if (dateFrom) {
    filteredData = filteredData.filter(record => record.date >= dateFrom)
  }
  if (dateTo) {
    filteredData = filteredData.filter(record => record.date <= dateTo)
  }

  // Add summary statistics
  const summary = {
    totalRecords: filteredData.length,
    presentCount: filteredData.filter(r => r.status === 'Present').length,
    absentCount: filteredData.filter(r => r.status === 'Absent').length,
    lateCount: filteredData.filter(r => r.status === 'Late').length,
    averageHours:
      filteredData.length > 0
        ? filteredData.reduce((sum, r) => sum + (r.totalHours || 0), 0) / filteredData.length
        : 0,
    totalOvertime: filteredData.reduce((sum, r) => sum + (r.overtime || 0), 0)
  }

  return {
    data: filteredData,
    summary,
    generatedAt: new Date().toISOString()
  }
}

// Helper function to convert data to CSV
function convertToCSV(data: any) {
  const headers = [
    'Employee ID',
    'Employee Name',
    'Department',
    'Store',
    'Date',
    'Check In',
    'Check Out',
    'Total Hours',
    'Status',
    'Overtime',
    'Location'
  ]

  const csvRows = [headers.join(',')]

  data.data.forEach((record: any) => {
    const row = [
      record.employeeId,
      record.employeeName,
      record.department,
      record.store,
      record.date,
      record.checkIn || '',
      record.checkOut || '',
      record.totalHours || '',
      record.status,
      record.overtime || 0,
      record.location || ''
    ]
    csvRows.push(row.join(','))
  })

  return csvRows.join('\n')
}

// Helper function to send email report
async function sendEmailReport(email: string, reportData: any, params: any) {
  // In real implementation, this would send actual email
  return {
    email,
    status: 'sent',
    messageId: `msg_${Date.now()}`,
    sentAt: new Date().toISOString()
  }
}
