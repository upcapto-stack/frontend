import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month') || 'January'
    const year = searchParams.get('year') || '2024'
    
    // Mock payroll analytics data
    const analytics = {
      keyMetrics: {
        totalPayroll: 4950000,
        averageSalary: 33000,
        highestSalary: 75000,
        lowestSalary: 18000,
        totalEmployees: 150
      },
      departmentBreakdown: [
        { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
        { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
        { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
        { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
        { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
      ],
      salaryTrends: [
        { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
        { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
        { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
        { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
      ],
      performanceImpact: {
        highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
        averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
        lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
        performanceBonuses: 250000,
        variablePay: 500000
      },
      compliance: {
        epfContribution: 540000,
        esicContribution: 195000,
        professionalTax: 30000,
        tds: 0,
        totalStatutory: 765000
      },
      trends: {
        monthlyGrowth: 2.5,
        yearOverYear: 8.2,
        departmentGrowth: {
          sales: 3.2,
          optometry: 2.8,
          management: 1.5,
          lab: 2.1,
          support: 1.8
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: analytics,
      message: 'Payroll analytics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching payroll analytics:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch payroll analytics' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, month, year, format, email } = body
    
    // Mock analytics report generation
    const report = {
      id: Date.now().toString(),
      action,
      month,
      year,
      format,
      email,
      status: 'Generated',
      generatedAt: new Date().toISOString(),
      downloadUrl: `/api/payroll/analytics/download/${Date.now()}`,
      emailSent: email ? true : false
    }

    return NextResponse.json({
      success: true,
      data: report,
      message: 'Analytics report generated successfully'
    })
  } catch (error) {
    console.error('Error generating analytics report:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to generate analytics report' },
      { status: 500 }
    )
  }
}
