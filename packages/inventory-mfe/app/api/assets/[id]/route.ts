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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const asset = mockAssets.find(a => a.id === id)
    
    if (!asset) {
      return NextResponse.json(
        { error: 'Asset not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(asset)
  } catch (error) {
    console.error('Error fetching asset:', error)
    return NextResponse.json(
      { error: 'Failed to fetch asset' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    
    const assetIndex = mockAssets.findIndex(a => a.id === id)
    
    if (assetIndex === -1) {
      return NextResponse.json(
        { error: 'Asset not found' },
        { status: 404 }
      )
    }

    // Update asset
    const updatedAsset = {
      ...mockAssets[assetIndex],
      ...body,
      updatedAt: new Date().toISOString()
    }

    mockAssets[assetIndex] = updatedAsset

    return NextResponse.json(updatedAsset)
  } catch (error) {
    console.error('Error updating asset:', error)
    return NextResponse.json(
      { error: 'Failed to update asset' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const assetIndex = mockAssets.findIndex(a => a.id === id)
    
    if (assetIndex === -1) {
      return NextResponse.json(
        { error: 'Asset not found' },
        { status: 404 }
      )
    }

    // Remove asset
    mockAssets.splice(assetIndex, 1)

    return NextResponse.json({ message: 'Asset deleted successfully' })
  } catch (error) {
    console.error('Error deleting asset:', error)
    return NextResponse.json(
      { error: 'Failed to delete asset' },
      { status: 500 }
    )
  }
}
