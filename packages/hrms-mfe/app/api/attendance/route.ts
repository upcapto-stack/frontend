import { NextRequest, NextResponse } from 'next/server'

// Mock database - In real implementation, this would be connected to actual database
const attendanceData = [
  {
    id: '1',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Sales',
    store: 'ST001',
    date: '2024-01-15',
    checkIn: '09:15:00',
    checkOut: '18:30:00',
    totalHours: 9.25,
    status: 'Present',
    location: 'Mumbai, Maharashtra',
    overtime: 0.25,
    breakStart: '13:00:00',
    breakEnd: '14:00:00',
    totalBreakTime: 1.0,
    hrComments: '',
    approved: true,
    createdAt: '2024-01-15T09:15:00Z',
    updatedAt: '2024-01-15T18:30:00Z'
  },
  {
    id: '2',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    department: 'HR',
    store: 'ST002',
    date: '2024-01-15',
    checkIn: '09:00:00',
    checkOut: '18:00:00',
    totalHours: 9.0,
    status: 'Present',
    location: 'Delhi, Delhi',
    overtime: 0,
    breakStart: '13:00:00',
    breakEnd: '14:00:00',
    totalBreakTime: 1.0,
    hrComments: '',
    approved: true,
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-15T18:00:00Z'
  },
  {
    id: '3',
    employeeId: 'EMP003',
    employeeName: 'Bob Wilson',
    department: 'Finance',
    store: 'ST003',
    date: '2024-01-15',
    checkIn: '09:30:00',
    checkOut: null,
    totalHours: null,
    status: 'Present',
    location: 'Bangalore, Karnataka',
    overtime: 0,
    breakStart: null,
    breakEnd: null,
    totalBreakTime: 0,
    hrComments: '',
    approved: false,
    createdAt: '2024-01-15T09:30:00Z',
    updatedAt: '2024-01-15T09:30:00Z'
  },
  {
    id: '4',
    employeeId: 'EMP004',
    employeeName: 'Alice M.',
    department: 'IT',
    store: 'ST004',
    date: '2024-01-15',
    checkIn: null,
    checkOut: null,
    totalHours: 0,
    status: 'Absent',
    location: null,
    overtime: 0,
    breakStart: null,
    breakEnd: null,
    totalBreakTime: 0,
    hrComments: 'No show',
    approved: false,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '5',
    employeeId: 'EMP005',
    employeeName: 'Mike R.',
    department: 'Marketing',
    store: 'ST005',
    date: '2024-01-15',
    checkIn: '09:45:00',
    checkOut: '18:15:00',
    totalHours: 8.5,
    status: 'Late',
    location: 'Chennai, Tamil Nadu',
    overtime: 0,
    breakStart: '13:00:00',
    breakEnd: '14:00:00',
    totalBreakTime: 1.0,
    hrComments: 'Late arrival',
    approved: false,
    createdAt: '2024-01-15T09:45:00Z',
    updatedAt: '2024-01-15T18:15:00Z'
  }
]

// GET /api/attendance - Get attendance records with filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    const department = searchParams.get('department')
    const store = searchParams.get('store')
    const employeeId = searchParams.get('employeeId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const search = searchParams.get('search')

    let filteredData = [...attendanceData]

    // Apply filters
    if (status && status !== 'All') {
      filteredData = filteredData.filter(record => record.status === status)
    }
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
    if (search) {
      filteredData = filteredData.filter(record => 
        record.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        record.store.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)

    // Calculate statistics
    const totalRecords = filteredData.length
    const totalPages = Math.ceil(totalRecords / limit)
    
    const stats = {
      totalEmployees: 1250,
      presentToday: filteredData.filter(r => r.status === 'Present').length,
      absentToday: filteredData.filter(r => r.status === 'Absent').length,
      lateArrivals: filteredData.filter(r => r.status === 'Late').length,
      onLeave: filteredData.filter(r => r.status === 'On Leave').length,
      pendingApprovals: filteredData.filter(r => !r.approved).length,
      overtime: filteredData.filter(r => r.overtime > 0).length,
      earlyDeparture: filteredData.filter(r => r.status === 'Early Departure').length
    }

    return NextResponse.json({
      success: true,
      data: paginatedData,
      pagination: {
        page,
        limit,
        totalRecords,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      stats
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance records' },
      { status: 500 }
    )
  }
}

// POST /api/attendance - Create new attendance record
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      employeeId,
      employeeName,
      department,
      store,
      date,
      checkIn,
      checkOut,
      status,
      location,
      overtime,
      breakStart,
      breakEnd,
      totalBreakTime,
      hrComments
    } = body

    // Validate required fields
    if (!employeeId || !employeeName || !date) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Calculate total hours if both check-in and check-out are provided
    let totalHours = 0
    if (checkIn && checkOut) {
      const checkInTime = new Date(`${date}T${checkIn}`)
      const checkOutTime = new Date(`${date}T${checkOut}`)
      const diffMs = checkOutTime.getTime() - checkInTime.getTime()
      totalHours = diffMs / (1000 * 60 * 60) // Convert to hours
      
      // Subtract break time
      if (totalBreakTime) {
        totalHours -= totalBreakTime
      }
    }

    const newRecord = {
      id: (attendanceData.length + 1).toString(),
      employeeId,
      employeeName,
      department,
      store,
      date,
      checkIn,
      checkOut,
      totalHours: totalHours > 0 ? totalHours : null,
      status,
      location,
      overtime: overtime || 0,
      breakStart,
      breakEnd,
      totalBreakTime: totalBreakTime || 0,
      hrComments: hrComments || '',
      approved: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In real implementation, save to database
    attendanceData.push(newRecord)

    return NextResponse.json({
      success: true,
      data: newRecord,
      message: 'Attendance record created successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create attendance record' },
      { status: 500 }
    )
  }
}
