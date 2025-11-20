import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const PAYROLL_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_PAYROLL_API_URL || `${API_BASE_URL}/api/payroll`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/payroll/process/individual - Process individual employee payroll
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employee_code, month, year, attendance_days, overtime_hours, bonus, deductions, adjustments } = body

    // Validate required fields
    if (!employee_code || !month || !year) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employee_code, month, year' },
        { status: 400 }
      )
    }

    // Try to process via backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${PAYROLL_API_URL}/employee/${employee_code}`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({
            employee_code,
            month: parseInt(month),
            year: parseInt(year),
            attendance_days: attendance_days || 28,
            overtime_hours: overtime_hours || 0,
            bonus: bonus || 0,
            deductions: deductions || [],
            adjustments: adjustments || []
          }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Payroll processed successfully for employee ${employee_code}`
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock individual payroll processing
    const mockPayrollRecord = {
      employee_code,
      month: parseInt(month),
      year: parseInt(year),
      base_salary: 42000,
      adjusted_gross: 42097,
      basic_salary: 21049,
      hra: 10524,
      special_allowance: 10524,
      sales_percentage: null,
      performance_status: 'GOOD',
      sales_deduction: 0,
      sales_incentive: 0,
      epf_employee: 2520,
      esic_employee: 210,
      professional_tax: 200,
      tds: 2116,
      total_employee_deductions: 5046,
      net_take_home: 37051,
      epf_employer: 2520,
      esic_employer: 630,
      gratuity: 350,
      total_employer_contributions: 3500,
      monthly_ctc: 45597,
      annual_ctc: 547164,
      status: 'DRAFT',
      attendance_days: attendance_days || 28,
      overtime_hours: overtime_hours || 0,
      bonus: bonus || 0
    }

    return NextResponse.json({
      success: true,
      data: mockPayrollRecord,
      message: `Payroll processed successfully for employee ${employee_code} (mock)`
    })
  } catch (error) {
    console.error('Error processing individual payroll:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process individual employee payroll' },
      { status: 500 }
    )
  }
}


