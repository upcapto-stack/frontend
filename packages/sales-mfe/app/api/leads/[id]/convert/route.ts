import { NextRequest, NextResponse } from 'next/server'

// Convert lead to opportunity
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Mock data - in real implementation, this would:
    // 1. Create an opportunity from the lead
    // 2. Update lead status to 'Converted'
    // 3. Return the new opportunity
    
    const opportunity = {
      id: `OPP-${Date.now().toString().slice(-6)}`,
      leadId: id,
      name: 'Raj Kumar',
      company: 'ABC Corp',
      value: 500000,
      stage: 'Qualification',
      probability: 25,
      expectedCloseDate: '2024-02-20',
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: opportunity,
      message: 'Lead converted to opportunity successfully'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to convert lead'
    }, { status: 500 })
  }
}

