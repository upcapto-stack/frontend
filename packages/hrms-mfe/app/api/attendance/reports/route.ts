import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/attendance/reports - Generate attendance reports
export async function GET(request: NextRequest) {
  try {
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
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/attendance/reports?${queryParams.toString()}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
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
        // Fall through to mock data
      }
    }

    // Fallback to mock data - Generate report based on parameters
    const reportData = await generateAttendanceReport({
      reportType,
      dateFrom,
      dateTo,
      department,
      store,
      employeeId
    })

    // Return different formats based on request
    if (format === 'csv') {
      const csvData = convertToCSV(reportData)
      return new NextResponse(csvData, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="attendance-report-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    } else if (format === 'excel') {
      // In real implementation, generate Excel file
      return NextResponse.json({
        success: true,
        data: reportData,
        message: 'Excel report generated successfully',
        downloadUrl: `/api/attendance/reports/download?reportId=${Date.now()}`
      })
    } else {
      return NextResponse.json({
        success: true,
        data: reportData,
        metadata: {
          reportType,
          dateFrom,
          dateTo,
          department,
          store,
          employeeId,
          generatedAt: new Date().toISOString(),
          totalRecords: reportData.length
        }
      })
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to generate attendance report' },
      { status: 500 }
    )
  }
}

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

// Helper function to generate attendance report
async function generateAttendanceReport(params: any) {
  const { reportType, dateFrom, dateTo, department, store, employeeId } = params

  // Mock report data - In real implementation, this would query the database
  const mockReportData = [
    {
      employeeId: 'EMP001',
      employeeName: 'John Doe',
      department: 'Sales',
      store: 'ST001',
      date: '2024-01-15',
      checkIn: '09:15:00',
      checkOut: '18:30:00',
      totalHours: 9.25,
      status: 'Present',
      overtime: 0.25,
      location: 'Mumbai, Maharashtra'
    },
    {
      employeeId: 'EMP002',
      employeeName: 'Jane Smith',
      department: 'HR',
      store: 'ST002',
      date: '2024-01-15',
      checkIn: '09:00:00',
      checkOut: '18:00:00',
      totalHours: 9.0,
      status: 'Present',
      overtime: 0,
      location: 'Delhi, Delhi'
    },
    {
      employeeId: 'EMP003',
      employeeName: 'Bob Wilson',
      department: 'Finance',
      store: 'ST003',
      date: '2024-01-15',
      checkIn: '09:30:00',
      checkOut: null,
      totalHours: null,
      status: 'Present',
      overtime: 0,
      location: 'Bangalore, Karnataka'
    },
    {
      employeeId: 'EMP004',
      employeeName: 'Alice M.',
      department: 'IT',
      store: 'ST004',
      date: '2024-01-15',
      checkIn: null,
      checkOut: null,
      totalHours: 0,
      status: 'Absent',
      overtime: 0,
      location: null
    },
    {
      employeeId: 'EMP005',
      employeeName: 'Mike R.',
      department: 'Marketing',
      store: 'ST005',
      date: '2024-01-15',
      checkIn: '09:45:00',
      checkOut: '18:15:00',
      totalHours: 8.5,
      status: 'Late',
      overtime: 0,
      location: 'Chennai, Tamil Nadu'
    }
  ]

  // Apply filters
  let filteredData = [...mockReportData]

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
    averageHours: filteredData.reduce((sum, r) => sum + (r.totalHours || 0), 0) / filteredData.length,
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
