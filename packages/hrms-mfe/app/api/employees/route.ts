import { NextRequest, NextResponse } from 'next/server'
import { mockEmployees } from '@/lib/mock-employees'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// mockEmployees is imported from @/lib/mock-employees and shared across all routes

// GET /api/employees - Get employees list with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const department = searchParams.get('department') || ''
    const status = searchParams.get('status') || ''
    const store = searchParams.get('store') || ''
    const role = searchParams.get('role') || ''
    const manager = searchParams.get('manager') || ''

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (search) queryParams.set('search', search)
    if (department) queryParams.set('department', department)
    if (status) queryParams.set('status', status)
    if (store) queryParams.set('store', store)
    if (role) queryParams.set('role', role)
    if (manager) queryParams.set('manager', manager)

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Backend uses /api/hr/employees (not /api/hr/employees)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees?${queryParams.toString()}`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees?${queryParams.toString()}`, // Fallback: HRMS_API_URL already includes /hr
        `${API_BASE_URL}${apiPrefix}/hr/employees?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch employees from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Forward authorization header if present
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            // Forward cookies if needed
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized for faster failure detection)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched employees from:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination,
              message: data.message || 'Employees retrieved successfully'
            })
          } else {
            // Better error logging to distinguish between different error types
            if (response.status === 401) {
              console.warn(`🔒 Authentication required (401) for ${backendUrl} - Backend exists but needs auth token`)
            } else if (response.status === 403) {
              console.warn(`🚫 Forbidden (403) for ${backendUrl} - Token valid but insufficient permissions`)
            } else if (response.status === 404) {
              console.warn(`❌ Not Found (404) for ${backendUrl} - Endpoint may not be implemented in backend yet`)
            } else if (response.status === 503) {
              console.warn(`⚠️  Service Unavailable (503) for ${backendUrl} - Backend service is down`)
            } else {
              console.warn(`⚠️  Backend API returned ${response.status} for ${backendUrl}`)
            }
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for employees, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data if backend is unavailable or USE_MOCK is true
    let filteredData = [...mockEmployees]

    // Apply filters
    if (search) {
      filteredData = filteredData.filter(emp => 
        emp.fullName.toLowerCase().includes(search.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())
      )
    }
    if (department && department !== 'All Departments') {
      filteredData = filteredData.filter(emp => emp.department === department)
    }
    if (status && status !== 'all' && status !== 'All') {
      filteredData = filteredData.filter(emp => emp.status === status)
    }
    if (store && store !== 'All Stores') {
      filteredData = filteredData.filter(emp => 
        emp.workLocation?.storeName === store || 
        emp.workLocation?.storeId === store
      )
    }
    if (role && role !== 'All Roles') {
      filteredData = filteredData.filter(emp => 
        emp.roleFamily === role || 
        emp.designation === role
      )
    }
    if (manager && manager !== 'All Managers') {
      filteredData = filteredData.filter(emp => 
        emp.reportingManager === manager
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)

    // Calculate pagination metadata
    const totalRecords = filteredData.length
    const totalPages = Math.ceil(totalRecords / limit)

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
      message: 'Employees retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching employees:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch employees', message: 'An error occurred while fetching employees' },
      { status: 500 }
    )
  }
}

// POST /api/employees - Create new employee
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.fullName || !body.email || !body.department) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: fullName, email, department' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees`, // Fallback
        `${API_BASE_URL}/api/hr/employees`,
        `${API_BASE_URL}/api/hr/employees`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create employee at:', backendUrl)
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout for POST (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created employee at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee created successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Backend API returned ${response.status} for ${backendUrl}:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create employee at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for employee creation, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    const newEmployee = {
      id: (mockEmployees.length + 1).toString(),
      employeeId: `EMP${String(mockEmployees.length + 1).padStart(3, '0')}`,
      code: `E${String(mockEmployees.length + 1).padStart(3, '0')}`,
      ...body,
      status: body.status || 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In real implementation, save to database
    mockEmployees.push(newEmployee)

    return NextResponse.json({
      success: true,
      data: newEmployee,
      message: 'Employee created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create employee', message: 'An error occurred while creating employee' },
      { status: 500 }
    )
  }
}






