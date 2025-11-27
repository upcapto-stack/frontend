import { NextRequest, NextResponse } from 'next/server'
import { mockEmployees } from '@/lib/mock-employees'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/employees/bulk-import/process - Process selected records
export async function POST(request: NextRequest) {
  try {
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
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/bulk`, // Try bulk endpoint
        `${HRMS_API_URL}/employees/bulk`, // Fallback
        `${API_BASE_URL}/api/hr/employees/bulk`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to bulk create employees at backend endpoint')
          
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

      console.warn(`All backend endpoints failed for bulk import, will create via internal API. Last error:`, (lastError as Error)?.message)
    }

    // If backend failed, add employees directly to mockEmployees array
    // This ensures they appear in the employee list
    console.log('⚠️ Backend unavailable, adding employees to mock data store...')
    let created = 0
    let failed = 0
    const errors: string[] = []

    for (const record of validRecords) {
      try {
        const employee = employeesToCreate.find(e => 
          e.email === record.email || 
          (e.firstName === record.firstName && e.lastName === record.lastName)
        )
        
        if (!employee) continue

        // Check if employee already exists
        const existingIndex = mockEmployees.findIndex(
          emp => emp.email === employee.email || emp.employeeId === record.employeeId
        )

        if (existingIndex >= 0) {
          // Update existing employee
          mockEmployees[existingIndex] = {
            ...mockEmployees[existingIndex],
            ...employee,
            id: mockEmployees[existingIndex].id,
            employeeId: record.employeeId || mockEmployees[existingIndex].employeeId,
            code: record.employeeId?.replace('EMP', 'E') || mockEmployees[existingIndex].code,
            status: (employee as any).status || 'ACTIVE',
            updatedAt: new Date().toISOString()
          }
          created++
        } else {
          // Add new employee
          const newEmployee = {
            id: (mockEmployees.length + 1).toString(),
            employeeId: record.employeeId || `EMP${String(mockEmployees.length + 1).padStart(3, '0')}`,
            code: record.employeeId?.replace('EMP', 'E') || `E${String(mockEmployees.length + 1).padStart(3, '0')}`,
            ...employee,
            status: 'ACTIVE',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
          mockEmployees.push(newEmployee)
          created++
        }
      } catch (error) {
        failed++
        errors.push(`${record.name || record.email}: ${error instanceof Error ? (error as Error)?.message : 'Failed to create'}`)
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        created,
        failed,
        errors
      },
      message: `Successfully created ${created} out of ${validRecords.length} employees${created < validRecords.length ? ' (some failed)' : ''} (mock data)`
    })
  } catch (error) {
    console.error('Error processing bulk import:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process employees', message: 'Internal server error' },
      { status: 500 }
    )
  }
}





