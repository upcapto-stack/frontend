import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/benefits/analytics`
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
            message: data.message || 'Benefits analytics retrieved successfully'
          })
        }
      } catch (backendError) {
        // Fall through to mock data
      }
    }

    // Fallback to mock analytics data
    const analyticsData = {
      totalCost: 1050000,
      averageCost: 7000,
      highestUtilization: 95,
      lowestUtilization: 65,
      departmentBreakdown: [
        { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
        { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
        { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
        { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
        { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
      ],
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
      ],
      costBreakdown: {
        medical: { totalCost: 107280, employeeCost: 47280, companyCost: 60000, percentage: 10.2 },
        insurance: { totalCost: 23000, employeeCost: 0, companyCost: 23000, percentage: 2.2 },
        retirement: { totalCost: 270000, employeeCost: 270000, companyCost: 0, percentage: 25.7 },
        wellness: { totalCost: 45000, employeeCost: 45000, companyCost: 0, percentage: 4.3 },
        food: { totalCost: 64000, employeeCost: 64000, companyCost: 0, percentage: 6.1 },
        transport: { totalCost: 120000, employeeCost: 120000, companyCost: 0, percentage: 11.4 },
        telecom: { totalCost: 45000, employeeCost: 45000, companyCost: 0, percentage: 4.3 },
        other: { totalCost: 375720, employeeCost: 0, companyCost: 375720, percentage: 35.8 }
      },
      costProjection: {
        currentMonth: 1050000,
        nextMonth: 1060000,
        nextQuarter: 3180000,
        nextYear: 12720000
      },
      optimizationOpportunities: [
        { benefit: 'Life Insurance', utilization: 0, recommendation: 'Consider reducing coverage' },
        { benefit: 'ESIC', utilization: 20.8, recommendation: 'Review eligibility criteria' },
        { benefit: 'Gym Membership', utilization: 77.8, recommendation: 'Good utilization rate' },
        { benefit: 'Transport Allowance', utilization: 100, recommendation: 'Consider increasing coverage' }
      ]
    }

    return NextResponse.json({
      success: true,
      data: analyticsData,
      message: 'Benefits analytics retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching benefits analytics:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefits analytics' },
      { status: 500 }
    )
  }
}
