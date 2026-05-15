import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader } from '@/lib/api-route-helpers'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET /api/hr/dashboard/recent-activities
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    
    console.log('🔍 [Recent Activities API] Environment variables:')
    console.log('  - NEXT_PUBLIC_API_BASE_URL:', process.env.NEXT_PUBLIC_API_BASE_URL)
    console.log('  - API_BASE_URL:', API_BASE_URL)
    console.log('  - BACKEND_API_URL:', BACKEND_API_URL)
    
    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/dashboard/recent-activities`,
        `${BACKEND_API_URL}/dashboard/recent-activities`,
        `${API_BASE_URL}/api/hr/dashboard/recent-activities`,
        `${API_BASE_URL}/api/dashboard/recent-activities`
      ]

      console.log('🔍 [Recent Activities API] Trying endpoints:')
      possibleEndpoints.forEach((url, index) => {
        console.log(`  ${index + 1}. ${url}`)
      })

      let response: Response | null = null
      let lastError: Error | null = null
      let successfulBackendUrl: string | null = null

      // Use helper function to get auth header from headers or cookies
      const authHeader = getAuthHeader(request)
      
      // Debug: Check all cookies
      const allCookies = request.cookies.getAll()
      console.log(`🍪 [Recent Activities API] All cookies:`, allCookies.map(c => ({ name: c.name, hasValue: !!c.value })))
      const accessTokenCookie = request.cookies.get('access_token')
      console.log(`🍪 [Recent Activities API] access_token cookie:`, accessTokenCookie ? 'Present' : 'Missing')
      
      console.log(`🔐 [Recent Activities API] Auth header: ${authHeader ? 'Present' : 'Missing'}`)
      if (authHeader) {
        console.log(`🔐 [Recent Activities API] Auth header preview: ${authHeader.substring(0, 30)}...`)
      } else {
        console.warn(`⚠️ [Recent Activities API] No auth header found - cookie might not be accessible`)
      }

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log(`🔄 [Recent Activities API] Trying: ${backendUrl}`)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Add authentication header from headers or cookies
              ...(authHeader ? { 'Authorization': authHeader } : {}),
            },
            credentials: 'include', // ✅ Include cookies for backend requests
            // Add timeout
            signal: AbortSignal.timeout(10000)
          })

          console.log(`  - Response status: ${response.status}`)
          console.log(`  - Response headers:`, Object.fromEntries(response.headers.entries()))

          if (response.ok) {
            successfulBackendUrl = backendUrl
            console.log(`✅ [Recent Activities API] Successfully fetched from: ${backendUrl}`)
            break
          } else if (response.status === 401) {
            // Authentication failed - return 401, don't try other endpoints
            const errorText = await response.text().catch(() => 'Unauthorized')
            console.error(`❌ [Recent Activities API] Authentication failed (401) from ${backendUrl}`)
            console.error(`  - Response:`, errorText.substring(0, 200))
            return NextResponse.json({
              success: false,
              error: 'Authentication required',
              message: 'Please login to access this resource. Your session may have expired.',
              data: null
            }, { status: 401 })
          } else if (response.status === 403) {
            // Backend allows only hr/admin/manager; employee gets 403. Return empty so dashboard still loads.
            const text = await response.text().catch(() => '')
            console.warn(`⚠️ [Recent Activities API] Insufficient role (403) from ${backendUrl} – returning empty list for employee`)
            try {
              const errBody = text ? JSON.parse(text) : {}
              if (errBody?.code === 'INSUFFICIENT_ROLE' || /insufficient role|access denied/i.test(String(errBody?.message || ''))) {
                return NextResponse.json({
                  success: true,
                  data: [],
                  message: 'No recent activities available for your role',
                  _debug: { reason: 'insufficient_role', backendMessage: errBody?.message }
                }, { status: 200 })
              }
            } catch (_) {}
            return NextResponse.json({
              success: true,
              data: [],
              message: 'No recent activities available'
            }, { status: 200 })
          } else if (response.status === 404) {
            // Endpoint doesn't exist - continue trying other endpoints
            console.warn(`⚠️ [Recent Activities API] Endpoint not found (404): ${backendUrl}`)
            // Don't return here - continue to try other endpoints
          } else {
            const text = await response.text().catch(() => 'Unable to read response')
            console.warn(`❌ [Recent Activities API] Backend returned ${response.status} from ${backendUrl}`)
            console.warn(`  - Response preview:`, text.substring(0, 200))
            // Continue trying other endpoints for other errors
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ [Recent Activities API] Failed to fetch from ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      if (!response || !response.ok) {
        console.warn(`⚠️ [Recent Activities API] All backend endpoints failed. Last error:`, (lastError as Error)?.message)
        console.warn(`  - Tried ${possibleEndpoints.length} endpoints`)
        // Return empty array instead of 503 to prevent dashboard from breaking
        // Dashboard can gracefully handle empty activities array
        return NextResponse.json({
          success: true,
          data: [],
          message: 'No recent activities available',
          _debug: {
            triedEndpoints: possibleEndpoints,
            lastError: lastError?.message,
            backendBaseUrl: BACKEND_API_URL,
            apiBaseUrl: API_BASE_URL,
            note: 'Backend endpoint may not exist, returning empty array'
          }
        }, { status: 200 })
      }

      const data = await response.json()
      console.log(`✅ [Recent Activities API] Successfully fetched from backend`)
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: 'Recent activities retrieved successfully',
        _debug: {
          backendUrl: successfulBackendUrl,
          source: 'backend',
          backendBaseUrl: BACKEND_API_URL
        }
      })

    } catch (backendError) {
      console.warn('⚠️ [Recent Activities API] Backend API error:', backendError)
      // Return empty array instead of 503 to prevent dashboard from breaking
      return NextResponse.json({
        success: true,
        data: [],
        message: 'No recent activities available',
        _debug: {
          error: backendError instanceof Error ? backendError.message : 'Unknown error',
          note: 'Backend endpoint may not exist, returning empty array'
        }
      }, { status: 200 })
    }

  } catch (error) {
    console.error('Error in recent activities API:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch recent activities',
      message: 'Internal server error'
    }, { status: 500 })
  }
}

