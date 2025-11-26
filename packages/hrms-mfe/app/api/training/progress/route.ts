import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/hr/training/progress - Get training progress
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const employeeId = searchParams.get('employeeId') || ''
    const programId = searchParams.get('programId') || ''
    const status = searchParams.get('status') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (employeeId) params.append('employeeId', employeeId)
    if (programId) params.append('programId', programId)
    if (status) params.append('status', status)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/training/progress?${params.toString()}`,
      `${BACKEND_API_URL}/hr/training/progress?${params.toString()}`,
      `${API_BASE_URL}/api/hr/training/progress?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch training progress from:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched training progress from:', backendUrl)
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Training progress retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to fetch from ${backendUrl}:`, error)
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for training progress. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch training progress from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching training progress:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch training progress',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
    const allProgress = [
      {
        id: 'TP-001',
        employeeId: 'EMP-001',
        employeeName: 'John Doe',
        programId: 'TR-001',
        programName: 'Sales Excellence',
        status: 'In Progress',
        progress: 75,
        score: 85,
        dueDate: '2024-02-15',
        lastActivity: '2024-01-20',
        timeSpent: '6 hours',
        completionDate: null
      },
      {
        id: 'TP-002',
        employeeId: 'EMP-002',
        employeeName: 'Jane Smith',
        programId: 'TR-002',
        programName: 'Customer Service',
        status: 'In Progress',
        progress: 60,
        score: 78,
        dueDate: '2024-02-20',
        lastActivity: '2024-01-18',
        timeSpent: '4 hours',
        completionDate: null
      },
      {
        id: 'TP-003',
        employeeId: 'EMP-003',
        employeeName: 'Bob Wilson',
        programId: 'TR-003',
        programName: 'Leadership Skills',
        status: 'Completed',
        progress: 100,
        score: 92,
        dueDate: '2024-01-30',
        lastActivity: '2024-01-30',
        timeSpent: '12 hours',
        completionDate: '2024-01-30'
      },
      {
        id: 'TP-004',
        employeeId: 'EMP-004',
        employeeName: 'Alice M.',
        programId: 'TR-004',
        programName: 'Safety Training',
        status: 'In Progress',
        progress: 40,
        score: 65,
        dueDate: '2024-03-01',
        lastActivity: '2024-01-15',
        timeSpent: '2 hours',
        completionDate: null
      },
      {
        id: 'TP-005',
        employeeId: 'EMP-005',
        employeeName: 'Mike R.',
        programId: 'TR-005',
        programName: 'Technical Skills',
        status: 'In Progress',
        progress: 80,
        score: 88,
        dueDate: '2024-02-25',
        lastActivity: '2024-01-22',
        timeSpent: '8 hours',
        completionDate: null
      }
    ]

    // Filter progress records
    let filteredProgress = allProgress

    if (program && program !== 'All Programs') {
      filteredProgress = filteredProgress.filter(record => record.programName === program)
    }

    if (employee && employee !== 'All Employees') {
      filteredProgress = filteredProgress.filter(record => record.employeeName === employee)
    }

    if (status && status !== 'All') {
      filteredProgress = filteredProgress.filter(record => record.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProgress = filteredProgress.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords: filteredProgress.length,
      totalPages: Math.ceil(filteredProgress.length / limit),
      hasNext: endIndex < filteredProgress.length,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedProgress,
      pagination,
      message: 'Training progress retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training progress:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training progress' },
      { status: 500 }
    )
  }
}
