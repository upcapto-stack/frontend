import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * POST /api/hr/employees/bulk-actions - Perform bulk actions on employees
 * Actions: activate, deactivate, export, email
 */
export async function POST(request: NextRequest) {
  try {
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { action, employeeIds } = body

    // Validation
    if (!action) {
      return NextResponse.json(
        { success: false, error: 'Action is required' },
        { status: 400 }
      )
    }

    if (!employeeIds || !Array.isArray(employeeIds) || employeeIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Employee IDs array is required' },
        { status: 400 }
      )
    }

    const validActions = ['activate', 'deactivate', 'export', 'email']
    if (!validActions.includes(action)) {
      return NextResponse.json(
        { success: false, error: `Invalid action. Must be one of: ${validActions.join(', ')}` },
        { status: 400 }
      )
    }

    // Get auth header
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')

    // Try backend API endpoints
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/employees/bulk-actions`,
      `${BACKEND_API_URL}/hr/employees/bulk`,
      `${HRMS_API_URL}/employees/bulk-actions`,
      `${HRMS_API_URL}/employees/bulk`,
      `${API_BASE_URL}/api/hr/employees/bulk-actions`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 Trying bulk action "${action}" at:`, backendUrl)

        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && { 'Authorization': authHeader }),
          },
          body: JSON.stringify({
            action,
            employeeIds,
            ...(body.emailData && { emailData: body.emailData }),
            ...(body.exportFormat && { exportFormat: body.exportFormat }),
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(30000), // 30 second timeout
        })

        if (response.ok) {
          const data = await response.json()
          console.log(`✅ Successfully performed bulk action "${action}"`)
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Successfully performed ${action} on ${employeeIds.length} employees`,
          })
        }

        // Handle specific status codes
        if (response.status === 404) {
          lastError = new Error('Backend endpoint not found')
          continue
        }

        if (response.status >= 500) {
          const errorText = await response.text().catch(() => 'Server error')
          console.warn(`❌ Backend returned ${response.status}:`, errorText)
          lastError = new Error(`Backend error: ${response.status}`)
          continue
        }

        // For other errors, try next endpoint
        const errorData = await response.json().catch(() => ({}))
        lastError = new Error(`Backend returned ${response.status}: ${JSON.stringify(errorData)}`)
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Error calling ${backendUrl}:`, error)
        continue
      }
    }

    // If all endpoints failed, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to perform bulk action',
        message: lastError?.message || 'Backend API is unavailable',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in bulk actions API:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process bulk action',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
