import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://localhost:8000'
const PAYROLL_API_URL = process.env.NEXT_PUBLIC_PAYROLL_API_URL || `${API_BASE_URL}/api/payroll`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/payroll/salary/adjustments - Get adjustments for employee
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeCode = searchParams.get('employeeCode')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const params = new URLSearchParams()
        if (employeeCode) params.append('employeeCode', employeeCode)
        if (month) params.append('month', month)
        if (year) params.append('year', year)

        const backendUrl = `${PAYROLL_API_URL}/salary/adjustments?${params.toString()}`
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
            message: data.message || 'Adjustments retrieved successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
      }
    }

    // Fallback to mock adjustments data
    const mockAdjustments = [
      {
        id: '1',
        type: 'Sales Performance',
        amount: 97,
        description: 'Adjusted gross based on sales performance',
        category: 'performance',
        effectiveDate: '2023-12-01',
        isActive: true
      },
      {
        id: '2',
        type: 'Overtime',
        amount: 500,
        description: 'Overtime hours adjustment',
        category: 'time',
        effectiveDate: '2023-12-15',
        isActive: true
      },
      {
        id: '3',
        type: 'Bonus',
        amount: 2000,
        description: 'Performance bonus',
        category: 'bonus',
        effectiveDate: '2023-12-01',
        isActive: true
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockAdjustments,
      message: 'Adjustments retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching adjustments:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch adjustments' },
      { status: 500 }
    )
  }
}

// POST /api/payroll/salary/adjustments - Add new adjustment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeCode, month, year, type, amount, description, category, effectiveDate } = body

    // Validate required fields
    if (!employeeCode || !type || amount === undefined) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to add via backend API
    if (!USE_MOCK) {
      try {
        const backendUrl = `${PAYROLL_API_URL}/salary/adjustments`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Adjustment added successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
      }
    }

    // Mock add response
    const newAdjustment = {
      id: Date.now().toString(),
      employeeCode,
      month: month ? parseInt(month) : null,
      year: year ? parseInt(year) : null,
      type,
      amount: parseFloat(amount),
      description: description || '',
      category: category || 'other',
      effectiveDate: effectiveDate || new Date().toISOString().split('T')[0],
      isActive: true,
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newAdjustment,
      message: 'Adjustment added successfully (mock)'
    })
  } catch (error) {
    console.error('Error adding adjustment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to add adjustment' },
      { status: 500 }
    )
  }
}

