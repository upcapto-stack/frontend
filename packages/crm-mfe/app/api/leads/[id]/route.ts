import { NextRequest, NextResponse } from 'next/server'

// GET /api/leads/[id] - Get lead by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params

    // Mock lead data - in real implementation, fetch from database
    const leads = {
      'LEAD-001': {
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
        expectedCloseDate: '2024-02-15',
        // Additional detailed information
        contactHistory: [
          {
            date: '2024-01-15',
            type: 'Call',
            description: 'Discussed pricing for bulk order',
            duration: '25 mins',
            outcome: 'Requested formal proposal',
            nextAction: 'Send proposal by Jan 18'
          },
          {
            date: '2024-01-12',
            type: 'Email',
            description: 'Sent product catalog and pricing',
            status: 'Opened',
            engagement: 'High - viewed multiple times'
          },
          {
            date: '2024-01-10',
            type: 'Website',
            description: 'Initial inquiry through contact form',
            source: 'Product page - Progressive Lenses',
            referrer: 'Google Search'
          }
        ],
        activities: [
          {
            id: 'ACT-001',
            type: 'Task',
            title: 'Prepare proposal for Kumar Opticals',
            description: 'Create detailed proposal with bulk pricing',
            dueDate: '2024-01-18',
            status: 'In Progress',
            assignedTo: 'Priya Sharma'
          },
          {
            id: 'ACT-002',
            type: 'Meeting',
            title: 'Product demo scheduled',
            description: 'Demo of progressive lenses and designer frames',
            scheduledDate: '2024-01-22',
            status: 'Scheduled',
            attendees: ['Raj Kumar', 'Priya Sharma']
          }
        ],
        documents: [
          {
            id: 'DOC-001',
            name: 'Initial Inquiry Form',
            type: 'PDF',
            uploadDate: '2024-01-10',
            size: '245 KB'
          },
          {
            id: 'DOC-002',
            name: 'Business Registration Certificate',
            type: 'PDF',
            uploadDate: '2024-01-12',
            size: '1.2 MB'
          }
        ],
        scoreBreakdown: {
          budget: 2.0,
          timeline: 1.0,
          authority: 1.0,
          need: 2.0,
          engagement: 1.5,
          source: 1.0,
          fit: 1.0
        },
        demographics: {
          businessType: 'Retail Chain',
          yearsInBusiness: 12,
          numberOfStores: 5,
          averageMonthlyRevenue: 2500000,
          primaryLocation: 'Urban',
          targetMarket: 'Premium'
        }
      },
      'LEAD-002': {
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
        expectedCloseDate: '2024-02-28',
        contactHistory: [
          {
            date: '2024-01-14',
            type: 'Call',
            description: 'Follow-up call after referral',
            duration: '15 mins',
            outcome: 'Interested in demo',
            nextAction: 'Schedule demo'
          }
        ],
        activities: [
          {
            id: 'ACT-003',
            type: 'Demo',
            title: 'Product demonstration',
            description: 'Demo of single vision lenses and basic frames',
            scheduledDate: '2024-01-18',
            status: 'Scheduled',
            assignedTo: 'Amit Singh'
          }
        ],
        documents: [],
        scoreBreakdown: {
          budget: 1.0,
          timeline: 1.0,
          authority: 0.5,
          need: 1.5,
          engagement: 1.0,
          source: 1.5,
          fit: 1.0
        },
        demographics: {
          businessType: 'Independent Store',
          yearsInBusiness: 6,
          numberOfStores: 1,
          averageMonthlyRevenue: 400000,
          primaryLocation: 'Suburban',
          targetMarket: 'Mid-range'
        }
      }
    }

    const lead = leads[leadId as keyof typeof leads]

    if (!lead) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Lead not found',
          message: `Lead with ID ${leadId} does not exist`
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: lead,
      message: 'Lead details retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch lead',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/leads/[id] - Update lead by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params
    const body = await request.json()

    // In real implementation, check if lead exists and update
    const updatedLead = {
      id: leadId,
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating lead:', leadId, updatedLead)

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

// DELETE /api/leads/[id] - Delete lead by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params

    // In real implementation, check if lead exists and delete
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
