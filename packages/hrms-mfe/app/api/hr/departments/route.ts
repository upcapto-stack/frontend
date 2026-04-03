import { NextRequest, NextResponse } from 'next/server'
import { getHrApiUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions, handleApiError } from '@/lib/api-route-helpers'

/**
 * GET /api/hr/departments - Get departments list
 * Proxies to backend API
 */
export async function GET(request: NextRequest) {
  try {
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    
    // Extract query parameters for pagination
    const { searchParams } = new URL(request.url)
    const page = searchParams.get('page') || '1'
    const limit = searchParams.get('limit') || '200' // Default to 200 to get all departments
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    
    // Build query parameters for backend
    const params = new URLSearchParams()
    if (page) params.append('page', page)
    if (limit) params.append('limit', limit)
    if (search) params.append('search', search)
    if (status) params.append('status', status)
    
    const queryString = params.toString()
    const backendUrl = `${HR_API_URL}/departments${queryString ? `?${queryString}` : ''}`
    
    console.log('🔄 Fetching departments from backend:', backendUrl)
    console.log('📊 Pagination params:', { page, limit, search, status })
    console.log('🔑 Auth header present:', !!getAuthHeader(request))
    console.log('🌐 HR_API_URL:', HR_API_URL)
    console.log('🌐 NEXT_PUBLIC_API_BASE_URL:', process.env.NEXT_PUBLIC_API_BASE_URL)
    
    // Forward request to backend with standardized options
    let response: Response
    try {
      response = await fetch(backendUrl, {
        method: 'GET',
        ...createFetchOptions(request),
      })
    } catch (fetchError: any) {
      // Network error (connection refused, DNS error, SSL error, etc.)
      console.error('❌ Network error connecting to backend:', fetchError.message)
      console.error('   Error name:', fetchError.name)
      console.error('   Error code:', (fetchError as any).code)
      console.error('   Backend URL:', backendUrl)
      
      // Check for specific error types
      const errorMessage = fetchError.message || String(fetchError)
      if (errorMessage.includes('certificate') || errorMessage.includes('SSL') || errorMessage.includes('TLS')) {
        return NextResponse.json({
          success: false,
          error: 'SSL Certificate Error',
          message: 'Backend SSL certificate is invalid or self-signed. Please check backend configuration.',
          _debug: {
            backendUrl,
            error: fetchError.message,
            suggestion: 'Backend may need a valid SSL certificate or the frontend needs to accept self-signed certificates'
          }
        }, { status: 502 })
      }
      
      if (errorMessage.includes('ECONNREFUSED') || errorMessage.includes('connection refused')) {
        return NextResponse.json({
          success: false,
          error: 'Connection Refused',
          message: 'Backend server is not reachable. Please check if the backend is running.',
          _debug: {
            backendUrl,
            error: fetchError.message,
            suggestion: 'Verify backend is running and accessible at the configured URL'
          }
        }, { status: 502 })
      }
      
      if (errorMessage.includes('getaddrinfo') || errorMessage.includes('ENOTFOUND') || errorMessage.includes('DNS')) {
        return NextResponse.json({
          success: false,
          error: 'DNS Resolution Failed',
          message: 'Could not resolve backend hostname. Please check NEXT_PUBLIC_API_BASE_URL configuration.',
          _debug: {
            backendUrl,
            error: fetchError.message,
            configuredUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
            suggestion: 'Verify NEXT_PUBLIC_API_BASE_URL is correct in .env.local'
          }
        }, { status: 502 })
      }
      
      // Generic network error
      return NextResponse.json({
        success: false,
        error: 'Network Error',
        message: `Unable to connect to backend: ${fetchError.message}`,
        _debug: {
          backendUrl,
          error: fetchError.message,
          errorName: fetchError.name,
          errorCode: (fetchError as any).code
        }
      }, { status: 502 })
    }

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
      const departmentsData = data.data || data
      const departmentsArray = Array.isArray(departmentsData) ? departmentsData : []
      
      // Extract pagination from backend response if available
      const pagination = data.pagination || null
      
      console.log('✅ [API /api/hr/departments] Successfully fetched departments from backend')
      console.log('📊 [API] Backend URL:', backendUrl)
      console.log('📊 [API] Response status:', response.status)
      console.log('📊 [API] Departments count:', departmentsArray.length)
      if (pagination) {
        console.log('📊 [API] Pagination:', JSON.stringify(pagination, null, 2))
        console.log('📊 [API] Total departments (from pagination):', pagination.totalRecords || pagination.total || departmentsArray.length)
      }
      console.log('📊 [API] Department IDs:', departmentsArray.map((d: any) => d.id || d._id || 'No ID').slice(0, 10))
      console.log('📊 [API] Department names:', departmentsArray.map((d: any) => d.name || d.code || 'Unknown').slice(0, 10))
      
      if (departmentsArray.length > 0) {
        console.log('🔍 [API] First department sample from backend:', JSON.stringify(departmentsArray[0], null, 2))
        console.log('⚠️ [API] NOTE: All departments shown are from BACKEND API response, not frontend mock data.')
      } else {
        console.log('ℹ️ [API] No departments returned from backend (empty array)')
      }
      
      return NextResponse.json({
        success: true,
        data: departmentsArray,
        pagination: pagination, // Include pagination in response
        message: data.message || 'Departments retrieved successfully',
        _debug: {
          backendUrl,
          count: departmentsArray.length,
          totalRecords: pagination?.totalRecords || pagination?.total || departmentsArray.length,
          source: 'backend-api'
        }
      })
    }
    
    console.error(`❌ Backend returned ${response.status}:`, data)
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: data.error || data.message,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('❌ Error fetching departments:', error)
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack?.substring(0, 200)
    })
    
    // Check if it's the helper function error
    if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
      return NextResponse.json({
        success: false,
        error: 'API configuration error',
        message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
      }, { status: 500 })
    }
    
    // Use standardized error handling
    const { status, response: errorResponse } = handleApiError(error)
    
    return NextResponse.json({
      ...errorResponse,
      error: errorResponse.error || 'Failed to fetch departments',
      message: errorResponse.message || error.message || 'Unknown error'
    }, { status })
  }
}

/**
 * POST /api/hr/departments - Create new department
 * Proxies to backend API - REAL DATA ONLY
 */
export async function POST(request: NextRequest) {
  try {
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    
    // Try multiple possible endpoints
    const possibleEndpoints = [
      `${HR_API_URL}/departments`, // Primary: HR service
      `${BACKEND_API_URL}/hr/departments`, // Alternative: Backend API
    ]
    
    let body: any
    try {
      body = await request.json()
    } catch (error) {
      console.error('❌ Failed to parse request body:', error)
      return NextResponse.json({
        success: false,
        error: 'Invalid request body',
        message: 'Request body must be valid JSON'
      }, { status: 400 })
    }
    
    console.log('🔄 Creating department at backend')
    console.log('🔄 Request body:', JSON.stringify(body, null, 2))
    console.log('🔄 Auth header:', getAuthHeader(request) ? 'Present' : 'Missing')
    
    let response: Response | null = null
    let lastError: Error | null = null
    let lastResponseStatus: number | null = null
    let lastResponseData: any = null
    
    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 Trying backend endpoint: ${backendUrl}`)
        console.log(`📦 Request body:`, JSON.stringify(body, null, 2))
        console.log(`🔑 Auth header:`, getAuthHeader(request) ? 'Present' : 'Missing')
        
        // Create fetch options with proper error handling
        const fetchOptions = createFetchOptions(request)
        console.log(`📋 Fetch options headers:`, JSON.stringify(fetchOptions.headers, null, 2))
        
        response = await fetch(backendUrl, {
          method: 'POST',
          ...fetchOptions,
          body: JSON.stringify(body),
        }).catch((fetchError: any) => {
          // Handle network errors
          console.error(`❌ Network error calling ${backendUrl}:`, fetchError.message)
          console.error(`   Error name:`, fetchError.name)
          console.error(`   Error code:`, (fetchError as any).code)
          throw fetchError
        })
        
        lastResponseStatus = response.status
        console.log(`   Response status: ${response.status} ${response.statusText}`)
        console.log(`   Response headers:`, Object.fromEntries(response.headers.entries()))
    
        // Handle non-JSON responses
        const contentType = response.headers.get('content-type') || ''
        
        if (contentType.includes('application/json')) {
          const data = await response.json()
          lastResponseData = data
          
          // Log full backend response for debugging
          if (!response.ok) {
            console.error(`❌ Backend returned ${response.status}:`, JSON.stringify(data, null, 2))
          }
          
          if (response.ok) {
            console.log('✅ Successfully created department at backend')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Department created successfully',
            }, { status: 201 })
          }
          
          // Handle specific error statuses
          if (response.status === 400 || response.status === 401 || response.status === 403 || response.status === 409) {
            // Don't try next endpoint for client errors
            const errorMessage = data.error || data.message || data.errorMessage || 'Request failed'
            return NextResponse.json({
              success: false,
              error: errorMessage,
              message: data.message || errorMessage,
              _debug: {
                backendUrl,
                status: response.status,
                backendResponse: data
              }
            }, { status: response.status })
          }
          
          // For 500/503, try next endpoint
          continue
        } else {
          const text = await response.text()
          lastResponseData = text.substring(0, 200)
          console.error(`❌ Backend returned non-JSON (${response.status}):`, text.substring(0, 200))
          
          if (response.status === 400 || response.status === 401 || response.status === 403 || response.status === 409) {
            return NextResponse.json({
              success: false,
              error: 'Backend returned invalid response',
              message: `Backend returned ${response.status}: ${text.substring(0, 100)}`,
              _debug: {
                backendUrl,
                status: response.status,
                responsePreview: lastResponseData
              }
            }, { status: response.status })
          }
          
          continue
        }
      } catch (error) {
        lastError = error as Error
        console.error(`❌ Error calling ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        if (error instanceof Error && error.stack) {
          console.error('   Stack:', error.stack.substring(0, 200))
        }
        continue
      }
    }
    
    // All endpoints failed (lastError typed explicitly — TS can infer `never` after exhaustive loop analysis)
    const lastErr = lastError as Error | null
    console.error(`❌ All backend endpoints failed. Last error:`, lastErr?.message)
    console.error(`   Last response status: ${lastResponseStatus}`)
    console.error(`   Last response data:`, lastResponseData)
    
    return NextResponse.json({
      success: false,
      error: 'Failed to create department',
      message: lastErr?.message || `Backend returned ${lastResponseStatus || 'unknown error'}`,
      _debug: {
        triedEndpoints: possibleEndpoints,
        lastError: lastErr?.message,
        lastResponseStatus,
        lastResponseData
      }
    }, { status: lastResponseStatus || 500 })
  } catch (error: any) {
    console.error('❌ Error creating department:', error)
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack?.substring(0, 200)
    })
    
    // Check if it's the helper function error
    if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
      return NextResponse.json({
        success: false,
        error: 'API configuration error',
        message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
      }, { status: 500 })
    }
    
    // Use standardized error handling
    const { status, response: errorResponse } = handleApiError(error)
    
    return NextResponse.json({
      ...errorResponse,
      error: errorResponse.error || 'Failed to create department',
      message: errorResponse.message || error.message || 'Unknown error'
    }, { status })
  }
}
