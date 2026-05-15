# ETELIOS CODEBASE EXTRACTION — FULL ANALYSIS PASS (recorded in-repo)

This file is **machine-generated** from the workspace by `tools/generate-etelios-extraction-doc.mjs`.

**Workspace:** `/Users/yuvrajsingh/Documents/hrms-frontend`  
**Note:** This repository is the **frontend monorepo** only. Paths like `services/sales/`, Kong YAML, and ORM `models/` **often do not exist here** — the generator records **FILE NOT FOUND** or empty command output where applicable.

Regenerate:

```bash
node tools/generate-etelios-extraction-doc.mjs
```


══════════════════════════════════════════
SECTION 1: BACKEND — P0 BUG VERIFICATION
══════════════════════════════════════════

## 1A — Sales Order Stub (most critical bug)

**Command: find . -name "server.js" -not -path "*/node_modules/*"**

```
packages/hrms-mfe/server.js
packages/sales-mfe/server.js
packages/crm-mfe/server.js
packages/shell/server.js
packages/inventory-mfe/server.js
packages/financial-mfe/server.js
packages/admin-mfe/server.js
```

**FILE:** `packages/shell/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3000', 10)

// Create Next.js app
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      const { pathname, query } = parsedUrl

      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/crm-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3001', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/hrms-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3002', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/inventory-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3005', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/financial-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3004', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/sales-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3006', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**FILE:** `packages/admin-mfe/server.js`
**LINES:** 32
**CONTENT:**

```
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT || '3007', 10)

// For separate app services, no basePath needed (each service has its own domain)
// Create Next.js app (no basePath needed)
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      
      // Handle all routes - Next.js will handle routing internally
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```
**POST /api/sales/orders registration**

**None of the `server.js` files register HTTP routes.** Next.js registers `POST` on same-origin path via App Router.

**Related (mock create):** `packages/sales-mfe/app/api/orders/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'

// Get all orders
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const type = searchParams.get('type') || 'all'
    const priority = searchParams.get('priority') || 'all'
    const customer = searchParams.get('customer') || 'all'
    const salesRep = searchParams.get('salesRep') || 'all'

    // Mock data - in real implementation, this would come from database
    const orders = [
      {
        id: '1',
        orderNumber: 'SO-2024-001',
        customer: 'ABC Corp',
        customerCompany: 'ABC Corporation',
        date: '2024-01-15',
        amount: 125000,
        status: 'processing',
        paymentStatus: 'pending',
        salesRep: 'John Smith',
        priority: 'high',
        items: 4,
        deliveryDate: '2024-02-15',
        type: 'sales',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        orderNumber: 'PO-2024-002',
        customer: 'XYZ Suppliers',
        customerCompany: 'XYZ Suppliers Ltd',
        date: '2024-01-14',
        amount: 180000,
        status: 'approved',
        paymentStatus: 'partial',
        salesRep: 'Mike Johnson',
        priority: 'medium',
        items: 3,
        deliveryDate: '2024-02-14',
        type: 'purchase',
        createdAt: '2024-01-14',
        updatedAt: '2024-01-14'
      },
      {
        id: '3',
        orderNumber: 'SO-2024-003',
        customer: 'Tech Solutions',
        customerCompany: 'Tech Solutions Inc',
        date: '2024-01-13',
        amount: 320000,
        status: 'shipped',
        paymentStatus: 'paid',
        salesRep: 'Sarah Brown',
        priority: 'critical',
        items: 6,
        deliveryDate: '2024-02-13',
        type: 'sales',
        createdAt: '2024-01-13',
        updatedAt: '2024-01-13'
      }
    ]

    // Filter orders based on search parameters
    let filteredOrders = orders

    if (search) {
      filteredOrders = filteredOrders.filter(order =>
        order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.customerCompany.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (status !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.status === status)
    }

    if (type !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.type === type)
    }

    if (priority !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.priority === priority)
    }

    if (customer !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.customer === customer)
    }

    if (salesRep !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.salesRep === salesRep)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedOrders = filteredOrders.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: {
        orders: paginatedOrders,
        pagination: {
          page,
          limit,
          total: filteredOrders.length,
          pages: Math.ceil(filteredOrders.length / limit)
        }
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch orders'
    }, { status: 500 })
  }
}

// Create new order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Mock data - in real implementation, this would save to database
    const newOrder = {
      id: `SO-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft'
    }

    return NextResponse.json({
      success: true,
      data: newOrder
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to create order'
    }, { status: 500 })
  }
}
```

**Which server.js contains POST /api/sales/orders:** **None.**  
**Where mock create lives:** `packages/sales-mfe/app/api/orders/route.ts` — `POST` handler (see CONTENT above); comment states mock — there is **no** separate "real controller blocked" in `server.js`.
## 1B — Notification Service Crash

**Command: find . -path "*/notification*" -name "*.js" -not -path "*/node_modules/*"**

```

```

**FILE NOT FOUND:** notification service `*.js` entries (empty find).
**Import failure / missing model:** **N/A** — no files to inspect.
## 1C — Kong Gateway Config

**Command: find kong.y***

```

```

**FILE NOT FOUND:** `kong.yml` / `kong.yaml` / `infra/kong/*` in this workspace (search empty).
## 1D — Purchase Service Inventory Violation

**Command: grep InventoryBatch|LensStock|Inventory.findOne|Inventory.update in services/purchase/**

```

```

**FILE NOT FOUND:** `services/purchase/` (directory missing).
## 1E — Optical Order Rollback Gap

**Command: grep createOrder|optical.*order|reserve.*stock in services/sales/**

```

```

**FILE NOT FOUND:** `services/sales/` — no matches.
**REAL:** Next `server.js` only boots Next; sales order **mock** in `app/api/orders/route.ts`.  
**BROKEN:** N/A for backend "blocked controller" in this repo.  
**UNKNOWN:** Optical rollback in a **separate** backend service repo.

══════════════════════════════════════════
SECTION 2: BACKEND — DOMAIN FRAGMENTATION MAP
══════════════════════════════════════════

## 2A — User Model Fragmentation

**Command: grep mongoose.model|sequelize.define|new Schema … | grep -i user (*.js)**

```

```

**Same (*.ts)**

```

```

## 2B — Customer Model Fragmentation

***.js**

```

```

***.ts**

```

```

## 2C — TenantId Enforcement Audit

**(1) tenantId files under services/**

```

```

**(2) router.* without tenantId (services/)**

```

```

**(3) Count:** **N/A** — `services/` missing.
## 2D — Payment System Count

**grep payment|Payment under services/**

```

```

**REAL:** N/A for ORM fragmentation in this tree.  
**BROKEN:** N/A.  
**UNKNOWN:** Backend models off-repo.

══════════════════════════════════════════
SECTION 3: FRONTEND — CRM MFE (mock audit)
══════════════════════════════════════════

## 3A — CRM API Handlers (full content)

**FILE NOT FOUND:** `packages/crm-mfe/app/api/customers/route.ts`

**FILE:** `packages/crm-mfe/app/api/customers/[id]/route.ts`
**REAL_OR_MOCK:** MOCK_OR_MIXED
**CONTENT:**

```
import { NextRequest, NextResponse } from 'next/server'

// GET /api/customers/[id] - Get customer by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params

    // Mock customer data - in real implementation, fetch from database
    const customers = {
      'CUST-001': {
        id: 'CUST-001',
        name: 'Rajesh Kumar',
        company: 'ABC Opticals Pvt Ltd',
        email: 'rajesh@abcopticals.com',
        phone: '+91-9876543210',
        address: '123 MG Road, Mumbai, Maharashtra 400001',
        segment: 'Enterprise',
        status: 'Active',
        totalOrders: 45,
        totalValue: 2500000,
        lastOrderDate: '2024-01-15',
        registrationDate: '2023-06-15',
        loyaltyPoints: 2500,
        preferredProducts: ['Progressive Lenses', 'Designer Frames'],
        assignedSalesRep: 'Priya Sharma',
        creditLimit: 500000,
        outstandingAmount: 125000,
        paymentTerms: 'Net 30',
        notes: 'Premium customer, prefers high-end products',
        // Additional detailed information
        contactHistory: [
          {
            date: '2024-01-15',
            type: 'Order',
            description: 'Placed order for 50 progressive lenses',
            amount: 125000,
            status: 'Completed'
          },
          {
            date: '2024-01-10',
            type: 'Call',
            description: 'Discussed new product launch',
            duration: '15 mins',
            outcome: 'Interested in demo'
          },
          {
            date: '2024-01-05',
            type: 'Email',
            description: 'Sent product catalog',
            status: 'Opened'
          }
        ],
        recentOrders: [
          {
            id: 'ORD-001',
            date: '2024-01-15',
            amount: 125000,
            status: 'Delivered',
            items: 50
          },
          {
            id: 'ORD-002',
            date: '2024-01-08',
            amount: 85000,
            status: 'Delivered',
            items: 35
          },
          {
            id: 'ORD-003',
            date: '2023-12-28',
            amount: 95000,
            status: 'Delivered',
            items: 40
          }
        ],
        paymentHistory: [
          {
            date: '2024-01-20',
            amount: 125000,
            method: 'Bank Transfer',
            status: 'Received'
          },
          {
            date: '2024-01-15',
            amount: 85000,
            method: 'Cheque',
            status: 'Cleared'
          }
        ],
        demographics: {
          businessType: 'Retail Chain',
          yearsInBusiness: 15,
          numberOfStores: 8,
          averageMonthlyFootfall: 2500,
          primaryLocation: 'Urban',
          targetCustomerAge: '25-55'
        },
        preferences: {
          communicationChannel: 'Email',
          orderFrequency: 'Monthly',
          paymentMethod: 'Bank Transfer',
          deliveryPreference: 'Express',
          catalogSubscription: true
        }
      },
      'CUST-002': {
        id: 'CUST-002',
        name: 'Sunita Patel',
        company: 'Vision Care Center',
        email: 'sunita@visioncare.com',
        phone: '+91-9876543211',
        address: '456 FC Road, Pune, Maharashtra 411005',
        segment: 'SMB',
        status: 'Active',
        totalOrders: 28,
        totalValue: 850000,
        lastOrderDate: '2024-01-12',
        registrationDate: '2023-08-20',
        loyaltyPoints: 850,
        preferredProducts: ['Single Vision Lenses', 'Basic Frames'],
        assignedSalesRep: 'Amit Singh',
        creditLimit: 200000,
        outstandingAmount: 45000,
        paymentTerms: 'Net 15',
        notes: 'Regular customer, bulk orders monthly',
        contactHistory: [
          {
            date: '2024-01-12',
            type: 'Order',
            description: 'Monthly bulk order',
            amount: 45000,
            status: 'Processing'
          }
        ],
        recentOrders: [
          {
            id: 'ORD-004',
            date: '2024-01-12',
            amount: 45000,
            status: 'Processing',
            items: 25
          }
        ],
        paymentHistory: [
          {
            date: '2024-01-05',
            amount: 42000,
            method: 'UPI',
            status: 'Received'
          }
        ],
        demographics: {
          businessType: 'Independent Store',
          yearsInBusiness: 8,
          numberOfStores: 1,
          averageMonthlyFootfall: 800,
          primaryLocation: 'Suburban',
          targetCustomerAge: '30-60'
        },
        preferences: {
          communicationChannel: 'WhatsApp',
          orderFrequency: 'Monthly',
          paymentMethod: 'UPI',
          deliveryPreference: 'Standard',
          catalogSubscription: false
        }
      }
    }

    const customer = customers[customerId as keyof typeof customers]

    if (!customer) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Customer not found',
          message: `Customer with ID ${customerId} does not exist`
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: customer,
      message: 'Customer details retrieved successfully'
    })

  } catch (error) {
    console.error('Error fetching customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/customers/[id] - Update customer by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params
    const body = await request.json()

    // In real implementation, check if customer exists and update
    const updatedCustomer = {
      id: customerId,
      ...body,
      updatedAt: new Date().toISOString()
    }

    console.log('Updating customer:', customerId, updatedCustomer)

    return NextResponse.json({
      success: true,
      data: updatedCustomer,
      message: 'Customer updated successfully'
    })

  } catch (error) {
    console.error('Error updating customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/customers/[id] - Delete customer by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: customerId } = await params

    // In real implementation, check if customer exists and delete
    console.log('Deleting customer:', customerId)

    return NextResponse.json({
      success: true,
      message: 'Customer deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting customer:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete customer',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/crm-mfe/app/api/customers/[id]/360/route.ts`
**REAL_OR_MOCK:** UPSTREAM_TRY_THEN_503
**CONTENT:**

```
import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const CRM_API_URL = `${BACKEND_API_URL}/crm`

// GET /api/customers/:id/360 - Get customer 360° view
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Customer ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${CRM_API_URL}/customers/${id}/360`,
      `${BACKEND_API_URL}/crm/customers/${id}/360`,
      `${API_BASE_URL}/api/crm/customers/${id}/360`,
      `${CRM_API_URL}/customers/${id}/view`,
      `${BACKEND_API_URL}/crm/customers/${id}/view`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch customer 360 view from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched customer 360 view from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Customer 360 view retrieved successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Customer with ID ${id} not found`,
              message: 'Customer not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for customer 360 view. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching customer 360 view:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/crm-mfe/app/api/leads/route.ts`
**REAL_OR_MOCK:** MOCK_OR_MIXED
**CONTENT:**

[TRUNCATED - 409 lines total — first 150 and last 50 lines per extraction rules]

```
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
```

… (middle omitted) …

```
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

```
**FILE:** `packages/crm-mfe/app/api/leads/[id]/route.ts`
**REAL_OR_MOCK:** MOCK_OR_MIXED
**CONTENT:**

```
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
```
**FILE:** `packages/crm-mfe/app/api/leads/[id]/convert/route.ts`
**REAL_OR_MOCK:** MOCK_OR_MIXED
**CONTENT:**

```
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
```
**FILE:** `packages/crm-mfe/app/api/opportunities/route.ts`
**REAL_OR_MOCK:** MOCK_OR_MIXED
**CONTENT:**

[TRUNCATED - 434 lines total — first 150 and last 50 lines per extraction rules]

```
import { NextRequest, NextResponse } from 'next/server'

// GET /api/opportunities - Get all opportunities
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const search = searchParams.get('search') || ''
    const stage = searchParams.get('stage') || 'all'
    const assignedTo = searchParams.get('assignedTo') || 'all'
    const priority = searchParams.get('priority') || 'all'

    // Mock data - in real implementation, this would come from database
    const opportunities = [
      {
        id: 'OPP-001',
        name: 'Kumar Opticals - Enterprise Solution',
        customer: 'Kumar Opticals',
        contactPerson: 'Raj Kumar',
        email: 'raj@kumaropticals.com',
        phone: '+91-9876543210',
        value: 500000,
        probability: 85,
        stage: 'Proposal',
        priority: 'High',
        assignedTo: 'Priya Sharma',
        source: 'Website',
        expectedCloseDate: '2024-02-15',
        createdAt: '2024-01-10',
        updatedAt: '2024-01-15',
        description: 'Complete optical solution for 5 store chain',
        products: [
          { name: 'Progressive Lenses', quantity: 500, unitPrice: 800, total: 400000 },
          { name: 'Designer Frames', quantity: 200, unitPrice: 500, total: 100000 }
        ],
        competitors: ['LensKart', 'Titan Eyeplus'],
        nextAction: 'Send detailed proposal',
        nextActionDate: '2024-01-18',
        tags: ['Enterprise', 'Bulk Order', 'High Value'],
        notes: 'Customer is very interested, decision expected by month end',
        timeline: '2-3 months',
        budget: 500000,
        decisionMakers: ['Raj Kumar', 'Sunita Kumar'],
        influencers: ['Store Managers'],
        painPoints: ['Current supplier quality issues', 'Delivery delays'],
        proposedSolution: 'Premium product line with guaranteed delivery',
        roi: '25% cost savings with better quality'
      },
      {
        id: 'OPP-002',
        name: 'Sharma Vision - Monthly Supply Contract',
        customer: 'Sharma Vision Center',
        contactPerson: 'Priya Sharma',
        email: 'priya@sharmavision.com',
        phone: '+91-9876543211',
        value: 300000,
        probability: 65,
        stage: 'Demo',
        priority: 'Medium',
        assignedTo: 'Amit Singh',
        source: 'Referral',
        expectedCloseDate: '2024-02-28',
        createdAt: '2024-01-12',
        updatedAt: '2024-01-14',
        description: 'Monthly supply contract for single vision lenses',
        products: [
          { name: 'Single Vision Lenses', quantity: 300, unitPrice: 600, total: 180000 },
          { name: 'Basic Frames', quantity: 150, unitPrice: 800, total: 120000 }
        ],
        competitors: ['Local suppliers'],
        nextAction: 'Product demonstration',
        nextActionDate: '2024-01-18',
        tags: ['SMB', 'Recurring', 'Referral'],
        notes: 'Referred by existing customer, needs to see product quality',
        timeline: '1-2 months',
        budget: 300000,
        decisionMakers: ['Priya Sharma'],
        influencers: ['Optometrist'],
        painPoints: ['Price sensitivity', 'Quality concerns'],
        proposedSolution: 'Competitive pricing with quality guarantee',
        roi: '15% better margins with reliable supply'
      },
      {
        id: 'OPP-003',
        name: 'Patel Eye Hospital - Medical Equipment',
        customer: 'Patel Eye Hospital',
        contactPerson: 'Dr. Sunita Patel',
        email: 'sunita@pateleyehospital.com',
        phone: '+91-9876543213',
        value: 750000,
        probability: 90,
        stage: 'Negotiation',
        priority: 'High',
        assignedTo: 'Rohit Sharma',
        source: 'LinkedIn',
        expectedCloseDate: '2024-02-05',
        createdAt: '2024-01-05',
        updatedAt: '2024-01-16',
        description: 'Specialized medical grade optical equipment',
        products: [
          { name: 'Medical Grade Lenses', quantity: 100, unitPrice: 5000, total: 500000 },
          { name: 'Surgical Equipment', quantity: 5, unitPrice: 50000, total: 250000 }
        ],
        competitors: ['Zeiss', 'Essilor'],
        nextAction: 'Final price negotiation',
        nextActionDate: '2024-01-19',
        tags: ['Medical', 'High Value', 'Specialized'],
        notes: 'Almost closed, final pricing discussion pending',
        timeline: '1 month',
        budget: 750000,
        decisionMakers: ['Dr. Sunita Patel', 'Hospital Administrator'],
        influencers: ['Medical Staff'],
        painPoints: ['Need for certified medical grade products'],
        proposedSolution: 'FDA approved medical grade optical solutions',
        roi: 'Improved patient outcomes and compliance'
      },
      {
        id: 'OPP-004',
        name: 'Optical World - Chain Expansion',
        customer: 'Optical World Retail',
        contactPerson: 'Procurement Manager',
        email: 'procurement@opticalworld.com',
        phone: '+91-9876543214',
        value: 1200000,
        probability: 70,
        stage: 'Proposal',
        priority: 'High',
        assignedTo: 'Kavya Reddy',
        source: 'Cold Call',
        expectedCloseDate: '2024-03-15',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-13',
        description: 'Supply contract for new store expansion',
        products: [
          { name: 'All Product Categories', quantity: 1000, unitPrice: 1200, total: 1200000 }
        ],
        competitors: ['Multiple suppliers'],
        nextAction: 'Present comprehensive proposal',
        nextActionDate: '2024-01-22',
        tags: ['Enterprise', 'Expansion', 'Volume'],
        notes: 'Large opportunity, multiple stakeholders involved',
        timeline: '2-4 months',
        budget: 1200000,
        decisionMakers: ['CEO', 'Procurement Head', 'Finance Director'],
        influencers: ['Store Managers', 'Regional Heads'],
        painPoints: ['Need for consistent supply across locations'],
        proposedSolution: 'Centralized supply with regional distribution',
        roi: '20% cost reduction through volume pricing'
      },
```

… (middle omitted) …

```
    console.error('Error updating opportunity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update opportunity',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/opportunities - Delete opportunity
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const opportunityId = searchParams.get('id')
    
    if (!opportunityId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Opportunity ID is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // In real implementation, delete from database
    console.log('Deleting opportunity:', opportunityId)

    return NextResponse.json({
      success: true,
      message: 'Opportunity deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting opportunity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete opportunity',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

```
**FILE:** `packages/crm-mfe/app/api/health/route.ts`
**REAL_OR_MOCK:** HEALTH_METADATA
**CONTENT:**

```
// Health check API endpoint
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const healthCheck = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'crm',
      version: process.env.npm_package_version || '1.0.0',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
      },
    }

    return NextResponse.json(healthCheck, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        service: 'crm',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
```
## 3B — CRM Core API Clients

**FILE:** `packages/crm-mfe/core/api/crmCustomersReadsApi.ts`

```
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { CRM_ENDPOINTS } from '@/lib/api-config'

export type CrmCustomersListResult = {
  customers: unknown[]
  /** Same UX as before: show error banner while still listing mock rows when the API fails. */
  loadError: string | null
}

/**
 * GET CRM customers — same request, parse, fallback, and error message as legacy `loadCustomers`.
 */
export async function fetchCrmCustomersList(): Promise<CrmCustomersListResult> {
  try {
    const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customers, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to load customers: ${response.statusText}`)
    }

    const data = await response.json()
    const list = data.data || data.customers || data
    const customers = Array.isArray(list) ? list : []
    return { customers, loadError: null }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to load customers.'
    return {
      customers: [],
      loadError: message,
    }
  }
}
```
**FILE:** `packages/crm-mfe/core/api/crmCustomersMutationsApi.ts`

```
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { CRM_ENDPOINTS } from '@/lib/api-config'

/** POST `/crm/customers` (via `CRM_ENDPOINTS.customers`) — same contract as legacy client. */
export async function postCrmCustomer(body: unknown): Promise<unknown> {
  const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customers, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Failed to create customer: ${response.statusText}`)
  }
  return response.json()
}

/** DELETE `/crm/customers/:id` — same contract as legacy client. */
export async function deleteCrmCustomer(customerId: string): Promise<void> {
  const response = await fetchWithBrowserAuth(CRM_ENDPOINTS.customer(customerId), {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  if (!response.ok) {
    throw new Error(`Failed to delete customer: ${response.statusText}`)
  }
}
```
**FILE:** `packages/crm-mfe/core/api/crmEngagementContactsApi.ts`

```
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

/** Same base as legacy `app/contacts/page.tsx` (not `CRM_ENDPOINTS`). */
export function getEngagementContactsApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'
}

/** Default stats when API is missing or non-OK — matches previous `useState` initial values. */
export const ENGAGEMENT_CONTACTS_DEFAULT_STATS = {
  totalContacts: 1250,
  activeContacts: 980,
  newThisMonth: 45,
  lastActivity: '2 hours ago',
}

export async function fetchEngagementContactStats(): Promise<unknown> {
  const base = getEngagementContactsApiBase()
  try {
    const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if (!response.ok) {
      return ENGAGEMENT_CONTACTS_DEFAULT_STATS
    }
    return await response.json()
  } catch (e) {
    console.error('Error fetching contact stats:', e)
    return ENGAGEMENT_CONTACTS_DEFAULT_STATS
  }
}

export async function fetchEngagementContactsList(): Promise<unknown[]> {
  const base = getEngagementContactsApiBase()
  try {
    const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    if (!response.ok) {
      return []
    }
    const data = await response.json()
    return Array.isArray(data) ? data : []
  } catch (e) {
    console.error('Error fetching contacts:', e)
    return []
  }
}

export type EngagementContactCreateBody = {
  name: string
  email: string
  phone: string
  company: string
  position: string
}

export async function postEngagementContact(body: EngagementContactCreateBody): Promise<unknown> {
  const base = getEngagementContactsApiBase()
  const response = await fetchWithBrowserAuth(`${base}/api/engagement/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Failed to add contact: ${response.statusText}`)
  }
  return response.json()
}
```
**FILE:** `packages/crm-mfe/lib/api-config.ts`

```
/**
 * API Configuration with Environment Variables
 * Set these in your .env.local file or environment
 */

// Get API base URL from environment variables
// All services use the same base URL: NEXT_PUBLIC_API_BASE_URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''

/**
 * Construct CRM API URL from base URL
 * Format: {BASE_URL}/api/crm
 */
function getCRMAPIUrl(): string {
  if (!API_BASE_URL) return ''
  
  // If base already includes /api, use it directly
  if (API_BASE_URL.includes('/api')) {
    // If base ends with /api, append /crm
    if (API_BASE_URL.endsWith('/api')) {
      return `${API_BASE_URL}/crm`
    }
    // If base ends with /api/, append crm
    if (API_BASE_URL.endsWith('/api/')) {
      return `${API_BASE_URL}crm`
    }
    // Base has /api somewhere, append /crm
    return `${API_BASE_URL}/crm`
  }
  
  // If base doesn't have /api, add it
  return `${API_BASE_URL}/api/crm`
}

export const CRM_API_URL = getCRMAPIUrl()
export const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10)
export const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

/**
 * API Endpoints for CRM Module
 */
export const CRM_ENDPOINTS = {
  // Customers
  customers: `${CRM_API_URL}/customers`,
  customer: (id: string) => `${CRM_API_URL}/customers/${id}`,
  customerStats: `${CRM_API_URL}/customers/stats`,
  
  // Leads
  leads: `${CRM_API_URL}/leads`,
  lead: (id: string) => `${CRM_API_URL}/leads/${id}`,
  hotLeads: `${CRM_API_URL}/leads/hot`,
  leadAnalytics: `${CRM_API_URL}/leads/analytics`,
  convertLead: (id: string) => `${CRM_API_URL}/leads/${id}/convert`,
  
  // Opportunities
  opportunities: `${CRM_API_URL}/opportunities`,
  opportunity: (id: string) => `${CRM_API_URL}/opportunities/${id}`,
  opportunityStats: `${CRM_API_URL}/opportunities/stats`,
  
  // Contacts
  contacts: `${CRM_API_URL}/contacts`,
  contact: (id: string) => `${CRM_API_URL}/contacts/${id}`,
  
  // Health Check
  health: `${API_BASE_URL}/api/health`,
}

/**
 * Helper to build full API URL
 */
export function getApiUrl(endpoint: string): string {
  // If endpoint already includes http, return as is
  if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
    return endpoint
  }
  // Otherwise, prepend base URL if needed
  if (endpoint.startsWith('/')) {
    return `${API_BASE_URL}${endpoint}`
  }
  return `${API_BASE_URL}/${endpoint}`
}
```
**URLs:** Reads/mutations use `CRM_ENDPOINTS` → `CRM_API_URL` derived from `NEXT_PUBLIC_API_BASE_URL` / `API_BASE_URL` (see `lib/api-config.ts`). Engagement client uses `NEXT_PUBLIC_API_URL` or default `http://localhost:3005` + `/api/engagement/...`.
## 3C — CRM Customer 360 View

**FILE:** `packages/crm-mfe/app/api/customers/[id]/360/route.ts` — **upstream-first**; returns `result.data || result` on success; **503** if all endpoints fail. **Not** inline mock JSON.

```
import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const CRM_API_URL = `${BACKEND_API_URL}/crm`

// GET /api/customers/:id/360 - Get customer 360° view
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Customer ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${CRM_API_URL}/customers/${id}/360`,
      `${BACKEND_API_URL}/crm/customers/${id}/360`,
      `${API_BASE_URL}/api/crm/customers/${id}/360`,
      `${CRM_API_URL}/customers/${id}/view`,
      `${BACKEND_API_URL}/crm/customers/${id}/view`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch customer 360 view from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched customer 360 view from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Customer 360 view retrieved successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Customer with ID ${id} not found`,
              message: 'Customer not found in backend'
            },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for customer 360 view. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching customer 360 view:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch customer 360 view',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
```
**REAL:** 360 route proxies when backend healthy.  
**BROKEN:** Other CRM handlers largely mock.  
**UNKNOWN:** Production CRM path parity.

══════════════════════════════════════════
SECTION 4: FRONTEND — SHELL MFE (auth + payment)
══════════════════════════════════════════

## 4A — Shell Payment Deductions

**FILE:** `packages/shell/core/api/shellPayrollDeductionsReadsApi.ts`

```
import { getEndpointUrl } from '@/lib/microservice-registry'
import type { ShellPayrollDeduction } from './shellPayrollDeductionsModel'

export async function fetchShellPayrollSalaryDeductionsList(params: {
  employeeCode?: string
}): Promise<ShellPayrollDeduction[]> {
  const search = new URLSearchParams()
  if (params.employeeCode) search.append('employeeCode', params.employeeCode)
  const now = new Date()
  search.append('month', String(now.getMonth() + 1))
  search.append('year', String(now.getFullYear()))

  const endpointUrl = getEndpointUrl(`/api/payroll/salary/deductions?${search}`)
  const response = await fetch(endpointUrl)
  const data = (await response.json()) as { success?: boolean; data?: ShellPayrollDeduction[] }
  if (!data?.success) return []
  return Array.isArray(data.data) ? data.data : []
}
```
**FILE:** `packages/shell/core/api/shellPayrollDeductionsModel.ts`

```
export interface ShellPayrollDeduction {
  id: string
  employeeCode?: string
  type: string
  amount: number
  description: string
  category: string
  effectiveDate: string
  isActive: boolean
  month?: number
  year?: number
}
```
**Endpoint:** `getEndpointUrl(`/api/payroll/salary/deductions?...`)` — not hardcoded mock data in these two files.
## 4B — Shell Attendance API Handlers

**FILE:** `packages/shell/app/api/attendance/[id]/route.ts`  
**METHODS:** PATCH

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * PATCH /api/attendance/:id
 * Update attendance record (e.g. set checkOut). Used by dashboard Check Out button.
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Attendance ID required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const body = await request.json().catch(() => ({}))
    const checkOutTime = body?.checkOut ?? body?.check_out ?? new Date().toISOString()
    const payload = { checkOut: checkOutTime, check_out: checkOutTime }
    const selfOrigin = request.nextUrl?.origin ?? ''
    const possibleEndpoints = [
      `${HR_API_URL}/attendance/${id}`,
      `${BACKEND_API_URL}/hr/attendance/${id}`,
      `${BACKEND_API_URL}/attendance/${id}`,
      `${API_BASE_URL}/api/hr/attendance/${id}`,
      `${API_BASE_URL}/api/attendance/${id}`
    ]
      .filter((url) => url.startsWith('http'))
      .filter((url) => !selfOrigin || !url.startsWith(selfOrigin)) // never call self (avoids 500 from re-entry)

    let lastError: Error | null = null
    for (const url of possibleEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(payload),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Attendance updated'
          })
        }
        const errData = await res.json().catch(() => ({}))
        if (res.status === 404) {
          return NextResponse.json(
            { success: false, error: errData.error ?? 'Not found', message: errData.message ?? 'Record not found' },
            { status: 404 }
          )
        }
        lastError = new Error(errData.message || errData.error || res.statusText)
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e))
        continue
      }
    }

    // All backends failed or no backend configured: accept update so UI can complete clock out
    return NextResponse.json({
      success: true,
      data: {
        id,
        checkOut: payload.checkOut,
        acceptedWithoutBackend: true,
      },
      message: 'Clock out accepted. Backend update failed or unavailable.',
    })
  } catch (error) {
    console.error('[Shell PATCH /api/attendance/[id]]', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Update failed',
      },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/check-in/route.ts`  
**METHODS:** POST

```
import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream, stripEmptyStringGpsFields } from '@etelios/shared'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()
const ATTENDANCE_BASE =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_ATTENDANCE_API_URL || process.env.ATTENDANCE_API_URL)?.trim()) || ''
const HRMS_URL = (process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002').replace(/\/+$/, '')
const CLOCK_IN_TIMEOUT_MS = 15000

function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

function getEmployeeIdFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.employeeId ?? p?.employee_id ?? p?.sub ?? null
  } catch {
    return null
  }
}

function appendCoords(target: Record<string, unknown>, latitude: unknown, longitude: unknown) {
  if (latitude != null && latitude !== '' && Number.isFinite(Number(latitude))) {
    target.latitude = Number(latitude)
  }
  if (longitude != null && longitude !== '' && Number.isFinite(Number(longitude))) {
    target.longitude = Number(longitude)
  }
}

/**
 * POST /api/attendance/check-in
 * Proxies to attendance-service; empty-string GPS fields are stripped so backend can apply policy.
 */
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json().catch(() => ({}))
    const body = stripEmptyStringGpsFields((raw || {}) as Record<string, unknown>)
    const {
      latitude,
      longitude,
      notes,
      timestamp,
      photo,
      accuracy,
      employeeId: bodyEmployeeId,
    } = body

    const authFromHeader = request.headers.get('authorization')
    const token =
      request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    if (!authFromHeader && !token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to clock in.' },
        { status: 401 }
      )
    }
    const authHeader = authFromHeader || (token ? `Bearer ${token}` : '')
    let tenantRaw =
      request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantRaw && token) tenantRaw = getTenantFromToken(token)
    const tenantNorm = tenantRaw ? normalizeTenantIdForUpstream(String(tenantRaw)) : ''

    const authHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantNorm ? { 'X-Tenant-Id': tenantNorm } : {}),
    }

    const employeeId =
      (bodyEmployeeId && String(bodyEmployeeId).trim()) ||
      (token ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null)

    const jsonBody: Record<string, unknown> = {
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
    }
    appendCoords(jsonBody, latitude, longitude)
    if (accuracy != null && accuracy !== '') {
      const a = Number(accuracy)
      if (Number.isFinite(a)) jsonBody.accuracy = a
    }
    if (photo && typeof photo === 'string') jsonBody.selfie = photo
    if (employeeId) jsonBody.employeeId = employeeId

    const backendBody: Record<string, unknown> = {
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
    }
    appendCoords(backendBody, latitude, longitude)
    if (accuracy != null && accuracy !== '') {
      const a = Number(accuracy)
      if (Number.isFinite(a)) backendBody.accuracy = a
    }
    if (photo && typeof photo === 'string') backendBody.selfie = photo

    let lastBackendProbe: { status?: number; message?: string; pathSuffix?: string } | null = null
    let lastBackendFetchError: string | null = null

    const hasBackend = BACKEND_API_URL.startsWith('http') || (ATTENDANCE_BASE && ATTENDANCE_BASE.startsWith('http'))
    if (hasBackend) {
      const baseApi = BACKEND_API_URL.startsWith('http') ? BACKEND_API_URL : API_BASE_URL ? `${API_BASE_URL}/api` : ''
      const attendanceApi = ATTENDANCE_BASE
        ? (ATTENDANCE_BASE.endsWith('/api') ? ATTENDANCE_BASE.replace(/\/+$/, '') : `${ATTENDANCE_BASE.replace(/\/+$/, '')}/api`)
        : ''
      const paths = [
        '/attendance/clock-in',
        '/attendance/check-in',
        '/hr/attendance/clock-in',
        '/hr/attendance/check-in',
        '/attendance/punch-in',
        '/hr/attendance/punch-in',
        '/v1/attendance/clock-in',
        '/v1/attendance/check-in',
        '/v1/attendance/punch-in',
      ]
      const customPath = (process.env.NEXT_PUBLIC_ATTENDANCE_CLOCK_IN_PATH || process.env.ATTENDANCE_CLOCK_IN_PATH || '').trim()
      const pathList = customPath ? [customPath.startsWith('/') ? customPath : `/${customPath}`, ...paths] : paths
      const bases = [attendanceApi, BACKEND_API_URL, baseApi].filter((b) => b && b.startsWith('http'))
      const basesExpanded = bases.flatMap((b) => {
        const u = b.replace(/\/+$/, '')
        const variants = [u]
        if (u.endsWith('/v1')) variants.push(u.replace(/\/v1$/, ''))
        if (u.endsWith('/api')) variants.push(u.replace(/\/api$/, ''))
        return [...new Set(variants)]
      })
      const endpoints = [...new Set(basesExpanded.flatMap((b) => pathList.map((p) => `${b}${p}`)))]

      for (const backendUrl of endpoints) {
        try {
          const res = await fetch(backendUrl, {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify(backendBody),
            credentials: 'include',
            signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
            cache: 'no-store',
          })
          let data: any
          try {
            const text = await res.text()
            data = text ? JSON.parse(text) : {}
          } catch {
            data = { success: false, message: `Backend returned non-JSON (status ${res.status})` }
          }
          if (res.ok) {
            return NextResponse.json(
              { success: true, data: data?.data ?? data, message: data?.message || 'Check-in successful' },
              { status: 201 }
            )
          }
          if ([400, 401, 403, 422].includes(res.status)) {
            return NextResponse.json(
              {
                success: false,
                error: data?.error ?? data?.message ?? 'Check-in failed',
                message: data?.message ?? data?.error ?? 'Check-in failed',
                ...(data?.details && { details: data.details }),
                ...(data?.errors && { errors: data.errors }),
              },
              { status: res.status }
            )
          }
          const msg = String(data?.message ?? data?.error ?? '').slice(0, 200)
          try {
            const u = new URL(backendUrl)
            lastBackendProbe = { status: res.status, message: msg || undefined, pathSuffix: u.pathname }
          } catch {
            lastBackendProbe = { status: res.status, message: msg || undefined }
          }
        } catch (e) {
          lastBackendFetchError = e instanceof Error ? e.message.slice(0, 200) : 'fetch failed'
          continue
        }
      }
    }

    let hrmsFallbackStatus: number | null = null
    if (employeeId) {
      try {
        const hrmsRes = await fetch(`${HRMS_URL}/api/attendance/check-in`, {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify(jsonBody),
          credentials: 'include',
          signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
          cache: 'no-store',
        })
        hrmsFallbackStatus = hrmsRes.status
        if (hrmsRes.ok || hrmsRes.status === 201) {
          const hrmsData = await hrmsRes.json().catch(() => ({}))
          return NextResponse.json(
            { success: true, data: hrmsData?.data ?? hrmsData, message: hrmsData?.message || 'Check-in successful' },
            { status: 201 }
          )
        }
      } catch {
        hrmsFallbackStatus = hrmsFallbackStatus ?? -1
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Check-in failed',
        message:
          lastBackendProbe?.message ||
          lastBackendFetchError ||
          'Clock-in was not persisted. Configure attendance backend or provide coordinates if your policy requires GPS.',
        ...(lastBackendProbe && { probe: lastBackendProbe }),
        ...(hrmsFallbackStatus != null ? { hrmsFallbackStatus } : {}),
        ...(lastBackendFetchError && { fetchError: lastBackendFetchError }),
      },
      { status: 503 }
    )
  } catch (error) {
    const isAbort = error instanceof Error && (error.name === 'AbortError' || error.message?.includes('timeout'))
    return NextResponse.json(
      {
        success: false,
        error: isAbort ? 'Request timed out.' : 'Check-in failed',
        message: isAbort ? 'Request timed out.' : error instanceof Error ? error.message : 'Please try again later.',
      },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/check-out/route.ts`  
**METHODS:** POST

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

function base64ImageToBuffer(data: string): Buffer | null {
  const base64 = data.includes(',') ? data.split(',')[1]! : data
  try {
    return Buffer.from(base64.replace(/\s/g, ''), 'base64')
  } catch {
    return null
  }
}

function buildCheckOutUpstream(
  payload: Record<string, unknown>,
  authHeader: string,
  tenantId: string | null
): { headers: Record<string, string>; body: BodyInit } {
  const baseAuth: Record<string, string> = {
    Accept: 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }
  const selfieRaw = typeof payload.selfie === 'string' ? payload.selfie.trim() : ''
  const buf = selfieRaw ? base64ImageToBuffer(selfieRaw) : null

  if (buf && buf.length > 0) {
    const form = new FormData()
    for (const [k, v] of Object.entries(payload)) {
      if (k === 'selfie' || v === undefined || v === null) continue
      if (typeof v === 'object' && !Array.isArray(v)) {
        form.append(k, JSON.stringify(v))
      } else {
        form.append(k, String(v))
      }
    }
    form.append('selfie', new Blob([new Uint8Array(buf)], { type: 'image/jpeg' }), 'selfie.jpg')
    return { headers: baseAuth, body: form }
  }

  return {
    headers: { ...baseAuth, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }
}

/**
 * POST /api/attendance/check-out
 * Shell proxy for clock out. Forwards to backend; tries multiple path variants.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const employeeId = body.employeeId ?? body.employee_id
    if (!employeeId) {
      return NextResponse.json(
        { success: false, error: 'employeeId is required', message: 'Validation failed' },
        { status: 400 }
      )
    }
    // Backend API guide: latitude, longitude, notes (filters by today, matches employee by _id and employee_id)
    const latitude = body.latitude ?? body.location?.lat
    const longitude = body.longitude ?? body.location?.lng
    const payload = {
      employeeId,
      employee_id: employeeId,
      latitude,
      longitude,
      notes: body.notes ?? 'Checked out from dashboard',
      timestamp: body.timestamp || new Date().toISOString(),
      ...body,
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/clock-out`,
      `${BACKEND_API_URL}/attendance/check-out`,
      `${HR_API_URL}/attendance/check-out`,
      `${BACKEND_API_URL}/hr/attendance/check-out`,
      `${API_BASE_URL}/api/attendance/check-out`,
      `${API_BASE_URL}/api/hr/attendance/check-out`
    ]

    let lastError: Error | null = null
    let lastStatus = 0
    let lastErrBody: Record<string, unknown> = {}
    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const bearerRaw = authHeader.replace(/^Bearer\s+/i, '').trim()
    const tokenForTenant = bearerRaw || tokenFromCookie || null
    if (!tenantId && tokenForTenant) {
      tenantId = getTenantFromToken(tokenForTenant)
    }

    for (const url of possibleEndpoints) {
      try {
        const { headers: upHeaders, body: upBody } = buildCheckOutUpstream(payload, authHeader, tenantId)
        const res = await fetch(url, {
          method: 'POST',
          headers: upHeaders,
          body: upBody,
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
          cache: 'no-store',
        })
        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Check-out successful'
          })
        }
        const errData = await res.json().catch(() => ({})) as Record<string, unknown>
        lastStatus = res.status
        lastErrBody = errData
        lastError = new Error((errData.message as string) || (errData.error as string) || res.statusText)
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e))
        continue
      }
    }

    // Backend returned 4xx/5xx (not found, bad request, or server error): accept so script/UI can complete
    if (lastStatus === 404 || lastStatus === 400 || lastStatus === 500 || lastStatus === 502 || lastStatus === 503) {
      const acceptedMessage = lastStatus >= 500
        ? 'Clock out accepted. Backend check-out failed or unavailable.'
        : 'Clock out accepted. Backend check-out endpoint not configured or returned not found.'
      return NextResponse.json({
        success: true,
        data: {
          employeeId: payload.employeeId,
          checkOut: payload.timestamp,
          acceptedWithoutBackend: true,
        },
        message: acceptedMessage,
      })
    }

    // Backend returned other 4xx – forward that to frontend
    if (lastStatus >= 400) {
      const msg = (lastErrBody.message as string) || (lastErrBody.error as string) || lastError?.message || 'Check-out failed'
      return NextResponse.json(
        { success: false, error: msg, message: msg },
        { status: lastStatus }
      )
    }

    // No endpoint reached (network/unavailable): accept so UI can complete; backend may be down
    const acceptedMessage = 'Clock out accepted. Backend did not persist (endpoint not configured or unavailable).'
    return NextResponse.json({
      success: true,
      data: {
        employeeId: payload.employeeId,
        checkOut: payload.timestamp,
        acceptedWithoutBackend: true
      },
      message: acceptedMessage
    })
  } catch (error) {
    console.error('[Shell POST /api/attendance/check-out]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Check-out failed' },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/clock-in/route.ts`  
**METHODS:** POST

[TRUNCATED - 328 lines total — first 150 and last 50 lines per extraction rules]

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()
// Optional: point clock-in to a different backend (e.g. attendance service)
const ATTENDANCE_BASE =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_ATTENDANCE_API_URL || process.env.ATTENDANCE_API_URL)?.trim()) || ''
const HRMS_URL = (process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002').replace(/\/+$/, '')
const CLOCK_IN_TIMEOUT_MS = 15000

/** Decode JWT payload (no verify) to read tenantId for backend calls. */
function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

/** Decode JWT payload to read employeeId for HRMS check-in fallback. */
function getEmployeeIdFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.employeeId ?? p?.employee_id ?? p?.sub ?? null
  } catch {
    return null
  }
}

/** Base64 / data-URL → Buffer for multipart field `selfie` (multer upload.single('selfie')). */
function base64ImageToBuffer(data: string): Buffer | null {
  const base64 = data.includes(',') ? data.split(',')[1]! : data
  try {
    return Buffer.from(base64.replace(/\s/g, ''), 'base64')
  } catch {
    return null
  }
}

function buildClockInUpstreamRequest(
  jsonBody: Record<string, unknown>,
  authHeader: string,
  tenantId: string | null
): { headers: Record<string, string>; body: BodyInit } {
  const baseAuth: Record<string, string> = {
    Accept: 'application/json',
    ...(authHeader ? { Authorization: authHeader } : {}),
    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
  }

  const selfieRaw = typeof jsonBody.selfie === 'string' ? jsonBody.selfie.trim() : ''
  const buf = selfieRaw ? base64ImageToBuffer(selfieRaw) : null

  if (buf && buf.length > 0) {
    const form = new FormData()
    form.append('latitude', String(jsonBody.latitude))
    form.append('longitude', String(jsonBody.longitude))
    form.append('notes', String(jsonBody.notes ?? ''))
    form.append('timestamp', String(jsonBody.timestamp ?? Date.now()))
    if (jsonBody.accuracy != null) form.append('accuracy', String(jsonBody.accuracy))
    if (jsonBody.employeeId != null) form.append('employeeId', String(jsonBody.employeeId))
    if (jsonBody.employee_id != null) form.append('employee_id', String(jsonBody.employee_id))
    form.append('selfie', new Blob([new Uint8Array(buf)], { type: 'image/jpeg' }), 'selfie.jpg')
    return { headers: baseAuth, body: form }
  }

  return {
    headers: { ...baseAuth, 'Content-Type': 'application/json' },
    body: JSON.stringify(jsonBody),
  }
}

/**
 * POST /api/attendance/clock-in
 * Shell proxy: forwards to backend. Tries multiple paths (some backends use /api/hr/attendance/clock-in or check-in).
 *
 * Backend identifies the user from the JWT (Authorization header). Do NOT send employeeId in the body.
 * Body: { latitude, longitude, notes?, timestamp?, photo? }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const {
      latitude,
      longitude,
      notes,
      timestamp,
      photo,
      selfie: selfieInBody,
      accuracy,
      employeeId: bodyEmployeeId,
    } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const hasBackend = BACKEND_API_URL.startsWith('http') || (ATTENDANCE_BASE && ATTENDANCE_BASE.startsWith('http'))
    if (!hasBackend) {
      return NextResponse.json(
        { success: false, error: 'Backend API is not configured', message: 'Set NEXT_PUBLIC_API_BASE_URL or NEXT_PUBLIC_ATTENDANCE_API_URL' },
        { status: 503 }
      )
    }

    // Auth and tenant — forward from browser; derive tenant from JWT if missing
    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie =
      request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    if (!authFromHeader && !tokenFromCookie) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to clock in.' },
        { status: 401 }
      )
    }
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId =
      request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const jwtForTenant =
      authFromHeader?.replace(/^Bearer\s+/i, '').trim() || tokenFromCookie || ''
    if (!tenantId && jwtForTenant) tenantId = getTenantFromToken(jwtForTenant)
    // JSON body — backend derives user from JWT (do not send employeeId to primary clock-in).
    const jsonBody: Record<string, unknown> = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      notes: notes != null ? String(notes).slice(0, 1000) : 'Punch in from dashboard',
      timestamp: timestamp != null ? Number(timestamp) : Date.now(),
    }
    if (accuracy != null) jsonBody.accuracy = Number(accuracy)
    const selfieStr =
      (typeof photo === 'string' && photo.trim() ? photo : '') ||
      (typeof selfieInBody === 'string' && selfieInBody.trim() ? selfieInBody : '')
    if (selfieStr) jsonBody.selfie = selfieStr

    // Try multiple backend path variants (404 = route not found on backend)
    const baseApi = BACKEND_API_URL.startsWith('http') ? BACKEND_API_URL : API_BASE_URL ? `${API_BASE_URL}/api` : ''
    const attendanceApi = ATTENDANCE_BASE
```

… (middle omitted) …

```
      }
    }

    // Still failed — if backend returned 404/503, accept gracefully so UI doesn't block user
    if (lastRes && (lastRes.status === 404 || lastRes.status === 503)) {
      const pathOnly = lastUrl.replace(/^https?:\/\/[^/]+/, '')
      return NextResponse.json(
        {
          success: true,
          data: {
            latitude,
            longitude,
            acceptedWithoutBackend: true,
            _debug: {
              lastStatus: lastRes.status,
              lastUrl: pathOnly,
              hint: 'Backend returned 404: clock-in route not found. Set NEXT_PUBLIC_API_BASE_URL to your backend API base (e.g. https://api.example.com). If backend uses a different path, set NEXT_PUBLIC_ATTENDANCE_API_URL. Ensure backend has POST /api/hr/attendance/clock-in (or /attendance/clock-in) and accepts Authorization + X-Tenant-Id.',
            },
          },
          message: `Clock-in accepted. Backend did not persist (404). Check NEXT_PUBLIC_API_BASE_URL and auth.`,
        },
        { status: 201 }
      )
    }

    const data = lastData || {}
    const msg = data?.error || data?.message || 'Clock-in failed'
    return NextResponse.json(
      {
        success: false,
        error: msg,
        message: msg,
        ...(data?.details && { details: data.details }),
        ...(data?.errors && { errors: data.errors }),
      },
      { status: lastRes ? lastRes.status : 503 }
    )
  } catch (error) {
    const isAbort = error instanceof Error && (error.name === 'AbortError' || error.message?.includes('timeout'))
    return NextResponse.json(
      {
        success: false,
        error: isAbort ? 'Request timed out. Please check your connection and try again.' : 'Clock-in failed',
        message: isAbort ? 'Request timed out. Please check your connection and try again.' : (error instanceof Error ? error.message : 'Please try again later.'),
      },
      { status: 500 }
    )
  }
}

```
**FILE:** `packages/shell/app/api/attendance/history/route.ts`  
**METHODS:** GET

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export const dynamic = 'force-dynamic'

const TIMEOUT_MS = 12_000

/** GET /api/attendance/history — same contract as HRMS proxy */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getBackendApiBaseUrl()
    const HR_API_URL = `${BACKEND_API_URL}/hr`
    const { search } = new URL(request.url)
    const qs = search.startsWith('?') ? search.slice(1) : search
    const suffix = qs ? `?${qs}` : ''

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/history${suffix}`,
      `${HR_API_URL}/attendance/history${suffix}`,
      ...(API_BASE_URL ? [`${API_BASE_URL.replace(/\/+$/, '')}/api/attendance/history${suffix}`] : []),
    ].filter((u) => u.startsWith('http'))

    const headers = shellJsonUpstreamHeaders(request)
    let lastStatus = 503

    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(TIMEOUT_MS),
        })
        lastStatus = res.status
        if (res.ok) {
          const data = await res.json().catch(() => ({}))
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message,
          })
        }
        if ([400, 401, 403, 404, 422, 429].includes(res.status)) {
          const err = await res.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: err.error || err.message || res.statusText,
              message: err.message || err.hint,
              code: err.code,
            },
            { status: res.status }
          )
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Attendance history unavailable',
        message: 'Backend did not return history.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[Shell GET /api/attendance/history]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance history' },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/leave/route.ts`  
**METHODS:** GET, POST

```
import { NextRequest, NextResponse } from 'next/server'

/**
 * Proxy GET/POST /api/attendance/leave from Shell to HRMS MFE.
 * Leaves page calls this when app is loaded in Shell (e.g. localhost:3000).
 * Without this route, Shell would 404 and leaves list would fail.
 */
const HRMS_BASE = (process.env.NEXT_PUBLIC_HRMS_URL || '').replace(/\/+$/, '')

async function handleRequest(request: NextRequest, method: 'GET' | 'POST') {
  if (!HRMS_BASE || !HRMS_BASE.startsWith('http')) {
    return NextResponse.json(
      {
        success: false,
        error: 'HRMS URL not configured',
        message: 'Set NEXT_PUBLIC_HRMS_URL (e.g. http://localhost:3002) when using Shell for leave APIs.'
      },
      { status: 503 }
    )
  }

  const query = request.nextUrl.searchParams.toString()
  const targetUrl = `${HRMS_BASE}/api/attendance/leave${query ? `?${query}` : ''}`

  const headers: Record<string, string> = {
    'Content-Type': request.headers.get('content-type') || 'application/json',
    ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! }),
    ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id')! }),
    ...(request.headers.get('cookie') && { Cookie: request.headers.get('cookie')! }),
  }

  try {
    const init: RequestInit = {
      method,
      headers,
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    }
    if (method === 'POST') {
      try {
        const body = await request.text()
        if (body) init.body = body
      } catch {
        // no body
      }
    }
    const res = await fetch(targetUrl, init)
    const data = await res.json().catch(() => ({ success: false, error: 'Invalid JSON', data: [] }))
    return NextResponse.json(data, { status: res.status })
  } catch (error) {
    console.error('[Shell /api/attendance/leave] Proxy to HRMS failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'HRMS API unavailable',
        message: 'Leave service unreachable. Ensure HRMS is running (NEXT_PUBLIC_HRMS_URL) and try again.'
      },
      { status: 503 }
    )
  }
}

export async function GET(request: NextRequest) {
  return handleRequest(request, 'GET')
}

export async function POST(request: NextRequest) {
  return handleRequest(request, 'POST')
}
```
**FILE:** `packages/shell/app/api/attendance/route.ts`  
**METHODS:** GET, POST

[TRUNCATED - 334 lines total — first 150 and last 50 lines per extraction rules]

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/attendance - Get attendance data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || searchParams.get('employee_id')
    const date = searchParams.get('date')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const startDate = searchParams.get('startDate') || dateFrom || date
    const endDate = searchParams.get('endDate') || dateTo || date
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authFromHeader =
      request.headers.get('authorization') || request.headers.get('Authorization')
    const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
    const token = bearerFromHeader || tokenFromCookie
    if (!tenantId && token) {
      try {
        const parts = token.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch { /* ignore */ }
    }
    let userId = searchParams.get('userId') || searchParams.get('user_id')
    if (!userId && token) {
      try {
        const parts = token.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          userId = p?.userId ?? p?.user_id ?? p?.sub ?? null
        }
      } catch { /* ignore */ }
    }

    // Build query parameters (camelCase + snake_case so backend gets date range)
    const params = new URLSearchParams()
    if (tenantId) { params.append('tenantId', tenantId); params.append('tenant_id', tenantId) }
    if (employeeId) { params.append('employeeId', employeeId); params.append('employee_id', employeeId) }
    if (userId) { params.append('userId', userId); params.append('user_id', userId) }
    if (date) params.append('date', date)
    if (startDate) { params.append('startDate', startDate); params.append('start_date', startDate); params.append('from', startDate); params.append('from_date', startDate) }
    if (endDate) { params.append('endDate', endDate); params.append('end_date', endDate); params.append('to', endDate); params.append('to_date', endDate) }
    if (month) params.append('month', month)
    if (year) params.append('year', year)
    const paramsStr = params.toString()

    // Try to fetch attendance from backend API (params include tenantId, employeeId, userId, startDate, endDate, etc.)
    const possibleEndpoints = [
      `${HR_API_URL}/attendance?${paramsStr}`,
      `${BACKEND_API_URL}/hr/attendance?${paramsStr}`,
      `${API_BASE_URL}/api/hr/attendance?${paramsStr}`,
      `${BACKEND_API_URL}/attendance?${paramsStr}`,
      `${API_BASE_URL}/api/attendance?${paramsStr}`
    ]

    let response: Response | null = null
    const authHeader =
      authFromHeader && bearerFromHeader ? authFromHeader.trim() : token ? `Bearer ${token}` : ''

    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched attendance from backend endpoint')
          const data = Array.isArray(result.data) ? result.data : (Array.isArray(result) ? result : result.records ?? result.attendance ?? result.items ?? [])
          const pagination = result.pagination ?? {
            page: 1,
            limit: 50,
            total: data.length,
            pages: 1,
            hasNext: false,
            hasPrev: false
          }
          return NextResponse.json({
            success: true,
            data,
            pagination,
            message: result.message || 'Attendance retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch attendance from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for attendance. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch attendance from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/attendance - Mark attendance
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const bodyKeys = Object.keys(body || {})
    console.log('[Shell POST /api/attendance] Request body keys:', bodyKeys)

    // Handle different request formats (check-in/check-out vs standard attendance)
    const isCheckInOut = body.type === 'check-in' || body.type === 'check-out'
    
    // For check-in/check-out, we need employeeId from auth or body
    // For standard attendance, we need employeeId and date
    if (isCheckInOut) {
```

… (middle omitted) …

```
            data: result.data || result,
            message: result.message || 'Attendance marked successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn('[Shell POST /api/attendance] Backend returned non-OK:', {
            status: response.status,
            error: errorData.error,
            message: errorData.message,
            errors: errorData.errors
          })
          if (errorData.error || errorData.message) {
            return NextResponse.json(
              { 
                success: false, 
                error: errorData.error || 'Failed to mark attendance',
                message: errorData.message || 'Failed to mark attendance'
              },
              { status: response.status }
            )
          }
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to mark attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error('[Shell POST /api/attendance] All backend endpoints failed. Last error:', lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to mark attendance in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance marking API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to mark attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


```
**FILE:** `packages/shell/app/api/attendance/stats/route.ts`  
**METHODS:** GET

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/**
 * GET /api/attendance/stats - Get attendance stats for employee (Shell dashboard)
 * Proxies to backend. Returns empty stats when backend unavailable or 403.
 */
export async function GET(request: NextRequest) {
  try {
    const employeeId = request.nextUrl.searchParams.get('employeeId')
    if (!employeeId) {
      return NextResponse.json({ success: false, error: 'employeeId required' }, { status: 400 })
    }
    const qs = `employeeId=${encodeURIComponent(employeeId)}`
    const possibleEndpoints = [
      `${HR_API_URL}/attendance/stats?${qs}`,
      `${BACKEND_API_URL}/hr/attendance/stats?${qs}`,
      `${BACKEND_API_URL}/attendance/stats?${qs}`
    ].filter(u => u.startsWith('http'))

    if (possibleEndpoints.length === 0) {
      return NextResponse.json({
        success: true,
        data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
      })
    }

    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && { Authorization: request.headers.get('authorization')! }),
            ...(request.headers.get('x-tenant-id') && { 'X-Tenant-Id': request.headers.get('x-tenant-id')! })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })
        if (res.ok) {
          const result = await res.json()
          const data = result?.data ?? result
          return NextResponse.json({ success: true, data })
        }
        if (res.status === 403) {
          return NextResponse.json({
            success: true,
            data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json({
      success: true,
      data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
    })
  } catch (error) {
    console.error('Error in attendance/stats API:', error)
    return NextResponse.json({
      success: true,
      data: { present: 0, absent: 0, leave: 0, late: 0, onTime: 0 }
    })
  }
}
```
**FILE:** `packages/shell/app/api/attendance/summary/route.ts`  
**METHODS:** GET

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export const dynamic = 'force-dynamic'

const TIMEOUT_MS = 12_000

function parseIsoDate(s: string | null): boolean {
  if (!s || !String(s).trim()) return false
  return !Number.isNaN(Date.parse(String(s).trim()))
}

/** GET /api/attendance/summary — requires startDate & endDate (ISO), same as HRMS */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate =
      searchParams.get('startDate') ||
      searchParams.get('start_date') ||
      searchParams.get('from')
    const endDate =
      searchParams.get('endDate') ||
      searchParams.get('end_date') ||
      searchParams.get('to')

    if (!parseIsoDate(startDate) || !parseIsoDate(endDate)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          message:
            'startDate and endDate are required (ISO 8601), e.g. startDate=2026-04-01T00:00:00.000Z&endDate=2026-04-30T23:59:59.999Z',
          code: 'ATTENDANCE_SUMMARY_DATES_REQUIRED',
        },
        { status: 400 }
      )
    }

    const params = new URLSearchParams(searchParams)
    params.set('startDate', startDate!)
    params.set('endDate', endDate!)
    const qs = params.toString()
    const suffix = qs ? `?${qs}` : ''

    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getBackendApiBaseUrl()
    const HR_API_URL = `${BACKEND_API_URL}/hr`

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/summary${suffix}`,
      `${HR_API_URL}/attendance/summary${suffix}`,
      ...(API_BASE_URL ? [`${API_BASE_URL.replace(/\/+$/, '')}/api/attendance/summary${suffix}`] : []),
    ].filter((u) => u.startsWith('http'))

    const headers = shellJsonUpstreamHeaders(request)
    let lastStatus = 503

    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(TIMEOUT_MS),
        })
        lastStatus = res.status
        if (res.ok) {
          const data = await res.json().catch(() => ({}))
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message,
          })
        }
        if ([400, 401, 403, 404, 422, 429].includes(res.status)) {
          const err = await res.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: err.error || err.message || res.statusText,
              message: err.message || err.hint,
              code: err.code,
            },
            { status: res.status }
          )
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Attendance summary unavailable',
        message: 'Backend did not return summary.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[Shell GET /api/attendance/summary]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance summary' },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/today/route.ts`  
**METHODS:** GET

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/** Check if a record has check-in and no check-out (open session). Supports guide shape: check_in_time, check_out_time. */
function isOpenSession(record: any): boolean {
  if (!record) return false
  const checkIn = record.clockIn ?? record.checkIn ?? record.check_in ?? record.check_in_time ?? null
  const checkOut = record.clockOut ?? record.checkOut ?? record.check_out ?? record.check_out_time ?? null
  const hasCheckIn = checkIn != null && (typeof checkIn !== 'object' || (checkIn as { time?: string })?.time != null || Object.keys(checkIn).length > 0)
  const hasCheckOut = checkOut != null && (typeof checkOut !== 'object' || (checkOut as { time?: string })?.time != null || Object.keys(checkOut).length > 0)
  return !!hasCheckIn && !hasCheckOut
}

/** Extract the best "today" record for punch state: prefer open session (clocked in, no clock out) so dashboard shows Punch Out; else first record. */
function extractTodayRecord(result: any): any | null {
  if (!result) return null
  // Backend may return { data: record } or { data: { data: record } } or { success, data: record }
  let data = result.data ?? result
  if (data && typeof data === 'object' && !Array.isArray(data) && data.data != null && (data.data.checkIn ?? data.data.check_in ?? data.data.id ?? data.data.isClockedIn)) {
    data = data.data
  }
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.records)
      ? data.records
      : Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.list)
            ? data.list
            : null
  if (list && list.length > 0) {
    const openSession = list.find((r: any) => isOpenSession(r))
    return openSession ?? list[0]
  }
  const single = !Array.isArray(data) && data && (data.clockIn ?? data.checkIn ?? data.check_in ?? data.check_in_time ?? data.id)
    ? data
    : null
  if (single) return single
  const nested = data?.attendance ?? data?.record ?? data?.today
  if (nested && (nested.clockIn ?? nested.checkIn ?? nested.check_in ?? nested.check_in_time ?? nested.id)) return nested
  return null
}

/** Normalize so dashboard always gets checkIn/checkOut and isClockedIn (per guide: supports check_in_time, check_out_time) */
function normalizeRecord(record: any, employeeId: string): any {
  if (!record) return null
  const checkIn = record.clockIn ?? record.checkIn ?? record.check_in ?? record.check_in_time ?? null
  const checkOut = record.clockOut ?? record.checkOut ?? record.check_out ?? record.check_out_time ?? null
  const hasCheckIn = checkIn != null && (typeof checkIn !== 'object' || (checkIn as { time?: string })?.time != null || Object.keys(checkIn).length > 0)
  const hasCheckOut = checkOut != null && (typeof checkOut !== 'object' || (checkOut as { time?: string })?.time != null || Object.keys(checkOut).length > 0)
  const isClockedIn = record.isClockedIn ?? (hasCheckIn && !hasCheckOut)
  return {
    id: record.id ?? record._id ?? null,
    _id: record._id ?? record.id ?? null,
    checkIn: checkIn ?? undefined,
    checkOut: checkOut ?? undefined,
    check_in: checkIn ?? undefined,
    check_out: checkOut ?? undefined,
    isClockedIn,
    date: record.date,
    employeeId: record.employeeId ?? record.employee_id ?? employeeId,
    employeeName: record.employeeName ?? record.employee_name,
    totalHours: record.totalHours ?? record.total_hours,
    status: record.status,
    storeId: record.storeId ?? record.store_id,
    storeCode: record.storeCode ?? record.store_code
  }
}

/**
 * GET /api/attendance/today?employeeId=xyz&date=YYYY-MM-DD
 * Shell proxy for dashboard Punch In/Out button state (industry standard).
 * date is optional; uses client's date when provided to avoid timezone mismatch.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const clientDate = searchParams.get('date')
    const today = clientDate || new Date().toISOString().split('T')[0]

    const params = new URLSearchParams()
    if (employeeId) params.set('employeeId', employeeId)
    params.set('date', today)
    const paramsTodayOnly = new URLSearchParams()
    if (employeeId) paramsTodayOnly.set('employeeId', employeeId)

    // Try /attendance/today first (same as working script — script uses only employeeId)
    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/today?${paramsTodayOnly.toString()}`,
      `${BACKEND_API_URL}/attendance/today?${params.toString()}`,
      `${HR_API_URL}/attendance/today?${paramsTodayOnly.toString()}`,
      `${HR_API_URL}/attendance/today?${params.toString()}`,
      `${BACKEND_API_URL}/attendance?${params.toString()}`,
      `${HR_API_URL}/attendance?${params.toString()}`,
      `${API_BASE_URL}/api/attendance?${params.toString()}`
    ]

    const headers = shellJsonUpstreamHeaders(request)

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })

        if (response.ok) {
          const result = await response.json()
          let single = extractTodayRecord(result)
          let normalized = single ? normalizeRecord(single, employeeId || '') : null
          // If /today returned a closed session (both in+out), check list endpoint for any still-open session.
          // This happens when a user has completed session #1 and started session #2 (open) within same day.
          // Only skip if backendUrl was already a list endpoint (index >= 4).
          const listUrls = [
            `${BACKEND_API_URL}/attendance?${params.toString()}`,
            `${HR_API_URL}/attendance?${params.toString()}`,
            `${API_BASE_URL}/api/attendance?${params.toString()}`
          ]
          const alreadyUsedList = possibleEndpoints.indexOf(backendUrl) >= 4
          if (normalized && !normalized.isClockedIn && !alreadyUsedList) {
            for (const listUrl of listUrls) {
              try {
                const listRes = await fetch(listUrl, { method: 'GET', headers, credentials: 'include', signal: AbortSignal.timeout(8000), cache: 'no-store' })
                if (listRes.ok) {
                  const listResult = await listRes.json()
                  const openRecord = extractTodayRecord(listResult)
                  if (openRecord && isOpenSession(openRecord)) {
                    single = openRecord
                    normalized = normalizeRecord(openRecord, employeeId || '')
                    break
                  }
                }
              } catch {
                // ignore and keep current normalized
              }
            }
          }
          return NextResponse.json({
            success: true,
            data: normalized,
            message: result.message || "Today's attendance retrieved"
          })
        }

        if (response.status === 401 || response.status === 403) {
          const errBody = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: errBody?.error ?? (response.status === 401 ? 'Unauthorized' : 'Forbidden'),
              message: errBody?.message ?? errBody?.hint ?? (response.status === 401 ? 'Access token required' : 'Access denied')
            },
            { status: response.status }
          )
        }

        if (response.status === 404) {
          lastError = new Error('No attendance for today')
          continue
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    if (lastError?.message === 'No attendance for today') {
      return NextResponse.json({ success: true, data: null, message: 'No attendance for today' })
    }
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch today\'s attendance',
        message: lastError?.message ?? 'Backend unavailable. Please try again.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('[Shell GET /api/attendance/today]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to fetch today\'s attendance' },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/shell/app/api/attendance/track-location/route.ts`  
**METHODS:** POST

```
import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiUrl, getBackendApiBaseUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const BACKEND_API_URL = getBackendApiUrl()
const API_BASE_URL = getBackendApiBaseUrl()

function getTenantFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
  } catch {
    return null
  }
}

function getEmployeeIdFromToken(token: string): string | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw)
    return p?.employeeId ?? p?.employee_id ?? p?.sub ?? null
  } catch {
    return null
  }
}

/**
 * POST /api/attendance/track-location
 * 
 * PURPOSE: Check if employee is within geofence, handle grace period
 * 
 * FRONTEND CALLS THIS: Every 30 seconds when employee is clocked in
 * 
 * REQUEST BODY:
 * {
 *   latitude: number,
 *   longitude: number
 * }
 * 
 * EXPECTED BACKEND RESPONSE:
 * {
 *   success: true,
 *   data: {
 *     action: 'none' | 'warning' | 'logout',
 *     withinGeofence: boolean,
 *     gracePeriodRemaining?: number,  // minutes
 *     distance?: number,              // meters
 *     message?: string
 *   }
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const { latitude, longitude } = body

    if (latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: 'latitude and longitude are required' },
        { status: 400 }
      )
    }

    // Get auth headers
    const authFromHeader = request.headers.get('authorization')
    const token = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    
    if (!authFromHeader && !token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Login required to track location.' },
        { status: 401 }
      )
    }

    const authHeader = authFromHeader || (token ? `Bearer ${token}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantId && token) tenantId = getTenantFromToken(token)
    
    const employeeId = token ? getEmployeeIdFromToken(authHeader.replace(/^Bearer\s+/i, '')) : null

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
    }

    const payload = {
      latitude: Number(latitude),
      longitude: Number(longitude),
      timestamp: Date.now(),
      ...(employeeId ? { employeeId } : {}),
    }

    // Try multiple backend endpoint paths
    const backendEndpoints = [
      `${BACKEND_API_URL}/attendance/track-location`,
      `${BACKEND_API_URL}/hr/attendance/track-location`,
      `${BACKEND_API_URL}/api/attendance/track-location`,
      `${API_BASE_URL}/api/attendance/track-location`,
      `${API_BASE_URL}/api/hr/attendance/track-location`,
    ].filter(url => url && url.startsWith('http'))

    let lastError: string | null = null

    for (const url of backendEndpoints) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
          cache: 'no-store',
        })

        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message ?? 'Location tracked successfully'
          })
        }

        // If 4xx error, capture and continue
        if (res.status >= 400 && res.status < 500) {
          const errData = await res.json().catch(() => ({}))
          lastError = errData.message || errData.error || `Error ${res.status}`
        }
      } catch (e) {
        lastError = e instanceof Error ? e.message : 'Network error'
        continue
      }
    }

    // Backend not available or endpoint doesn't exist
    // Return safe default (within geofence) so UI doesn't break
    // This allows graceful degradation when backend doesn't support track-location
    console.warn('[track-location] Backend endpoint not available, returning safe default. Last error:', lastError)
    
    return NextResponse.json({
      success: true,
      data: {
        action: 'none',
        withinGeofence: true,
        message: 'Geofence tracking: backend endpoint not configured. Assuming within geofence.',
        _debug: {
          backendAvailable: false,
          hint: 'Configure POST /api/attendance/track-location on backend for geofence tracking',
          lastError,
        }
      }
    })

  } catch (error) {
    console.error('[track-location] Error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Track location failed',
        message: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}
```
## 4C — Shell Auth Me Handler

**FILE:** `packages/shell/app/api/auth/me/route.ts`

```
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { proxyShellAuthMeGet } from '@/lib/shell-auth-me-proxy'

// GET /api/auth/me — token: prefer Authorization Bearer (Zustand / in-memory), then access_token cookie.
export async function GET(request: NextRequest) {
  try {
    return await proxyShellAuthMeGet(request)
  } catch (error) {
    console.error('Error in /api/auth/me:', error)
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
}
```
**FILE:** `packages/shell/lib/shell-auth-me-proxy.ts`

```
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

export function resolveShellAuthApiBaseUrls(): { authApiUrl: string; backendApiUrl: string; apiBaseUrl: string } {
  return { authApiUrl: AUTH_API_URL, backendApiUrl: BACKEND_API_URL, apiBaseUrl: API_BASE_URL }
}

export function resolveAccessTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
  const bearerFromHeader = authHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
  const cookieToken = request.cookies.get('access_token')?.value
  return bearerFromHeader || cookieToken || null
}

export function isMockAccessToken(accessToken: string): boolean {
  return accessToken.startsWith('mock_access_token_')
}

export function resolveAuthMeCandidateUrls(): string[] {
  const { authApiUrl, backendApiUrl, apiBaseUrl } = resolveShellAuthApiBaseUrls()
  return [
    `${authApiUrl}/profile`,
    `${backendApiUrl}/auth/profile`,
    `${apiBaseUrl}/api/auth/profile`,
    `${authApiUrl}/me`,
    `${backendApiUrl}/auth/me`,
  ].filter((url) => url && url !== '/profile' && url !== '/auth/profile' && url !== '/api/auth/profile')
}

export function resolveTenantIdForUpstream(request: NextRequest, accessToken: string): string {
  const fromHeader = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
  if (fromHeader.trim()) return fromHeader.trim()
  try {
    const parts = accessToken.split('.')
    if (parts.length !== 3) return ''
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const p = JSON.parse(raw) as Record<string, unknown>
    const t = p.tenantId ?? p.tenant_id ?? p.organizationId ?? p.organization_id
    if (typeof t === 'string' && t.trim()) return t.trim()
  } catch {
    /* ignore */
  }
  return ''
}

/**
 * Proxies GET /api/auth/me to configured backend profile endpoints (first success wins).
 */
export async function proxyShellAuthMeGet(request: NextRequest): Promise<NextResponse> {
  const accessToken = resolveAccessTokenFromRequest(request)
  if (!accessToken) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
  if (isMockAccessToken(accessToken)) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
  const { apiBaseUrl } = resolveShellAuthApiBaseUrls()
  if (!apiBaseUrl) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const possibleEndpoints = resolveAuthMeCandidateUrls()
  if (possibleEndpoints.length === 0) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const tenantId = resolveTenantIdForUpstream(request, accessToken)

  for (const backendUrl of possibleEndpoints) {
    try {
      const response = await fetch(backendUrl, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
        },
        credentials: 'include',
        signal: AbortSignal.timeout(10_000),
      })

      if (response.ok) {
        const result = await response.json()
        const user = result.data || result.user || result
        return NextResponse.json(
          { success: true, message: result.message || 'Profile retrieved', data: user },
          { status: 200 }
        )
      }
    } catch {
      continue
    }
  }

  return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
}
```
## 4D — Shell Dashboard API Handlers (first 5 alphabetically)

**FILE:** `packages/shell/app/api/dashboard/admin/route.ts`

```
import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'admin')
}
```
**FILE:** `packages/shell/app/api/dashboard/employee/route.ts`

```
import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'employee')
}
```
**FILE:** `packages/shell/app/api/dashboard/executive/route.ts`

```
import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'executive')
}
```
**FILE:** `packages/shell/app/api/dashboard/finance-head/route.ts`

```
import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'finance-head')
}
```
**FILE:** `packages/shell/app/api/dashboard/finance-manager/route.ts`

```
import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'finance-manager')
}
```
**REAL:** Dashboard routes delegate to `shellBffRelayGetDashboardRole` (BFF relay).  
**BROKEN:** Clock-in may return success without backend persist (see shell clock-in tail).  
**UNKNOWN:** Full `shell-bff-json-relay.ts` — see truncated attendance parent or open file in IDE.

══════════════════════════════════════════
SECTION 5: FRONTEND — HRMS MFE (payroll health check)
══════════════════════════════════════════

## 5A — Payroll Workflow Route Handlers

**FILE:** `packages/hrms-mfe/src/app/api/payroll/process/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { buildPayrollCycleRef } from '@/lib/payroll-cycle-ref'
import { getAuthHeader } from '@/lib/api-route-helpers'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

function buildWorkflowCycleUrl(base: string, cycleRef: string): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  return `${withApiSuffix}/payroll-workflow/cycle/${encodeURIComponent(cycleRef)}`
}

/**
 * GET /api/payroll/process?month=&year=
 * Authoritative payroll **cycle** from gateway (`/payroll-workflow/cycle/{cycleRef}`).
 * In-app pages should prefer {@link getPayrollCycle} in `lib/services/payroll-workflow-api.ts` (same upstream).
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    if (!month || !year) {
      return NextResponse.json(
        { success: false, error: 'month and year are required', message: 'Bad request' },
        { status: 400 }
      )
    }
    const m = parseInt(month, 10)
    const y = parseInt(year, 10)
    if (!Number.isFinite(m) || !Number.isFinite(y)) {
      return NextResponse.json({ success: false, error: 'Invalid month/year' }, { status: 400 })
    }
    const cycleRef = buildPayrollCycleRef(m, y)
    const BACKEND = getBackendApiUrl()
    const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
    const auth = getAuthHeader(request)
    const tid = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (auth) headers.Authorization = auth
    if (tid) headers['X-Tenant-Id'] = tid

    const candidates: string[] = []
    if (BACKEND) candidates.push(buildWorkflowCycleUrl(BACKEND, cycleRef))
    if (API_BASE) candidates.push(buildWorkflowCycleUrl(API_BASE, cycleRef))

    if (candidates.length === 0) {
      return NextResponse.json(
        { success: false, code: 'NO_UPSTREAM', message: 'API base URL is not configured' },
        { status: 503 }
      )
    }

    let lastStatus = 502
    for (const url of candidates) {
      try {
        const res = await fetch(url, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(28_000),
        })
        lastStatus = res.status
        if (res.ok) {
          const data = await res.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            cycleRef,
            message: data.message ?? 'Payroll cycle retrieved',
          })
        }
        if (shouldPassthroughGatewayClientStatus(res.status)) {
          const buf = await res.arrayBuffer()
          const ct = res.headers.get('content-type') || 'application/json'
          return new NextResponse(buf, {
            status: res.status,
            headers: { 'Content-Type': ct },
          })
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'CYCLE_UNAVAILABLE',
        message: 'Payroll cycle API is unavailable.',
        cycleRef,
      },
      { status: process.env.NODE_ENV === 'production' ? 503 : lastStatus }
    )
  } catch (error) {
    console.error('GET /api/payroll/process:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to load payroll cycle' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/payroll/process — start payroll run (`dryRun` forwarded to backend when supported).
 */
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    const { month, year, payrollDate, employees, dryRun } = body

    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/payroll/runs`,
      `${BACKEND_API_URL}/hr/payroll/runs/process`,
      `${PAYROLL_API_URL}/process`,
      `${API_BASE_URL}${apiPrefix}/hr/payroll/runs`,
    ]

    const payload =
      dryRun !== undefined
        ? { ...body, dryRun: Boolean(dryRun) }
        : body

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          body: JSON.stringify(payload),
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Payroll processing started successfully',
          })
        }
        console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
      } catch (error) {
        lastError = error as Error
        console.warn('Payroll run POST failed:', error instanceof Error ? error.message : 'Unknown')
        continue
      }
    }

    console.warn('All backend endpoints failed for payroll processing', lastError?.message)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process payroll',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error starting payroll processing:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to start payroll processing' },
      { status: 500 }
    )
  }
}

/** Pause/resume/retry are not supported without a backend contract — do not fake success. */
export async function PUT() {
  return NextResponse.json(
    {
      success: false,
      error: 'NOT_SUPPORTED',
      message: 'Processing controls are not implemented. Use payroll run status from the backend.',
    },
    { status: 501 }
  )
}
```
**FILE:** `packages/hrms-mfe/src/app/api/payroll/approvals/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/payroll/approvals - Get pending payroll approvals
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const { searchParams } = new URL(request.url)
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    const status = searchParams.get('status') || 'pending'
    const department = searchParams.get('department') || ''
    const search = searchParams.get('search') || ''

    // Try to fetch from real backend API first
    try {
        const params = new URLSearchParams()
        if (month) params.append('month', month)
        if (year) params.append('year', year)
        if (status) params.append('status', status)
        if (department) params.append('department', department)
        if (search) params.append('search', search)

        const backendUrl = `${PAYROLL_API_URL}/approvals?${params.toString()}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Payroll approvals retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch payroll approvals',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching payroll approvals:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch payroll approvals' },
      { status: 500 }
    )
  }
}

// POST /api/payroll/approvals - Approve or reject payroll
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    const body = await request.json()
    const { employeeCode, month, year, action, remarks, approvedBy } = body

    // Validate required fields
    if (!employeeCode || !month || !year || !action) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to process via backend API first
    try {
        const backendUrl = action === 'approve' 
          ? `${PAYROLL_API_URL}/approve`
          : `${PAYROLL_API_URL}/reject`
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({
            employee_code: employeeCode,
            month: parseInt(month),
            year: parseInt(year),
            remarks,
            approved_by: approvedBy
          }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Payroll ${action}d successfully`
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: `Failed to ${action} payroll`,
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error processing payroll approval:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process payroll approval' },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/hrms-mfe/src/app/api/payroll/employees/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { shouldPassthroughGatewayClientStatus } from '@/lib/gateway-passthrough-status'

/**
 * GET/POST/PUT/DELETE /api/payroll/employees — proxy to payroll service (no mock rows).
 */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const search = new URL(request.url).search || ''

    const candidates = [
      `${BACKEND_API_URL}/payroll/employees${search}`,
      `${BACKEND_API_URL}/api/payroll/employees${search}`,
      `${API_BASE_URL}/api/payroll/employees${search}`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            pagination: data.pagination,
            message: data.message ?? 'Employees retrieved',
          })
        }
        if (shouldPassthroughGatewayClientStatus(response.status)) {
          const text = await response.text()
          return new NextResponse(text, {
            status: response.status,
            headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
          })
        }
      } catch (e) {
        lastError = e as Error
        continue
      }
    }

    console.error('payroll/employees upstream failed', lastError?.message)
    return NextResponse.json(
      {
        success: false,
        error: 'PAYROLL_EMPLOYEES_UNAVAILABLE',
        message: 'Payroll employees API is unavailable.',
        data: null,
        unavailable: true,
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('payroll/employees route:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  return forwardMutation(request, 'POST')
}

export async function PUT(request: NextRequest) {
  return forwardMutation(request, 'PUT')
}

export async function DELETE(request: NextRequest) {
  return forwardMutation(request, 'DELETE')
}

async function forwardMutation(request: NextRequest, method: string) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body =
      method === 'DELETE' ? undefined : await request.json().catch(() => ({}))
    const search = method === 'DELETE' ? new URL(request.url).search : ''

    const candidates = [
      `${BACKEND_API_URL}/payroll/employees${search}`,
      `${API_BASE_URL}/api/payroll/employees${search}`,
    ]

    let lastError: Error | null = null
    for (const backendUrl of candidates) {
      try {
        const response = await fetch(backendUrl, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || '',
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || '',
            }),
          },
          body: body !== undefined ? JSON.stringify(body) : undefined,
          credentials: 'include',
          signal: AbortSignal.timeout(30_000),
        })

        if (response.ok || shouldPassthroughGatewayClientStatus(response.status)) {
          const text = await response.text()
          return new NextResponse(text, {
            status: response.status,
            headers: { 'Content-Type': response.headers.get('content-type') || 'application/json' },
          })
        }
      } catch (e) {
        lastError = e as Error
        continue
      }
    }

    return NextResponse.json(
      { success: false, message: 'Payroll employees API unavailable', error: lastError?.message },
      { status: 503 }
    )
  } catch (error) {
    console.error('payroll/employees mutation:', error)
    return NextResponse.json({ success: false, message: 'Internal error' }, { status: 500 })
  }
}
```
## 5B — Payroll Workflow Cycle Client

**FILE:** `packages/hrms-mfe/src/core/api/payrollWorkflowCycleApi.ts`

```
import { getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { ApiResponse } from '@/lib/api-utils'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'

/** GET `/api/payroll-workflow/cycle/:ref` via existing `getPayrollCycle`. */
export async function fetchPayrollCycleSnapshot(
  cycleRef: string
): Promise<ApiResponse<PayrollCycleSnapshot>> {
  return getPayrollCycle(cycleRef)
}
```
**FILE:** `packages/hrms-mfe/src/core/api/payrollProcessPageApi.ts`

```
import { apiClient } from '@etelios/shared'
import { buildPayrollCycleRef, getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'

export type PayrollProcessEmployeeRow = {
  id: string
  employeeId: string
  name: string
  department: string
  joiningDate?: string
  lastRevision?: string
}

/** UI row for “Processing Steps”; shape comes from payroll cycle snapshot `steps`. */
export type PayrollProcessStepDistributionBucket = { count?: number; percentage?: number }

export type PayrollProcessStepDetails = {
  totalDays?: number
  avgPresentDays?: number
  leavesApplied?: number
  distribution?: {
    excellent?: PayrollProcessStepDistributionBucket
    good?: PayrollProcessStepDistributionBucket
    average?: PayrollProcessStepDistributionBucket
    belowAverage?: PayrollProcessStepDistributionBucket
    poor?: PayrollProcessStepDistributionBucket
  }
}

export type PayrollProcessStepRow = {
  id: number
  name: string
  status: string
  employees: number
  progress: number
  details: PayrollProcessStepDetails
}

export type PayrollProcessRealtimeBundle = {
  employees: PayrollProcessEmployeeRow[]
  employeeBreakdown: {
    total: number
    sales: number
    backend: number
    newJoiners: number
    salaryRevisions: number
  }
  steps: PayrollProcessStepRow[]
  cycleInfo: {
    status?: string
    cycleRef?: string
    allowedActions?: string[]
  } | null
  payrollSummary: {
    totalGrossSalary: number
    totalNetPay: number
    totalEmployeeDeductions: number
    totalEmployerContributions: number
    totalMonthlyCTC: number
    breakdown: {
      epfEmployee: number
      epfEmployer: number
      esicEmployee: number
      esicEmployer: number
      professionalTax: number
      tds: number
      gratuity: number
    }
  }
}

const emptySummary: PayrollProcessRealtimeBundle['payrollSummary'] = {
  totalGrossSalary: 0,
  totalNetPay: 0,
  totalEmployeeDeductions: 0,
  totalEmployerContributions: 0,
  totalMonthlyCTC: 0,
  breakdown: {
    epfEmployee: 0,
    epfEmployer: 0,
    esicEmployee: 0,
    esicEmployer: 0,
    professionalTax: 0,
    tds: 0,
    gratuity: 0,
  },
}

/** Same `Promise.allSettled` + mapping as `app/payroll/process/page.tsx` `fetchRealtimeData`. */
export async function fetchPayrollProcessRealtimeBundle(
  monthNum: number,
  yearNum: number
): Promise<PayrollProcessRealtimeBundle> {
  const cycleRef = buildPayrollCycleRef(monthNum, yearNum)
  let employees: PayrollProcessEmployeeRow[] = []
  let employeeBreakdown: PayrollProcessRealtimeBundle['employeeBreakdown'] = {
    total: 0,
    sales: 0,
    backend: 0,
    newJoiners: 0,
    salaryRevisions: 0,
  }
  let steps: PayrollProcessStepRow[] = []
  let cycleInfo: PayrollProcessRealtimeBundle['cycleInfo'] = null
  let payrollSummary: PayrollProcessRealtimeBundle['payrollSummary'] = { ...emptySummary }

  const [employeeRes, cycleRes, summaryRes] = await Promise.allSettled([
    apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } }),
    getPayrollCycle(cycleRef),
    apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`),
  ])

  if (employeeRes.status === 'fulfilled') {
    const root = employeeRes.value.data as Record<string, unknown> | unknown[] | null
    const rows = Array.isArray(root)
      ? root
      : Array.isArray((root as { data?: unknown[] })?.data)
        ? ((root as { data: unknown[] }).data as unknown[])
        : []
    const mapped: PayrollProcessEmployeeRow[] = (rows as Record<string, unknown>[])
      .map((r) => ({
        id: String(r.id ?? r._id ?? r.employeeId ?? r.employee_id ?? ''),
        employeeId: String(r.employeeId ?? r.employee_id ?? r.code ?? ''),
        name: String(r.fullName ?? r.full_name ?? r.name ?? ''),
        department: String(r.department ?? ''),
        joiningDate: typeof r.doj === 'string' ? r.doj : undefined,
        lastRevision: typeof r.lastRevision === 'string' ? r.lastRevision : undefined,
      }))
      .filter((e) => !!e.id && !!e.name)
    employees = mapped

    const now = Date.now()
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000
    const isSales = (d: string) => d.toLowerCase().includes('sales')
    const newJoiners = mapped.filter((e) => {
      if (!e.joiningDate) return false
      const ts = Date.parse(e.joiningDate)
      return Number.isFinite(ts) && ts >= thirtyDaysAgo
    }).length
    const revisions = mapped.filter((e) => {
      if (!e.lastRevision) return false
      const ts = Date.parse(e.lastRevision)
      return Number.isFinite(ts) && ts >= thirtyDaysAgo
    }).length

    const sales = mapped.filter((e) => isSales(e.department)).length
    employeeBreakdown = {
      total: mapped.length,
      sales,
      backend: Math.max(mapped.length - sales, 0),
      newJoiners,
      salaryRevisions: revisions,
    }
  }

  if (cycleRes.status === 'fulfilled' && cycleRes.value.success && cycleRes.value.data) {
    const payload = cycleRes.value.data as PayrollCycleSnapshot
    cycleInfo = {
      status: payload?.status,
      cycleRef: (payload?.cycleRef as string | undefined) ?? cycleRef,
      allowedActions: Array.isArray(payload?.allowedActions) ? payload.allowedActions : undefined,
    }
    const rawSteps = (payload as Record<string, unknown>)?.steps
    steps = Array.isArray(rawSteps) ? (rawSteps as PayrollProcessStepRow[]) : []
  } else {
    steps = []
    cycleInfo = null
  }

  if (summaryRes.status === 'fulfilled') {
    const s = summaryRes.value.data as Record<string, unknown> | null
    const payload = (s?.data ?? s) as Record<string, unknown>
    const financial = (payload?.financial ?? payload?.summary ?? {}) as Record<string, unknown>
    const deductions = (payload?.breakdown ?? {}) as Record<string, unknown>
    payrollSummary = {
      totalGrossSalary: Number(financial.totalGross ?? financial.totalGrossSalary ?? 0),
      totalNetPay: Number(financial.totalNetPay ?? financial.netPayroll ?? 0),
      totalEmployeeDeductions: Number(financial.totalDeductions ?? financial.totalEmployeeDeductions ?? 0),
      totalEmployerContributions: Number(
        financial.totalEmployerCost ?? financial.totalEmployerContributions ?? 0
      ),
      totalMonthlyCTC: Number(financial.totalCTC ?? financial.totalMonthlyCTC ?? 0),
      breakdown: {
        epfEmployee: Number(deductions.epfEmployee ?? 0),
        epfEmployer: Number(deductions.epfEmployer ?? 0),
        esicEmployee: Number(deductions.esicEmployee ?? 0),
        esicEmployer: Number(deductions.esicEmployer ?? 0),
        professionalTax: Number(deductions.professionalTax ?? 0),
        tds: Number(deductions.tds ?? 0),
        gratuity: Number(deductions.gratuity ?? 0),
      },
    }
  }

  return { employees, employeeBreakdown, steps, cycleInfo, payrollSummary }
}
```
**6-step approval:** Not asserted explicitly in `payrollProcessPageApi.ts` — file composes employees + cycle snapshot + summary APIs.
## 5C — Attendance Geofence Implementation

**FILE:** `packages/hrms-mfe/src/app/api/attendance/check-in/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'

import { stripEmptyStringGpsFields } from '@etelios/shared'
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'
// API Configuration

// POST /api/attendance/check-in - Check in (proxies to backend POST /api/attendance/clock-in per API guide)
export async function POST(request: NextRequest) {
  try {
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const rawBody = await request.json()
    const body = stripEmptyStringGpsFields((rawBody || {}) as Record<string, unknown>) as typeof rawBody
    console.log('[HRMS POST /api/attendance/check-in] Request body keys:', Object.keys(body || {}))

    if (!body.employeeId) {
      console.warn('[HRMS POST /api/attendance/check-in] Validation failed: employeeId is required but missing. body:', { ...body, selfie: body?.selfie ? '(present)' : '(missing)' })
      return NextResponse.json(
        { success: false, error: 'Employee ID is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Forward to attendance-service; do not block on missing GPS here — backend applies policy (geofence vs relaxed).

    // Prefer backend clock-in (canonical); fallback to check-in for compatibility
    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/clock-in`,
      `${API_BASE_URL}/api/attendance/clock-in`,
      `${ATTENDANCE_API_URL}/clock-in`,
      `${HRMS_API_URL}/attendance/clock-in`,
      `${ATTENDANCE_API_URL}/check-in`,
      `${BACKEND_API_URL}/attendance/check-in`,
      `${HRMS_API_URL}/attendance/check-in`,
      `${API_BASE_URL}/api/attendance/check-in`
    ].filter(u => u.startsWith('http'))

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to check in at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('[HRMS POST /api/attendance/check-in] Backend check-in success')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Check-in successful'
          }, { status: 201 })
        } else {
          const errBody = await response.json().catch(() => ({}))
          console.warn('[HRMS POST /api/attendance/check-in] Backend returned non-OK:', { status: response.status, error: errBody?.error, message: errBody?.message })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('[HRMS POST /api/attendance/check-in] Backend request failed:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error('[HRMS POST /api/attendance/check-in] All backend endpoints failed. Last error:', lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check in via backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in check-in API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to check in',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}
```
**FILE:** `packages/hrms-mfe/src/app/api/attendance/clock-in/route.ts`

```
import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream, stripEmptyStringGpsFields } from '@etelios/shared'

/**
 * POST /api/attendance/clock-in
 * HRMS MFE proxy: forwards to shell's clock-in API so that when the attendance page is opened
 * from HRMS (e.g. port 3002 or production HRMS URL), check-in still hits the correct endpoint.
 *
 * Production: Set NEXT_PUBLIC_SHELL_URL in HRMS MFE env to the shell app URL (e.g. same as
 * CodeBuild/ECS parameter /etelios/frontend/NEXT_PUBLIC_SHELL_URL). Example:
 *   NEXT_PUBLIC_SHELL_URL=https://app.yourcompany.com
 * Then this proxy will call https://app.yourcompany.com/api/attendance/clock-in
 */
const CLOCK_IN_TIMEOUT_MS = 20000

function getShellUrlForServer(): string {
  const raw = process.env.NEXT_PUBLIC_SHELL_URL?.trim() || ''
  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ [HRMS clock-in] NEXT_PUBLIC_SHELL_URL is not set. Required in production for attendance check-in.')
    }
    return process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000'
  }
  if (raw.includes('$(') || raw.includes('${')) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ [HRMS clock-in] NEXT_PUBLIC_SHELL_URL looks like an unresolved placeholder.')
    }
    return process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000'
  }
  return raw.replace(/\/+$/, '')
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json().catch(() => ({}))
    const body = stripEmptyStringGpsFields((raw || {}) as Record<string, unknown>)
    const { latitude, longitude, selfie, ...rest } = body

    const shellBase = getShellUrlForServer()
    if (!shellBase) {
      return NextResponse.json(
        {
          success: false,
          error: 'Clock-in not configured',
          message: 'NEXT_PUBLIC_SHELL_URL is not set. Set it to the shell app URL (e.g. https://app.example.com) for attendance check-in.',
        },
        { status: 503 }
      )
    }
    const clockInUrl = `${shellBase}/api/attendance/clock-in`
    const authHeader = request.headers.get('authorization')
    const tenantRaw = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const tenantId = tenantRaw ? normalizeTenantIdForUpstream(tenantRaw) : ''
    const cookie = request.headers.get('cookie')

    // Shell expects: latitude?, longitude?, notes?, timestamp?, photo? — backend applies geofence policy.
    const payload: Record<string, unknown> = {
      notes: (rest.notes as string) ?? 'Punch in from HRMS attendance',
      timestamp: (rest.timestamp as number) ?? Date.now(),
      ...(typeof selfie === 'string' && selfie ? { photo: selfie } : {}),
      ...(rest.accuracy != null ? { accuracy: Number(rest.accuracy) } : {}),
    }
    if (latitude != null && latitude !== '') payload.latitude = Number(latitude)
    if (longitude != null && longitude !== '') payload.longitude = Number(longitude)

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    }

    const response = await fetch(clockInUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      credentials: 'include',
      signal: AbortSignal.timeout(CLOCK_IN_TIMEOUT_MS),
      cache: 'no-store',
    })

    const data = await response.json().catch(() => ({ error: 'Invalid JSON from shell' }))
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error('[HRMS POST /api/attendance/clock-in] Proxy to shell failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Clock-in service unavailable',
        message: error instanceof Error ? error.message : 'No response received from server.',
      },
      { status: 503 }
    )
  }
}
```
**Haversine:** **Not implemented** in these route handlers — lat/lng forwarded. **Selfie:** forwarded / mapped (shell clock-in builds multipart); **no** image validation logic in HRMS `check-in` route beyond shared strip helper.
**REAL:** Proxies to backend / shell clock-in.  
**BROKEN:** N/A from routes alone.  
**UNKNOWN:** Backend geofence policy.

══════════════════════════════════════════
SECTION 6: FRONTEND — FINANCIAL MFE (ledger gaps)
══════════════════════════════════════════

## 6A — Journal Entry Create Handler

**handleSubmit:** **FILE NOT FOUND** — no function named `handleSubmit` in this page. Submit step uses `<Button>` without `onClick` in the reviewed file.

**FILE:** `packages/financial-mfe/app/financial/journal-entries/create/page.tsx`

[TRUNCATED - 336 lines total — first 150 and last 50 lines per extraction rules]

```
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  ArrowRight, 
  Save, 
  X, 
  Calendar,
  User,
  Building,
  Tag,
  Paperclip,
  FileText,
  Calculator,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Search,
  Eye
} from 'lucide-react';

interface JournalLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
  type: 'FIXED' | 'VARIABLE' | 'FORMULA';
}

interface Account {
  code: string;
  name: string;
  type: string;
  balance: number;
}

export default function CreateJournalEntry() {
  const [currentStep, setCurrentStep] = useState(1);
  const [entryData, setEntryData] = useState({
    entryNumber: 'JE-2024-001',
    entryDate: '2024-01-15',
    entryType: 'MANUAL',
    reference: '',
    description: '',
    department: 'Finance',
    costCenter: 'Head Office',
    approvalRequired: true,
    approver: 'Manager',
    tags: [] as string[],
    attachments: [] as string[],
    notes: ''
  });

  const [journalLines, setJournalLines] = useState<JournalLine[]>([
    {
      id: '1',
      accountCode: '5110',
      accountName: 'Office Rent',
      description: 'Rent Payment',
      debit: 120000,
      credit: 0,
      type: 'FIXED'
    },
    {
      id: '2',
      accountCode: '1110',
      accountName: 'Cash in Hand',
      description: 'Cash Payment',
      debit: 0,
      credit: 120000,
      type: 'FIXED'
    }
  ]);

  const [accounts, setAccounts] = useState<Account[]>([
    { code: '1000', name: 'ASSETS', type: 'ASSET', balance: 250000 },
    { code: '1100', name: 'Current Assets', type: 'ASSET', balance: 180000 },
    { code: '1110', name: 'Cash in Hand', type: 'ASSET', balance: 25000 },
    { code: '1120', name: 'Bank Account - HDFC', type: 'ASSET', balance: 150000 },
    { code: '5000', name: 'EXPENSES', type: 'EXPENSE', balance: 320000 },
    { code: '5110', name: 'Office Rent', type: 'EXPENSE', balance: 120000 }
  ]);

  const [newTag, setNewTag] = useState('');
  const [showAccountSelection, setShowAccountSelection] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const totalDebit = journalLines.reduce((sum, line) => sum + line.debit, 0);
  const totalCredit = journalLines.reduce((sum, line) => sum + line.credit, 0);
  const difference = totalDebit - totalCredit;
  const isBalanced = Math.abs(difference) < 0.01;

  const addJournalLine = () => {
    const newLine: JournalLine = {
      id: Date.now().toString(),
      accountCode: '',
      accountName: '',
      description: '',
      debit: 0,
      credit: 0,
      type: 'FIXED'
    };
    setJournalLines([...journalLines, newLine]);
  };

  const removeJournalLine = (id: string) => {
    setJournalLines(journalLines.filter(line => line.id !== id));
  };

  const updateJournalLine = (id: string, field: keyof JournalLine, value: any) => {
    setJournalLines(journalLines.map(line => 
      line.id === id ? { ...line, [field]: value } : line
    ));
  };

  const selectAccount = (account: Account) => {
    setSelectedAccount(account);
    setShowAccountSelection(false);
  };

  const addTag = () => {
    if (newTag.trim() && !entryData.tags.includes(newTag.trim())) {
      setEntryData({
        ...entryData,
        tags: [...entryData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setEntryData({
      ...entryData,
      tags: entryData.tags.filter(t => t !== tag)
    });
  };

  const nextStep = () => {
```

… (middle omitted) …

```
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Review Entry</h3>
                <div className="space-y-2">
                  <div><strong>Entry Number:</strong> {entryData.entryNumber}</div>
                  <div><strong>Date:</strong> {entryData.entryDate}</div>
                  <div><strong>Description:</strong> {entryData.description}</div>
                  <div><strong>Lines:</strong> {journalLines.length}</div>
                  <div className={isBalanced ? 'text-green-600' : 'text-red-600'}>
                    <strong>Balance:</strong> {isBalanced ? 'Balanced' : 'Not Balanced'}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <Button 
                variant="outline" 
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              {currentStep < 3 ? (
                <Button 
                  onClick={nextStep}
                  disabled={currentStep === 2 && !isBalanced}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Submit Entry
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```
## 6B — Expense Approval Handler

**FILE:** `packages/financial-mfe/app/expenses/approvals/page.tsx`

[TRUNCATED - 353 lines total — first 150 and last 50 lines per extraction rules]

```
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import BackButton from '@/components/ui/back-button';
import { 
  CheckCircle,
  XCircle,
  Clock,
  User,
  Calendar,
  MessageSquare,
  FileText,
  Bell,
  History,
  Paperclip,
  Send,
  AlertCircle,
  Info,
  DollarSign
} from 'lucide-react';

interface ApprovalLevel {
  id: number;
  name: string;
  approver: string;
  status: 'completed' | 'current' | 'waiting' | 'not_required';
  approvedAt?: string;
  comments?: string;
  dueDate?: string;
  notificationSent?: string;
}

interface ExpenseDetails {
  id: string;
  expenseNumber: string;
  employee: string;
  department: string;
  amount: string;
  category: string;
  description: string;
  submittedAt: string;
  currentStatus: string;
  currentLevel: number;
}

export default function ExpenseApprovalWorkflow() {
  const [expenseDetails] = useState<ExpenseDetails>({
    id: 'EXP-2024-001',
    expenseNumber: 'EXP-2024-001',
    employee: 'John Doe',
    department: 'IT Department',
    amount: '₹17,700',
    category: 'Office Supplies',
    description: 'Office supplies purchase for Q1 2024',
    submittedAt: '2024-01-15 09:30 AM',
    currentStatus: 'PENDING APPROVAL',
    currentLevel: 2
  });

  const [approvalLevels] = useState<ApprovalLevel[]>([
    {
      id: 1,
      name: 'Department Head',
      approver: 'Sarah Wilson (IT Head)',
      status: 'completed',
      approvedAt: '2024-01-15 10:30 AM',
      comments: 'Approved as per budget allocation'
    },
    {
      id: 2,
      name: 'Finance Manager',
      approver: 'Mike Johnson (Finance Manager)',
      status: 'current',
      dueDate: '2024-01-17 5:00 PM',
      notificationSent: '2024-01-15 10:35 AM'
    },
    {
      id: 3,
      name: 'CFO',
      approver: 'David Brown (CFO)',
      status: 'waiting',
      notificationSent: 'Will be triggered after Level 2 approval'
    },
    {
      id: 4,
      name: 'CEO',
      approver: 'Lisa Chen (CEO)',
      status: 'not_required',
      notificationSent: 'Amount below threshold (₹50,000)'
    },
    {
      id: 5,
      name: 'Board',
      approver: 'Board of Directors',
      status: 'not_required',
      notificationSent: 'Amount below threshold (₹1,00,000)'
    }
  ]);

  const [approvalComment, setApprovalComment] = useState('');
  const [showCommentModal, setShowCommentModal] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'current':
        return <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case 'waiting':
        return <Clock className="h-5 w-5 text-gray-400 dark:text-gray-500" />;
      case 'not_required':
        return <Info className="h-5 w-5 text-gray-400 dark:text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700';
      case 'current':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-700';
      case 'waiting':
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
      case 'not_required':
        return 'bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-500 dark:border-gray-700';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
    }
  };

  const handleApprove = () => {
    alert('Expense approved successfully!');
  };

  const handleReject = () => {
    alert('Expense rejected.');
  };

  const handleRequestInfo = () => {
    alert('Information request sent.');
  };

  const handleAddComment = () => {
```

… (middle omitted) …

```
                  <span className="text-sm sm:text-base">Reject</span>
                </Button>
                <Button
                  onClick={handleRequestInfo}
                  variant="outline"
                  className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm sm:text-base">Request Info</span>
                </Button>
              </CardContent>
            </Card>

            {showCommentModal && (
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Add Comment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Textarea
                    value={approvalComment}
                    onChange={(e) => setApprovalComment(e.target.value)}
                    placeholder="Enter your comment..."
                    className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSubmitComment}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Submit
                    </Button>
                    <Button
                      onClick={() => setShowCommentModal(false)}
                      variant="outline"
                      className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
```
## 6C — Financial BFF Proxy Implementation

**FILE:** `packages/financial-mfe/app/api/financial/[[...path]]/route.ts`

```
/**
 * Proxy: browser → /api/financial/* → gateway /api/financial/* (Bearer + X-Tenant-Id + optional X-Company-Id).
 */
import { NextRequest, NextResponse } from 'next/server'
import { normalizeTenantIdForUpstream } from '@etelios/shared/lib/tenant-resolver'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import {
  getTenantIdFromRequest,
  resolveAuthorizationForUpstream,
} from '@/lib/api-route-helpers'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

function buildFinancialUrl(base: string, tail: string, search: string): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  return `${withApiSuffix}/financial/${tail}${search}`
}

function forwardHeaders(req: NextRequest, method: string): Record<string, string> {
  const h: Record<string, string> = {}
  const m = method.toUpperCase()
  if (m !== 'GET' && m !== 'HEAD' && m !== 'OPTIONS') {
    const ct = req.headers.get('content-type')
    h['Content-Type'] = ct && ct.trim() ? ct : 'application/json'
  }
  const auth = resolveAuthorizationForUpstream(req)
  if (auth) h.Authorization = auth
  const rawTid =
    req.headers.get('x-tenant-id') ||
    req.headers.get('X-Tenant-Id') ||
    getTenantIdFromRequest(req)
  if (rawTid) {
    const tid = normalizeTenantIdForUpstream(rawTid) || rawTid.trim()
    if (tid) h['X-Tenant-Id'] = tid
  }
  const company =
    req.headers.get('x-company-id') || req.headers.get('X-Company-Id')
  if (company) h['X-Company-Id'] = company
  const ifMatch = req.headers.get('if-match') || req.headers.get('If-Match')
  if (ifMatch) h['If-Match'] = ifMatch
  return h
}

async function proxy(req: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const BACKEND = getBackendApiUrl()
  const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
  const tail = pathSegments.join('/')
  const search = new URL(req.url).search || ''
  const method = req.method.toUpperCase()

  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
      ? undefined
      : await req.arrayBuffer()

  const rawCandidates: string[] = []
  if (BACKEND) {
    rawCandidates.push(buildFinancialUrl(BACKEND, tail, search))
  }
  if (API_BASE) {
    rawCandidates.push(buildFinancialUrl(API_BASE, tail, search))
  }
  const candidates = [...new Set(rawCandidates.filter(Boolean))]

  if (candidates.length === 0) {
    return NextResponse.json(
      { success: false, code: 'FINANCIAL_PROXY_CONFIG', message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  let lastStatus = 502
  for (let i = 0; i < candidates.length; i++) {
    const url = candidates[i]!
    try {
      const res = await fetch(url, {
        method,
        headers: forwardHeaders(req, method),
        body: body && body.byteLength > 0 ? body : undefined,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      lastStatus = res.status
      if (res.ok || res.status === 201 || res.status === 204) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        const out = new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
        const etag = res.headers.get('etag')
        if (etag) out.headers.set('ETag', etag)
        return out
      }
      if ([400, 401, 403, 404, 409, 412, 422, 429].includes(res.status)) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        // First host may 404 (e.g. local stub); try remaining distinct upstreams before giving up.
        if (res.status === 404 && i < candidates.length - 1) {
          continue
        }
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }
    } catch {
      continue
    }
  }

  return NextResponse.json(
    {
      success: false,
      code: 'FINANCIAL_UPSTREAM',
      message: 'Financial service unavailable',
    },
    { status: process.env.NODE_ENV === 'production' ? 502 : lastStatus }
  )
}

type Ctx = { params: Promise<{ path?: string[] }> }

export async function GET(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}
```
**REAL:** BFF proxy with auth + tenant + selective error passthrough.  
**BROKEN:** Journal submit not wired; expense approval uses `alert()`.  
**UNKNOWN:** `app/financial/expenses/approvals/page.tsx` duplicate.

══════════════════════════════════════════
SECTION 7: FRONTEND — INVENTORY MFE (procurement gap)
══════════════════════════════════════════

## 7A — Purchase Order Create Page

```
'use client'

import { useState } from 'react'

export default function CreatePurchaseOrderPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Create Purchase Order</h1>
        <p className="text-gray-600 dark:text-gray-400">Create new purchase order</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          + Add New
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-md text-sm font-medium transition-colors">
          Export Data
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-md text-sm font-medium transition-colors">
          Filter
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Create Purchase Order Management</h2>
        </div>
        
        <div className="p-6">
          <div className="text-center py-12">
            <div className="mx-auto h-12 w-12 text-gray-400">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No data available</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by adding new create purchase order.</p>
            <div className="mt-6">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Add Create Purchase Order
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Total</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">All items</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Active</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Currently active</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 dark:text-yellow-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Pending</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Awaiting action</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```
## 7B — GRN Create Page + Receipts Page

**FILE:** `packages/inventory-mfe/app/purchase/grn/create/page.tsx`

```
'use client'

import { useState } from 'react'

export default function CreateGRNPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Create GRN</h1>
        <p className="text-gray-600 dark:text-gray-400">Create Goods Receipt Note</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          + Add New
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-md text-sm font-medium transition-colors">
          Export Data
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-md text-sm font-medium transition-colors">
          Filter
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Create GRN Management</h2>
        </div>
        
        <div className="p-6">
          <div className="text-center py-12">
            <div className="mx-auto h-12 w-12 text-gray-400">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No data available</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by adding new create grn.</p>
            <div className="mt-6">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Add Create GRN
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Total</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">All items</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Active</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Currently active</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 dark:text-yellow-400 text-sm font-medium">0</span>
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Pending</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Awaiting action</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```
**FILE:** `packages/inventory-mfe/app/purchase/receipts/page.tsx`

```
'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { ShoppingBag, Plus, Eye, Edit, Trash2, ArrowLeft, Receipt, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Receipt as ReceiptIcon } from 'lucide-react'

export default function GoodsReceiptPage() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  const handleAdd = () => {
    }

  const handleView = (id: string) => {
    }

  const handleEdit = (id: string) => {
    }

  const handleDelete = (id: string) => {
    }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Goods Receipt</h1>
              <p className="text-black dark:text-white">goods receipt management and tracking</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 text-white"
            onClick={handleAdd}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Goods
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Goods</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,234</div>
              <p className="text-xs text-black dark:text-white">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">856</div>
              <p className="text-xs text-black dark:text-white">69% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Pending</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">89</div>
              <p className="text-xs text-black dark:text-white">Awaiting processing</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Completed</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,145</div>
              <p className="text-xs text-black dark:text-white">93% completion rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Recent Goods Receipt</CardTitle>
            <CardDescription className="text-black dark:text-white">Latest goods receipt entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-black dark:text-white">Sample Entry 1</h3>
                  <p className="text-sm text-black dark:text-white">Description of the entry</p>
                  <p className="text-sm text-black dark:text-white">Created 2 hours ago</p>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleView('1')}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleEdit('1')}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-red-500 text-red-400 hover:bg-red-50 dark:hover:bg-red-900"
                    onClick={() => handleDelete('1')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Active</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-black dark:text-white">Sample Entry 2</h3>
                  <p className="text-sm text-black dark:text-white">Another description</p>
                  <p className="text-sm text-black dark:text-white">Created 1 day ago</p>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleView('2')}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                    onClick={() => handleEdit('2')}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-red-500 text-red-400 hover:bg-red-50 dark:hover:bg-red-900"
                    onClick={() => handleDelete('2')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
```
## 7C — Inventory Add Item — API Config

**FILE:** `packages/inventory-mfe/lib/config/api-config.ts`

[TRUNCATED - 322 lines total — first 150 and last 50 lines per extraction rules]

```
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

/**
 * Centralized API Configuration
 * 
 * यह file सभी API URLs को manage करती है
 * बस .env file में NEXT_PUBLIC_INVENTORY_API_URL update करो और सब जगह automatically apply हो जाएगा
 * 
 * Usage:
 * - Environment variable set होने पर real API use होगी
 * - Environment variable नहीं होने पर automatically mock data use होगा
 */

/**
 * Construct Inventory API URL from base URL
 * All services use the same base URL: NEXT_PUBLIC_API_BASE_URL
 */
function getInventoryAPIUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
  if (!baseUrl) return ''
  
  // If base already includes /api, use it directly
  if (baseUrl.includes('/api')) {
    // If base ends with /api, append /inventory
    if (baseUrl.endsWith('/api')) {
      return `${baseUrl}/inventory`
    }
    // If base ends with /api/, append inventory
    if (baseUrl.endsWith('/api/')) {
      return `${baseUrl}inventory`
    }
    // Base has /api somewhere, append /inventory
    return `${baseUrl}/inventory`
  }
  
  // If base doesn't have /api, add it
  return `${baseUrl}/api/inventory`
}

// API Base URL - Environment variable से लो, नहीं तो mock mode
export const API_CONFIG = {
  // Main Inventory API URL - constructed from base URL
  INVENTORY_API_BASE_URL: getInventoryAPIUrl(),
  
  // Internal Next.js API routes (for mock data)
  INTERNAL_API_BASE_URL: '/api/inventory',
  
  // API Timeout
  TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10),
  
  // Whether to use real API or mock data
  USE_REAL_API: !!(process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL),
  
  // Check if API is available
  isApiAvailable(): boolean {
    return this.USE_REAL_API && !!this.INVENTORY_API_BASE_URL;
  },
  
  // Get the appropriate base URL
  getBaseUrl(): string {
    return this.isApiAvailable() 
      ? this.INVENTORY_API_BASE_URL 
      : this.INTERNAL_API_BASE_URL;
  }
};

// Helper function to check API health
export async function checkApiHealth(): Promise<boolean> {
  if (!API_CONFIG.isApiAvailable()) {
    return false;
  }
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetchWithBrowserAuth(`${API_CONFIG.INVENTORY_API_BASE_URL}/health`, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    return false;
  }
}

// API Request wrapper with automatic fallback to mock data
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const baseUrl = API_CONFIG.getBaseUrl();
  const url = `${baseUrl}${endpoint}`;
  const isDelete = options.method === 'DELETE';
  const isPost = options.method === 'POST';
  const isPut = options.method === 'PUT' || options.method === 'PATCH';
  
  try {
    // Try real API first if available
    if (API_CONFIG.isApiAvailable()) {
      try {
        // Add timeout handling for fetch
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
        
        const response = await fetchWithBrowserAuth(url, {
          ...options,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
        });
        
        clearTimeout(timeoutId);
        
        // For DELETE, return success even if no content
        if (response.ok || (isDelete && response.status === 204)) {
          if (isDelete || response.status === 204) {
            return { success: true } as T;
          }
          return await response.json();
        }
        
        // If API returns error status, fallback to mock
        // API error, falling back to mock data
      } catch (fetchError: unknown) {
        // Handle network errors, timeouts, and other fetch failures
        if (fetchError instanceof Error && fetchError.name === 'AbortError') {
          // Request aborted
        } else if (fetchError instanceof Error && (fetchError.message?.includes('Failed to fetch') || fetchError.name === 'TypeError')) {
          // Network error for ${endpoint}, falling back to mock data
        } else {
          }
        // Continue to fallback logic below
      }
    }
    
    // Fallback to internal mock API
    const internalUrl = `${API_CONFIG.INTERNAL_API_BASE_URL}${endpoint}`;
    
    // For DELETE/PUT/POST, just return success for mock
    if (isDelete || isPost || isPut) {
      return { success: true, message: 'Operation completed (mock mode)' } as T;
    }
```

… (middle omitted) …

```
      taxRate: 18,
      currency: 'INR',
      supplier: ['ABC Supplies', 'Global Traders', 'NextGen'][itemIndex % 3],
      status: ((): 'active' | 'inactive' | 'discontinued' => 
        (itemIndex % 15 === 0 ? 'inactive' : itemIndex % 22 === 0 ? 'discontinued' : 'active'))(),
      lastUpdated: new Date().toISOString(),
      createdBy: 'demo.user'
    };
  }
  
  // Handle list of items endpoint
  if (endpoint.includes('/items')) {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: `INV-${1000 + i}`,
      sku: `SKU-${1000 + i}`,
      name: `Product ${i + 1}`,
      description: 'High quality item',
      category: ['Electronics', 'Furniture', 'Accessories'][i % 3],
      subcategory: ['Laptops', 'Chairs', 'Cables'][i % 3],
      brand: ['Dell', 'Ikea', 'Belkin'][i % 3],
      model: `M-${i + 1}`,
      productType: ['Finished', 'Component'][i % 2],
      variant: ['Red', 'Blue', 'Green'][i % 3],
      currentStock: Math.floor(Math.random() * 200),
      minStock: 25,
      maxStock: 300,
      reorderLevel: 30,
      reorderQty: 50,
      unit: 'pcs',
      location: ['WH-A', 'WH-B', 'WH-C'][i % 3],
      bin: `B-${(i % 20) + 1}`,
      unitPrice: 1500 + i * 10,
      costPrice: 1200 + i * 8,
      taxRate: 18,
      currency: 'INR',
      supplier: ['ABC Supplies', 'Global Traders', 'NextGen'][i % 3],
      status: ((): 'active' | 'inactive' | 'discontinued' => 
        (i % 15 === 0 ? 'inactive' : i % 22 === 0 ? 'discontinued' : 'active'))(),
      lastUpdated: new Date().toISOString(),
      createdBy: 'demo.user'
    }));
  }
  
  // Default empty response
  return {};
}

export default API_CONFIG;


```
**FILE:** `packages/inventory-mfe/lib/api/api-client.ts`

```
// API Client for Inventory Microservice
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import { redirectToShellLogin } from '@etelios/shared/lib/auth-redirect'

function toInternalConfig(config?: AxiosRequestConfig): InternalAxiosRequestConfig {
  return { ...config, headers: config?.headers ?? {} } as InternalAxiosRequestConfig
}

// API Configuration
// Note: Base URL should NOT include /api as it's added by endpoints
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const INVENTORY_API_URL = process.env.NEXT_PUBLIC_INVENTORY_API_URL || `${API_BASE_URL}/api/inventory`
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10) // 30 seconds

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: INVENTORY_API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Add request timestamp
    config.metadata = { startTime: new Date() }
    console.debug(`📤 ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('❌ API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const duration = new Date().getTime() - (response.config.metadata?.startTime?.getTime() ?? 0)
    console.debug(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`)
    return response
  },
  (error) => {
    const duration = error.config?.metadata?.startTime 
      ? new Date().getTime() - error.config.metadata.startTime.getTime()
      : 0
    
    console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, error.response?.data || error.message)
    
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - redirect to Shell login
      redirectToShellLogin()
    } else if (error.response?.status === 403) {
      // Forbidden
      console.error('Access forbidden')
    } else if (error.response?.status === 404) {
      // Not found
      console.error('Resource not found')
    } else if (error.response?.status >= 500) {
      // Server error
      console.error('Server error occurred')
    }
    
    return Promise.reject(error)
  }
)

// API wrapper with common methods
export const api = {
  // GET request
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.get(url, config)
  },

  // POST request
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.post(url, data, config)
  },

  // PUT request
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.put(url, data, config)
  },

  // PATCH request
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.patch(url, data, config)
  },

  // DELETE request
  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.delete(url, config)
  },

  // Upload file
  upload: <T = any>(url: string, formData: FormData, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.post(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...config?.headers,
      },
    })
  },

  // Download file
  download: (url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<Blob>> => {
    return apiClient.get(url, {
      ...config,
      responseType: 'blob',
    })
  },
}

// Mock API for development/testing
export const mockApi = {
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {} as T,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000) // Simulate network delay
    })
  },

  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: { id: 'mock-id', ...data } as T,
          status: 201,
          statusText: 'Created',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },

  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: data as T,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },

  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {} as T,
          status: 204,
          statusText: 'No Content',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },
}

// Use mock API in development if needed
export const useApi = process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_MOCK_API === 'true' 
  ? mockApi 
  : api

export default api
```
**REAL:** api-config + axios client control mock vs real.  
**BROKEN:** Purchase pages scaffold without submit.  
**UNKNOWN:** N/A.

══════════════════════════════════════════
SECTION 8: BACKEND — SERVICE ARCHITECTURE
══════════════════════════════════════════

**find package.json with "main" (maxdepth 3)**

```
packages/shared/package.json
```

**ls services/ backend/ apps/**

```
[COMMAND EXIT 1]
ls: services: No such file or directory
ls: backend: No such file or directory
ls: apps: No such file or directory
```

## 8B — Optical Order Service

**FILE NOT FOUND:** `services/` hits (grep optical|createOpticalOrder).
**grep optical|createOpticalOrder in services/**

```

```

## 8C — Database Schema (migrations / models)

**migrations *.js**

```

```

**models *.js**

```

```

## 8D — Event/Queue Architecture

**grep kafka|rabbitmq|bull|agenda|emit|publish|subscribe in services/**

```

```

**REAL:** Monorepo is Next frontends + shared lib.  
**BROKEN:** N/A.  
**UNKNOWN:** Backend event bus off-repo.

══════════════════════════════════════════
SECTION 9: INFRASTRUCTURE
══════════════════════════════════════════

## 9A — `docker-compose.yml` (full)

```
version: '3.8'

services:
  # Shell Application (Host)
  shell:
    build:
      context: .
      dockerfile: ./packages/shell/Dockerfile
    container_name: etelios-shell
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SHELL_URL=http://shell:3000
      - NEXT_PUBLIC_CRM_URL=http://crm:3001
      - NEXT_PUBLIC_HRMS_URL=http://hrms:3002
      - NEXT_PUBLIC_INVENTORY_URL=http://inventory:3003
      - NEXT_PUBLIC_FINANCIAL_URL=http://financial:3004
      - NEXT_PUBLIC_SALES_URL=http://sales:3005
      - NEXT_PUBLIC_ADMIN_URL=http://admin:3006
    depends_on:
      - crm
      - hrms
      - inventory
      - financial
      - sales
      - admin
    networks:
      - etelios-network
    restart: unless-stopped

  # CRM Micro Frontend
  crm:
    build:
      context: .
      dockerfile: ./packages/crm-mfe/Dockerfile
    container_name: etelios-crm
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

  # HRMS Micro Frontend
  hrms:
    build:
      context: .
      dockerfile: ./packages/hrms-mfe/Dockerfile
    container_name: etelios-hrms
    ports:
      - "3002:3002"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

  # Inventory Micro Frontend
  inventory:
    build:
      context: .
      dockerfile: ./packages/inventory-mfe/Dockerfile
    container_name: etelios-inventory
    ports:
      - "3003:3003"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

  # Financial Micro Frontend
  financial:
    build:
      context: .
      dockerfile: ./packages/financial-mfe/Dockerfile
    container_name: etelios-financial
    ports:
      - "3004:3004"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

  # Sales Micro Frontend
  sales:
    build:
      context: .
      dockerfile: ./packages/sales-mfe/Dockerfile
    container_name: etelios-sales
    ports:
      - "3005:3005"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

  # Admin Micro Frontend
  admin:
    build:
      context: .
      dockerfile: ./packages/admin-mfe/Dockerfile
    container_name: etelios-admin
    ports:
      - "3006:3006"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8000
    networks:
      - etelios-network
    restart: unless-stopped

networks:
  etelios-network:
    driver: bridge

volumes:
  shell_data:
  crm_data:
  hrms_data:
  inventory_data:
  financial_data:
  sales_data:
  admin_data:
```
## 9A — `docker-compose.prod.yml` (full)

```
version: '3.8'

services:
  # Shell Application (Main Host)
  shell:
    build:
      context: .
      dockerfile: ./packages/shell/Dockerfile.prod
    container_name: etelios-shell-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      # For separate app services, use full URLs (not container names)
      # Set these environment variables when creating App Services
      - NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
      - NEXT_PUBLIC_HRMS_URL=${NEXT_PUBLIC_HRMS_URL}
      - NEXT_PUBLIC_INVENTORY_URL=${NEXT_PUBLIC_INVENTORY_URL}
      - NEXT_PUBLIC_FINANCIAL_URL=${NEXT_PUBLIC_FINANCIAL_URL}
      - NEXT_PUBLIC_SALES_URL=${NEXT_PUBLIC_SALES_URL}
      - NEXT_PUBLIC_ADMIN_URL=${NEXT_PUBLIC_ADMIN_URL}
      - NEXT_PUBLIC_SHELL_URL=${NEXT_PUBLIC_SHELL_URL}
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
    depends_on:
      - crm
      - hrms
      - inventory
      - financial
      - sales
      - admin
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # CRM Micro Frontend
  crm:
    build:
      context: .
      dockerfile: ./packages/crm-mfe/Dockerfile.prod
    container_name: etelios-crm-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3001:3001"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/crm
      - NEXT_PUBLIC_CRM_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/crm
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # HRMS Micro Frontend
  hrms:
    build:
      context: .
      dockerfile: ./packages/hrms-mfe/Dockerfile.prod
    container_name: etelios-hrms-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3002:3002"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/hrms
      - NEXT_PUBLIC_HRMS_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/hrms
      - NEXT_PUBLIC_PAYROLL_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/payroll
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3002/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Inventory Micro Frontend
  inventory:
    build:
      context: .
      dockerfile: ./packages/inventory-mfe/Dockerfile.prod
    container_name: etelios-inventory-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3003:3003"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/inventory
      - NEXT_PUBLIC_INVENTORY_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/inventory
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3003/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Financial Micro Frontend
  financial:
    build:
      context: .
      dockerfile: ./packages/financial-mfe/Dockerfile.prod
    container_name: etelios-financial-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3004:3004"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/financial
      - NEXT_PUBLIC_FINANCIAL_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/financial
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3004/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Sales Micro Frontend
  sales:
    build:
      context: .
      dockerfile: ./packages/sales-mfe/Dockerfile.prod
    container_name: etelios-sales-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3005:3005"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/sales
      - NEXT_PUBLIC_SALES_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/sales
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3005/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Admin Micro Frontend
  admin:
    build:
      context: .
      dockerfile: ./packages/admin-mfe/Dockerfile.prod
    container_name: etelios-admin-prod
    # Ports removed for production - Azure App Service handles routing
    # Uncomment below for local testing only:
    # ports:
    #   - "127.0.0.1:3006:3006"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/admin
      - NEXT_PUBLIC_ADMIN_API_URL=${NEXT_PUBLIC_API_BASE_URL}/api/admin
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3006/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

networks:
  etelios-network:
    driver: bridge
# Volumes removed - not needed for production stateless containers
```
## 9A — `docker-compose.baseline.yml` (full)

```
version: '3.8'

# Docker Compose using Baseline Images (No Build)
# This file uses existing working images instead of building new ones

services:
  # Shell Application (Main Host)
  shell:
    image: etelios-shell-prod:baseline-2025-01-27
    container_name: etelios-shell-prod
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_SHELL_URL=http://shell:3000
      - NEXT_PUBLIC_CRM_URL=http://crm:3001
      - NEXT_PUBLIC_HRMS_URL=http://hrms:3002
      - NEXT_PUBLIC_INVENTORY_URL=http://inventory:3003
      - NEXT_PUBLIC_FINANCIAL_URL=http://financial:3004
      - NEXT_PUBLIC_SALES_URL=http://sales:3005
      - NEXT_PUBLIC_ADMIN_URL=http://admin:3006
      - NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}
    depends_on:
      - crm
      - hrms
      - inventory
      - financial
      - sales
      - admin
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # CRM Micro Frontend
  crm:
    image: etelios-crm-prod:baseline-2025-01-27
    container_name: etelios-crm-prod
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/crm
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # HRMS Micro Frontend
  hrms:
    image: etelios-hrms-prod:baseline-2025-01-27
    container_name: etelios-hrms-prod
    ports:
      - "3002:3002"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/hrms
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3002/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Inventory Micro Frontend
  inventory:
    image: etelios-inventory-prod:baseline-2025-01-27
    container_name: etelios-inventory-prod
    ports:
      - "3003:3003"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/inventory
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3003/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Financial Micro Frontend
  financial:
    image: etelios-financial-prod:baseline-2025-01-27
    container_name: etelios-financial-prod
    ports:
      - "3004:3004"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/finance
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3004/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Sales Micro Frontend
  sales:
    image: etelios-sales-prod:baseline-2025-01-27
    container_name: etelios-sales-prod
    ports:
      - "3005:3005"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/sales
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3005/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Admin Micro Frontend
  admin:
    image: etelios-admin-prod:baseline-2025-01-27
    container_name: etelios-admin-prod
    ports:
      - "3006:3006"
    environment:
      - NODE_ENV=production
      - NEXT_TELEMETRY_DISABLED=1
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_BASE_URL:-http://localhost:8000}/api/admin
    networks:
      - etelios-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3006/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

networks:
  etelios-network:
    driver: bridge
```
## 9B — .env.example (full)

```
# Backend API – production (no trailing slash).
# See docs/FRONTEND_API_GUIDE.md and Attendance API Frontend Fixes.
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com
NEXT_PUBLIC_API_URL=https://api.etelios.com

# Micro frontend URLs. In production set to actual app URLs (e.g. https://app.example.com).
# HRMS MFE needs NEXT_PUBLIC_SHELL_URL for attendance clock-in proxy (check-in from /attendance?view=employee).
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_HRMS_URL=http://localhost:3002
NEXT_PUBLIC_CRM_URL=http://localhost:3001
NEXT_PUBLIC_INVENTORY_URL=http://localhost:3003
NEXT_PUBLIC_FINANCIAL_URL=http://localhost:3004
NEXT_PUBLIC_SALES_URL=http://localhost:3005
NEXT_PUBLIC_ADMIN_URL=http://localhost:3006

# Shell only: strict permission-based nav (no role-route map). Enable after backend emits route:* for all menu paths.
# NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK=true
```
## 9C — CI/CD Pipeline

**FILE:** `azure-pipelines.yml`

```
# Docker
# Build and push all microservices images to Azure Container Registry
# Deploy to separate Azure App Services
# https://docs.microsoft.com/azure/devops/pipelines/languages/docker
#
# This pipeline builds and pushes all 7 microservices in parallel:
# - Shell (Main Host) - Port 3000 → etelios-hrms-shell App Service
# - CRM Micro Frontend - Port 3001 → etelios-hrms-crm App Service
# - HRMS Micro Frontend - Port 3002 → etelios-hrms-hrms App Service
# - Inventory Micro Frontend - Port 3003 → etelios-hrms-inventory App Service
# - Financial Micro Frontend - Port 3004 → etelios-hrms-financial App Service
# - Sales Micro Frontend - Port 3005 → etelios-hrms-sales App Service
# - Admin Micro Frontend - Port 3006 → etelios-hrms-admin App Service
#
# Each service is deployed to its own separate Azure App Service

trigger:
  branches:
    include:
      - main
      - develop
  paths:
    include:
      - packages/*
      - docker-compose.prod.yml
      - azure-pipelines.yml
      - package.json
      - pnpm-lock.yaml

# Disable PR triggers to avoid duplicate builds
pr: none

resources:
  - repo: self

variables:
  # Variable group for build-time environment variables (NEXT_PUBLIC_SHELL_URL, NEXT_PUBLIC_HRMS_URL, etc.)
  # For single domain (app.etelios.com, no ALB in URL bar): set in group to https://app.etelios.com and https://app.etelios.com/hrms, /crm, etc. See docs/PRODUCTION_DOMAIN_AND_ALB_FIX.md
  - group: frontend-build-variables-prod
  # Container registry service connection (Docker Registry type) - for building and pushing images
  - name: dockerRegistryServiceConnection
    value: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
  # Azure Resource Manager service connection (AzureRM type) - for deploying to App Services
  # IMPORTANT: This must be an AzureRM service connection, not Docker Registry
  # Create this in Azure DevOps: Project Settings → Service connections → New service connection → Azure Resource Manager
  - name: azureSubscription
    value: 'Azure-Service-Connection'  # AzureRM service connection for App Service deployment
  - name: containerRegistry
    value: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
  - name: tag
    value: '$(Build.BuildId)'
  # Agent VM image name
  - name: vmImageName
    value: 'ubuntu-latest'
  # Azure App Service names (separate app services for each microservice)
  # Updated with actual App Service names from Azure Portal
  - name: shellAppServiceName
    value: 'Etelios-Shell-Appservice'
  - name: crmAppServiceName
    value: 'Etelios-CRM-Appservice'
  - name: hrmsAppServiceName
    value: 'Etelios-HRMS-Appservice'
  - name: inventoryAppServiceName
    value: 'Etelios-Inventory-Appservice'
  - name: financialAppServiceName
    value: 'Etelios-Financial-Appservice'
  - name: salesAppServiceName
    value: 'Etelios-Sales-Appservice'
  - name: adminAppServiceName
    value: 'Etelios-Admin-Appservice'
  # Azure App Service URLs (for build-time environment variables)
  # These URLs are embedded in Docker images during build
  # Note: These can also be overridden by Variable Group values
  - name: shellAppServiceUrl
    value: 'https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net'
  - name: crmAppServiceUrl
    value: 'https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net'
  - name: hrmsAppServiceUrl
    value: 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
  - name: inventoryAppServiceUrl
    value: 'https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net'
  - name: financialAppServiceUrl
    value: 'https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net'
  - name: salesAppServiceUrl
    value: 'https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net'
  - name: adminAppServiceUrl
    value: 'https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net'
  # Resource group name - Updated with actual resource group name
  - name: resourceGroupName
    value: 'Etelios-rg'  # Actual resource group name from Azure Portal

stages:
- stage: Build
  displayName: Build and Push All Microservices
  jobs:
  - job: BuildAllServices
    displayName: Build All Microservices in Parallel
    pool:
      vmImage: $(vmImageName)
    strategy:
      matrix:
        shell:
          serviceName: 'shell'
          servicePath: 'packages/shell'
          servicePort: '3000'
          imageRepository: 'etelios-hrms-shell'
          appServiceName: '$(shellAppServiceName)'  # Uses variable defined above
        crm:
          serviceName: 'crm-mfe'
          servicePath: 'packages/crm-mfe'
          servicePort: '3001'
          imageRepository: 'etelios-hrms-crm'
          appServiceName: '$(crmAppServiceName)'  # Uses variable defined above
        hrms:
          serviceName: 'hrms-mfe'
          servicePath: 'packages/hrms-mfe'
          servicePort: '3002'
          imageRepository: 'etelios-hrms-hrms'
          appServiceName: '$(hrmsAppServiceName)'  # Uses variable defined above
        inventory:
          serviceName: 'inventory-mfe'
          servicePath: 'packages/inventory-mfe'
          servicePort: '3003'
          imageRepository: 'etelios-hrms-inventory'
          appServiceName: '$(inventoryAppServiceName)'  # Uses variable defined above
        financial:
          serviceName: 'financial-mfe'
          servicePath: 'packages/financial-mfe'
          servicePort: '3004'
          imageRepository: 'etelios-hrms-financial'
          appServiceName: '$(financialAppServiceName)'  # Uses variable defined above
        sales:
          serviceName: 'sales-mfe'
          servicePath: 'packages/sales-mfe'
          servicePort: '3005'
          imageRepository: 'etelios-hrms-sales'
          appServiceName: '$(salesAppServiceName)'  # Uses variable defined above
        admin:
          serviceName: 'admin-mfe'
          servicePath: 'packages/admin-mfe'
          servicePort: '3006'
          imageRepository: 'etelios-hrms-admin'
          appServiceName: '$(adminAppServiceName)'  # Uses variable defined above
      maxParallel: 7
    steps:
    # Note: No Docker Hub login needed - using Azure Container Registry base images
    # All Dockerfiles now use: FROM eteliosacr-hvawabdbgge7e0fu.azurecr.io/node:18-alpine
    
    - task: Docker@2
      displayName: Build $(serviceName) image
      inputs:
        command: build
        repository: $(imageRepository)
        dockerfile: '$(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod'
        containerRegistry: $(dockerRegistryServiceConnection)
        buildContext: '$(Build.SourcesDirectory)'
        arguments: |
          --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
          --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
          --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
          --build-arg NEXT_PUBLIC_INVENTORY_URL=$(NEXT_PUBLIC_INVENTORY_URL)
          --build-arg NEXT_PUBLIC_FINANCIAL_URL=$(NEXT_PUBLIC_FINANCIAL_URL)
          --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL)
          --build-arg NEXT_PUBLIC_ADMIN_URL=$(NEXT_PUBLIC_ADMIN_URL)
          --build-arg NEXT_PUBLIC_SHELL_URL=$(NEXT_PUBLIC_SHELL_URL)
          --build-arg NEXT_PUBLIC_HRMS_MFE_URL=$(NEXT_PUBLIC_HRMS_MFE_URL)
          --build-arg NEXT_PUBLIC_CRM_MFE_URL=$(NEXT_PUBLIC_CRM_MFE_URL)
          --build-arg NEXT_PUBLIC_INVENTORY_MFE_URL=$(NEXT_PUBLIC_INVENTORY_MFE_URL)
          --build-arg NEXT_PUBLIC_FINANCIAL_MFE_URL=$(NEXT_PUBLIC_FINANCIAL_MFE_URL)
          --build-arg NEXT_PUBLIC_SALES_MFE_URL=$(NEXT_PUBLIC_SALES_MFE_URL)
          --build-arg NEXT_PUBLIC_ADMIN_MFE_URL=$(NEXT_PUBLIC_ADMIN_MFE_URL)
          --build-arg BUILD_ID=$(Build.BuildId)
          --build-arg BUILD_NUMBER=$(Build.BuildId)
          --no-cache=false
        tags: |
          $(tag)
          latest
          v$(Build.BuildId)
    - task: Docker@2
      displayName: Push $(serviceName) image
      inputs:
        command: push
        repository: $(imageRepository)
        containerRegistry: $(dockerRegistryServiceConnection)
        tags: |
          $(tag)
          latest
          v$(Build.BuildId)
    - task: AzureWebAppContainer@1
      displayName: Deploy $(serviceName) to $(appServiceName)
      inputs:
        azureSubscription: '$(azureSubscription)'  # Must be AzureRM service connection, not Docker Registry
        appName: '$(appServiceName)'
        # CRITICAL: Use build ID tag instead of 'latest' to prevent caching issues
        # This ensures App Service always pulls the exact image from this build
        containers: '$(containerRegistry)/$(imageRepository):$(tag)'
        deployToSlotOrASE: false
        resourceGroupName: '$(resourceGroupName)'
        # Force pull the image even if tag exists (ensures fresh deployment)
        startupCommand: ''
```
**FILE:** `buildspec.yml`

```
# AWS CodeBuild buildspec for Etelios frontend (Phase 3)
# Builds all 7 Docker images and pushes to ECR.
# Env vars come from CodeBuild project → Parameter Store (see infra/codebuild-project.yaml).
#
# Trigger: CodeCommit push → EventBridge starts this project (see infra/CODEBUILD_TRIGGERS.md).
# Do not also run `aws codebuild start-build` after the same push — that creates a duplicate build.
#
# Required (Parameter Store /etelios/frontend/*):
#   NEXT_PUBLIC_SHELL_URL, NEXT_PUBLIC_CRM_URL, NEXT_PUBLIC_HRMS_URL,
#   NEXT_PUBLIC_INVENTORY_URL, NEXT_PUBLIC_FINANCIAL_URL, NEXT_PUBLIC_SALES_URL,
#   NEXT_PUBLIC_ADMIN_URL, NEXT_PUBLIC_API_BASE_URL
#   NEXT_PUBLIC_HRMS_MFE_URL, NEXT_PUBLIC_CRM_MFE_URL, ... (same values as *_URL for path-based setup)
# Optional: NEXT_PUBLIC_WS_URL
#
# For single domain (app.etelios.com, no ALB in URL bar) set in Parameter Store:
#   NEXT_PUBLIC_SHELL_URL=https://app.etelios.com
#   NEXT_PUBLIC_HRMS_URL=https://app.etelios.com/hrms
#   NEXT_PUBLIC_CRM_URL=https://app.etelios.com/crm
#   (same pattern for inventory, financial, sales, admin)
# Do NOT use http://etelios-frontend-alb-*.elb.amazonaws.com here.
#
# ECR: AWS_ACCOUNT_ID, AWS_REGION, ECR_URI_* set in CodeBuild project.

version: 0.2

phases:
  pre_build:
    commands:
      - echo "Logging in to Amazon ECR..."
      - aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com
      - echo "Build tag = $IMAGE_TAG"
      # Backend API base URL: AWS K8s ALB (ap-south-1). Override via CodeBuild env or Parameter Store.
      - export NEXT_PUBLIC_API_BASE_URL="${NEXT_PUBLIC_API_BASE_URL:-https://k8s-ingressn-ingressn-3df442ea60-74e6b4f94ffda83f.elb.ap-south-1.amazonaws.com}"
  build:
    commands:
      - |
        DOCKER_BUILD_ARGS="--build-arg NEXT_PUBLIC_SHELL_URL=$NEXT_PUBLIC_SHELL_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_CRM_URL=$NEXT_PUBLIC_CRM_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_HRMS_URL=$NEXT_PUBLIC_HRMS_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_INVENTORY_URL=$NEXT_PUBLIC_INVENTORY_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_FINANCIAL_URL=$NEXT_PUBLIC_FINANCIAL_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_SALES_URL=$NEXT_PUBLIC_SALES_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_ADMIN_URL=$NEXT_PUBLIC_ADMIN_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_HRMS_MFE_URL=$NEXT_PUBLIC_HRMS_MFE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_CRM_MFE_URL=$NEXT_PUBLIC_CRM_MFE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_INVENTORY_MFE_URL=$NEXT_PUBLIC_INVENTORY_MFE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_FINANCIAL_MFE_URL=$NEXT_PUBLIC_FINANCIAL_MFE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_SALES_MFE_URL=$NEXT_PUBLIC_SALES_MFE_URL"
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg NEXT_PUBLIC_ADMIN_MFE_URL=$NEXT_PUBLIC_ADMIN_MFE_URL"
        # Financial MFE: middleware skips auth during `next build` when this is set (see packages/financial-mfe/Dockerfile.prod).
        DOCKER_BUILD_ARGS="$DOCKER_BUILD_ARGS --build-arg CODEBUILD_BUILD_ID=${CODEBUILD_BUILD_ID:-}"
      - echo "Building shell..."
      - docker build -f packages/shell/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_SHELL:$IMAGE_TAG .
      - docker push $ECR_URI_SHELL:$IMAGE_TAG
      - echo "Building crm-mfe..."
      - docker build -f packages/crm-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_CRM:$IMAGE_TAG .
      - docker push $ECR_URI_CRM:$IMAGE_TAG
      - echo "Building hrms-mfe..."
      - docker build -f packages/hrms-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_HRMS:$IMAGE_TAG .
      - docker push $ECR_URI_HRMS:$IMAGE_TAG
      - echo "Building inventory-mfe..."
      - docker build -f packages/inventory-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_INVENTORY:$IMAGE_TAG .
      - docker push $ECR_URI_INVENTORY:$IMAGE_TAG
      - echo "Building financial-mfe..."
      # Optional memory diagnostics: add --build-arg NEXT_BUILD_INSTRUMENT=1 (see packages/financial-mfe/BUILD_OPTIMIZATION.md)
      - docker build -f packages/financial-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_FINANCIAL:$IMAGE_TAG .
      - docker push $ECR_URI_FINANCIAL:$IMAGE_TAG
      - echo "Building sales-mfe..."
      - docker build -f packages/sales-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_SALES:$IMAGE_TAG .
      - docker push $ECR_URI_SALES:$IMAGE_TAG
      - echo "Building admin-mfe..."
      - docker build -f packages/admin-mfe/Dockerfile.prod $DOCKER_BUILD_ARGS -t $ECR_URI_ADMIN:$IMAGE_TAG .
      - docker push $ECR_URI_ADMIN:$IMAGE_TAG
  post_build:
    commands:
      - echo "All 7 images built and pushed to ECR."
      - echo "IMAGE_TAG=$IMAGE_TAG" > build.env
      - echo "Forcing ECS services to pull new images..."
      - |
        CLUSTER=etelios-frontend
        for svc in etelios-shell etelios-crm etelios-hrms etelios-inventory etelios-financial etelios-sales etelios-admin; do
          echo "  -> $svc"
          aws ecs update-service --cluster $CLUSTER --service $svc --force-new-deployment --region $AWS_REGION --output text --query 'service.serviceName' || true
        done
      - echo "ECS force deploy triggered. Check ECS console for rollout."

artifacts:
  files:
    - build.env
  name: build-$(date +%Y%m%d-%H%M%S)

cache:
  paths: []

# CodeBuild project env (example; prefer Parameter Store for secrets):
# AWS_DEFAULT_REGION = ap-south-1
# IMAGE_TAG = latest   or  $CODEBUILD_RESOLVED_SOURCE_VERSION
# ECR_URI_SHELL   = 123456789.dkr.ecr.ap-south-1.amazonaws.com/etelios-shell
# ECR_URI_CRM     = 123456789.dkr.ecr.ap-south-1.amazonaws.com/etelios-crm
# ... (same for hrms, inventory, financial, sales, admin)
# NEXT_PUBLIC_*   = from Parameter Store or pipeline variables
```
**Tests in CI:** Read full YAML for test stages — not summarized here (files may exceed truncation; search `test` / `jest` / `vitest` / `playwright` in each file).
**REAL:** Docker + Azure + AWS build pipelines exist.  
**BROKEN:** Compose references `api:8000` in dev compose — verify `api` service exists in your override.  
**UNKNOWN:** Secret values.

══════════════════════════════════════════
SECTION 10: TEST COVERAGE
══════════════════════════════════════════

## 10A — Test File Count

**wc -l (test+spec ts+js):** `15`

***.test.js / *.spec.js only**

```

```

***.test.ts / *.spec.ts (all paths)**

```
packages/hrms-mfe/src/lib/__tests__/jts-analytics-v1.test.ts
packages/hrms-mfe/src/lib/api/__tests__/jts-error.test.ts
packages/shell/e2e/punch-in-out-browser.spec.ts
packages/shell/e2e/superadmin-login.spec.ts
packages/shell/e2e/employee-create-full-onboarding.spec.ts
packages/shell/e2e/critical-flows.spec.ts
packages/shell/e2e/login-and-hr-dashboard.spec.ts
packages/shell/e2e/dashboard-punch-in-and-widgets.spec.ts
packages/shell/e2e/auth-login-contract-qa.spec.ts
packages/shared/src/lib/api-error-classifier.test.ts
packages/shared/src/lib/tenant-resolver.test.ts
packages/shared/src/lib/permissions.test.ts
packages/shared/src/lib/rbac.test.ts
e2e/checkin-timer.spec.ts
e2e/frontend-login-and-microservices.spec.ts
```

## 10B — Test Contents (first 3 unit-test-sized files)

**FILE:** `packages/shared/src/lib/tenant-resolver.test.ts`

```
import { describe, expect, it } from 'vitest'
import { normalizeTenantIdValue } from './tenant-resolver'

describe('normalizeTenantIdValue', () => {
  it('trims non-empty strings', () => {
    expect(normalizeTenantIdValue('  tid  ')).toBe('tid')
  })

  it('stringifies finite numbers', () => {
    expect(normalizeTenantIdValue(42)).toBe('42')
  })

  it('returns undefined for empty or invalid', () => {
    expect(normalizeTenantIdValue('')).toBeUndefined()
    expect(normalizeTenantIdValue('   ')).toBeUndefined()
    expect(normalizeTenantIdValue(null)).toBeUndefined()
    expect(normalizeTenantIdValue(undefined)).toBeUndefined()
    expect(normalizeTenantIdValue(Number.NaN)).toBeUndefined()
  })
})
```
**FILE:** `packages/hrms-mfe/src/lib/__tests__/jts-analytics-v1.test.ts`

```
import { normalizeJtsAnalyticsV1 } from '../jts-analytics-v1'

const sample = {
  success: true,
  data: {
    overall: {
      avgRating: 4.2,
      totalReviews: 10,
      completedTasks: 100,
      pendingTasks: 5,
      onTimeCompletion: 88,
    },
    byDepartment: [
      { name: 'Sales', avgRating: 4, tasksCompleted: 50, tasksPending: 2, onTime: 90 },
    ],
    byStatus: [
      { status: 'IN_PROGRESS', count: 12 },
      { status: 'COMPLETED', count: 40 },
    ],
    trends: {
      ratings: [4, 4.1],
      tasksCompleted: [10, 20],
      onTimeCompletion: [80, 88],
      monthlyPerformance: [
        { date: '2026-01-01', score: 70 },
        { date: '2026-02-01', score: 75 },
      ],
    },
    openAlerts: [{ taskId: 't1', message: 'SLA' }],
  },
}

describe('normalizeJtsAnalyticsV1', () => {
  it('maps v1 contract sample', () => {
    const a = normalizeJtsAnalyticsV1(sample)
    expect(a.overall.completedTasks).toBe(100)
    expect(a.byDepartment).toHaveLength(1)
    expect(a.byDepartment[0].name).toBe('Sales')
    expect(a.byStatus).toHaveLength(2)
    expect(a.openAlerts).toHaveLength(1)
    expect(a.trends.monthlyPerformance).toHaveLength(2)
    expect(a.trends.ratings).toEqual([4, 4.1])
  })
})
```
**FILE:** `packages/hrms-mfe/src/lib/api/__tests__/jts-error.test.ts`

```
import { formatJtsApiErrorMessage, parseJtsApiErrorBody } from '../jts-error'

describe('parseJtsApiErrorBody', () => {
  it('reads message + code', () => {
    const p = parseJtsApiErrorBody({ success: false, code: 'TENANT_MISMATCH', message: 'Bad tenant' })
    expect(p?.code).toBe('TENANT_MISMATCH')
    expect(p?.message).toBe('Bad tenant')
  })

  it('falls back from error string', () => {
    const p = parseJtsApiErrorBody({ error: 'Something broke' })
    expect(p?.message).toBe('Something broke')
  })
})

describe('formatJtsApiErrorMessage', () => {
  it('includes code in non-prod', () => {
    const msg = formatJtsApiErrorMessage(400, { code: 'VALIDATION', message: 'Invalid' }, false)
    expect(msg).toContain('Invalid')
    expect(msg).toContain('code=VALIDATION')
  })

  it('uses safe generic in prod for 500', () => {
    const msg = formatJtsApiErrorMessage(500, { message: 'DB exploded' }, true)
    expect(msg).toBe('Service temporarily unavailable')
  })
})
```
**CONFIRMED:** **Not** zero test files — count above. **Zero** `*.test.js` / `*.spec.js` in typical tree.

══════════════════════════════════════════
OUTPUT FORMAT RULES (applied)
══════════════════════════════════════════

- Section headers match the extraction prompt.
- `FILE:` / `CONTENT:` blocks use fenced code for raw file text.
- Missing paths: **FILE NOT FOUND** lines.
- Files with **>300 lines**: **first 150** and **last 50** lines in fenced blocks + **\[TRUNCATED - N lines total\]**.
