import { NextRequest, NextResponse } from 'next/server'

// Get single territory by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Mock data - in real implementation, this would come from database
    const territory = {
      id,
      name: 'North India',
      code: 'NORTH-IND',
      region: 'North',
      status: 'Active',
      manager: 'Raj Kumar',
      assignedSalesReps: ['John Smith', 'Priya Sharma', 'Amit Singh'],
      totalCustomers: 245,
      totalRevenue: 4500000,
      targetRevenue: 5000000,
      description: 'Covers Delhi, Haryana, Punjab, Himachal Pradesh',
      states: ['Delhi', 'Haryana', 'Punjab', 'Himachal Pradesh'],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-15',
      notes: 'Primary territory for metropolitan sales'
    }

    return NextResponse.json({
      success: true,
      data: territory
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch territory'
    }, { status: 500 })
  }
}

// Update territory
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    // Mock data - in real implementation, this would update database
    const updatedTerritory = {
      id,
      ...body,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedTerritory
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to update territory'
    }, { status: 500 })
  }
}

// Delete territory
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Mock data - in real implementation, this would delete from database
    return NextResponse.json({
      success: true,
      message: 'Territory deleted successfully'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to delete territory'
    }, { status: 500 })
  }
}

