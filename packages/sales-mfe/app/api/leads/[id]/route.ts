import { NextRequest, NextResponse } from 'next/server'

// Get single lead by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Mock data - in real implementation, this would come from database
    const lead = {
      id,
      name: 'Raj Kumar',
      company: 'ABC Corp',
      email: 'raj@abc.com',
      phone: '+91-9876543210',
      source: 'Website',
      status: 'Hot',
      score: 9.5,
      value: 500000,
      assignedTo: 'John Smith',
      lastContact: '2024-01-15',
      nextFollowUp: '2024-01-20',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-15',
      notes: 'Interested in enterprise solution'
    }

    return NextResponse.json({
      success: true,
      data: lead
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch lead'
    }, { status: 500 })
  }
}

// Update lead
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    // Mock data - in real implementation, this would update database
    const updatedLead = {
      id,
      ...body,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedLead
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to update lead'
    }, { status: 500 })
  }
}

// Delete lead
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Mock data - in real implementation, this would delete from database
    return NextResponse.json({
      success: true,
      message: 'Lead deleted successfully'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to delete lead'
    }, { status: 500 })
  }
}

