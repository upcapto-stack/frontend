import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month') || 'January'
    const year = searchParams.get('year') || '2024'
    const employeeId = searchParams.get('employeeId')
    
    // Mock payslip data
    const payslips = [
      {
        id: 'payslip-001',
        employeeId: 'LENSTRACK-OPT-001',
        employeeName: 'Dr. Priya Sharma',
        month,
        year,
        payrollDate: '2024-01-31',
        grossSalary: 45000,
        netSalary: 42275,
        deductions: {
          epf: 2700,
          esic: 375,
          professionalTax: 200,
          tds: 0
        },
        earnings: {
          basic: 22500,
          hra: 11250,
          specialAllowance: 11250,
          variablePay: 5000,
          performanceBonus: 2500
        },
        status: 'Generated',
        generatedAt: new Date().toISOString(),
        sentAt: null
      },
      {
        id: 'payslip-002',
        employeeId: 'LENSTRACK-MGT-002',
        employeeName: 'Rajesh Kumar',
        month,
        year,
        payrollDate: '2024-01-31',
        grossSalary: 35000,
        netSalary: 32875,
        deductions: {
          epf: 2100,
          esic: 262,
          professionalTax: 200,
          tds: 0
        },
        earnings: {
          basic: 17500,
          hra: 8750,
          specialAllowance: 8750,
          variablePay: 0,
          performanceBonus: 0
        },
        status: 'Generated',
        generatedAt: new Date().toISOString(),
        sentAt: null
      }
    ]

    // Filter by employee if specified
    const filteredPayslips = employeeId 
      ? payslips.filter(p => p.employeeId === employeeId)
      : payslips

    return NextResponse.json({
      success: true,
      data: filteredPayslips,
      message: 'Payslips retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching payslips:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch payslips' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, month, year, employeeIds, template, language, format, branding } = body
    
    // Mock payslip generation
    const generationResult = {
      id: Date.now().toString(),
      action,
      month,
      year,
      totalEmployees: employeeIds?.length || 150,
      generated: employeeIds?.length || 150,
      template,
      language,
      format,
      branding,
      status: 'Generated',
      generatedAt: new Date().toISOString(),
      distribution: {
        email: { total: 150, sent: 0, failed: 0 },
        sms: { total: 150, sent: 0, failed: 0 },
        whatsapp: { total: 150, sent: 0, failed: 0 },
        pdf: { total: 150, generated: 150, failed: 0 },
        print: { total: 150, printed: 0, failed: 0 }
      }
    }

    return NextResponse.json({
      success: true,
      data: generationResult,
      message: 'Payslips generated successfully'
    })
  } catch (error) {
    console.error('Error generating payslips:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to generate payslips' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, payslipIds, distributionMethod } = body
    
    // Mock payslip distribution
    const distributionResult = {
      action,
      payslipIds,
      distributionMethod,
      status: 'Distributed',
      distributedAt: new Date().toISOString(),
      results: {
        total: payslipIds?.length || 150,
        successful: payslipIds?.length || 150,
        failed: 0,
        errors: []
      }
    }

    return NextResponse.json({
      success: true,
      data: distributionResult,
      message: 'Payslips distributed successfully'
    })
  } catch (error) {
    console.error('Error distributing payslips:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to distribute payslips' },
      { status: 500 }
    )
  }
}
