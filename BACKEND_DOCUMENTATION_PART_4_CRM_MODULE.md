# 📞 BACKEND DOCUMENTATION - PART 4: CRM MODULE APIs

## 📋 Table of Contents
1. [CRM Module Overview](#crm-module-overview)
2. [Customer Management APIs](#customer-management-apis)
3. [Lead Management APIs](#lead-management-apis)
4. [Opportunity Management APIs](#opportunity-management-apis)
5. [Contact Management APIs](#contact-management-apis)
6. [Customer Engagement APIs](#customer-engagement-apis)
7. [Analytics & Reports APIs](#analytics--reports-apis)

---

## 🎯 CRM Module Overview

### Service Details
- **Base URL**: `/api/crm`
- **Service Port**: 3005
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/crm`

### Module Purpose
Customer Relationship Management for managing customers, leads, opportunities, and customer interactions.

---

## 👥 Customer Management APIs

### Customer Data Model

```typescript
interface Customer {
  id: string
  customerId: string           // Unique customer code (e.g., CUST-001)
  name: string
  email: string
  phone: string
  company?: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]    // ['email', 'sms', 'phone']
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string              // 'Website', 'Referral', 'Walk-in', etc.
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  segment?: 'Enterprise' | 'SMB' | 'Individual'
  totalOrders?: number
  totalValue?: number          // Total purchase value
  lastOrderDate?: string
  registrationDate: string
  loyaltyPoints?: number
  walletBalance?: number
  preferredProducts?: string[]
  assignedSalesRep?: string
  creditLimit?: number
  outstandingAmount?: number
  paymentTerms?: string        // 'Net 30', 'Net 60', etc.
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Customers

**Endpoint**: `GET /api/crm/customers`

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 25)
- `search` (optional): Search by name, email, phone, company
- `status` (optional): Filter by status (active, inactive, vip, new)
- `segment` (optional): Filter by segment (Enterprise, SMB, Individual)
- `assignedSalesRep` (optional): Filter by sales rep

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "customerId": "CUST-001",
      "name": "Rajesh Kumar",
      "email": "rajesh@abcopticals.com",
      "phone": "+91-9876543210",
      "company": "ABC Opticals Pvt Ltd",
      "status": "active",
      "segment": "Enterprise",
      "totalOrders": 45,
      "totalValue": 2500000,
      "lastOrderDate": "2024-01-15",
      "loyaltyPoints": 2500
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  }
}
```

---

### 2. Get Customer by ID

**Endpoint**: `GET /api/crm/customers/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "customerId": "CUST-001",
    "name": "Rajesh Kumar",
    "email": "rajesh@abcopticals.com",
    "phone": "+91-9876543210",
    "company": "ABC Opticals Pvt Ltd",
    "address": {
      "street": "123 MG Road",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "pincode": "400001"
    },
    "status": "active",
    "segment": "Enterprise",
    "totalOrders": 45,
    "totalValue": 2500000,
    "lastOrderDate": "2024-01-15",
    "loyaltyPoints": 2500,
    "preferredProducts": ["Progressive Lenses", "Designer Frames"],
    "assignedSalesRep": "Priya Sharma",
    "creditLimit": 500000,
    "outstandingAmount": 125000,
    "paymentTerms": "Net 30",
    "contactHistory": [
      {
        "date": "2024-01-15",
        "type": "Order",
        "description": "Placed order for 50 progressive lenses",
        "amount": 125000,
        "status": "Completed"
      }
    ],
    "recentOrders": [
      {
        "id": "ORD-001",
        "date": "2024-01-15",
        "amount": 125000,
        "status": "Delivered"
      }
    ],
    "createdAt": "2023-06-15T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Customer

**Endpoint**: `POST /api/crm/customers`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
Content-Type: application/json
Idempotency-Key: {unique_key}
```

**Request Body**:
```json
{
  "name": "Rajesh Kumar",
  "email": "rajesh@abcopticals.com",
  "phone": "+91-9876543210",
  "company": "ABC Opticals Pvt Ltd",
  "address": {
    "street": "123 MG Road",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "segment": "Enterprise",
  "assignedSalesRep": "Priya Sharma",
  "creditLimit": 500000,
  "paymentTerms": "Net 30",
  "preferences": {
    "communication": ["email", "phone"],
    "language": "en",
    "timezone": "Asia/Kolkata"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "customerId": "CUST-001",
    "name": "Rajesh Kumar",
    "email": "rajesh@abcopticals.com",
    "status": "active",
    "registrationDate": "2024-01-15",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Customer created successfully"
}
```

---

### 4. Update Customer

**Endpoint**: `PUT /api/crm/customers/{id}`

**Request Body**:
```json
{
  "name": "Rajesh Kumar",
  "phone": "+91-9876543211",
  "creditLimit": 600000,
  "status": "vip"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "creditLimit": 600000,
    "status": "vip",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Customer updated successfully"
}
```

---

### 5. Delete Customer

**Endpoint**: `DELETE /api/crm/customers/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Customer deleted successfully"
}
```

---

### 6. Get Customer Stats

**Endpoint**: `GET /api/crm/customers/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalCustomers": 1000,
    "activeCustomers": 850,
    "vipCustomers": 50,
    "newCustomers": 25,
    "totalRevenue": 50000000,
    "averageOrderValue": 50000,
    "customerRetentionRate": 85.5,
    "segmentDistribution": {
      "Enterprise": 200,
      "SMB": 500,
      "Individual": 300
    }
  }
}
```

---

## 🎯 Lead Management APIs

### Lead Data Model

```typescript
interface Lead {
  id: string
  leadId: string               // Unique lead code (e.g., LEAD-001)
  name: string
  email: string
  phone: string
  company?: string
  source: string               // 'Website', 'Referral', 'Social Media', etc.
  status: 'New' | 'Contacted' | 'Qualified' | 'Hot' | 'Warm' | 'Cold' | 'Converted' | 'Lost'
  priority: 'Low' | 'Medium' | 'High'
  score?: number               // Lead score (0-100)
  value?: number               // Estimated deal value
  assignedTo?: string          // Sales rep ID
  assignedToName?: string      // Sales rep name
  lastContact?: string         // ISO 8601 date
  nextFollowUp?: string        // ISO 8601 date
  createdAt: string
  updatedAt: string
  notes?: string
  requirements?: string[]      // Product requirements
  budget?: number
  timeline?: string            // Expected purchase timeline
  decisionMaker?: boolean
  competitors?: string[]
  stage?: string               // Sales stage
  probability?: number         // Win probability (0-100)
  expectedCloseDate?: string
}
```

### 1. Get All Leads

**Endpoint**: `GET /api/crm/leads`

**Query Parameters**:
- `page`, `limit`
- `search`
- `status` (New, Contacted, Qualified, Hot, Warm, Cold, Converted, Lost)
- `source`
- `assignedTo`
- `priority` (Low, Medium, High)

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "lead-001",
      "leadId": "LEAD-001",
      "name": "Raj Kumar",
      "email": "raj@kumaropticals.com",
      "phone": "+91-9876543210",
      "company": "Kumar Opticals",
      "source": "Website",
      "status": "Hot",
      "priority": "High",
      "score": 9.5,
      "value": 500000,
      "assignedTo": "SALES-001",
      "assignedToName": "Priya Sharma",
      "lastContact": "2024-01-15",
      "nextFollowUp": "2024-01-20",
      "probability": 85,
      "expectedCloseDate": "2024-02-15"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 200
  }
}
```

---

### 2. Get Lead by ID

**Endpoint**: `GET /api/crm/leads/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "lead-001",
    "leadId": "LEAD-001",
    "name": "Raj Kumar",
    "email": "raj@kumaropticals.com",
    "phone": "+91-9876543210",
    "company": "Kumar Opticals",
    "source": "Website",
    "status": "Hot",
    "priority": "High",
    "score": 9.5,
    "value": 500000,
    "assignedTo": "SALES-001",
    "requirements": ["Progressive Lenses", "Designer Frames", "Bulk Pricing"],
    "budget": 500000,
    "timeline": "2-3 months",
    "decisionMaker": true,
    "competitors": ["LensKart", "Titan Eyeplus"],
    "stage": "Proposal",
    "probability": 85,
    "expectedCloseDate": "2024-02-15",
    "notes": "Interested in enterprise solution for 5 stores",
    "contactHistory": [
      {
        "date": "2024-01-15",
        "type": "Call",
        "description": "Discussed requirements",
        "duration": "15 mins",
        "outcome": "Interested"
      }
    ],
    "createdAt": "2024-01-10T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Lead

**Endpoint**: `POST /api/crm/leads`

**Request Body**:
```json
{
  "name": "Raj Kumar",
  "email": "raj@kumaropticals.com",
  "phone": "+91-9876543210",
  "company": "Kumar Opticals",
  "source": "Website",
  "priority": "High",
  "assignedTo": "SALES-001",
  "requirements": ["Progressive Lenses", "Designer Frames"],
  "budget": 500000,
  "timeline": "2-3 months",
  "notes": "Interested in enterprise solution"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "lead-001",
    "leadId": "LEAD-001",
    "status": "New",
    "score": 7.5,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Lead created successfully"
}
```

---

### 4. Update Lead

**Endpoint**: `PUT /api/crm/leads/{id}`

**Request Body**:
```json
{
  "status": "Hot",
  "priority": "High",
  "score": 9.5,
  "nextFollowUp": "2024-01-20",
  "notes": "Very interested, follow up scheduled"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "lead-001",
    "status": "Hot",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Lead updated successfully"
}
```

---

### 5. Convert Lead to Customer

**Endpoint**: `POST /api/crm/leads/{id}/convert`

**Request Body**:
```json
{
  "customerData": {
    "name": "Raj Kumar",
    "email": "raj@kumaropticals.com",
    "phone": "+91-9876543210",
    "company": "Kumar Opticals"
  },
  "createOpportunity": true,
  "opportunityValue": 500000
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "customerId": "CUST-002",
    "opportunityId": "OPP-001",
    "leadStatus": "Converted"
  },
  "message": "Lead converted to customer successfully"
}
```

---

### 6. Get Hot Leads

**Endpoint**: `GET /api/crm/leads/hot`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "lead-001",
      "name": "Raj Kumar",
      "status": "Hot",
      "score": 9.5,
      "value": 500000,
      "probability": 85,
      "expectedCloseDate": "2024-02-15"
    }
  ]
}
```

---

### 7. Get Lead Analytics

**Endpoint**: `GET /api/crm/leads/analytics`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalLeads": 500,
    "byStatus": {
      "New": 100,
      "Contacted": 150,
      "Qualified": 100,
      "Hot": 50,
      "Warm": 50,
      "Cold": 30,
      "Converted": 20
    },
    "bySource": {
      "Website": 200,
      "Referral": 150,
      "Social Media": 100,
      "Other": 50
    },
    "conversionRate": 4.0,
    "averageValue": 250000,
    "averageScore": 6.5
  }
}
```

---

## 💼 Opportunity Management APIs

### Opportunity Data Model

```typescript
interface Opportunity {
  id: string
  opportunityId: string        // Unique code (e.g., OPP-001)
  customerId: string
  customerName: string
  title: string
  description: string
  value: number                // Deal value
  currency: string             // 'INR', 'USD', etc.
  stage: 'Prospecting' | 'Qualification' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost'
  probability: number          // 0-100
  expectedCloseDate: string
  actualCloseDate?: string
  assignedTo?: string
  assignedToName?: string
  source?: string
  products?: {
    productId: string
    productName: string
    quantity: number
    unitPrice: number
    total: number
  }[]
  competitors?: string[]
  notes?: string
  status: 'Open' | 'Won' | 'Lost'
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Opportunities

**Endpoint**: `GET /api/crm/opportunities`

**Query Parameters**:
- `page`, `limit`
- `search`
- `stage`
- `status` (Open, Won, Lost)
- `assignedTo`
- `customerId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "opp-001",
      "opportunityId": "OPP-001",
      "customerId": "CUST-001",
      "customerName": "Rajesh Kumar",
      "title": "Enterprise Solution for 5 Stores",
      "value": 500000,
      "currency": "INR",
      "stage": "Proposal",
      "probability": 75,
      "expectedCloseDate": "2024-02-15",
      "assignedTo": "SALES-001",
      "status": "Open"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 50
  }
}
```

---

### 2. Get Opportunity by ID

**Endpoint**: `GET /api/crm/opportunities/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "opp-001",
    "opportunityId": "OPP-001",
    "customerId": "CUST-001",
    "customerName": "Rajesh Kumar",
    "title": "Enterprise Solution for 5 Stores",
    "description": "Complete optical solution for 5 store locations",
    "value": 500000,
    "currency": "INR",
    "stage": "Proposal",
    "probability": 75,
    "expectedCloseDate": "2024-02-15",
    "assignedTo": "SALES-001",
    "products": [
      {
        "productId": "PROD-001",
        "productName": "Progressive Lenses",
        "quantity": 100,
        "unitPrice": 2000,
        "total": 200000
      }
    ],
    "competitors": ["LensKart", "Titan Eyeplus"],
    "notes": "Customer is very interested, proposal sent",
    "status": "Open",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Opportunity

**Endpoint**: `POST /api/crm/opportunities`

**Request Body**:
```json
{
  "customerId": "CUST-001",
  "title": "Enterprise Solution for 5 Stores",
  "description": "Complete optical solution",
  "value": 500000,
  "currency": "INR",
  "stage": "Prospecting",
  "probability": 50,
  "expectedCloseDate": "2024-02-15",
  "assignedTo": "SALES-001",
  "products": [
    {
      "productId": "PROD-001",
      "quantity": 100,
      "unitPrice": 2000
    }
  ]
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "opp-001",
    "opportunityId": "OPP-001",
    "status": "Open",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Opportunity created successfully"
}
```

---

### 4. Update Opportunity

**Endpoint**: `PUT /api/crm/opportunities/{id}`

**Request Body**:
```json
{
  "stage": "Negotiation",
  "probability": 85,
  "value": 550000,
  "notes": "Price negotiation in progress"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "opp-001",
    "stage": "Negotiation",
    "probability": 85,
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Opportunity updated successfully"
}
```

---

### 5. Close Opportunity (Won/Lost)

**Endpoint**: `POST /api/crm/opportunities/{id}/close`

**Request Body**:
```json
{
  "status": "Won",
  "actualCloseDate": "2024-01-20",
  "finalValue": 550000,
  "notes": "Deal closed successfully"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "opp-001",
    "status": "Won",
    "actualCloseDate": "2024-01-20",
    "updatedAt": "2024-01-20T10:30:00Z"
  },
  "message": "Opportunity closed successfully"
}
```

---

### 6. Get Opportunity Stats

**Endpoint**: `GET /api/crm/opportunities/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalOpportunities": 50,
    "openOpportunities": 30,
    "wonOpportunities": 15,
    "lostOpportunities": 5,
    "totalValue": 25000000,
    "weightedValue": 18750000,
    "winRate": 75.0,
    "averageDealSize": 500000,
    "byStage": {
      "Prospecting": 10,
      "Qualification": 8,
      "Proposal": 7,
      "Negotiation": 5,
      "Closed Won": 15,
      "Closed Lost": 5
    }
  }
}
```

---

## 📇 Contact Management APIs

### Contact Data Model

```typescript
interface Contact {
  id: string
  contactId: string
  name: string
  email: string
  phone: string
  company: string
  position: string
  customerId?: string          // Linked customer
  leadId?: string              // Linked lead
  type: 'Customer' | 'Lead' | 'Vendor' | 'Other'
  status: 'Active' | 'Inactive'
  lastContact?: string
  notes?: string
  tags?: string[]
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Contacts

**Endpoint**: `GET /api/crm/contacts`

**Query Parameters**:
- `page`, `limit`
- `search`
- `type`
- `status`
- `customerId`
- `leadId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "contact-001",
      "contactId": "CONT-001",
      "name": "Rajesh Kumar",
      "email": "rajesh@abcopticals.com",
      "phone": "+91-9876543210",
      "company": "ABC Opticals",
      "position": "CEO",
      "customerId": "CUST-001",
      "type": "Customer",
      "status": "Active",
      "lastContact": "2024-01-15"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 200
  }
}
```

---

### 2. Get Contact by ID

**Endpoint**: `GET /api/crm/contacts/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "contact-001",
    "contactId": "CONT-001",
    "name": "Rajesh Kumar",
    "email": "rajesh@abcopticals.com",
    "phone": "+91-9876543210",
    "company": "ABC Opticals",
    "position": "CEO",
    "customerId": "CUST-001",
    "type": "Customer",
    "status": "Active",
    "lastContact": "2024-01-15",
    "notes": "Primary decision maker",
    "tags": ["VIP", "Enterprise"],
    "contactHistory": [
      {
        "date": "2024-01-15",
        "type": "Call",
        "description": "Discussed new product launch",
        "duration": "15 mins"
      }
    ],
    "createdAt": "2023-06-15T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Contact

**Endpoint**: `POST /api/crm/contacts`

**Request Body**:
```json
{
  "name": "Rajesh Kumar",
  "email": "rajesh@abcopticals.com",
  "phone": "+91-9876543210",
  "company": "ABC Opticals",
  "position": "CEO",
  "customerId": "CUST-001",
  "type": "Customer",
  "notes": "Primary decision maker"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "contact-001",
    "contactId": "CONT-001",
    "status": "Active",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Contact created successfully"
}
```

---

### 4. Update Contact

**Endpoint**: `PUT /api/crm/contacts/{id}`

**Request Body**:
```json
{
  "phone": "+91-9876543211",
  "position": "Managing Director",
  "notes": "Promoted to MD"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "contact-001",
    "position": "Managing Director",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Contact updated successfully"
}
```

---

## 💬 Customer Engagement APIs

### 1. Get Contact History

**Endpoint**: `GET /api/crm/customers/{id}/history`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "history-001",
      "date": "2024-01-15",
      "type": "Order",
      "description": "Placed order for 50 progressive lenses",
      "amount": 125000,
      "status": "Completed",
      "createdBy": "SALES-001"
    },
    {
      "id": "history-002",
      "date": "2024-01-10",
      "type": "Call",
      "description": "Discussed new product launch",
      "duration": "15 mins",
      "outcome": "Interested in demo",
      "createdBy": "SALES-001"
    }
  ]
}
```

---

### 2. Add Contact Activity

**Endpoint**: `POST /api/crm/customers/{id}/activities`

**Request Body**:
```json
{
  "type": "Call",
  "description": "Follow-up call regarding order",
  "duration": "10 mins",
  "outcome": "Customer satisfied",
  "nextFollowUp": "2024-01-20"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "activity-001",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Activity recorded successfully"
}
```

---

## 📊 Analytics & Reports APIs

### 1. Get Customer Analytics

**Endpoint**: `GET /api/crm/customers/analytics`

**Query Parameters**:
- `dateFrom`
- `dateTo`
- `segment`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalCustomers": 1000,
    "newCustomers": 50,
    "activeCustomers": 850,
    "customerGrowth": 5.0,
    "retentionRate": 85.5,
    "averageLifetimeValue": 500000,
    "segmentDistribution": {
      "Enterprise": 200,
      "SMB": 500,
      "Individual": 300
    },
    "revenueBySegment": {
      "Enterprise": 25000000,
      "SMB": 20000000,
      "Individual": 5000000
    }
  }
}
```

---

### 2. Get Sales Pipeline

**Endpoint**: `GET /api/crm/pipeline`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "stages": [
      {
        "stage": "Prospecting",
        "count": 10,
        "value": 2000000
      },
      {
        "stage": "Qualification",
        "count": 8,
        "value": 1600000
      },
      {
        "stage": "Proposal",
        "count": 7,
        "value": 3500000
      },
      {
        "stage": "Negotiation",
        "count": 5,
        "value": 2500000
      }
    ],
    "totalValue": 9600000,
    "weightedValue": 7200000
  }
}
```

---

## ✅ Checklist for CRM Implementation

- [ ] Customer CRUD operations
- [ ] Customer search and filtering
- [ ] Customer segmentation
- [ ] Lead management
- [ ] Lead scoring
- [ ] Lead conversion
- [ ] Opportunity management
- [ ] Sales pipeline tracking
- [ ] Contact management
- [ ] Contact history tracking
- [ ] Customer engagement tracking
- [ ] Analytics and reporting
- [ ] Multi-tenant data isolation
- [ ] Role-based access control
- [ ] Audit logging

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation

