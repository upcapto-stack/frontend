import { NextRequest, NextResponse } from 'next/server'

// Mock database - In real implementation, this would be connected to actual database
const attendanceStats = {
  totalEmployees: 1250,
  presentToday: 1180,
  absentToday: 45,
  lateArrivals: 25,
  onLeave: 30,
  pendingApprovals: 12,
  overtime: 15,
  earlyDeparture: 8,
  averageWorkingHours: 8.5
}

const departmentBreakdown = [
  { name: 'Sales', employees: 450, percentage: 36.0, attendance: 95.2 },
  { name: 'HR', employees: 50, percentage: 4.0, attendance: 98.0 },
  { name: 'IT', employees: 200, percentage: 16.0, attendance: 92.5 },
  { name: 'Finance', employees: 150, percentage: 12.0, attendance: 96.8 },
  { name: 'Marketing', employees: 100, percentage: 8.0, attendance: 94.0 },
  { name: 'Operations', employees: 300, percentage: 24.0, attendance: 93.5 }
]

const storeBreakdown = [
  { name: 'Store A', employees: 300, percentage: 24.0, attendance: 96.0 },
  { name: 'Store B', employees: 250, percentage: 20.0, attendance: 94.5 },
  { name: 'Store C', employees: 200, percentage: 16.0, attendance: 93.0 },
  { name: 'Store D', employees: 150, percentage: 12.0, attendance: 95.5 },
  { name: 'Store E', employees: 100, percentage: 8.0, attendance: 92.0 },
  { name: 'Store F', employees: 100, percentage: 8.0, attendance: 94.0 },
  { name: 'Store G', employees: 100, percentage: 8.0, attendance: 96.5 },
  { name: 'Store H', employees: 50, percentage: 4.0, attendance: 98.0 }
]

// GET /api/attendance/stats - Get attendance statistics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const department = searchParams.get('department')
    const store = searchParams.get('store')

    // In real implementation, calculate stats based on filters
    const filteredStats = { ...attendanceStats }
    let filteredDepartmentBreakdown = [...departmentBreakdown]
    let filteredStoreBreakdown = [...storeBreakdown]

    // Apply filters if provided
    if (department && department !== 'All Departments') {
      filteredDepartmentBreakdown = departmentBreakdown.filter(dept => dept.name === department)
    }
    if (store && store !== 'All Stores') {
      filteredStoreBreakdown = storeBreakdown.filter(storeItem => storeItem.name === store)
    }

    return NextResponse.json({
      success: true,
      data: {
        overall: filteredStats,
        departmentBreakdown: filteredDepartmentBreakdown,
        storeBreakdown: filteredStoreBreakdown,
        trends: {
          daily: [
            { date: '2024-01-15', present: 1180, absent: 45, late: 25 },
            { date: '2024-01-14', present: 1175, absent: 50, late: 30 },
            { date: '2024-01-13', present: 1185, absent: 40, late: 20 },
            { date: '2024-01-12', present: 1170, absent: 55, late: 35 },
            { date: '2024-01-11', present: 1188, absent: 37, late: 22 }
          ],
          weekly: [
            { week: 'Week 1', present: 8250, absent: 350, late: 200 },
            { week: 'Week 2', present: 8300, absent: 300, late: 180 },
            { week: 'Week 3', present: 8200, absent: 400, late: 220 },
            { week: 'Week 4', present: 8350, absent: 250, late: 160 }
          ],
          monthly: [
            { month: 'Jan 2024', present: 33000, absent: 1300, late: 760 },
            { month: 'Dec 2023', present: 32500, absent: 1500, late: 800 },
            { month: 'Nov 2023', present: 32800, absent: 1200, late: 720 }
          ]
        }
      }
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance statistics' },
      { status: 500 }
    )
  }
}
