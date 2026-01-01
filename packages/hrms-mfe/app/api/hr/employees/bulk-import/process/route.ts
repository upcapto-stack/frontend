import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// API Configuration - Uses environment variables
// POST /api/hr/employees/bulk-import/process - Process selected records
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    
    // Log backend URLs for debugging
    console.log('🔧 Backend API URLs:', {
      HRMS_API_URL,
      BACKEND_API_URL,
      API_BASE_URL,
      env: process.env.NEXT_PUBLIC_API_BASE_URL || 'NOT SET'
    })
    
    const body = await request.json()
    const { records } = body

    if (!records || !Array.isArray(records) || records.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No records provided for processing' },
        { status: 400 }
      )
    }

    // Filter only valid records
    const validRecords = records.filter((r: any) => r.status === 'Valid')

    if (validRecords.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid records to process' },
        { status: 400 }
      )
    }

    // Transform records to backend format
    const employeesToCreate = validRecords.map((record: any) => ({
      fullName: record.name || `${record.firstName || ''} ${record.lastName || ''}`.trim(),
      firstName: record.firstName,
      lastName: record.lastName,
      email: record.email,
      phone: record.phone,
      department: record.department,
      designation: record.designation,
      doj: record.doj,
      reportingManager: record.reportingManager,
      workLocation: {
        storeName: record.store
      }
    }))

    // Try to process via backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/employees/bulk`, // Try bulk endpoint
      `${HRMS_API_URL}/employees/bulk`, // Fallback
      `${API_BASE_URL}/api/hr/employees/bulk`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to bulk create employees at backend endpoint:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ employees: employeesToCreate }),
          credentials: 'include',
          signal: AbortSignal.timeout(30000) // 30 second timeout for bulk operations
        })

        if (response.ok) {
          const data = await response.json()
          console.log('✅ Successfully bulk created employees at backend endpoint')
          return NextResponse.json({
            success: true,
            data: {
              created: data.data?.created || data.created || validRecords.length,
              failed: data.data?.failed || data.failed || 0,
              errors: data.data?.errors || data.errors || []
            },
            message: `Successfully created ${data.data?.created || data.created || validRecords.length} employees`
          })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
          lastError = new Error(`Backend returned ${response.status}: ${JSON.stringify(errorData)}`)
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to bulk create employees at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // If backend doesn't have bulk endpoint, try creating one by one via backend API
    console.log('⚠️ Bulk endpoint not available, trying individual creates via backend API...')
    let created = 0
    let failed = 0
    const errors: string[] = []

    for (const employee of employeesToCreate) {
      try {
        const createUrl = `${BACKEND_API_URL}/hr/employees`
        const createResponse = await fetch(createUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(employee),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (createResponse.ok) {
          created++
        } else {
          failed++
          const errorData = await createResponse.json().catch(() => ({}))
          errors.push(`${employee.fullName || employee.email}: ${errorData.message || 'Failed to create'}`)
        }
      } catch (error) {
        failed++
        errors.push(`${employee.fullName || employee.email}: ${error instanceof Error ? (error as Error)?.message : 'Failed to create'}`)
      }
    }

    if (created > 0) {
      return NextResponse.json({
        success: true,
        data: {
          created,
          failed,
          errors
        },
        message: `Successfully created ${created} out of ${validRecords.length} employees`
      })
    }

    // All attempts failed
    console.error(`All backend endpoints failed for bulk import. Last error:`, (lastError as Error)?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create employees', 
        message: lastError?.message || 'All backend endpoints failed. Please check your backend configuration.' 
      },
      { status: 500 }
    )
  } catch (error) {
    console.error('Error processing bulk import:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process employees', 
        message: error instanceof Error ? error.message : 'Internal server error' 
      },
      { status: 500 }
    )
  }
}

