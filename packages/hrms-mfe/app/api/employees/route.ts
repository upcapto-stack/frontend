import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { USE_MOCK_API } from '@/lib/api-config'
import { getHrApiUrl, getBackendApiUrl, getApiBaseUrl } from '@/lib/api-config-helper'

// Note: mockEmployees import removed - no longer using in-memory storage

// API Configuration - Uses environment variables ONLY (no hardcoded URLs)
const USE_MOCK = USE_MOCK_API // Use the global constant (forced to false)

// mockEmployees is imported from @/lib/mock-employees and shared across all routes

// GET /api/employees - Legacy endpoint (for backward compatibility)
// Internally calls /api/hr/employees backend endpoint
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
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

    // Try to fetch from real backend API
    // Use HR API URL (already includes /api/hr)
      const backendUrl = `${HRMS_API_URL}/employees?${queryParams.toString()}`
      
      console.log('🔄 Fetching employees from backend:', backendUrl)

      try {
        const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
        
        // Note: Native fetch in Next.js doesn't support agent option
        // SSL certificate handling is done via NODE_TLS_REJECT_UNAUTHORIZED env var
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {})
          },
          credentials: 'include',
          signal: AbortSignal.timeout(30000) // 30 second timeout (increased for slow connections)
        })

        // Handle non-JSON responses
        let data: any
        const contentType = response.headers.get('content-type')
        
        if (contentType?.includes('application/json')) {
          data = await response.json()
        } else {
          const text = await response.text()
          console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
          return NextResponse.json({
            success: false,
            error: 'Backend returned invalid response',
            message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
          }, { status: response.status || 500 })
        }

        if (response.ok) {
          console.log('✅ Successfully fetched employees from backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            pagination: data.pagination,
            message: data.message || 'Employees retrieved successfully'
          })
        }

        // Handle specific error statuses
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: parseInt(searchParams.get('page') || '1'),
              limit: parseInt(searchParams.get('limit') || '10'),
              total: 0,
              totalPages: 0
            },
            message: 'No employees found'
          })
        }

        if (response.status === 401) {
          console.warn('🔒 Authentication required (401)')
          return NextResponse.json({
            success: false,
            error: 'Authentication required',
            message: 'Please login to access this resource'
          }, { status: 401 })
        }

        if (response.status === 403) {
          console.warn('🚫 Forbidden (403)')
          return NextResponse.json({
            success: false,
            error: 'Forbidden',
            message: 'You do not have permission to access this resource'
          }, { status: 403 })
        }

        if (response.status === 429) {
          return NextResponse.json({
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          }, { status: 429 })
        }

        // Other errors
        console.error(`❌ Backend returned ${response.status}:`, data)
        return NextResponse.json({
          success: false,
          error: data.error || 'Failed to fetch employees',
          message: data.message || `Backend returned ${response.status}`
        }, { status: response.status })
      } catch (error: any) {
        console.error('❌ Error fetching employees from backend:', error)
        
        // Check if it's the helper function error
        if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
          return NextResponse.json({
            success: false,
            error: 'API configuration error',
            message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
          }, { status: 500 })
        }
        
        return NextResponse.json({
          success: false,
          error: 'Failed to fetch employees from backend',
          message: error.message || 'Backend API is unavailable. Please try again later.'
        }, { status: 503 })
      }

    // Backend API unavailable, return error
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

// POST /api/employees - Legacy endpoint (for backward compatibility)
// Internally calls /api/hr/employees backend endpoint
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const body = await request.json()

    // Validate required fields
    if (!body.fullName || !body.email || !body.department) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: fullName, email, department' },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const backendUrl = `${HRMS_API_URL}/employees`
      
      console.log('🔄 Creating employee at backend:', backendUrl)
      
      try {
        const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {})
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        // Handle non-JSON responses
        let data: any
        const contentType = response.headers.get('content-type')
        
        if (contentType?.includes('application/json')) {
          data = await response.json()
        } else {
          const text = await response.text()
          console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
          return NextResponse.json({
            success: false,
            error: 'Backend returned invalid response',
            message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
          }, { status: response.status || 500 })
        }

        if (response.ok) {
          console.log('✅ Successfully created employee at backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Employee created successfully'
          })
        }

        // Handle errors
        console.error(`❌ Backend returned ${response.status}:`, data)
        return NextResponse.json({
          success: false,
          error: data.error || 'Failed to create employee',
          message: data.message || `Backend returned ${response.status}`
        }, { status: response.status })
      } catch (error: any) {
        console.error('❌ Error creating employee at backend:', error)
        
        // Check if it's the helper function error
        if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
          return NextResponse.json({
            success: false,
            error: 'API configuration error',
            message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
          }, { status: 500 })
        }
        
        return NextResponse.json({
          success: false,
          error: 'Failed to create employee in backend',
          message: error.message || 'Backend API is unavailable. Please try again later.'
        }, { status: 503 })
      }
  } catch (error) {
    console.error('Error creating employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create employee', message: 'An error occurred while creating employee' },
      { status: 500 }
    )
  }
}






