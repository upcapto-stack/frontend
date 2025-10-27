import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock benefits statistics data
    const stats = {
      totalEmployees: 150,
      activeBenefits: 8,
      totalCost: 250000,
      utilizationRate: 85,
      departmentBreakdown: {
        sales: { count: 45, percentage: 30, totalCost: 75000 },
        optometry: { count: 25, percentage: 17, totalCost: 42500 },
        management: { count: 15, percentage: 10, totalCost: 25000 },
        lab: { count: 20, percentage: 13, totalCost: 35000 },
        support: { count: 45, percentage: 30, totalCost: 75000 }
      },
      benefitsUtilization: [
        { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
        { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
        { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
        { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
        { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
        { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
        { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
        { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
      ],
      costTrends: [
        { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
        { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
        { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
        { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
      ]
    }

    return NextResponse.json({
      success: true,
      data: stats,
      message: 'Benefits statistics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching benefits statistics:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefits statistics' },
      { status: 500 }
    )
  }
}
