import { NextRequest, NextResponse } from 'next/server'

// Get all contracts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const type = searchParams.get('type') || 'all'

    // Mock data - in real implementation, this would come from database
    const contracts = [
      {
        id: 'CONT-001',
        contractNumber: 'CONT-2024-001',
        customerName: 'ABC Corporation',
        customerCompany: 'ABC Corp',
        contractType: 'Sales',
        status: 'Active',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        totalValue: 500000,
        amountReceived: 250000,
        amountPending: 250000,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15',
        description: 'Annual sales contract for optical products'
      },
      {
        id: 'CONT-002',
        contractNumber: 'CONT-2024-002',
        customerName: 'XYZ Ltd',
        customerCompany: 'XYZ Limited',
        contractType: 'Service',
        status: 'Pending',
        startDate: '2024-02-01',
        endDate: '2024-11-30',
        totalValue: 300000,
        amountReceived: 0,
        amountPending: 300000,
        createdAt: '2024-01-20',
        updatedAt: '2024-01-20',
        description: 'Service contract for maintenance'
      },
      {
        id: 'CONT-003',
        contractNumber: 'CONT-2024-003',
        customerName: 'Tech Solutions Inc',
        customerCompany: 'Tech Solutions',
        contractType: 'Sales',
        status: 'Completed',
        startDate: '2023-01-01',
        endDate: '2023-12-31',
        totalValue: 750000,
        amountReceived: 750000,
        amountPending: 0,
        createdAt: '2023-01-01',
        updatedAt: '2023-12-31',
        description: 'Previous year sales contract'
      },
      {
        id: 'CONT-004',
        contractNumber: 'CONT-2024-004',
        customerName: 'Global Enterprises',
        customerCompany: 'Global Ent',
        contractType: 'Sales',
        status: 'Active',
        startDate: '2024-03-01',
        endDate: '2025-02-28',
        totalValue: 1000000,
        amountReceived: 500000,
        amountPending: 500000,
        createdAt: '2024-03-01',
        updatedAt: '2024-03-01',
        description: 'Multi-year sales contract'
      },
      {
        id: 'CONT-005',
        contractNumber: 'CONT-2024-005',
        customerName: 'Startup Co',
        customerCompany: 'Startup Co',
        contractType: 'Service',
        status: 'Pending',
        startDate: '2024-04-01',
        endDate: '2024-09-30',
        totalValue: 150000,
        amountReceived: 0,
        amountPending: 150000,
        createdAt: '2024-01-25',
        updatedAt: '2024-01-25',
        description: 'Short-term service contract'
      }
    ]

    // Filter contracts based on search parameters
    let filteredContracts = contracts

    if (search) {
      filteredContracts = filteredContracts.filter(contract =>
        contract.contractNumber.toLowerCase().includes(search.toLowerCase()) ||
        contract.customerName.toLowerCase().includes(search.toLowerCase()) ||
        contract.customerCompany.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredContracts = filteredContracts.filter(contract => 
        contract.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (type !== 'all') {
      filteredContracts = filteredContracts.filter(contract => 
        contract.contractType.toLowerCase() === type.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedContracts = filteredContracts.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        contracts: paginatedContracts,
        pagination: {
          page,
          limit,
          total: filteredContracts.length,
          pages: Math.ceil(filteredContracts.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch contracts'
    }, { status: 500 })
  }
}

// Create new contract
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newContract = {
      id: `CONT-${Date.now().toString().slice(-6)}`,
      contractNumber: `CONT-2024-${Date.now().toString().slice(-6)}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: body.status || 'Draft'
    }

    return NextResponse.json({
      success: true,
      data: newContract
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create contract'
    }, { status: 500 })
  }
}

