import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// POST /api/users/{id}/suspend - REMOVED: Platform Admin cannot suspend tenant users
// Tenant users must be managed by tenant admins within their own tenant context
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot suspend tenant users. User management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

