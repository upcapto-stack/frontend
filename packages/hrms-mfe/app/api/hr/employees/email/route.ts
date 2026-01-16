import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * POST /api/hr/employees/email - Send email to employees
 */
export async function POST(request: NextRequest) {
  try {
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { employeeIds, subject, message, template, attachments } = body

    // Validation
    if (!employeeIds || !Array.isArray(employeeIds) || employeeIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Employee IDs array is required' },
        { status: 400 }
      )
    }

    if (!subject && !template) {
      return NextResponse.json(
        { success: false, error: 'Subject or template is required' },
        { status: 400 }
      )
    }

    // Get auth header
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')

    // Try backend API endpoints
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/employees/email`,
      `${BACKEND_API_URL}/hr/employees/bulk-email`,
      `${HRMS_API_URL}/employees/email`,
      `${HRMS_API_URL}/employees/bulk-email`,
      `${API_BASE_URL}/api/hr/employees/email`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 Trying to send email at:`, backendUrl)

        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && { 'Authorization': authHeader }),
          },
          body: JSON.stringify({
            employeeIds,
            subject,
            message,
            template,
            attachments,
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(60000), // 60 second timeout for email
        })

        if (response.ok) {
          const data = await response.json()
          console.log(`✅ Successfully sent email to ${employeeIds.length} employees`)
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Email sent successfully to ${employeeIds.length} employees`,
            sent: data.sent || employeeIds.length,
            failed: data.failed || 0,
            errors: data.errors || [],
          })
        }

        // Handle errors
        if (response.status >= 500) {
          lastError = new Error(`Backend error: ${response.status}`)
          continue
        }

        const errorData = await response.json().catch(() => ({}))
        lastError = new Error(`Backend returned ${response.status}: ${JSON.stringify(errorData)}`)
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    // If all endpoints failed
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to send email',
        message: lastError?.message || 'Backend API is unavailable',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in email API:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to send email',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
