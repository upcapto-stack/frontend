import { NextRequest, NextResponse } from 'next/server'

// Get all leads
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
      },
      {
        id: 'LEAD-002',
        name: 'Priya Sharma',
        company: 'XYZ Ltd',
        email: 'priya@xyz.com',
        phone: '+91-9876543211',
        source: 'Referral',
        status: 'Warm',
        score: 7.5,
        value: 300000,
        assignedTo: 'Sarah Brown',
        lastContact: '2024-01-14',
        nextFollowUp: '2024-01-18',
        createdAt: '2024-01-12',
        updatedAt: '2024-01-14',
        notes: 'High priority lead, decision maker'
      },
      {
        id: 'LEAD-003',
        name: 'Amit Singh',
        company: 'DEF Inc',
        email: 'amit@def.com',
        phone: '+91-9876543212',
        source: 'Social',
        status: 'Cold',
        score: 5.5,
        value: 200000,
        assignedTo: 'Mike Johnson',
        lastContact: '2024-01-13',
        nextFollowUp: '2024-01-22',
        createdAt: '2024-01-11',
        updatedAt: '2024-01-13',
        notes: 'Initial contact made, scheduling demo'
      },
      {
        id: 'LEAD-004',
        name: 'Sarah Khan',
        company: 'GHI Co',
        email: 'sarah@ghi.com',
        phone: '+91-9876543213',
        source: 'Website',
        status: 'Hot',
        score: 9.2,
        value: 400000,
        assignedTo: 'John Smith',
        lastContact: '2024-01-12',
        nextFollowUp: '2024-01-17',
        createdAt: '2024-01-09',
        updatedAt: '2024-01-12',
        notes: 'Long-term prospect, needs nurturing'
      },
      {
        id: 'LEAD-005',
        name: 'Mike Roy',
        company: 'JKL Ltd',
        email: 'mike@jkl.com',
        phone: '+91-9876543214',
        source: 'Email',
        status: 'Warm',
        score: 6.8,
        value: 250000,
        assignedTo: 'Sarah Brown',
        lastContact: '2024-01-11',
        nextFollowUp: '2024-01-25',
        createdAt: '2024-01-08',
        updatedAt: '2024-01-11',
        notes: 'Follow up required'
      },
      {
        id: 'LEAD-006',
        name: 'Neha Patel',
        company: 'MNO Enterprises',
        email: 'neha@mno.com',
        phone: '+91-9876543215',
        source: 'Referral',
        status: 'Hot',
        score: 8.9,
        value: 450000,
        assignedTo: 'John Smith',
        lastContact: '2024-01-16',
        nextFollowUp: '2024-01-19',
        createdAt: '2024-01-13',
        updatedAt: '2024-01-16',
        notes: 'Ready to purchase'
      },
      {
        id: 'LEAD-007',
        name: 'Vikram Desai',
        company: 'PQR Solutions',
        email: 'vikram@pqr.com',
        phone: '+91-9876543216',
        source: 'Cold Call',
        status: 'Cold',
        score: 4.2,
        value: 150000,
        assignedTo: 'Mike Johnson',
        lastContact: '2024-01-10',
        nextFollowUp: '2024-01-24',
        createdAt: '2024-01-07',
        updatedAt: '2024-01-10',
        notes: 'Needs more information'
      }
    ]

    // Filter leads based on search parameters
    let filteredLeads = leads

    if (search) {
      filteredLeads = filteredLeads.filter(lead =>
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.company.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase()) ||
        lead.phone.includes(search) ||
        lead.id.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredLeads = filteredLeads.filter(lead => lead.status.toLowerCase() === status.toLowerCase())
    }

    if (source !== 'all') {
      filteredLeads = filteredLeads.filter(lead => lead.source.toLowerCase() === source.toLowerCase())
    }

    if (assignedTo !== 'all') {
      filteredLeads = filteredLeads.filter(lead => lead.assignedTo === assignedTo)
    }

    if (priority !== 'all') {
      const priorityMap: Record<string, string[]> = {
        'high': ['Hot'],
        'medium': ['Warm'],
        'low': ['Cold']
      }
      if (priorityMap[priority]) {
        filteredLeads = filteredLeads.filter(lead => priorityMap[priority].includes(lead.status))
      }
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        leads: paginatedLeads,
        pagination: {
          page,
          limit,
          total: filteredLeads.length,
          pages: Math.ceil(filteredLeads.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch leads'
    }, { status: 500 })
  }
}

// Create new lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newLead = {
      id: `LEAD-${Date.now().toString().slice(-6)}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: body.status || 'New'
    }

    return NextResponse.json({
      success: true,
      data: newLead
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create lead'
    }, { status: 500 })
  }
}

