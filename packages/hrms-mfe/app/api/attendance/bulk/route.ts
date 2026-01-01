import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// NO MOCK DATA - Real backend API only

// POST /api/attendance/bulk - Bulk attendance operations
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { action, employeeIds, attendanceData, hrComments, date, status, checkIn, checkOut, breakStart, breakEnd, overtimeHours, overtimeReason } = body

    // Validate required fields
    if (!action || (!employeeIds || !Array.isArray(employeeIds))) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Process via backend API - NO MOCK DATA
    const BACKEND_API_URL = getBackendApiUrl()
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/attendance/bulk`,
      `${BACKEND_API_URL}/attendance/bulk`,
      `${HRMS_API_URL}/attendance/bulk`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔄 Processing bulk attendance at backend:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(30000)
        })

        const contentType = response.headers.get('content-type')
        let data: any

        if (contentType?.includes('application/json')) {
          data = await response.json()
        } else {
          const text = await response.text()
          console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
          continue
        }

        if (response.ok) {
          console.log('✅ Successfully processed bulk attendance at backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Bulk operation completed successfully'
          })
        }

        // Handle specific status codes
        if (response.status === 404) {
          return NextResponse.json({
            success: false,
            error: 'Resource not found',
            message: 'The requested resource was not found'
          }, { status: 404 })
        }

        if (response.status === 429) {
          return NextResponse.json({
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          }, { status: 429 })
        }

        if (response.status === 500) {
          console.error('❌ Backend returned 500 error')
          continue
        }

        if ([502, 503, 504].includes(response.status)) {
          console.warn(`❌ Backend returned ${response.status}, trying next endpoint`)
          continue
        }

        console.warn(`❌ Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to process bulk attendance at ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All endpoints failed
    console.error(`❌ All backend endpoints failed for bulk attendance. Last error:`, lastError?.message)
    return NextResponse.json({
      success: false,
      error: 'Failed to process bulk attendance in backend',
      message: 'Backend API is unavailable. Please try again later.'
    }, { status: 503 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process bulk attendance operation' },
      { status: 500 }
    )
  }
}

// NO MOCK HELPER FUNCTIONS - All operations go through backend API
