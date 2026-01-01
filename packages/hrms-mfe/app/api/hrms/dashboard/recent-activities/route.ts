import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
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

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log(`🔄 [Recent Activities API] Trying: ${backendUrl}`)
          
          const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
          console.log(`  - Auth header: ${authHeader ? 'Present' : 'Missing'}`)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Add any authentication headers if needed
              ...(authHeader ? { 'Authorization': authHeader } : {}),
            },
            // Add timeout
            signal: AbortSignal.timeout(10000)
          })

          console.log(`  - Response status: ${response.status}`)
          console.log(`  - Response headers:`, Object.fromEntries(response.headers.entries()))

          if (response.ok) {
            successfulBackendUrl = backendUrl
            console.log(`✅ [Recent Activities API] Successfully fetched from: ${backendUrl}`)
            break
          } else {
            const text = await response.text().catch(() => 'Unable to read response')
            console.warn(`❌ [Recent Activities API] Backend returned ${response.status} from ${backendUrl}`)
            console.warn(`  - Response preview:`, text.substring(0, 200))
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ [Recent Activities API] Failed to fetch from ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      if (!response || !response.ok) {
        console.error(`❌ [Recent Activities API] All backend endpoints failed. Last error:`, (lastError as Error)?.message)
        console.error(`  - Tried ${possibleEndpoints.length} endpoints`)
        return NextResponse.json({
          success: false,
          error: 'Failed to fetch recent activities from backend',
          message: 'Backend API is unavailable. Please try again later.',
          debug: {
            triedEndpoints: possibleEndpoints,
            lastError: lastError?.message,
            backendBaseUrl: BACKEND_API_URL,
            apiBaseUrl: API_BASE_URL
          }
        }, { status: 503 })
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
      console.error('Backend API error:', backendError)
      return NextResponse.json({
        success: false,
        error: 'Failed to fetch recent activities from backend',
        message: 'Backend API is unavailable. Please try again later.'
      }, { status: 503 })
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

