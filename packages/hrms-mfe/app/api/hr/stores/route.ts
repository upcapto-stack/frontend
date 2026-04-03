import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions } from '@/lib/api-route-helpers'
// API Configuration

// GET /api/hr/stores - Get all stores
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')  // Increased default from 25 to 100
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''

    // Build query parameters
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (search) params.append('search', search)
    if (status) params.append('status', status)

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/stores?${params.toString()}`,
      `${BACKEND_API_URL}/hr/stores?${params.toString()}`,
      `${API_BASE_URL}/api/hr/stores?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    // Get auth header from cookies or headers
    const authHeader = getAuthHeader(request)
    
    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch stores from backend endpoint:', backendUrl)
        console.log('   Auth header:', authHeader ? 'Present' : 'Missing')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          ...createFetchOptions(request), // Uses getAuthHeader internally and includes credentials
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched stores from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            pagination: result.pagination,
            message: result.message || 'Stores retrieved successfully'
          })
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 25,
              total: 0,
              totalPages: 0
            },
            message: 'No stores found'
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

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 25,
          total: 0,
          totalPages: 0
        },
        message: 'No stores found'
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
    console.error(`All backend endpoints failed for stores. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch stores from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching stores:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch stores',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/hr/stores - Create store
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    console.log('📤 [POST /api/hr/stores] Received request body:', JSON.stringify(body, null, 2))
    
    // Forward EXACTLY as received - minimal transformation
    // Console script works with this exact format, so we forward as-is
    const backendPayload = { ...body }
    
    console.log('🔄 [POST /api/hr/stores] Forwarding to backend:', JSON.stringify(backendPayload, null, 2))
    
    // Validate required fields (as per backend documentation)
    if (!backendPayload.name || !backendPayload.code) {
      console.error('❌ [POST /api/hr/stores] Validation failed: Missing required fields')
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields',
          message: 'name and code are required fields',
          _debug: {
            receivedFields: Object.keys(body),
            missingFields: [
              !backendPayload.name && 'name',
              !backendPayload.code && 'code'
            ].filter(Boolean)
          }
        },
        { status: 400 }
      )
    }
    
    // Validate address required fields
    if (!backendPayload.address?.street || !backendPayload.address?.city) {
      console.error('❌ [POST /api/hr/stores] Validation failed: Missing required address fields')
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required address fields',
          message: 'address.street and address.city are required fields',
          _debug: {
            receivedAddress: body.address,
            missingFields: [
              !backendPayload.address?.street && 'address.street',
              !backendPayload.address?.city && 'address.city'
            ].filter(Boolean)
          }
        },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/stores`,
      `${BACKEND_API_URL}/hr/stores`,
      `${API_BASE_URL}/api/hr/stores`
    ]

    let response: Response | null = null
    let lastError: Error | null = null
    let lastResponseStatus: number | null = null
    let lastResponseText: string | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 [POST /api/hr/stores] Trying backend endpoint: ${backendUrl}`)
        
        // Get auth header from request
        const authHeader = getAuthHeader(request)
        console.log(`🔑 [POST /api/hr/stores] Auth header: ${authHeader ? 'Present (' + authHeader.substring(0, 20) + '...)' : 'MISSING!'}`)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(backendPayload),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        
        lastResponseStatus = response.status
        console.log(`  - Response status: ${response.status} ${response.statusText}`)
        console.log(`  - Response headers:`, Object.fromEntries(response.headers.entries()))

        // Check if response is JSON
        const contentType = response.headers.get('content-type') || ''
        if (contentType.includes('application/json')) {
          const result = await response.json()
          lastResponseText = JSON.stringify(result).substring(0, 200)
          console.log(`  - Response body (preview):`, lastResponseText)
          
          if (response.ok) {
            console.log('✅ [POST /api/hr/stores] Successfully created store at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Store created successfully'
            }, { status: 201 })
          } else {
            console.error(`❌ [POST /api/hr/stores] Backend returned ${response.status}:`, result)
            // Don't continue to next endpoint if it's a validation error (400)
            if (response.status === 400 || response.status === 401 || response.status === 403) {
              return NextResponse.json({
                success: false,
                error: result.error || result.message || 'Failed to create store',
                message: result.message || `Backend returned ${response.status}`,
                _debug: {
                  backendUrl,
                  status: response.status,
                  backendResponse: result
                }
              }, { status: response.status })
            }
            // For 500/503, try next endpoint
            if (response.status === 500 || response.status === 503) {
              console.error(`❌ [POST /api/hr/stores] Backend returned ${response.status}:`, result)
              console.error(`   This is a backend server error. Check backend logs for details.`)
              console.error(`   Error message: ${result.message}`)
              // Still try next endpoint
              continue
            }
            continue
          }
        } else {
          const text = await response.text()
          lastResponseText = text.substring(0, 200)
          console.error(`❌ [POST /api/hr/stores] Backend returned non-JSON (${response.status}):`, lastResponseText)
          
          if (response.status === 400 || response.status === 401 || response.status === 403) {
            return NextResponse.json({
              success: false,
              error: 'Backend returned invalid response',
              message: `Backend returned ${response.status}: ${text.substring(0, 100)}`,
              _debug: {
                backendUrl,
                status: response.status,
                responsePreview: lastResponseText
              }
            }, { status: response.status })
          }
          continue
        }
      } catch (error) {
        lastError = error as Error
        console.error(`❌ [POST /api/hr/stores] Error calling ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        if (error instanceof Error) {
          console.error('  - Error stack:', error.stack?.substring(0, 200))
        }
        continue
      }
    }

    // All backend endpoints failed
    const lastErr = lastError as Error | null
    console.error(`❌ [POST /api/hr/stores] All backend endpoints failed. Last error:`, lastErr?.message)
    console.error(`  - Last response status: ${lastResponseStatus}`)
    console.error(`  - Last response preview: ${lastResponseText}`)
    
    // Provide better error message based on status
    let errorMessage = 'Backend API is unavailable. Please try again later.'
    if (lastResponseStatus === 500) {
      errorMessage = 'Backend server error. Please check backend logs and database connection.'
    } else if (lastResponseStatus === 400) {
      errorMessage = 'Invalid data sent to backend. Please check field values.'
    } else if (lastResponseStatus === 401 || lastResponseStatus === 403) {
      errorMessage = 'Authentication failed. Please login again.'
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create store in backend', 
        message: errorMessage,
        _debug: {
          triedEndpoints: possibleEndpoints,
          lastError: lastErr?.message,
          lastResponseStatus,
          lastResponsePreview: lastResponseText,
          suggestion: lastResponseStatus === 500 
            ? 'Check backend server logs for detailed error' 
            : 'Try again or contact support'
        }
      },
      { status: lastResponseStatus || 503 }
    )

  } catch (error) {
    console.error('❌ [POST /api/hr/stores] Exception:', error)
    if (error instanceof Error) {
      console.error('  - Error message:', error.message)
      console.error('  - Error stack:', error.stack?.substring(0, 200))
    }
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create store',
        message: error instanceof Error ? error.message : 'Internal server error',
        _debug: {
          errorType: error instanceof Error ? error.name : 'Unknown',
          errorMessage: error instanceof Error ? error.message : String(error)
        }
      },
      { status: 500 }
    )
  }
}

