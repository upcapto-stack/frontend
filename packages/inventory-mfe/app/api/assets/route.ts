import { NextRequest, NextResponse } from 'next/server'

// Mock data for development
const mockAssets = [
  {
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    description: 'High-performance business laptop with 16GB RAM and 512GB SSD',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    department: 'IT Department',
    purchaseDate: '2024-01-15',
    purchasePrice: 85000,
    serialNumber: 'DL123456789',
    warrantyUntil: '2027-01-15',
    supplier: 'Tech Solutions Ltd',
    brand: 'Dell',
    model: 'XPS 13',
    color: 'Silver',
    material: 'Aluminum',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'AST002',
    name: 'Office Chair',
    description: 'Ergonomic office chair with lumbar support',
    category: 'Furniture',
    condition: 'Good',
    status: 'Assigned',
    assignedTo: 'John Doe',
    location: 'Head Office',
    department: 'IT Department',
    purchaseDate: '2024-01-10',
    purchasePrice: 15000,
    serialNumber: 'OC789012345',
    warrantyUntil: '2025-01-10',
    supplier: 'Furniture World',
    brand: 'Herman Miller',
    model: 'Aeron',
    color: 'Black',
    material: 'Mesh',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 'AST003',
    name: 'Printer HP LaserJet',
    description: 'High-speed laser printer for office use',
    category: 'IT Equipment',
    condition: 'Fair',
    status: 'Maintenance',
    location: 'Head Office',
    department: 'IT Department',
    purchaseDate: '2023-12-01',
    purchasePrice: 25000,
    serialNumber: 'HP456789123',
    warrantyUntil: '2025-12-01',
    supplier: 'Office Supplies Co',
    brand: 'HP',
    model: 'LaserJet Pro',
    color: 'White',
    material: 'Plastic',
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: '2023-12-01T10:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''
    const condition = searchParams.get('condition') || ''
    const location = searchParams.get('location') || ''
    const brand = searchParams.get('brand') || ''
    const assignedTo = searchParams.get('assignedTo') || ''
    const dateFrom = searchParams.get('dateFrom') || ''
    const dateTo = searchParams.get('dateTo') || ''
    const priceFrom = searchParams.get('priceFrom') || ''
    const priceTo = searchParams.get('priceTo') || ''
    const sortBy = searchParams.get('sortBy') || 'id'
    const sortOrder = searchParams.get('sortOrder') || 'asc'

    // Filter assets
    let filteredAssets = [...mockAssets]

    if (search) {
      filteredAssets = filteredAssets.filter(asset =>
        asset.name.toLowerCase().includes(search.toLowerCase()) ||
        asset.id.toLowerCase().includes(search.toLowerCase()) ||
        asset.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
        asset.brand?.toLowerCase().includes(search.toLowerCase()) ||
        asset.model?.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category && category !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.category === category)
    }

    if (status && status !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.status === status)
    }

    if (condition && condition !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.condition === condition)
    }

    if (location && location !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.location === location)
    }

    if (brand && brand !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.brand === brand)
    }

    if (assignedTo && assignedTo !== 'all') {
      filteredAssets = filteredAssets.filter(asset => asset.assignedTo === assignedTo)
    }

    if (dateFrom) {
      filteredAssets = filteredAssets.filter(asset => asset.purchaseDate >= dateFrom)
    }

    if (dateTo) {
      filteredAssets = filteredAssets.filter(asset => asset.purchaseDate <= dateTo)
    }

    if (priceFrom) {
      filteredAssets = filteredAssets.filter(asset => asset.purchasePrice >= parseInt(priceFrom))
    }

    if (priceTo) {
      filteredAssets = filteredAssets.filter(asset => asset.purchasePrice <= parseInt(priceTo))
    }

    // Sort assets
    filteredAssets.sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case 'id':
          aValue = a.id
          bValue = b.id
          break
        case 'name':
          aValue = a.name
          bValue = b.name
          break
        case 'category':
          aValue = a.category
          bValue = b.category
          break
        case 'purchaseDate':
          aValue = new Date(a.purchaseDate)
          bValue = new Date(b.purchaseDate)
          break
        case 'purchasePrice':
          aValue = a.purchasePrice
          bValue = b.purchasePrice
          break
        default:
          aValue = a.id
          bValue = b.id
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    // Paginate
    const total = filteredAssets.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedAssets = filteredAssets.slice(startIndex, endIndex)

    return NextResponse.json({
      assets: paginatedAssets,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('Error fetching assets:', error)
    return NextResponse.json(
      { error: 'Failed to fetch assets' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.category || !body.condition || !body.status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new asset
    const newAsset = {
      id: `AST${String(mockAssets.length + 1).padStart(3, '0')}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In a real application, you would save to database here
    mockAssets.push(newAsset)

    return NextResponse.json(newAsset, { status: 201 })
  } catch (error) {
    console.error('Error creating asset:', error)
    return NextResponse.json(
      { error: 'Failed to create asset' },
      { status: 500 }
    )
  }
}
