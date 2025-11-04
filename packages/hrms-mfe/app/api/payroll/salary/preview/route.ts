import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://localhost:8000'
const HRMS_API_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`
const PAYROLL_API_URL = process.env.NEXT_PUBLIC_PAYROLL_API_URL || `${API_BASE_URL}/api/payroll`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/payroll/salary/preview - Get salary preview data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const employeeCode = searchParams.get('employeeCode')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const params = new URLSearchParams()
        if (employeeId) params.append('employeeId', employeeId)
        if (employeeCode) params.append('employeeCode', employeeCode)
        if (month) params.append('month', month)
        if (year) params.append('year', year)

        const backendUrl = `${PAYROLL_API_URL}/salary/preview?${params.toString()}`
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
            message: data.message || 'Salary preview retrieved successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
        // Fall through to mock data
      }
    }

    // Fallback to mock salary preview data
    const mockSalaryPreview = {
      employeeId: employeeId || 'EMP001',
      employeeCode: employeeCode || 'SALES-001',
      employeeName: 'Rajesh Kumar',
      department: 'Sales',
      store: 'Mumbai Central',
      month: month ? parseInt(month) : 12,
      year: year ? parseInt(year) : 2023,
      period: 'December 2023',
      baseSalary: 42000,
      adjustedGross: 42097,
      earnings: {
        basicSalary: 21000,
        hra: 10500,
        specialAllowance: 10597,
        overtime: 0,
        bonus: 0,
        incentives: 0,
        totalEarnings: 42097
      },
      deductions: [
        {
          id: '1',
          type: 'EPF',
          amount: 2520,
          description: 'Employee Provident Fund (12%)',
          category: 'statutory'
        },
        {
          id: '2',
          type: 'ESIC',
          amount: 210,
          description: 'Employee State Insurance (0.5%)',
          category: 'statutory'
        },
        {
          id: '3',
          type: 'Professional Tax',
          amount: 200,
          description: 'Professional Tax',
          category: 'statutory'
        },
        {
          id: '4',
          type: 'TDS',
          amount: 2116,
          description: 'Tax Deducted at Source',
          category: 'statutory'
        }
      ],
      adjustments: [
        {
          id: '1',
          type: 'Sales Performance',
          amount: 97,
          description: 'Adjusted gross based on sales performance',
          category: 'performance'
        }
      ],
      totals: {
        totalEarnings: 42097,
        totalDeductions: 5046,
        netSalary: 37051
      },
      employerContributions: {
        epf: 2520,
        esic: 630,
        gratuity: 350,
        total: 3500
      },
      ctc: {
        monthly: 45597,
        annual: 547164
      }
    }

    return NextResponse.json({
      success: true,
      data: mockSalaryPreview,
      message: 'Salary preview retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching salary preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch salary preview' },
      { status: 500 }
    )
  }
}

// PUT /api/payroll/salary/preview - Update salary preview
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeCode, month, year, ...updateData } = body

    // Try to update via backend API
    if (!USE_MOCK) {
      try {
        const backendUrl = `${PAYROLL_API_URL}/salary/preview`
        const response = await fetch(backendUrl, {
          method: 'PUT',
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
            message: data.message || 'Salary preview updated successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
      }
    }

    // Mock update response
    return NextResponse.json({
      success: true,
      data: {
        ...updateData,
        employeeCode,
        month,
        year,
        updatedAt: new Date().toISOString()
      },
      message: 'Salary preview updated successfully (mock)'
    })
  } catch (error) {
    console.error('Error updating salary preview:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update salary preview' },
      { status: 500 }
    )
  }
}

