import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock database - Fallback when backend is unavailable
const leaveRequests = [
  {
    id: 'LR-001',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Sales',
    store: 'Store A - Mumbai',
    manager: 'Jane Smith',
    leaveType: 'Sick Leave',
    fromDate: '2024-01-15',
    toDate: '2024-01-17',
    totalDays: 3,
    reason: 'High fever and cold',
    supportingDocuments: ['medical_certificate.pdf'],
    status: 'Pending',
    submittedAt: '2024-01-14T10:30:00Z',
    hrComments: '',
    approvedBy: null,
    approvedAt: null
  },
  {
    id: 'LR-002',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    department: 'HR',
    store: 'Store B - Delhi',
    manager: 'Bob Wilson',
    leaveType: 'Annual Leave',
    fromDate: '2024-01-20',
    toDate: '2024-01-25',
    totalDays: 6,
    reason: 'Family vacation',
    supportingDocuments: [],
    status: 'Pending',
    submittedAt: '2024-01-19T14:20:00Z',
    hrComments: '',
    approvedBy: null,
    approvedAt: null
  },
  {
    id: 'LR-003',
    employeeId: 'EMP003',
    employeeName: 'Bob Wilson',
    department: 'Finance',
    store: 'Store C - Bangalore',
    manager: 'Alice M.',
    leaveType: 'Personal Leave',
    fromDate: '2024-01-18',
    toDate: '2024-01-18',
    totalDays: 1,
    reason: 'Personal work',
    supportingDocuments: [],
    status: 'Pending',
    submittedAt: '2024-01-17T16:45:00Z',
    hrComments: '',
    approvedBy: null,
    approvedAt: null
  },
  {
    id: 'LR-004',
    employeeId: 'EMP004',
    employeeName: 'Alice M.',
    department: 'IT',
    store: 'Store D - Chennai',
    manager: 'Mike R.',
    leaveType: 'Maternity Leave',
    fromDate: '2024-02-01',
    toDate: '2024-05-01',
    totalDays: 90,
    reason: 'Maternity leave',
    supportingDocuments: ['maternity_certificate.pdf'],
    status: 'Pending',
    submittedAt: '2024-01-30T09:15:00Z',
    hrComments: '',
    approvedBy: null,
    approvedAt: null
  },
  {
    id: 'LR-005',
    employeeId: 'EMP005',
    employeeName: 'Mike R.',
    department: 'Marketing',
    store: 'Store E - Kolkata',
    manager: 'John Doe',
    leaveType: 'Emergency Leave',
    fromDate: '2024-01-16',
    toDate: '2024-01-16',
    totalDays: 1,
    reason: 'Family emergency',
    supportingDocuments: [],
    status: 'Pending',
    submittedAt: '2024-01-15T20:30:00Z',
    hrComments: '',
    approvedBy: null,
    approvedAt: null
  }
]

const leaveBalances = {
  'EMP001': {
    annualLeave: { total: 15, used: 3, available: 12 },
    sickLeave: { total: 10, used: 2, available: 8 },
    personalLeave: { total: 5, used: 0, available: 5 },
    maternityLeave: { total: 90, used: 0, available: 90 },
    emergencyLeave: { total: 3, used: 0, available: 3 }
  },
  'EMP002': {
    annualLeave: { total: 15, used: 5, available: 10 },
    sickLeave: { total: 10, used: 1, available: 9 },
    personalLeave: { total: 5, used: 2, available: 3 },
    maternityLeave: { total: 90, used: 0, available: 90 },
    emergencyLeave: { total: 3, used: 1, available: 2 }
  },
  'EMP003': {
    annualLeave: { total: 15, used: 8, available: 7 },
    sickLeave: { total: 10, used: 3, available: 7 },
    personalLeave: { total: 5, used: 1, available: 4 },
    maternityLeave: { total: 90, used: 0, available: 90 },
    emergencyLeave: { total: 3, used: 0, available: 3 }
  },
  'EMP004': {
    annualLeave: { total: 15, used: 2, available: 13 },
    sickLeave: { total: 10, used: 0, available: 10 },
    personalLeave: { total: 5, used: 0, available: 5 },
    maternityLeave: { total: 90, used: 0, available: 90 },
    emergencyLeave: { total: 3, used: 0, available: 3 }
  },
  'EMP005': {
    annualLeave: { total: 15, used: 10, available: 5 },
    sickLeave: { total: 10, used: 4, available: 6 },
    personalLeave: { total: 5, used: 3, available: 2 },
    maternityLeave: { total: 90, used: 0, available: 90 },
    emergencyLeave: { total: 3, used: 2, available: 1 }
  }
}

// GET /api/attendance/leave - Get leave requests
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const leaveType = searchParams.get('leaveType')
    const employeeId = searchParams.get('employeeId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (status) queryParams.set('status', status)
    if (leaveType) queryParams.set('leaveType', leaveType)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)

    // Try to fetch from real backend API
    if (!USE_MOCK) {
      try {
        // Backend uses /api/hr/leave/requests (not /api/hr/leaves)
        const backendUrl = `${BACKEND_API_URL}/hr/leave/requests?${queryParams.toString()}`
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
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            pagination: data.pagination
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock data
    let filteredRequests = [...leaveRequests]

    // Apply filters
    if (status && status !== 'All') {
      filteredRequests = filteredRequests.filter(request => request.status === status)
    }
    if (leaveType && leaveType !== 'All') {
      filteredRequests = filteredRequests.filter(request => request.leaveType === leaveType)
    }
    if (employeeId) {
      filteredRequests = filteredRequests.filter(request => request.employeeId === employeeId)
    }
    if (dateFrom) {
      filteredRequests = filteredRequests.filter(request => request.fromDate >= dateFrom)
    }
    if (dateTo) {
      filteredRequests = filteredRequests.filter(request => request.toDate <= dateTo)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedRequests = filteredRequests.slice(startIndex, endIndex)

    const totalRecords = filteredRequests.length
    const totalPages = Math.ceil(totalRecords / limit)

    return NextResponse.json({
      success: true,
      data: paginatedRequests,
      pagination: {
        page,
        limit,
        totalRecords,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leave requests' },
      { status: 500 }
    )
  }
}

// POST /api/attendance/leave - Create leave request
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      employeeId,
      employeeName,
      department,
      store,
      manager,
      leaveType,
      fromDate,
      toDate,
      reason,
      supportingDocuments
    } = body

    // Validate required fields
    if (!employeeId || !leaveType || !fromDate || !toDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Backend uses /api/hr/leave/requests (not /api/hr/leaves)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/leave/requests`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/leaves`, // Fallback
        `${API_BASE_URL}/api/hr/leaves`,
        `${API_BASE_URL}/api/hr/leaves`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create leave request at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created leave request at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Leave request submitted successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create leave request at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for leave creation, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Calculate total days
    const from = new Date(fromDate)
    const to = new Date(toDate)
    const totalDays = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1

    // Check leave balance
    const balance = leaveBalances[employeeId as keyof typeof leaveBalances]
    if (!balance) {
      return NextResponse.json(
        { success: false, error: 'Employee not found' },
        { status: 404 }
      )
    }

    // Check if employee has enough leave balance
    const leaveTypeKey = leaveType.toLowerCase().replace(' ', '') + 'Leave' as keyof typeof balance
    if (balance[leaveTypeKey] && balance[leaveTypeKey].available < totalDays) {
      return NextResponse.json(
        { success: false, error: 'Insufficient leave balance' },
        { status: 400 }
      )
    }

    const newRequest = {
      id: `LR-${String(leaveRequests.length + 1).padStart(3, '0')}`,
      employeeId,
      employeeName,
      department,
      store,
      manager,
      leaveType,
      fromDate,
      toDate,
      totalDays,
      reason,
      supportingDocuments: supportingDocuments || [],
      status: 'Pending',
      submittedAt: new Date().toISOString(),
      hrComments: '',
      approvedBy: null,
      approvedAt: null
    }

    // In real implementation, save to database
    leaveRequests.push(newRequest)

    return NextResponse.json({
      success: true,
      data: newRequest,
      message: 'Leave request submitted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create leave request' },
      { status: 500 }
    )
  }
}
