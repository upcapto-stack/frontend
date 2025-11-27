import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/payroll/salary/deductions - Get deductions for employee
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeCode = searchParams.get('employeeCode')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (employeeCode) params.append('employeeCode', employeeCode)
      if (month) params.append('month', month)
      if (year) params.append('year', year)

      const possibleEndpoints = [
        `${PAYROLL_API_URL}/api/payroll/salary/deductions?${params.toString()}`,
        `${PAYROLL_API_URL}/salary/deductions?${params.toString()}`,
        `${PAYROLL_API_URL}/api/hr/payroll/salary/deductions?${params.toString()}`,
        `${PAYROLL_API_URL}/hr/payroll/salary/deductions?${params.toString()}`,
        `${API_BASE_URL}/api/payroll/salary/deductions?${params.toString()}`,
        `${API_BASE_URL}/api/hr/payroll/salary/deductions?${params.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch deductions from backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched deductions from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Deductions retrieved successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for deductions, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Fallback to mock deductions data
    const mockDeductions = [
      {
        id: '1',
        type: 'EPF',
        amount: 2520,
        description: 'Employee Provident Fund (12%)',
        category: 'statutory',
        effectiveDate: '2023-01-01',
        isActive: true
      },
      {
        id: '2',
        type: 'ESIC',
        amount: 210,
        description: 'Employee State Insurance (0.5%)',
        category: 'statutory',
        effectiveDate: '2023-01-01',
        isActive: true
      },
      {
        id: '3',
        type: 'Professional Tax',
        amount: 200,
        description: 'Professional Tax',
        category: 'statutory',
        effectiveDate: '2023-01-01',
        isActive: true
      },
      {
        id: '4',
        type: 'TDS',
        amount: 2116,
        description: 'Tax Deducted at Source',
        category: 'statutory',
        effectiveDate: '2023-01-01',
        isActive: true
      },
      {
        id: '5',
        type: 'Loan Deduction',
        amount: 5000,
        description: 'Personal loan EMI',
        category: 'voluntary',
        effectiveDate: '2023-06-01',
        isActive: true
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockDeductions,
      message: 'Deductions retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching deductions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch deductions' },
      { status: 500 }
    )
  }
}

// POST /api/payroll/salary/deductions - Add new deduction
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeCode, month, year, type, amount, description, category, effectiveDate } = body

    // Validate required fields
    if (!employeeCode || !type || !amount) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to add via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${PAYROLL_API_URL}/api/payroll/salary/deductions`,
        `${PAYROLL_API_URL}/salary/deductions`,
        `${PAYROLL_API_URL}/api/hr/payroll/salary/deductions`,
        `${PAYROLL_API_URL}/hr/payroll/salary/deductions`,
        `${API_BASE_URL}/api/payroll/salary/deductions`,
        `${API_BASE_URL}/api/hr/payroll/salary/deductions`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to add deduction at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully added deduction at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Deduction added successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to add deduction at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for deduction creation, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Mock add response
    const newDeduction = {
      id: Date.now().toString(),
      employeeCode,
      month: month ? parseInt(month) : null,
      year: year ? parseInt(year) : null,
      type,
      amount: parseFloat(amount),
      description: description || '',
      category: category || 'voluntary',
      effectiveDate: effectiveDate || new Date().toISOString().split('T')[0],
      isActive: true,
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newDeduction,
      message: 'Deduction added successfully (mock)'
    })
  } catch (error) {
    console.error('Error adding deduction:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to add deduction' },
      { status: 500 }
    )
  }
}

// PUT /api/payroll/salary/deductions - Update deduction
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    // Try to update via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${PAYROLL_API_URL}/api/payroll/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/api/hr/payroll/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/hr/payroll/salary/deductions/${id}`,
        `${API_BASE_URL}/api/payroll/salary/deductions/${id}`,
        `${API_BASE_URL}/api/hr/payroll/salary/deductions/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update deduction at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(updateData),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully updated deduction at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Deduction updated successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to update deduction at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for deduction update, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Mock update response
    return NextResponse.json({
      success: true,
      data: {
        id,
        ...updateData,
        updatedAt: new Date().toISOString()
      },
      message: 'Deduction updated successfully (mock)'
    })
  } catch (error) {
    console.error('Error updating deduction:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update deduction' },
      { status: 500 }
    )
  }
}

// DELETE /api/payroll/salary/deductions - Delete deduction
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing deduction ID' },
        { status: 400 }
      )
    }

    // Try to delete via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${PAYROLL_API_URL}/api/payroll/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/api/hr/payroll/salary/deductions/${id}`,
        `${PAYROLL_API_URL}/hr/payroll/salary/deductions/${id}`,
        `${API_BASE_URL}/api/payroll/salary/deductions/${id}`,
        `${API_BASE_URL}/api/hr/payroll/salary/deductions/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to delete deduction at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully deleted deduction at backend endpoint')
            return NextResponse.json({
              success: true,
              message: data.message || 'Deduction deleted successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to delete deduction at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for deduction deletion, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Mock delete response
    return NextResponse.json({
      success: true,
      message: 'Deduction deleted successfully (mock)'
    })
  } catch (error) {
    console.error('Error deleting deduction:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete deduction' },
      { status: 500 }
    )
  }
}

