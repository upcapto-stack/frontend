import { NextRequest, NextResponse } from 'next/server'

// Mock data for development
const mockMaintenanceRecords = [
  {
    id: 'MNT001',
    assetId: 'AST001',
    assetName: 'Dell Laptop XPS 13',
    type: 'Software Update',
    description: 'Regular system maintenance and security updates',
    scheduledDate: '2024-02-15',
    completedDate: '2024-01-10',
    cost: 0,
    status: 'completed',
    priority: 'medium',
    technician: 'John Smith',
    notes: 'All updates applied successfully',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 'MNT002',
    assetId: 'AST002',
    assetName: 'Office Chair',
    type: 'Hardware Repair',
    description: 'Battery replacement and cleaning',
    scheduledDate: '2024-02-20',
    cost: 3500,
    status: 'scheduled',
    priority: 'high',
    technician: 'Mike Johnson',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'MNT003',
    assetId: 'AST003',
    assetName: 'Printer HP LaserJet',
    type: 'Hardware Maintenance',
    description: 'Toner replacement and cleaning',
    scheduledDate: '2024-01-25',
    cost: 1200,
    status: 'overdue',
    priority: 'critical',
    technician: 'Sarah Wilson',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z'
  },
  {
    id: 'MNT004',
    assetId: 'AST004',
    assetName: 'Projector Epson',
    type: 'Software Update',
    description: 'Firmware update and calibration',
    scheduledDate: '2024-02-10',
    cost: 0,
    status: 'in-progress',
    priority: 'medium',
    technician: 'David Brown',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-01-25T10:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const assetId = searchParams.get('assetId')
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    
    let records = [...mockMaintenanceRecords]
    
    if (assetId) {
      records = records.filter(r => r.assetId === assetId)
    }
    
    if (status && status !== 'all') {
      records = records.filter(r => r.status === status)
    }
    
    if (priority && priority !== 'all') {
      records = records.filter(r => r.priority === priority)
    }

    return NextResponse.json(records)
  } catch (error) {
    console.error('Error fetching maintenance records:', error)
    return NextResponse.json(
      { error: 'Failed to fetch maintenance records' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.assetId || !body.type || !body.scheduledDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new maintenance record
    const newRecord = {
      id: `MNT${String(mockMaintenanceRecords.length + 1).padStart(3, '0')}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In a real application, you would save to database here
    mockMaintenanceRecords.push(newRecord)

    return NextResponse.json(newRecord, { status: 201 })
  } catch (error) {
    console.error('Error creating maintenance record:', error)
    return NextResponse.json(
      { error: 'Failed to create maintenance record' },
      { status: 500 }
    )
  }
}
