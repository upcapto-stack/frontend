import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables

// GET /api/benefits/stats
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    // Try to fetch from real backend API
    try {
      const backendUrl = `${HRMS_API_URL}/benefits/stats`
      const response = await fetch(backendUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(request.headers.get('authorization') && {
            'Authorization': request.headers.get('authorization') || ''
          })
        },
        credentials: 'include'
      })

      if (response.ok) {
        const data = await response.json()
        return NextResponse.json({
          success: true,
          data: data.data || data,
          message: data.message || 'Benefits statistics retrieved successfully'
        })
      }
    } catch (backendError) {
      console.error('Backend API error:', backendError)
    }

    // If all endpoints failed, return error
    console.error(`All backend endpoints failed for benefits stats`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch benefits statistics from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching benefits statistics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch benefits statistics', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
