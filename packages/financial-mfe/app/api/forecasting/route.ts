import { NextRequest, NextResponse } from 'next/server'

// GET /api/forecasting - Get financial forecasts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || 'monthly'
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString())
    const type = searchParams.get('type') || 'all' // revenue, expense, profit

    // Mock forecast data - in real implementation, this would come from database
    const forecasts = [
      {
        id: 'FORECAST-001',
        period: 'January 2024',
        month: 1,
        year: 2024,
        type: 'Revenue',
        category: 'Sales',
        amount: 2500000,
        actualAmount: 2350000,
        variance: -150000,
        variancePercent: -6.0,
        confidence: 85,
        methodology: 'Historical Trend Analysis',
        assumptions: [
          'Market growth rate: 8%',
          'New product launch impact: +15%',
          'Seasonal adjustment: -5%'
        ],
        factors: [
          { name: 'Market Demand', impact: 'High', weight: 0.4 },
          { name: 'Competition', impact: 'Medium', weight: 0.3 },
          { name: 'Economic Conditions', impact: 'Medium', weight: 0.3 }
        ],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15',
        createdBy: 'Finance Team',
        status: 'Active'
      },
      {
        id: 'FORECAST-002',
        period: 'February 2024',
        month: 2,
        year: 2024,
        type: 'Revenue',
        category: 'Sales',
        amount: 2750000,
        actualAmount: null,
        variance: null,
        variancePercent: null,
        confidence: 78,
        methodology: 'Regression Analysis',
        assumptions: [
          'Valentine season boost: +10%',
          'New store openings: +12%',
          'Price increase impact: +3%'
        ],
        factors: [
          { name: 'Seasonal Trends', impact: 'High', weight: 0.5 },
          { name: 'Store Expansion', impact: 'High', weight: 0.3 },
          { name: 'Pricing Strategy', impact: 'Low', weight: 0.2 }
        ],
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15',
        createdBy: 'Finance Team',
        status: 'Active'
      },
      {
        id: 'FORECAST-003',
        period: 'January 2024',
        month: 1,
        year: 2024,
        type: 'Expense',
        category: 'Operations',
        amount: 1800000,
        actualAmount: 1750000,
        variance: -50000,
        variancePercent: -2.8,
        confidence: 92,
        methodology: 'Bottom-up Budgeting',
        assumptions: [
          'Staff cost increase: +8%',
          'Rent escalation: +5%',
          'Utility cost optimization: -10%'
        ],
        factors: [
          { name: 'Labor Costs', impact: 'High', weight: 0.6 },
          { name: 'Facility Costs', impact: 'Medium', weight: 0.25 },
          { name: 'Utilities', impact: 'Low', weight: 0.15 }
        ],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15',
        createdBy: 'Operations Team',
        status: 'Active'
      },
      {
        id: 'FORECAST-004',
        period: 'February 2024',
        month: 2,
        year: 2024,
        type: 'Expense',
        category: 'Operations',
        amount: 1850000,
        actualAmount: null,
        variance: null,
        variancePercent: null,
        confidence: 88,
        methodology: 'Activity-based Costing',
        assumptions: [
          'New store setup costs: +200k',
          'Marketing campaign: +150k',
          'Technology upgrades: +100k'
        ],
        factors: [
          { name: 'Expansion Costs', impact: 'High', weight: 0.4 },
          { name: 'Marketing Spend', impact: 'Medium', weight: 0.3 },
          { name: 'Technology Investment', impact: 'Medium', weight: 0.3 }
        ],
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15',
        createdBy: 'Operations Team',
        status: 'Active'
      },
      {
        id: 'FORECAST-005',
        period: 'Q1 2024',
        month: null,
        year: 2024,
        type: 'Profit',
        category: 'Net Income',
        amount: 2100000,
        actualAmount: null,
        variance: null,
        variancePercent: null,
        confidence: 82,
        methodology: 'Integrated Financial Model',
        assumptions: [
          'Revenue growth: +12%',
          'Cost optimization: -5%',
          'Tax rate: 25%'
        ],
        factors: [
          { name: 'Revenue Performance', impact: 'High', weight: 0.5 },
          { name: 'Cost Management', impact: 'High', weight: 0.3 },
          { name: 'Tax Efficiency', impact: 'Medium', weight: 0.2 }
        ],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15',
        createdBy: 'Finance Team',
        status: 'Active'
      }
    ]

    // Apply filters
    let filteredForecasts = forecasts

    if (type !== 'all') {
      filteredForecasts = filteredForecasts.filter(forecast => 
        forecast.type.toLowerCase() === type.toLowerCase()
      )
    }

    if (year) {
      filteredForecasts = filteredForecasts.filter(forecast => 
        forecast.year === year
      )
    }

    // Calculate summary statistics
    const stats = {
      totalForecasts: filteredForecasts.length,
      avgConfidence: filteredForecasts.length > 0 
        ? filteredForecasts.reduce((sum, f) => sum + f.confidence, 0) / filteredForecasts.length
        : 0,
      totalForecastAmount: filteredForecasts.reduce((sum, f) => sum + f.amount, 0),
      totalActualAmount: filteredForecasts
        .filter(f => f.actualAmount !== null)
        .reduce((sum, f) => sum + (f.actualAmount || 0), 0),
      avgVariancePercent: filteredForecasts
        .filter(f => f.variancePercent !== null)
        .reduce((sum, f, _, arr) => sum + (f.variancePercent || 0) / arr.length, 0),
      byType: {
        revenue: filteredForecasts.filter(f => f.type === 'Revenue').length,
        expense: filteredForecasts.filter(f => f.type === 'Expense').length,
        profit: filteredForecasts.filter(f => f.type === 'Profit').length
      },
      accuracy: {
        high: filteredForecasts.filter(f => f.confidence >= 80).length,
        medium: filteredForecasts.filter(f => f.confidence >= 60 && f.confidence < 80).length,
        low: filteredForecasts.filter(f => f.confidence < 60).length
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        forecasts: filteredForecasts,
        stats,
        metadata: {
          period,
          year,
          type,
          generatedAt: new Date().toISOString()
        }
      },
      message: 'Financial forecasts retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching forecasts:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch forecasts',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/forecasting - Create new forecast
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['period', 'type', 'category', 'amount', 'methodology']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { 
            success: false, 
            error: `${field} is required`,
            message: 'Validation failed'
          },
          { status: 400 }
        )
      }
    }

    // Generate forecast ID
    const forecastId = `FORECAST-${Date.now().toString().slice(-6)}`

    // Create forecast object
    const newForecast = {
      id: forecastId,
      period: body.period,
      month: body.month || null,
      year: body.year || new Date().getFullYear(),
      type: body.type,
      category: body.category,
      amount: body.amount,
      actualAmount: null,
      variance: null,
      variancePercent: null,
      confidence: body.confidence || 75,
      methodology: body.methodology,
      assumptions: body.assumptions || [],
      factors: body.factors || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: body.createdBy || 'System',
      status: 'Active',
      notes: body.notes || ''
    }

    // In real implementation, save to database
    console.log('Creating forecast:', newForecast)

    return NextResponse.json({
      success: true,
      data: newForecast,
      message: 'Forecast created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating forecast:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create forecast',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/forecasting - Update forecast
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Forecast ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedForecast = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating forecast:', updatedForecast)

    return NextResponse.json({
      success: true,
      data: updatedForecast,
      message: 'Forecast updated successfully'
    })

  } catch (error) {
    console.error('Error updating forecast:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update forecast',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
