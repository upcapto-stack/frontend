import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('reportType') || 'summary'
    const period = searchParams.get('period') || '30'
    
    // Mock report data
    const reportData = {
      totalAssets: 234,
      availableAssets: 125,
      assignedAssets: 89,
      maintenanceAssets: 12,
      retiredAssets: 8,
      totalValue: 45200000,
      averageAge: 2.3,
      utilizationRate: 78,
      categoryBreakdown: [
        { category: 'IT Equipment', count: 145, value: 32000000 },
        { category: 'Furniture', count: 67, value: 8500000 },
        { category: 'Vehicles', count: 15, value: 3500000 },
        { category: 'Machinery', count: 7, value: 1200000 }
      ],
      locationBreakdown: [
        { location: 'Head Office', count: 156, value: 28000000 },
        { location: 'Branch Office', count: 45, value: 8500000 },
        { location: 'Warehouse', count: 23, value: 4200000 },
        { location: 'Conference Room', count: 10, value: 4500000 }
      ],
      statusBreakdown: [
        { status: 'Available', count: 125, percentage: 53.4 },
        { status: 'Assigned', count: 89, percentage: 38.0 },
        { status: 'Maintenance', count: 12, percentage: 5.1 },
        { status: 'Retired', count: 8, percentage: 3.4 }
      ],
      monthlyTrends: [
        { month: 'Jan 2024', assets: 15, value: 2500000 },
        { month: 'Feb 2024', assets: 12, value: 1800000 },
        { month: 'Mar 2024', assets: 18, value: 3200000 },
        { month: 'Apr 2024', assets: 8, value: 1200000 }
      ]
    }

    return NextResponse.json(reportData)
  } catch (error) {
    console.error('Error fetching asset report:', error)
    return NextResponse.json(
      { error: 'Failed to fetch asset report' },
      { status: 500 }
    )
  }
}
