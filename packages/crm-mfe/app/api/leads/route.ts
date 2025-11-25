import { NextRequest, NextResponse } from 'next/server'

// GET /api/leads - Get all leads
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const source = searchParams.get('source') || 'all'
    const assignedTo = searchParams.get('assignedTo') || 'all'
    const priority = searchParams.get('priority') || 'all'

    // Mock data - in real implementation, this would come from database
    const leads = [
      {
        id: 'LEAD-001',
        name: 'Raj Kumar',
        company: 'Kumar Opticals',
        email: 'raj@kumaropticals.com',
        phone: '+91-9876543210',
        source: 'Website',
        status: 'Hot',
        priority: 'High',
        score: 9.5,
        value: 500000,
        assignedTo: 'Priya Sharma',
        lastContact: '2024-01-15',
        nextFollowUp: '2024-01-20',
        createdAt: '2024-01-10',
        updatedAt: '2024-01-15',
        notes: 'Interested in enterprise solution for 5 stores',
        requirements: ['Progressive Lenses', 'Designer Frames', 'Bulk Pricing'],
        budget: 500000,
        timeline: '2-3 months',
        decisionMaker: true,
        competitors: ['LensKart', 'Titan Eyeplus'],
        stage: 'Proposal',
        probability: 85,
        expectedCloseDate: '2024-02-15'
      },
      {
        id: 'LEAD-002',
        name: 'Priya Sharma',
        company: 'Sharma Vision Center',
        email: 'priya@sharmavision.com',
        phone: '+91-9876543211',
        source: 'Referral',
        status: 'Warm',
        priority: 'Medium',
        score: 7.5,
        value: 300000,
        assignedTo: 'Amit Singh',
        lastContact: '2024-01-14',
        nextFollowUp: '2024-01-18',
        createdAt: '2024-01-12',
        updatedAt: '2024-01-14',
        notes: 'Referred by existing customer, needs demo',
        requirements: ['Single Vision Lenses', 'Basic Frames'],
        budget: 300000,
        timeline: '1-2 months',
        decisionMaker: false,
        competitors: ['Local suppliers'],
        stage: 'Demo',
        probability: 65,
        expectedCloseDate: '2024-02-28'
      },
      {
        id: 'LEAD-003',
        name: 'Amit Singh',
        company: 'Singh Eye Care',
        email: 'amit@singheyecare.com',
        phone: '+91-9876543212',
        source: 'Trade Show',
        status: 'Cold',
        priority: 'Low',
        score: 4.5,
        value: 150000,
        assignedTo: 'Neha Gupta',
        lastContact: '2024-01-10',
        nextFollowUp: '2024-01-25',
        createdAt: '2024-01-08',
        updatedAt: '2024-01-10',
        notes: 'Met at optical trade show, initial interest',
        requirements: ['Contact Lenses', 'Sunglasses'],
        budget: 150000,
        timeline: '3-6 months',
        decisionMaker: true,
        competitors: ['Unknown'],
        stage: 'Qualification',
        probability: 25,
        expectedCloseDate: '2024-04-30'
      },
      {
        id: 'LEAD-004',
        name: 'Dr. Sunita Patel',
        company: 'Patel Eye Hospital',
        email: 'sunita@pateleyehospital.com',
        phone: '+91-9876543213',
        source: 'LinkedIn',
        status: 'Hot',
        priority: 'High',
        score: 9.0,
        value: 750000,
        assignedTo: 'Rohit Sharma',
        lastContact: '2024-01-16',
        nextFollowUp: '2024-01-19',
        createdAt: '2024-01-05',
        updatedAt: '2024-01-16',
        notes: 'Medical professional, needs specialized products',
        requirements: ['Medical Grade Lenses', 'Surgical Equipment'],
        budget: 750000,
        timeline: '1 month',
        decisionMaker: true,
        competitors: ['Zeiss', 'Essilor'],
        stage: 'Negotiation',
        probability: 90,
        expectedCloseDate: '2024-02-05'
      },
      {
        id: 'LEAD-005',
        name: 'Optical World Chain',
        company: 'Optical World Retail',
        email: 'procurement@opticalworld.com',
        phone: '+91-9876543214',
        source: 'Cold Call',
        status: 'Warm',
        priority: 'High',
        score: 8.0,
        value: 1200000,
        assignedTo: 'Kavya Reddy',
        lastContact: '2024-01-13',
        nextFollowUp: '2024-01-22',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-13',
        notes: 'Large retail chain, potential for ongoing business',
        requirements: ['All Product Categories', 'Volume Discounts'],
        budget: 1200000,
        timeline: '2-4 months',
        decisionMaker: false,
        competitors: ['Multiple suppliers'],
        stage: 'Proposal',
        probability: 70,
        expectedCloseDate: '2024-03-15'
      }
    ]

    // Apply filters
    let filteredLeads = leads
    
    if (search) {
      filteredLeads = filteredLeads.filter(lead =>
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.company.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredLeads = filteredLeads.filter(lead => 
        lead.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (source !== 'all') {
      filteredLeads = filteredLeads.filter(lead => 
        lead.source.toLowerCase() === source.toLowerCase()
      )
    }

    if (assignedTo !== 'all') {
      filteredLeads = filteredLeads.filter(lead => 
        lead.assignedTo.toLowerCase().includes(assignedTo.toLowerCase())
      )
    }

    if (priority !== 'all') {
      filteredLeads = filteredLeads.filter(lead => 
        lead.priority.toLowerCase() === priority.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

    // Calculate stats
    const stats = {
      total: filteredLeads.length,
      hot: filteredLeads.filter(l => l.status === 'Hot').length,
      warm: filteredLeads.filter(l => l.status === 'Warm').length,
      cold: filteredLeads.filter(l => l.status === 'Cold').length,
      totalValue: filteredLeads.reduce((sum, l) => sum + l.value, 0),
      avgScore: filteredLeads.length > 0 
        ? filteredLeads.reduce((sum, l) => sum + l.score, 0) / filteredLeads.length
        : 0,
      conversionRate: filteredLeads.length > 0 
        ? (filteredLeads.filter(l => l.probability > 80).length / filteredLeads.length) * 100
        : 0
    }

    return NextResponse.json({
      success: true,
      data: {
        leads: paginatedLeads,
        pagination: {
          page,
          limit,
          total: filteredLeads.length,
          pages: Math.ceil(filteredLeads.length / limit),
          hasNext: endIndex < filteredLeads.length,
          hasPrev: page > 1
        },
        stats
      },
      message: 'Leads retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leads',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/leads - Create new lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'company']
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

    // Generate lead ID
    const leadId = `LEAD-${Date.now().toString().slice(-6)}`

    // Calculate lead score based on various factors
    const calculateLeadScore = (leadData: { budget?: number; source?: string; decisionMaker?: boolean; timeline?: string }) => {
      let score = 5.0 // Base score
      
      // Budget factor
      if (leadData.budget && leadData.budget > 500000) score += 2.0
      else if (leadData.budget && leadData.budget > 200000) score += 1.0
      
      // Source factor
      if (leadData.source === 'Referral') score += 1.5
      else if (leadData.source === 'Website') score += 1.0
      
      // Decision maker factor
      if (leadData.decisionMaker) score += 1.0
      
      // Timeline factor
      if (leadData.timeline === '1 month') score += 1.5
      else if (leadData.timeline === '1-2 months') score += 1.0
      
      return Math.min(score, 10.0) // Cap at 10.0
    }

    // Create lead object
    const newLead = {
      id: leadId,
      name: body.name,
      company: body.company,
      email: body.email,
      phone: body.phone,
      source: body.source || 'Unknown',
      status: 'Cold', // Default status for new leads
      priority: body.priority || 'Medium',
      score: calculateLeadScore(body),
      value: body.value || 0,
      assignedTo: body.assignedTo || 'Unassigned',
      lastContact: new Date().toISOString().split('T')[0],
      nextFollowUp: body.nextFollowUp || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notes: body.notes || '',
      requirements: body.requirements || [],
      budget: body.budget || 0,
      timeline: body.timeline || 'Unknown',
      decisionMaker: body.decisionMaker || false,
      competitors: body.competitors || [],
      stage: 'Qualification',
      probability: 25, // Default probability for new leads
      expectedCloseDate: body.expectedCloseDate || null
    }

    // In real implementation, save to database
    console.log('Creating lead:', newLead)

    return NextResponse.json({
      success: true,
      data: newLead,
      message: 'Lead created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create lead',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/leads - Update lead
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Lead ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, update in database
    const updatedLead = {
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating lead:', updatedLead)

    return NextResponse.json({
      success: true,
      data: updatedLead,
      message: 'Lead updated successfully'
    })

  } catch (error) {
    console.error('Error updating lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update lead',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/leads - Delete lead
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const leadId = searchParams.get('id')
    
    if (!leadId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Lead ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting lead:', leadId)

    return NextResponse.json({
      success: true,
      message: 'Lead deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete lead',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
