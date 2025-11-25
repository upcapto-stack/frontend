import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ assetId: string }> }
) {
  try {
    const { assetId } = await params
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['return_reason', 'condition_at_return']
    const missingFields = requiredFields.filter(field => !body[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`,
        error: {
          code: 'VALIDATION_ERROR',
          details: `Required fields: ${missingFields.join(', ')}`
        }
      }, { status: 400 })
    }

    // Validate condition_at_return enum
    const validConditions = ['good', 'damaged', 'working', 'missing', 'excellent', 'fair', 'poor']
    if (!validConditions.includes(body.condition_at_return)) {
      return NextResponse.json({
        success: false,
        message: 'Invalid condition_at_return value',
        error: {
          code: 'VALIDATION_ERROR',
          details: `Condition at return must be one of: ${validConditions.join(', ')}`
        }
      }, { status: 400 })
    }

    // Create asset return record (mock implementation)
    const assetReturn = {
      id: Date.now().toString(),
      asset_id: assetId,
      ...body,
      return_date: new Date().toISOString(),
      status: 'returned',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: assetReturn,
      message: 'Asset returned successfully'
    }, { status: 201 })

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Error returning asset',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
