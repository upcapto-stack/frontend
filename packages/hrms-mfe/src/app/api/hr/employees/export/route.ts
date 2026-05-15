import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

/**
 * POST /api/hr/employees/export - Export employee data
 * Formats: csv, excel, pdf
 */
export async function POST(request: NextRequest) {
  try {
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { employeeIds, format = 'csv', filters } = body

    // Get auth header
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')

    // Try backend API endpoints
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/employees/export`,
      `${BACKEND_API_URL}/hr/employees/export/${format}`,
      `${HRMS_API_URL}/employees/export`,
      `${HRMS_API_URL}/employees/export/${format}`,
      `${API_BASE_URL}/api/hr/employees/export`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log(`🔍 Trying export at:`, backendUrl)

        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && { 'Authorization': authHeader }),
          },
          body: JSON.stringify({
            employeeIds,
            format,
            filters,
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(60000), // 60 second timeout for export
        })

        if (response.ok) {
          const contentType = response.headers.get('content-type') || ''
          
          // Handle file download
          if (contentType.includes('application/json')) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              downloadUrl: data.downloadUrl,
              message: data.message || 'Export completed successfully',
            })
          } else {
            // Binary file response
            const blob = await response.blob()
            const filename = response.headers.get('content-disposition')?.split('filename=')[1]?.replace(/"/g, '') || `employees_export.${format}`
            
            return new NextResponse(blob, {
              headers: {
                'Content-Type': contentType,
                'Content-Disposition': `attachment; filename="${filename}"`,
              },
            })
          }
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

    // If all endpoints failed, generate CSV locally as fallback
    if (format === 'csv' && employeeIds && employeeIds.length > 0) {
      // This is a fallback - ideally backend should handle this
      return NextResponse.json(
        {
          success: false,
          error: 'Backend export unavailable',
          message: 'Please use individual employee export or contact support',
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to export employees',
        message: lastError?.message || 'Backend API is unavailable',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in export API:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to export employees',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
