import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions, handleApiError } from '@/lib/api-route-helpers'
// API Configuration

// GET /api/hr/employees/org-chart - Get organization chart
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    // Try to fetch from backend API
    const possibleEndpoints = [
      `${HRMS_API_URL}/employees/org-chart`,
      `${BACKEND_API_URL}/hr/employees/org-chart`,
      `${API_BASE_URL}/api/hr/employees/org-chart`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch organization chart from backend endpoint:', backendUrl)
        console.log('   Auth header:', getAuthHeader(request) ? 'Present' : 'Missing')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          ...createFetchOptions(request), // Uses getAuthHeader internally and includes credentials
          signal: AbortSignal.timeout(10000)
        })

        // Handle non-JSON responses
        const contentType = response.headers.get('content-type') || ''
        
        if (contentType.includes('application/json')) {
          const result = await response.json()
          
          if (response.ok) {
            console.log('✅ Successfully fetched organization chart from backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Organization chart retrieved successfully'
            })
          } else {
            console.error(`❌ Backend returned ${response.status}:`, JSON.stringify(result, null, 2))
            // For client errors (400, 401, 403), don't try next endpoint
            if (response.status === 400 || response.status === 401 || response.status === 403) {
              return NextResponse.json({
                success: false,
                error: result.error || result.message || 'Request failed',
                message: result.message || `Backend returned ${response.status}`
              }, { status: response.status })
            }
            // For server errors (500, 503), try next endpoint
            continue
          }
        } else {
          const text = await response.text()
          console.error(`❌ Backend returned non-JSON (${response.status}):`, text.substring(0, 200))
          
          if (response.status === 400 || response.status === 401 || response.status === 403) {
            return NextResponse.json({
              success: false,
              error: 'Backend returned invalid response',
              message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
            }, { status: response.status })
          }
          
          continue
        }
      } catch (error) {
        lastError = error as Error
        
        // Check for SSL certificate errors
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        if (errorMessage.includes('certificate') || errorMessage.includes('SSL') || errorMessage.includes('TLS') || errorMessage.includes('CERT')) {
          console.warn('⚠️ SSL certificate error (development mode):', errorMessage)
          // In development, continue to next endpoint
          continue
        }
        
        console.warn('❌ Failed to fetch from backend endpoint:', errorMessage)
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for organization chart. Last error:`, lastError?.message)
    
    // Use standardized error handling
    if (lastError) {
      const { status, response: errorResponse } = handleApiError(lastError)
      return NextResponse.json({
        ...errorResponse,
        error: errorResponse.error || 'Failed to fetch organization chart from backend',
        message: errorResponse.message || 'Backend API is unavailable. Please try again later.'
      }, { status })
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch organization chart from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching organization chart:', error)
    
    // Use standardized error handling
    const { status, response: errorResponse } = handleApiError(error as Error)
    
    return NextResponse.json({
      ...errorResponse,
      error: errorResponse.error || 'Failed to fetch organization chart',
      message: errorResponse.message || 'Internal server error'
    }, { status })
  }
}

