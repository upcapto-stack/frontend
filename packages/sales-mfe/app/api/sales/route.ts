import { NextRequest, NextResponse } from 'next/server'

// Sales Dashboard API
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || 'last_30_days'
    
    // Mock data - in real implementation, this would come from database
    const salesData = {
      totalRevenue: 24567890,
      ordersCount: 1234,
      avgOrderValue: 198765,
      conversionRate: 23.4,
      revenueGrowth: 12.5,
      ordersGrowth: 8.2,
      avgOrderGrowth: 5.7,
      conversionGrowth: 2.1,
      period: period
    }

    return NextResponse.json({
      success: true,
      data: salesData
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch sales data'
    }, { status: 500 })
  }
}

// Create new sale
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newSale = {
      id: `SO-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      status: 'draft'
    }

    return NextResponse.json({
      success: true,
      data: newSale
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create sale'
    }, { status: 500 })
  }
}
