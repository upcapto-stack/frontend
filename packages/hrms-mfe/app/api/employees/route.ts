import { NextRequest, NextResponse } from 'next/server'
import { USE_MOCK_API } from '@/lib/api-config'
// Note: mockEmployees import removed - no longer using in-memory storage

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = USE_MOCK_API // Use the global constant (forced to false)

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
        `${API_BASE_URL}/api/hr/employees?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch employees from backend endpoint')
          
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
            console.log('✅ Successfully fetched employees from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination,
              message: data.message || 'Employees retrieved successfully'
            })
          }

          // Handle 404 - return empty array for list endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              pagination: {
                page: parseInt(searchParams.get('page') || '1'),
                limit: parseInt(searchParams.get('limit') || '25'),
                total: 0,
                totalPages: 0
              },
              message: 'No employees found'
            })
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue // Try next endpoint
          }

          // Better error logging to distinguish between different error types
          if (response.status === 401) {
            console.warn(`🔒 Authentication required (401) for backend endpoint - Backend exists but needs auth token`)
          } else if (response.status === 403) {
            console.warn(`🚫 Forbidden (403) for backend endpoint - Token valid but insufficient permissions`)
          } else {
            console.warn(`⚠️  Backend API returned ${response.status} for backend endpoint`)
          }
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - determine error type
      const { searchParams } = new URL(request.url)
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: [],
          pagination: {
            page: parseInt(searchParams.get('page') || '1'),
            limit: parseInt(searchParams.get('limit') || '25'),
            total: 0,
            totalPages: 0
          },
          message: 'No employees found'
        })
      }

      if (response?.status === 429) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          },
          { status: 429 }
        )
      }

      if (response?.status === 500) {
        return NextResponse.json(
          {
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          },
          { status: 500 }
        )
      }

      // Network error or service unavailable
      console.error(`All backend endpoints failed for employees. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch employees from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }

    // USE_MOCK is forced to false - this code should never execute
    // If we reach here, backend failed and USE_MOCK is false, so return error
    // (This fallback code is kept for safety but should never be reached)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch employees from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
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
          console.log('Trying to create employee at backend endpoint')
          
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
            console.log('✅ Successfully created employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee created successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Backend API returned ${response.status} for backend endpoint:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - return error instead of mock data
      console.error(`All backend endpoints failed for employee creation. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to create employee in backend', 
          message: 'Backend API is unavailable. Employee was not saved. Please try again later.' 
        },
        { status: 503 }
      )
    }
  } catch (error) {
    console.error('Error creating employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create employee', message: 'An error occurred while creating employee' },
      { status: 500 }
    )
  }
}






