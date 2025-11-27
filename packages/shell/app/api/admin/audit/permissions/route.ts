import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/admin/audit/permissions - Get permission audit logs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit') || '100'
    const offset = searchParams.get('offset') || '0'
    const action = searchParams.get('action')
    const userId = searchParams.get('userId')

    // Try to fetch audit logs from backend API
    const endpoint = `${ADMIN_API_URL}/audit/permissions`

    const possibleEndpoints = [
      endpoint,
      endpoint.replace(ADMIN_API_URL, `${BACKEND_API_URL}/admin`),
      endpoint.replace(ADMIN_API_URL, `${API_BASE_URL}/api/admin`)
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        const url = new URL(backendUrl)
        if (limit) url.searchParams.set('limit', limit)
        if (offset) url.searchParams.set('offset', offset)
        if (action) url.searchParams.set('action', action)
        if (userId) url.searchParams.set('userId', userId)

        // Don't log URLs to prevent exposing sensitive environment variables
        console.log('🔍 Trying to fetch audit logs from backend endpoint')
        
        response = await fetch(url.toString(), {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched audit logs from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Audit logs retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch audit logs from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return mock data for development
    console.warn(`All backend endpoints failed for audit logs. Returning mock data. Last error:`, lastError?.message)
    
    // Return mock audit logs for development
    const mockLogs = [
      { 
        id: 1, 
        action: 'Role Assigned', 
        user: 'John Smith', 
        target: 'Sarah Johnson', 
        role: 'HR Manager', 
        timestamp: new Date().toISOString(), 
        status: 'success' 
      },
      { 
        id: 2, 
        action: 'Permission Granted', 
        user: 'Admin User', 
        target: 'Finance Team', 
        permission: 'finance.manage', 
        timestamp: new Date(Date.now() - 3600000).toISOString(), 
        status: 'success' 
      },
      { 
        id: 3, 
        action: 'Permission Delegated', 
        user: 'HR Head', 
        target: 'HR Manager', 
        permissions: ['hr.manage', 'attendance.manage'], 
        timestamp: new Date(Date.now() - 7200000).toISOString(), 
        status: 'success' 
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockLogs,
      message: 'Audit logs retrieved (mock data - backend unavailable)'
    })

  } catch (error) {
    console.error('Error fetching audit logs:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch audit logs', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

