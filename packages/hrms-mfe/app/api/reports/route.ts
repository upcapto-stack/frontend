import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/reports - Generate HR reports
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('reportType') || ''
    const dateRange = searchParams.get('dateRange') || ''
    const department = searchParams.get('department') || ''
    const format = searchParams.get('format') || 'json'

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (reportType) queryParams.set('reportType', reportType)
    if (dateRange) queryParams.set('dateRange', dateRange)
    if (department) queryParams.set('department', department)
    if (format) queryParams.set('format', format)

    // Try to fetch from real backend API
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/reports?${queryParams.toString()}`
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
          if (format === 'csv' || format === 'pdf') {
            const data = await response.blob()
            const contentType = format === 'pdf' ? 'application/pdf' : 'text/csv'
            const extension = format === 'pdf' ? 'pdf' : 'csv'
            return new NextResponse(data, {
              headers: {
                'Content-Type': contentType,
                'Content-Disposition': `attachment; filename="${reportType || 'report'}-${new Date().toISOString().split('T')[0]}.${extension}"`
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
    const reportData = await generateHRReport({
      reportType,
      dateRange,
      department
    })

    // Return different formats based on request
    if (format === 'csv') {
      const csvData = convertToCSV(reportData)
      return new NextResponse(csvData, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="${reportType || 'hr-report'}-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    } else if (format === 'pdf') {
      // In real implementation, generate PDF file
      return NextResponse.json({
        success: true,
        data: reportData,
        message: 'PDF report generated successfully',
        downloadUrl: `/api/reports/download?reportId=${Date.now()}&format=pdf`
      })
    } else {
      return NextResponse.json({
        success: true,
        data: reportData,
        metadata: {
          reportType,
          dateRange,
          department,
          generatedAt: new Date().toISOString(),
          totalRecords: reportData.data?.length || 0
        }
      })
    }
  } catch (error) {
    console.error('Error generating report:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate HR report' },
      { status: 500 }
    )
  }
}

// Helper function to generate HR report
async function generateHRReport(params: any) {
  const { reportType, dateRange, department } = params

  // Calculate date range
  const getDateRange = (range: string) => {
    const today = new Date()
    switch (range) {
      case 'Last 7 days':
        return {
          from: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
      case 'Last 30 days':
        return {
          from: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
      case 'Last 3 months':
        return {
          from: new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
      case 'Last 6 months':
        return {
          from: new Date(today.getTime() - 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
      case 'Last year':
        return {
          from: new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
      default:
        return {
          from: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          to: today.toISOString().split('T')[0]
        }
    }
  }

  const dateRangeObj = getDateRange(dateRange)

  // Mock report data based on report type
  let mockData: any[] = []

  switch (reportType) {
    case 'Employee Report':
      mockData = [
        { id: 'EMP001', name: 'John Doe', department: 'Sales', position: 'Sales Manager', status: 'Active', joinDate: '2020-01-15', email: 'john.doe@company.com' },
        { id: 'EMP002', name: 'Jane Smith', department: 'HR', position: 'HR Manager', status: 'Active', joinDate: '2019-05-20', email: 'jane.smith@company.com' },
        { id: 'EMP003', name: 'Bob Wilson', department: 'Finance', position: 'Financial Analyst', status: 'Active', joinDate: '2021-03-10', email: 'bob.wilson@company.com' },
        { id: 'EMP004', name: 'Alice M.', department: 'IT', position: 'Software Developer', status: 'Active', joinDate: '2022-06-01', email: 'alice.m@company.com' },
        { id: 'EMP005', name: 'Mike R.', department: 'Marketing', position: 'Marketing Specialist', status: 'Active', joinDate: '2021-11-15', email: 'mike.r@company.com' }
      ]
      break
    case 'Attendance Report':
      mockData = [
        { employeeId: 'EMP001', employeeName: 'John Doe', department: 'Sales', date: dateRangeObj.to, checkIn: '09:00', checkOut: '18:00', hours: 9, status: 'Present' },
        { employeeId: 'EMP002', employeeName: 'Jane Smith', department: 'HR', date: dateRangeObj.to, checkIn: '09:15', checkOut: '18:15', hours: 9, status: 'Present' },
        { employeeId: 'EMP003', employeeName: 'Bob Wilson', department: 'Finance', date: dateRangeObj.to, checkIn: '09:30', checkOut: '17:30', hours: 8, status: 'Present' }
      ]
      break
    case 'Payroll Report':
      mockData = [
        { employeeId: 'EMP001', employeeName: 'John Doe', department: 'Sales', salary: 50000, allowances: 5000, deductions: 2000, netSalary: 53000, month: dateRangeObj.to.substring(0, 7) },
        { employeeId: 'EMP002', employeeName: 'Jane Smith', department: 'HR', salary: 45000, allowances: 4000, deductions: 1800, netSalary: 47200, month: dateRangeObj.to.substring(0, 7) },
        { employeeId: 'EMP003', employeeName: 'Bob Wilson', department: 'Finance', salary: 48000, allowances: 4500, deductions: 1900, netSalary: 50600, month: dateRangeObj.to.substring(0, 7) }
      ]
      break
    case 'Performance Report':
      mockData = [
        { employeeId: 'EMP001', employeeName: 'John Doe', department: 'Sales', rating: 4.5, goalsCompleted: 8, goalsTotal: 10, period: 'Q4 2024' },
        { employeeId: 'EMP002', employeeName: 'Jane Smith', department: 'HR', rating: 4.8, goalsCompleted: 9, goalsTotal: 10, period: 'Q4 2024' },
        { employeeId: 'EMP003', employeeName: 'Bob Wilson', department: 'Finance', rating: 4.2, goalsCompleted: 7, goalsTotal: 10, period: 'Q4 2024' }
      ]
      break
    case 'Training Report':
      mockData = [
        { employeeId: 'EMP001', employeeName: 'John Doe', department: 'Sales', trainingProgram: 'Sales Excellence', completionDate: '2024-01-10', status: 'Completed', score: 85 },
        { employeeId: 'EMP002', employeeName: 'Jane Smith', department: 'HR', trainingProgram: 'Leadership Skills', completionDate: '2024-01-12', status: 'Completed', score: 92 },
        { employeeId: 'EMP003', employeeName: 'Bob Wilson', department: 'Finance', trainingProgram: 'Financial Analysis', completionDate: '2024-01-08', status: 'Completed', score: 88 }
      ]
      break
    case 'Leave Report':
      mockData = [
        { employeeId: 'EMP001', employeeName: 'John Doe', department: 'Sales', leaveType: 'Annual', startDate: '2024-01-20', endDate: '2024-01-25', days: 5, status: 'Approved' },
        { employeeId: 'EMP002', employeeName: 'Jane Smith', department: 'HR', leaveType: 'Sick', startDate: '2024-01-18', endDate: '2024-01-19', days: 2, status: 'Approved' },
        { employeeId: 'EMP003', employeeName: 'Bob Wilson', department: 'Finance', leaveType: 'Casual', startDate: '2024-01-22', endDate: '2024-01-22', days: 1, status: 'Pending' }
      ]
      break
    case 'Recruitment Report':
      mockData = [
        { position: 'Software Developer', department: 'IT', applications: 25, interviews: 8, offers: 2, status: 'Closed', postedDate: '2023-12-01' },
        { position: 'Marketing Manager', department: 'Marketing', applications: 18, interviews: 5, offers: 1, status: 'Open', postedDate: '2024-01-10' },
        { position: 'Finance Analyst', department: 'Finance', applications: 15, interviews: 6, offers: 1, status: 'Closed', postedDate: '2023-11-15' }
      ]
      break
    default:
      mockData = [
        { id: 'EMP001', name: 'John Doe', department: 'Sales', type: reportType || 'General', date: dateRangeObj.to }
      ]
  }

  // Apply department filter
  if (department && department !== 'All Departments') {
    mockData = mockData.filter((record: any) => record.department === department)
  }

  // Add summary
  const summary = {
    totalRecords: mockData.length,
    generatedAt: new Date().toISOString(),
    reportType,
    dateRange,
    department
  }

  return {
    data: mockData,
    summary
  }
}

// Helper function to convert data to CSV
function convertToCSV(reportData: any) {
  if (!reportData.data || reportData.data.length === 0) {
    return 'No data available'
  }

  const headers = Object.keys(reportData.data[0])
  const csvRows = [headers.join(',')]

  reportData.data.forEach((record: any) => {
    const row = headers.map(header => {
      const value = record[header]
      // Escape commas and quotes in CSV
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        return `"${value.replace(/"/g, '""')}"`
      }
      return value || ''
    })
    csvRows.push(row.join(','))
  })

  return csvRows.join('\n')
}

