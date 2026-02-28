import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions, handleApiError, validateTenantHeader } from '@/lib/api-route-helpers'

// API Configuration - Helper function called at runtime (not module level)

/**
 * POST /api/hr/employees - Create new employee
 * Proxies to backend API
 */
export async function POST(request: NextRequest) {
  // SECURITY: Validate tenant header
  const validationError = validateTenantHeader(request, { 
    requireTenant: true, 
    allowSuperAdminWithoutTenant: false 
  })
  if (validationError) return validationError
  
  // Declare variables outside try block so they're accessible in catch block
  let HR_API_URL: string
  let backendUrl: string
  
  try {
    const body = await request.json()
    
    // Get HR API URL at runtime (environment variables available at runtime)
    HR_API_URL = getHrApiUrl()
    backendUrl = `${HR_API_URL}/employees`
    
    // Get and normalize auth header
    const authHeader = getAuthHeader(request)
    
    if (!authHeader) {
      console.warn('[API Proxy] No Authorization header found in request')
      // Don't fail - let backend decide if auth is required
    }
    
    console.log(`[API Proxy] POST ${backendUrl}`, {
      hasAuth: !!authHeader,
      authPreview: authHeader ? `${authHeader.substring(0, 20)}...` : 'none'
    })
    
    // Forward request to backend with standardized options (includes auth header and credentials)
    const response = await fetch(backendUrl, {
      method: 'POST',
      ...createFetchOptions(request),
      body: JSON.stringify(body),
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    // Log errors in detail for debugging (400, 500, etc.)
    if (!response.ok) {
      console.error(`[API Proxy] Backend error (${response.status}):`, {
        status: response.status,
        error: data.error || data.message,
        message: data.message,
        validationErrors: data.errors || data.validationErrors || data.details,
        stack: data.stack, // Backend might send stack trace
        requestBodyPreview: {
          employeeId: body.employeeId,
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          department: body.department,
          jobTitle: body.jobTitle,
          doj: body.doj || body.joining_date,
          hasPassword: !!body.password,
          hasRoleName: !!body.roleName
        },
        fullBackendResponse: data, // Log full response for 500 errors
        fullRequestBody: body // Log full request body for 500 errors to debug
      })
    }
    
    return NextResponse.json({
      success: response.ok,
      data: data.data || data,
      message: data.message,
      error: response.ok ? undefined : (data.error || data.message || 'An internal server error occurred'),
      // Include validation errors if available
      ...(data.errors && { errors: data.errors }),
      ...(data.validationErrors && { validationErrors: data.validationErrors }),
      ...(data.details && { details: data.details }),
      // Include stack trace for 500 errors if available
      ...(response.status === 500 && data.stack && { stack: data.stack })
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Detailed Error creating employee:', {
      name: error.name,
      message: error.message,
      code: error.code, // SSL errors: 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', etc.
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack?.substring(0, 500),
      HR_API_URL: HR_API_URL,
      backendUrl: backendUrl,
      env: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
        NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
      }
    })
    
    // Check for SSL certificate errors
    if (error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || 
        error.code === 'CERT_HAS_EXPIRED' ||
        error.code === 'SELF_SIGNED_CERT_IN_CHAIN' ||
        error.code === 'DEPTH_ZERO_SELF_SIGNED_CERT' ||
        error.message?.includes('certificate') ||
        error.message?.includes('SSL') ||
        error.message?.includes('TLS')) {
      return NextResponse.json({
        success: false,
        error: 'SSL Certificate Error',
        message: `Backend SSL certificate validation failed (${error.code || error.message}). Set NODE_TLS_REJECT_UNAUTHORIZED=0 in .env.local and restart server.`,
        code: error.code,
        hint: 'Add NODE_TLS_REJECT_UNAUTHORIZED=0 to packages/hrms-mfe/.env.local'
      }, { status: 503 })
    }
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.',
        code: error.code,
        hint: 'Check NEXT_PUBLIC_API_BASE_URL and backend connectivity'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to create employee',
      message: error.message || 'An internal server error occurred',
      code: error.code,
      name: error.name
    }, { status: 500 })
  }
}

/**
 * GET /api/hr/employees - Get employees list
 * Proxies to backend API
 */
export async function GET(request: NextRequest) {
  // SECURITY: Validate tenant header
  const validationError = validateTenantHeader(request, { 
    requireTenant: true, 
    allowSuperAdminWithoutTenant: false 
  })
  if (validationError) return validationError
  
  // Declare variables outside try block so they're accessible in catch block
  let HR_API_URL: string
  let url: string
  
  try {
    const { searchParams } = new URL(request.url)
    const queryString = searchParams.toString()
    
    // Get HR API URL at runtime (environment variables available at runtime)
    HR_API_URL = getHrApiUrl()
    
    // Forward request to backend with standardized options
    url = queryString ? `${HR_API_URL}/employees?${queryString}` : `${HR_API_URL}/employees`
    
    console.log(`[API Proxy] GET ${url}`, {
      hasAuth: !!getAuthHeader(request)
    })
    
    const response = await fetch(url, {
      method: 'GET',
      ...createFetchOptions(request),
    })

    // Handle 401 Unauthorized before parsing (backend might return HTML)
    if (response.status === 401) {
      console.warn(`[API Proxy] 401 Unauthorized - Auth token may be missing or invalid`)
      return NextResponse.json({
        success: false,
        error: 'Authentication required',
        message: 'Please login to access this resource. Your session may have expired.',
        data: null
      }, { status: 401 })
    }
    
    // Handle 503 Service Unavailable
    if (response.status === 503) {
      console.warn(`[API Proxy] 503 Service Unavailable - Backend is down`)
      return NextResponse.json({
        success: false,
        error: 'Backend service unavailable',
        message: 'The backend service is currently unavailable. Please try again later.',
        data: null
      }, { status: 503 })
    }
    
    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    // Extract pagination from backend response if available
    const pagination = data.pagination || (data.data && data.data.pagination) || null
    
    return NextResponse.json({
      success: response.ok,
      data: data.data || data,
      pagination: pagination, // Include pagination in response
      message: data.message,
      error: response.ok ? undefined : (data.error || data.message || 'An internal server error occurred')
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Detailed Error fetching employees:', {
      name: error.name,
      message: error.message,
      code: error.code, // SSL errors: 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', etc.
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack?.substring(0, 500),
      HR_API_URL: HR_API_URL,
      url: url,
      env: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
        NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
      }
    })
    
    // Use standardized error handling
    const { status, response: errorResponse } = handleApiError(error)
    
    return NextResponse.json({
      ...errorResponse,
      error: errorResponse.error || 'Failed to fetch employees',
      message: errorResponse.message || error.message || 'Unknown error',
    }, { status })
  }
}

