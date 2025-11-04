import { NextRequest, NextResponse } from 'next/server'

// Get all territories
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const region = searchParams.get('region') || 'all'

    // Mock data - in real implementation, this would come from database
    const territories = [
      {
        id: 'TERR-001',
        name: 'North India',
        code: 'NORTH-IND',
        region: 'North',
        status: 'Active',
        manager: 'Raj Kumar',
        assignedSalesReps: ['John Smith', 'Priya Sharma'],
        totalCustomers: 245,
        totalRevenue: 4500000,
        targetRevenue: 5000000,
        description: 'Covers Delhi, Haryana, Punjab, Himachal Pradesh',
        states: ['Delhi', 'Haryana', 'Punjab', 'Himachal Pradesh'],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: 'TERR-002',
        name: 'South India',
        code: 'SOUTH-IND',
        region: 'South',
        status: 'Active',
        manager: 'Priya Sharma',
        assignedSalesReps: ['Sarah Brown', 'Mike Johnson'],
        totalCustomers: 320,
        totalRevenue: 6200000,
        targetRevenue: 7000000,
        description: 'Covers Karnataka, Tamil Nadu, Kerala, Andhra Pradesh',
        states: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh'],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-20'
      },
      {
        id: 'TERR-003',
        name: 'West India',
        code: 'WEST-IND',
        region: 'West',
        status: 'Active',
        manager: 'Amit Singh',
        assignedSalesReps: ['David Lee', 'Jennifer Davis'],
        totalCustomers: 280,
        totalRevenue: 5800000,
        targetRevenue: 6000000,
        description: 'Covers Maharashtra, Gujarat, Goa',
        states: ['Maharashtra', 'Gujarat', 'Goa'],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-18'
      },
      {
        id: 'TERR-004',
        name: 'East India',
        code: 'EAST-IND',
        region: 'East',
        status: 'Active',
        manager: 'Neha Patel',
        assignedSalesReps: ['Mike Wilson'],
        totalCustomers: 180,
        totalRevenue: 3200000,
        targetRevenue: 4000000,
        description: 'Covers West Bengal, Odisha, Jharkhand',
        states: ['West Bengal', 'Odisha', 'Jharkhand'],
        createdAt: '2024-01-01',
        updatedAt: '2024-01-10'
      },
      {
        id: 'TERR-005',
        name: 'Central India',
        code: 'CENTRAL-IND',
        region: 'Central',
        status: 'Pending',
        manager: 'Vikram Desai',
        assignedSalesReps: ['Lisa Wilson'],
        totalCustomers: 150,
        totalRevenue: 2500000,
        targetRevenue: 3500000,
        description: 'Covers Madhya Pradesh, Chhattisgarh',
        states: ['Madhya Pradesh', 'Chhattisgarh'],
        createdAt: '2024-02-01',
        updatedAt: '2024-02-01'
      }
    ]

    // Filter territories based on search parameters
    let filteredTerritories = territories

    if (search) {
      filteredTerritories = filteredTerritories.filter(territory =>
        territory.name.toLowerCase().includes(search.toLowerCase()) ||
        territory.code.toLowerCase().includes(search.toLowerCase()) ||
        territory.manager.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredTerritories = filteredTerritories.filter(territory => 
        territory.status.toLowerCase() === status.toLowerCase()
      )
    }

    if (region !== 'all') {
      filteredTerritories = filteredTerritories.filter(territory => 
        territory.region.toLowerCase() === region.toLowerCase()
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedTerritories = filteredTerritories.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        territories: paginatedTerritories,
        pagination: {
          page,
          limit,
          total: filteredTerritories.length,
          pages: Math.ceil(filteredTerritories.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch territories'
    }, { status: 500 })
  }
}

// Create new territory
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newTerritory = {
      id: `TERR-${Date.now().toString().slice(-6)}`,
      code: body.code || `TERR-${Date.now().toString().slice(-6)}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: body.status || 'Draft'
    }

    return NextResponse.json({
      success: true,
      data: newTerritory
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create territory'
    }, { status: 500 })
  }
}

