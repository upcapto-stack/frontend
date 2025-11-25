import { NextRequest, NextResponse } from 'next/server'

// POST /api/leads/[id]/convert - Convert lead to customer
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params
    const body = await request.json()

    // Mock lead data - in real implementation, fetch from database
    const mockLead = {
      id: leadId,
      name: 'Raj Kumar',
      company: 'Kumar Opticals',
      email: 'raj@kumaropticals.com',
      phone: '+91-9876543210',
      source: 'Website',
      status: 'Hot',
      value: 500000,
      assignedTo: 'Priya Sharma',
      requirements: ['Progressive Lenses', 'Designer Frames', 'Bulk Pricing'],
      budget: 500000,
      timeline: '2-3 months',
      notes: 'Interested in enterprise solution for 5 stores'
    }

    // Validate conversion data
    const conversionData = {
      conversionReason: body.conversionReason || 'Qualified lead',
      initialOrderValue: body.initialOrderValue || mockLead.value,
      paymentTerms: body.paymentTerms || 'Net 30',
      creditLimit: body.creditLimit || mockLead.budget,
      segment: body.segment || 'Enterprise',
      assignedSalesRep: body.assignedSalesRep || mockLead.assignedTo,
      notes: body.notes || mockLead.notes,
      ...body
    }

    // Generate customer ID
    const customerId = `CUST-${Date.now().toString().slice(-6)}`

    // Create customer object from lead data
    const newCustomer = {
      id: customerId,
      name: mockLead.name,
      company: mockLead.company,
      email: mockLead.email,
      phone: mockLead.phone,
      address: conversionData.address || '',
      segment: conversionData.segment,
      status: 'Active',
      totalOrders: 0,
      totalValue: 0,
      lastOrderDate: null,
      registrationDate: new Date().toISOString().split('T')[0],
      loyaltyPoints: 0,
      preferredProducts: mockLead.requirements,
      assignedSalesRep: conversionData.assignedSalesRep,
      creditLimit: conversionData.creditLimit,
      outstandingAmount: 0,
      paymentTerms: conversionData.paymentTerms,
      notes: conversionData.notes,
      // Conversion tracking
      convertedFromLead: leadId,
      conversionDate: new Date().toISOString(),
      conversionReason: conversionData.conversionReason,
      leadSource: mockLead.source,
      initialValue: conversionData.initialOrderValue,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Create conversion record
    const conversionRecord = {
      id: `CONV-${Date.now().toString().slice(-6)}`,
      leadId: leadId,
      customerId: customerId,
      convertedBy: conversionData.assignedSalesRep,
      conversionDate: new Date().toISOString(),
      conversionValue: conversionData.initialOrderValue,
      conversionReason: conversionData.conversionReason,
      leadSource: mockLead.source,
      leadScore: 9.5, // From original lead
      timeToConversion: calculateTimeToConversion('2024-01-10'), // Lead creation date
      notes: conversionData.notes,
      status: 'Completed'
    }

    // In real implementation:
    // 1. Create customer record in database
    // 2. Update lead status to 'Converted'
    // 3. Create conversion tracking record
    // 4. Trigger notifications/workflows
    // 5. Update sales pipeline metrics

    console.log('Converting lead to customer:', {
      leadId,
      customerId,
      conversionRecord
    })

    return NextResponse.json({
      success: true,
      data: {
        customer: newCustomer,
        conversion: conversionRecord,
        message: 'Lead converted to customer successfully'
      },
      message: `Lead ${leadId} converted to customer ${customerId}`
    }, { status: 201 })

  } catch (error) {
    console.error('Error converting lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to convert lead',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// Helper function to calculate time to conversion
function calculateTimeToConversion(leadCreationDate: string): number {
  const creationDate = new Date(leadCreationDate)
  const conversionDate = new Date()
  const timeDiff = conversionDate.getTime() - creationDate.getTime()
  return Math.ceil(timeDiff / (1000 * 3600 * 24)) // Days
}

// GET /api/leads/[id]/convert - Get conversion eligibility and preview
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params

    // Mock lead data - in real implementation, fetch from database
    const mockLead = {
      id: leadId,
      name: 'Raj Kumar',
      company: 'Kumar Opticals',
      email: 'raj@kumaropticals.com',
      phone: '+91-9876543210',
      source: 'Website',
      status: 'Hot',
      score: 9.5,
      value: 500000,
      probability: 85,
      stage: 'Proposal',
      assignedTo: 'Priya Sharma',
      requirements: ['Progressive Lenses', 'Designer Frames', 'Bulk Pricing'],
      budget: 500000,
      timeline: '2-3 months',
      decisionMaker: true
    }

    // Check conversion eligibility
    const eligibilityChecks = {
      minimumScore: mockLead.score >= 7.0,
      hotOrWarmStatus: ['Hot', 'Warm'].includes(mockLead.status),
      hasRequirements: mockLead.requirements.length > 0,
      hasBudget: mockLead.budget > 0,
      isDecisionMaker: mockLead.decisionMaker,
      advancedStage: ['Proposal', 'Negotiation', 'Closing'].includes(mockLead.stage)
    }

    const isEligible = Object.values(eligibilityChecks).every(check => check)

    // Generate conversion preview
    const conversionPreview = {
      eligibility: {
        isEligible,
        checks: eligibilityChecks,
        score: mockLead.score,
        recommendation: isEligible 
          ? 'Lead is ready for conversion' 
          : 'Lead needs more qualification before conversion'
      },
      proposedCustomer: {
        name: mockLead.name,
        company: mockLead.company,
        email: mockLead.email,
        phone: mockLead.phone,
        segment: mockLead.budget > 500000 ? 'Enterprise' : 'SMB',
        creditLimit: mockLead.budget,
        paymentTerms: 'Net 30',
        assignedSalesRep: mockLead.assignedTo,
        preferredProducts: mockLead.requirements,
        initialOrderValue: mockLead.value
      },
      conversionMetrics: {
        leadAge: calculateTimeToConversion('2024-01-10'),
        touchpoints: 5, // Number of interactions
        engagementScore: 8.5,
        conversionProbability: mockLead.probability
      },
      nextSteps: isEligible ? [
        'Prepare customer onboarding documents',
        'Set up customer account in system',
        'Schedule initial order discussion',
        'Assign dedicated account manager'
      ] : [
        'Continue lead nurturing',
        'Address remaining objections',
        'Provide additional product information',
        'Schedule follow-up meetings'
      ]
    }

    return NextResponse.json({
      success: true,
      data: conversionPreview,
      message: 'Conversion eligibility checked successfully'
    })

  } catch (error) {
    console.error('Error checking conversion eligibility:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check conversion eligibility',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
