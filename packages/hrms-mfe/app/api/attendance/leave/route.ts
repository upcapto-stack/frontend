import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// NO MOCK DATA - Real backend API only

// GET /api/attendance/leave - Get leave requests
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const leaveType = searchParams.get('leaveType')
    const employeeId = searchParams.get('employeeId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (status) queryParams.set('status', status)
    if (leaveType) queryParams.set('leaveType', leaveType)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)

    // Fetch from real backend API - NO MOCK DATA
    // BACKEND_API_URL already declared above, don't redeclare
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    // Try multiple endpoint patterns
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/requests?${queryParams.toString()}`,
      `${BACKEND_API_URL}/hr/leaves?${queryParams.toString()}`,
      `${getHrApiUrl()}/leaves?${queryParams.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔄 Fetching leave requests from backend:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
          },
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const contentType = response.headers.get('content-type')
          let data: any
          
          if (contentType?.includes('application/json')) {
            data = await response.json()
          } else {
            const text = await response.text()
            console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
            continue
          }

          console.log('✅ Successfully fetched leave requests from backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            pagination: data.pagination || {
              page,
              limit,
              totalRecords: Array.isArray(data.data || data) ? (data.data || data).length : 0,
              totalPages: 1,
              hasNext: false,
              hasPrev: false
            }
          })
        } else {
          console.warn(`❌ Backend returned ${response.status} from ${backendUrl}`)
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to fetch from ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All endpoints failed
    console.error(`❌ All backend endpoints failed for leave requests. Last error:`, lastError?.message)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch leave requests from backend',
      message: 'Backend API is unavailable. Please try again later.',
      data: []
    }, { status: 503 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leave requests' },
      { status: 500 }
    )
  }
}

// POST /api/attendance/leave - Create leave request
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const body = await request.json()
    const {
      employeeId,
      leaveType,
      fromDate,
      toDate
    } = body

    // Validate required fields
    if (!employeeId || !leaveType || !fromDate || !toDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employeeId, leaveType, fromDate, toDate are required' },
        { status: 400 }
      )
    }

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    // Try multiple endpoint patterns - NO MOCK DATA
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave/requests`,
      `${BACKEND_API_URL}/hr/leaves`,
      `${HRMS_API_URL}/leaves`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔄 Creating leave request at backend:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(15000)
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
          console.log('✅ Successfully created leave request at backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Leave request submitted successfully'
          })
        } else {
          console.warn(`❌ Backend returned ${response.status} from ${backendUrl}`)
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to create leave request at ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All endpoints failed
    console.error(`❌ All backend endpoints failed for leave creation. Last error:`, lastError?.message)
    return NextResponse.json({
      success: false,
      error: 'Failed to create leave request in backend',
      message: 'Backend API is unavailable. Please try again later.'
    }, { status: 503 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create leave request' },
      { status: 500 }
    )
  }
}
