import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock database - Fallback when backend is unavailable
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

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (status) queryParams.set('status', status)
    if (department) queryParams.set('department', department)
    if (store) queryParams.set('store', store)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)
    if (search) queryParams.set('search', search)

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Backend uses /api/attendance (attendance service, not /api/hr/attendance)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/attendance?${queryParams.toString()}`, // Primary: Attendance service endpoint
        `${BACKEND_API_URL}/hr/attendance?${queryParams.toString()}`, // Fallback: HR service
        `${API_BASE_URL}${apiPrefix}/attendance?${queryParams.toString()}`,
        `${API_BASE_URL}${apiPrefix}/hr/attendance?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch attendance from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            
            // Check if response is Gateway info instead of actual data
            if (data.service === 'Etelios API Gateway - All Microservices' || 
                data.message === 'Welcome to Etelios HRMS & ERP API Gateway') {
              console.warn(`⚠️  Gateway info received instead of data from ${backendUrl} - Backend proxy not forwarding correctly`)
              continue
            }
            
            // Check if we have actual data
            if (data.data || Array.isArray(data) || (data.attendance || data.records || data.items)) {
              console.log('✅ Successfully fetched attendance from:', backendUrl)
              return NextResponse.json({
                success: true,
                data: data.data || data,
                pagination: data.pagination,
                stats: data.stats
              })
            } else {
              console.warn(`⚠️  Response OK but no data structure from ${backendUrl} - might be Gateway info`)
              continue
            }
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for attendance, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data if backend is unavailable or USE_MOCK is true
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

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Backend uses /api/attendance (attendance service, not /api/hr/attendance)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/attendance`, // Primary: Attendance service endpoint
        `${BACKEND_API_URL}/hr/attendance`, // Fallback: HR service
        `${API_BASE_URL}${apiPrefix}/attendance`,
        `${API_BASE_URL}${apiPrefix}/hr/attendance`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create attendance at:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created attendance at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Attendance record created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create attendance at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for attendance creation, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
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
      message: 'Attendance record created successfully (mock)'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create attendance record' },
      { status: 500 }
    )
  }
}
