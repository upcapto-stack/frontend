import { NextRequest, NextResponse } from 'next/server'

// GET /api/opportunities - Get all opportunities
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const stage = searchParams.get('stage') || 'all'
    const assignedTo = searchParams.get('assignedTo') || 'all'
    const priority = searchParams.get('priority') || 'all'

    // Mock data - in real implementation, this would come from database
    const opportunities = [
      {
        id: 'OPP-001',
        name: 'Kumar Opticals - Enterprise Solution',
        customer: 'Kumar Opticals',
        contactPerson: 'Raj Kumar',
        email: 'raj@kumaropticals.com',
        phone: '+91-9876543210',
        value: 500000,
        probability: 85,
        stage: 'Proposal',
        priority: 'High',
        assignedTo: 'Priya Sharma',
        source: 'Website',
        expectedCloseDate: '2024-02-15',
        createdAt: '2024-01-10',
        updatedAt: '2024-01-15',
        description: 'Complete optical solution for 5 store chain',
        products: [
          { name: 'Progressive Lenses', quantity: 500, unitPrice: 800, total: 400000 },
          { name: 'Designer Frames', quantity: 200, unitPrice: 500, total: 100000 }
        ],
        competitors: ['LensKart', 'Titan Eyeplus'],
        nextAction: 'Send detailed proposal',
        nextActionDate: '2024-01-18',
        tags: ['Enterprise', 'Bulk Order', 'High Value'],
        notes: 'Customer is very interested, decision expected by month end',
        timeline: '2-3 months',
        budget: 500000,
        decisionMakers: ['Raj Kumar', 'Sunita Kumar'],
        influencers: ['Store Managers'],
        painPoints: ['Current supplier quality issues', 'Delivery delays'],
        proposedSolution: 'Premium product line with guaranteed delivery',
        roi: '25% cost savings with better quality'
      },
      {
        id: 'OPP-002',
        name: 'Sharma Vision - Monthly Supply Contract',
        customer: 'Sharma Vision Center',
        contactPerson: 'Priya Sharma',
        email: 'priya@sharmavision.com',
        phone: '+91-9876543211',
        value: 300000,
        probability: 65,
        stage: 'Demo',
        priority: 'Medium',
        assignedTo: 'Amit Singh',
        source: 'Referral',
        expectedCloseDate: '2024-02-28',
        createdAt: '2024-01-12',
        updatedAt: '2024-01-14',
        description: 'Monthly supply contract for single vision lenses',
        products: [
          { name: 'Single Vision Lenses', quantity: 300, unitPrice: 600, total: 180000 },
          { name: 'Basic Frames', quantity: 150, unitPrice: 800, total: 120000 }
        ],
        competitors: ['Local suppliers'],
        nextAction: 'Product demonstration',
        nextActionDate: '2024-01-18',
        tags: ['SMB', 'Recurring', 'Referral'],
        notes: 'Referred by existing customer, needs to see product quality',
        timeline: '1-2 months',
        budget: 300000,
        decisionMakers: ['Priya Sharma'],
        influencers: ['Optometrist'],
        painPoints: ['Price sensitivity', 'Quality concerns'],
        proposedSolution: 'Competitive pricing with quality guarantee',
        roi: '15% better margins with reliable supply'
      },
      {
        id: 'OPP-003',
        name: 'Patel Eye Hospital - Medical Equipment',
        customer: 'Patel Eye Hospital',
        contactPerson: 'Dr. Sunita Patel',
        email: 'sunita@pateleyehospital.com',
        phone: '+91-9876543213',
        value: 750000,
        probability: 90,
        stage: 'Negotiation',
        priority: 'High',
        assignedTo: 'Rohit Sharma',
        source: 'LinkedIn',
        expectedCloseDate: '2024-02-05',
        createdAt: '2024-01-05',
        updatedAt: '2024-01-16',
        description: 'Specialized medical grade optical equipment',
        products: [
          { name: 'Medical Grade Lenses', quantity: 100, unitPrice: 5000, total: 500000 },
          { name: 'Surgical Equipment', quantity: 5, unitPrice: 50000, total: 250000 }
        ],
        competitors: ['Zeiss', 'Essilor'],
        nextAction: 'Final price negotiation',
        nextActionDate: '2024-01-19',
        tags: ['Medical', 'High Value', 'Specialized'],
        notes: 'Almost closed, final pricing discussion pending',
        timeline: '1 month',
        budget: 750000,
        decisionMakers: ['Dr. Sunita Patel', 'Hospital Administrator'],
        influencers: ['Medical Staff'],
        painPoints: ['Need for certified medical grade products'],
        proposedSolution: 'FDA approved medical grade optical solutions',
        roi: 'Improved patient outcomes and compliance'
      },
      {
        id: 'OPP-004',
        name: 'Optical World - Chain Expansion',
        customer: 'Optical World Retail',
        contactPerson: 'Procurement Manager',
        email: 'procurement@opticalworld.com',
        phone: '+91-9876543214',
        value: 1200000,
        probability: 70,
        stage: 'Proposal',
        priority: 'High',
        assignedTo: 'Kavya Reddy',
        source: 'Cold Call',
        expectedCloseDate: '2024-03-15',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-13',
        description: 'Supply contract for new store expansion',
        products: [
          { name: 'All Product Categories', quantity: 1000, unitPrice: 1200, total: 1200000 }
        ],
        competitors: ['Multiple suppliers'],
        nextAction: 'Present comprehensive proposal',
        nextActionDate: '2024-01-22',
        tags: ['Enterprise', 'Expansion', 'Volume'],
        notes: 'Large opportunity, multiple stakeholders involved',
        timeline: '2-4 months',
        budget: 1200000,
        decisionMakers: ['CEO', 'Procurement Head', 'Finance Director'],
        influencers: ['Store Managers', 'Regional Heads'],
        painPoints: ['Need for consistent supply across locations'],
        proposedSolution: 'Centralized supply with regional distribution',
        roi: '20% cost reduction through volume pricing'
      },
      {
        id: 'OPP-005',
        name: 'Singh Eye Care - Startup Package',
        customer: 'Singh Eye Care',
        contactPerson: 'Amit Singh',
        email: 'amit@singheyecare.com',
        phone: '+91-9876543212',
        value: 150000,
        probability: 25,
        stage: 'Qualification',
        priority: 'Low',
        assignedTo: 'Neha Gupta',
        source: 'Trade Show',
        expectedCloseDate: '2024-04-30',
        createdAt: '2024-01-08',
        updatedAt: '2024-01-10',
        description: 'Startup package for new optical store',
        products: [
          { name: 'Contact Lenses', quantity: 200, unitPrice: 500, total: 100000 },
          { name: 'Sunglasses', quantity: 100, unitPrice: 500, total: 50000 }
        ],
        competitors: ['Unknown'],
        nextAction: 'Qualify budget and timeline',
        nextActionDate: '2024-01-25',
        tags: ['Startup', 'Small Business', 'New Customer'],
        notes: 'New business, needs more qualification',
        timeline: '3-6 months',
        budget: 150000,
        decisionMakers: ['Amit Singh'],
        influencers: ['Business Partner'],
        painPoints: ['Limited budget', 'New to business'],
        proposedSolution: 'Starter package with flexible payment terms',
        roi: 'Quick setup with growth potential'
      }
    ]

    // Apply filters
    let filteredOpportunities = opportunities
    
    if (search) {
      filteredOpportunities = filteredOpportunities.filter(opp =>
        opp.name.toLowerCase().includes(search.toLowerCase()) ||
        opp.customer.toLowerCase().includes(search.toLowerCase()) ||
        opp.contactPerson.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (stage !== 'all') {
      filteredOpportunities = filteredOpportunities.filter(opp => 
        opp.stage.toLowerCase() === stage.toLowerCase()
      )
    }

    if (assignedTo !== 'all') {
      filteredOpportunities = filteredOpportunities.filter(opp => 
        opp.assignedTo.toLowerCase().includes(assignedTo.toLowerCase())
      )
    }

    if (priority !== 'all') {
      filteredOpportunities = filteredOpportunities.filter(opp => 
        opp.priority.toLowerCase() === priority.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedOpportunities = filteredOpportunities.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredOpportunities.length,
      totalValue: filteredOpportunities.reduce((sum, opp) => sum + opp.value, 0),
      weightedValue: filteredOpportunities.reduce((sum, opp) => sum + (opp.value * opp.probability / 100), 0),
      avgDealSize: filteredOpportunities.length > 0 
        ? filteredOpportunities.reduce((sum, opp) => sum + opp.value, 0) / filteredOpportunities.length
        : 0,
      avgProbability: filteredOpportunities.length > 0 
        ? filteredOpportunities.reduce((sum, opp) => sum + opp.probability, 0) / filteredOpportunities.length
        : 0,
      byStage: {
        qualification: filteredOpportunities.filter(o => o.stage === 'Qualification').length,
        demo: filteredOpportunities.filter(o => o.stage === 'Demo').length,
        proposal: filteredOpportunities.filter(o => o.stage === 'Proposal').length,
        negotiation: filteredOpportunities.filter(o => o.stage === 'Negotiation').length,
        closing: filteredOpportunities.filter(o => o.stage === 'Closing').length
      },
      byPriority: {
        high: filteredOpportunities.filter(o => o.priority === 'High').length,
        medium: filteredOpportunities.filter(o => o.priority === 'Medium').length,
        low: filteredOpportunities.filter(o => o.priority === 'Low').length
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        opportunities: paginatedOpportunities,
        pagination: {
          page,
          limit,
          total: filteredOpportunities.length,
          pages: Math.ceil(filteredOpportunities.length / limit),
          hasNext: endIndex < filteredOpportunities.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Opportunities retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching opportunities:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch opportunities',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/opportunities - Create new opportunity
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'customer', 'contactPerson', 'value']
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

    // Generate opportunity ID
    const opportunityId = `OPP-${Date.now().toString().slice(-6)}`

    // Create opportunity object
    const newOpportunity = {
      id: opportunityId,
      name: body.name,
      customer: body.customer,
      contactPerson: body.contactPerson,
      email: body.email || '',
      phone: body.phone || '',
      value: body.value,
      probability: body.probability || 25,
      stage: body.stage || 'Qualification',
      priority: body.priority || 'Medium',
      assignedTo: body.assignedTo || 'Unassigned',
      source: body.source || 'Unknown',
      expectedCloseDate: body.expectedCloseDate || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: body.description || '',
      products: body.products || [],
      competitors: body.competitors || [],
      nextAction: body.nextAction || 'Initial contact',
      nextActionDate: body.nextActionDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      tags: body.tags || [],
      notes: body.notes || '',
      timeline: body.timeline || 'Unknown',
      budget: body.budget || body.value,
      decisionMakers: body.decisionMakers || [],
      influencers: body.influencers || [],
      painPoints: body.painPoints || [],
      proposedSolution: body.proposedSolution || '',
      roi: body.roi || ''
    }

    // In real implementation, save to database
    console.log('Creating opportunity:', newOpportunity)

    return NextResponse.json({
      success: true,
      data: newOpportunity,
      message: 'Opportunity created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating opportunity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create opportunity',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/opportunities - Update opportunity
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Opportunity ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedOpportunity = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating opportunity:', updatedOpportunity)

    return NextResponse.json({
      success: true,
      data: updatedOpportunity,
      message: 'Opportunity updated successfully'
    })

  } catch (error) {
    console.error('Error updating opportunity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update opportunity',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/opportunities - Delete opportunity
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const opportunityId = searchParams.get('id')
    
    if (!opportunityId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Opportunity ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting opportunity:', opportunityId)

    return NextResponse.json({
      success: true,
      message: 'Opportunity deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting opportunity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete opportunity',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
