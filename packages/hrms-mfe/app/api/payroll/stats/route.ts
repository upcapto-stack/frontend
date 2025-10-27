import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock payroll statistics data
    const stats = {
      totalEmployees: 150,
      processedThisMonth: 120,
      pendingApprovals: 15,
      lockedPayrolls: 8,
      totalPayroll: 4950000,
      averageSalary: 33000,
      highestSalary: 75000,
      lowestSalary: 18000,
      departmentBreakdown: {
        sales: { count: 45, percentage: 30, totalPayroll: 1800000 },
        optometry: { count: 25, percentage: 16.7, totalPayroll: 1250000 },
        management: { count: 15, percentage: 10, totalPayroll: 900000 },
        lab: { count: 20, percentage: 13.3, totalPayroll: 600000 },
        support: { count: 45, percentage: 30, totalPayroll: 400000 }
      },
      salaryTrends: [
        { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000 },
        { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500 },
        { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300 },
        { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200 }
      ],
      performanceImpact: {
        highPerformers: { count: 30, averageSalary: 45000 },
        averagePerformers: { count: 90, averageSalary: 38000 },
        lowPerformers: { count: 30, averageSalary: 32000 },
        performanceBonuses: 250000,
        variablePay: 500000
      }
    }

    return NextResponse.json({
      success: true,
      data: stats,
      message: 'Payroll statistics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching payroll statistics:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch payroll statistics' },
      { status: 500 }
    )
  }
}
