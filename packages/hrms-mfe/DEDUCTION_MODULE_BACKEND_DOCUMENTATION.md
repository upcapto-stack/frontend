# Deduction Management Module - Backend API Documentation

## Overview

Yeh documentation Deduction Management Module ke liye complete backend implementation guide hai. Is module me ASM, HR, aur Admin employees ke liye fine aur other deductions add kar sakte hain, jo real-time employee dashboard pe show hote hain.

## Table of Contents

1. [Environment Variables](#environment-variables)
2. [API Endpoints](#api-endpoints)
3. [WebSocket Events](#websocket-events)
4. [Data Models](#data-models)
5. [Role-Based Access Control](#role-based-access-control)
6. [Database Schema](#database-schema)
7. [Implementation Guide](#implementation-guide)
8. [Testing](#testing)

---

## Environment Variables

### Frontend (.env.local)

```env
# Backend API Base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
# OR
API_BASE_URL=http://localhost:8000

# Payroll API URL (if different from base)
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:8000/api/payroll

# WebSocket Server URL
NEXT_PUBLIC_WS_URL=http://localhost:8000
# OR
NEXT_PUBLIC_WS_SERVER_URL=ws://localhost:8000

# Use Mock API (for development - set to false for production)
NEXT_PUBLIC_USE_MOCK_API=false
```

### Backend (.env)

```env
# Server Configuration
PORT=8000
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/hrms_db

# JWT Authentication
JWT_SECRET=your-secret-key
JWT_EXPIRY=24h

# WebSocket Configuration
WS_PORT=8000
WS_PATH=/socket.io

# CORS
CORS_ORIGIN=http://localhost:3002,http://localhost:3000
```

---

## API Endpoints

### 1. Get Deductions

**Endpoint:** `GET /api/payroll/salary/deductions`

**Description:** Employee ke deductions fetch karta hai. Filters ke saath use kar sakte hain.

**Query Parameters:**
- `employeeCode` (optional) - Specific employee ke deductions
- `month` (optional) - Month filter (1-12)
- `year` (optional) - Year filter (e.g., 2024)
- `store` (optional) - Store/location filter
- `type` (optional) - Deduction type filter (e.g., 'Fine', 'EPF', 'ESIC')
- `category` (optional) - Category filter ('statutory', 'voluntary', 'other')
- `isActive` (optional) - Active status filter (true/false)

**Request Example:**
```http
GET /api/payroll/salary/deductions?employeeCode=EMP001&month=1&year=2024
GET /api/payroll/salary/deductions?store=mumbai-central&type=Fine
```

**Response Format:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ded_123",
      "employeeCode": "EMP001",
      "employeeId": "LENSTRACK-OPT-001",
      "employeeName": "Dr. Priya Sharma",
      "type": "Fine",
      "amount": 500,
      "description": "Late coming - 3 times in January",
      "category": "other",
      "effectiveDate": "2024-01-15",
      "isActive": true,
      "month": 1,
      "year": 2024,
      "store": "mumbai-central",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": null,
      "createdBy": "admin_user_id",
      "updatedBy": null
    }
  ],
  "message": "Deductions retrieved successfully",
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Failed to fetch deductions",
  "message": "Error message here"
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `500` - Server Error

---

### 2. Add Deduction

**Endpoint:** `POST /api/payroll/salary/deductions`

**Description:** Naya deduction add karta hai. Real-time WebSocket event emit karta hai.

**Request Body:**
```json
{
  "employeeCode": "EMP001",
  "employeeId": "LENSTRACK-OPT-001",
  "type": "Fine",
  "amount": 500,
  "description": "Late coming - 3 times in January",
  "category": "other",
  "effectiveDate": "2024-01-15",
  "month": 1,
  "year": 2024,
  "store": "mumbai-central"
}
```

**Required Fields:**
- `employeeCode` (string) - Required
- `type` (string) - Required (e.g., 'Fine', 'EPF', 'ESIC', 'Professional Tax', 'TDS', 'Loan Deduction', 'Advance Deduction', 'Other')
- `amount` (number) - Required (must be > 0)

**Optional Fields:**
- `employeeId` (string) - Full employee ID
- `description` (string) - Reason/description
- `category` (string) - Default: "voluntary" | Options: "statutory", "voluntary", "other"
- `effectiveDate` (string) - ISO date format (YYYY-MM-DD), Default: current date
- `month` (number) - Default: current month
- `year` (number) - Default: current year
- `store` (string) - Store/location ID

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "ded_123",
    "employeeCode": "EMP001",
    "employeeId": "LENSTRACK-OPT-001",
    "employeeName": "Dr. Priya Sharma",
    "type": "Fine",
    "amount": 500,
    "description": "Late coming - 3 times in January",
    "category": "other",
    "effectiveDate": "2024-01-15",
    "isActive": true,
    "month": 1,
    "year": 2024,
    "store": "mumbai-central",
    "createdAt": "2024-01-15T10:30:00Z",
    "createdBy": "admin_user_id"
  },
  "message": "Deduction added successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Missing required fields",
  "message": "employeeCode, type, and amount are required"
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad Request (missing/invalid fields)
- `401` - Unauthorized
- `403` - Forbidden (insufficient permissions)
- `500` - Server Error

**WebSocket Events Emitted:**
- `deduction:created` - Global event
- `deduction:created` - To specific employee room: `employee:${employeeCode}`
- `tenant:notification` - Notification event

---

### 3. Update Deduction

**Endpoint:** `PUT /api/payroll/salary/deductions/:id`

**Description:** Existing deduction update karta hai.

**URL Parameters:**
- `id` (required) - Deduction ID

**Request Body:**
```json
{
  "amount": 750,
  "description": "Updated description - Late coming 5 times",
  "isActive": true,
  "effectiveDate": "2024-01-20"
}
```

**All Fields Optional (only send fields to update):**
- `amount` (number)
- `description` (string)
- `category` (string)
- `effectiveDate` (string)
- `isActive` (boolean)
- `month` (number)
- `year` (number)

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "ded_123",
    "employeeCode": "EMP001",
    "amount": 750,
    "description": "Updated description - Late coming 5 times",
    "isActive": true,
    "effectiveDate": "2024-01-20",
    "updatedAt": "2024-01-16T10:30:00Z",
    "updatedBy": "admin_user_id"
  },
  "message": "Deduction updated successfully"
}
```

**WebSocket Events Emitted:**
- `deduction:updated` - Global event
- `deduction:updated` - To specific employee room: `employee:${employeeCode}`

---

### 4. Delete Deduction

**Endpoint:** `DELETE /api/payroll/salary/deductions/:id`

**Description:** Deduction delete karta hai.

**URL Parameters:**
- `id` (required) - Deduction ID

**Query Parameters (Alternative):**
- `id` (required) - If using query params instead of URL params

**Request Example:**
```http
DELETE /api/payroll/salary/deductions/ded_123
```

**Response Format:**
```json
{
  "success": true,
  "message": "Deduction deleted successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Missing deduction ID",
  "message": "Deduction ID is required"
}
```

**WebSocket Events Emitted:**
- `deduction:deleted` - Global event
- `deduction:deleted` - To specific employee room: `employee:${employeeCode}`

---

### 5. Get Stores/Locations

**Endpoint:** `GET /api/stores`

**Description:** Stores/locations list fetch karta hai. Deduction management me store selection ke liye use hota hai.

**Query Parameters:**
- `limit` (optional) - Number of records (default: 100)
- `search` (optional) - Search by name/location

**Request Example:**
```http
GET /api/stores?limit=100
```

**Response Format:**
```json
{
  "success": true,
  "data": [
    {
      "id": "mumbai-central",
      "storeId": "STORE_001",
      "name": "Mumbai Central",
      "storeName": "Mumbai Central",
      "location": "Mumbai",
      "city": "Mumbai",
      "state": "Maharashtra",
      "isActive": true
    }
  ],
  "message": "Stores retrieved successfully"
}
```

---

### 6. Get Employees by Store

**Endpoint:** `GET /api/employees`

**Description:** Store ke employees fetch karta hai. Store select hone ke baad employees auto-load hote hain.

**Query Parameters:**
- `store` (required) - Store ID or name
- `limit` (optional) - Number of records (default: 100)
- `search` (optional) - Search by name/employee code

**Request Example:**
```http
GET /api/employees?store=mumbai-central&limit=100
```

**Response Format:**
```json
{
  "success": true,
  "data": [
    {
      "id": "emp_123",
      "code": "EMP001",
      "employeeCode": "EMP001",
      "employeeId": "LENSTRACK-OPT-001",
      "name": "Dr. Priya Sharma",
      "fullName": "Dr. Priya Sharma",
      "employeeName": "Dr. Priya Sharma",
      "department": "Optometry",
      "workLocation": {
        "storeId": "mumbai-central",
        "storeName": "Mumbai Central",
        "city": "Mumbai"
      },
      "location": "Mumbai Central",
      "status": "active"
    }
  ],
  "message": "Employees retrieved successfully"
}
```

---

## WebSocket Events

### Connection Setup

**Server:** Socket.IO server on `http://localhost:8000`

**Client Connection:**
```javascript
import io from 'socket.io-client'

const socket = io('http://localhost:8000', {
  auth: {
    token: 'jwt_token_here',
    tenantId: 'tenant_id_here'
  },
  transports: ['websocket', 'polling']
})
```

### Events to Emit (Backend → Frontend)

#### 1. Deduction Created

**Event:** `deduction:created`

**When:** Jab naya deduction create hota hai

**Payload:**
```json
{
  "id": "ded_123",
  "employeeCode": "EMP001",
  "employeeId": "LENSTRACK-OPT-001",
  "employeeName": "Dr. Priya Sharma",
  "type": "Fine",
  "amount": 500,
  "description": "Late coming - 3 times",
  "category": "other",
  "effectiveDate": "2024-01-15",
  "isActive": true,
  "month": 1,
  "year": 2024,
  "store": "mumbai-central",
  "createdAt": "2024-01-15T10:30:00Z",
  "createdBy": "admin_user_id"
}
```

**Backend Implementation:**
```javascript
// After creating deduction in database
const deduction = await createDeduction(deductionData)

// Emit to all connected clients
io.emit('deduction:created', deduction)

// Emit to specific employee room
io.to(`employee:${deduction.employeeCode}`).emit('deduction:created', deduction)

// Emit tenant notification
io.to(`tenant:${tenantId}`).emit('tenant:notification', {
  type: 'info',
  category: 'payroll',
  title: 'New Deduction Added',
  message: `A new ${deduction.type} deduction of ₹${deduction.amount} has been added for ${deduction.employeeName}`,
  timestamp: new Date().toISOString()
})
```

---

#### 2. Deduction Updated

**Event:** `deduction:updated`

**When:** Jab deduction update hota hai

**Payload:**
```json
{
  "id": "ded_123",
  "employeeCode": "EMP001",
  "amount": 750,
  "description": "Updated description",
  "updatedAt": "2024-01-16T10:30:00Z",
  "updatedBy": "admin_user_id"
}
```

**Backend Implementation:**
```javascript
const updatedDeduction = await updateDeduction(id, updateData)

io.emit('deduction:updated', updatedDeduction)
io.to(`employee:${updatedDeduction.employeeCode}`).emit('deduction:updated', updatedDeduction)
```

---

#### 3. Deduction Deleted

**Event:** `deduction:deleted`

**When:** Jab deduction delete hota hai

**Payload:**
```json
{
  "id": "ded_123",
  "employeeCode": "EMP001"
}
```

**Backend Implementation:**
```javascript
const deduction = await getDeductionById(id)
await deleteDeduction(id)

io.emit('deduction:deleted', { id, employeeCode: deduction.employeeCode })
io.to(`employee:${deduction.employeeCode}`).emit('deduction:deleted', { id })
```

---

### Events to Listen (Frontend → Backend)

Frontend automatically listens for:
- `deduction:created`
- `deduction:updated`
- `deduction:deleted`

**Employee Room Join:**
```javascript
// Frontend automatically joins employee room
socket.emit('join:employee:deductions', { employeeCode: 'EMP001' })
```

**Backend Handler:**
```javascript
socket.on('join:employee:deductions', ({ employeeCode }) => {
  socket.join(`employee:${employeeCode}`)
  console.log(`Client joined employee room: ${employeeCode}`)
})
```

---

## Data Models

### Deduction Model

```typescript
interface Deduction {
  id: string                    // Unique deduction ID (e.g., "ded_123")
  employeeCode: string          // Required - Employee code (e.g., "EMP001")
  employeeId?: string           // Optional - Full employee ID (e.g., "LENSTRACK-OPT-001")
  employeeName?: string         // Optional - Employee name for display
  type: string                  // Required - 'Fine', 'EPF', 'ESIC', 'Professional Tax', 'TDS', 'Loan Deduction', 'Advance Deduction', 'Other'
  amount: number                // Required - Deduction amount (must be > 0)
  description?: string          // Optional - Description/reason
  category: string              // 'statutory' | 'voluntary' | 'other' (default: 'voluntary')
  effectiveDate: string         // ISO date format: 'YYYY-MM-DD' (default: current date)
  isActive: boolean            // Default: true
  month?: number               // Optional - Month (1-12)
  year?: number                // Optional - Year (e.g., 2024)
  store?: string               // Optional - Store/location ID
  createdAt?: string           // ISO timestamp
  updatedAt?: string           // ISO timestamp
  createdBy?: string           // User ID who created
  updatedBy?: string           // User ID who updated
}
```

### Store Model

```typescript
interface Store {
  id: string                    // Store ID (e.g., "mumbai-central")
  storeId?: string             // Alternative ID field
  name: string                  // Store name (e.g., "Mumbai Central")
  storeName?: string            // Alternative name field
  location?: string             // Location name
  city?: string                // City name
  state?: string               // State name
  isActive?: boolean           // Active status
}
```

### Employee Model

```typescript
interface Employee {
  id: string
  code: string                  // Employee code (e.g., "EMP001")
  employeeCode?: string         // Alternative code field
  employeeId?: string           // Full employee ID (e.g., "LENSTRACK-OPT-001")
  name: string                  // Employee name
  fullName?: string            // Alternative name field
  employeeName?: string        // Alternative name field
  department?: string          // Department name
  workLocation?: {
    storeId?: string
    storeName?: string
    city?: string
  }
  location?: string            // Location string
  status?: string             // 'active' | 'inactive'
}
```

---

## Role-Based Access Control

### Allowed Roles

Deduction management module ke liye yeh roles access kar sakte hain:

**Admin Roles:**
- `admin`, `administrator`, `adm`, `admins`
- `super-admin`, `super_admin`, `superadmin`, `super admin`
- `tenant-admin`, `tenant_admin`, `tenantadmin`, `tenant admin`
- `sub-admin`, `sub_admin`, `subadmin`, `sub admin`
- `system-admin`, `system_admin`, `systemadmin`
- `platform-admin`, `platform_admin`, `platformadmin`

**HR Roles:**
- `hr_manager`, `hr-manager`, `hr manager`, `hrmanager`
- `hr-head`, `hr_head`, `hr head`, `hrhead`
- `hr-staff`, `hr_staff`, `hr staff`, `hrstaff`
- `hr`, `human resources`

**ASM Roles:**
- `asm`, `ASM`, `area sales manager`, `area-sales-manager`

**Manager Roles:**
- `store-manager`, `store_manager`, `store manager`, `storemanager`
- `manager`, `mgr`, `managers`

### Middleware Example

```javascript
const checkDeductionAccess = (req, res, next) => {
  const userRole = req.user?.role?.toLowerCase() || ''
  const allowedRoles = [
    'admin', 'administrator', 'super-admin', 'tenant-admin',
    'hr_manager', 'hr-manager', 'hr-head', 'hr-staff', 'hr',
    'asm', 'area sales manager',
    'store-manager', 'manager'
  ]
  
  // Normalize role (remove spaces, hyphens, underscores)
  const normalizedRole = userRole.replace(/[-_\s]/g, '').toLowerCase()
  
  const hasAccess = allowedRoles.some(allowedRole => {
    const normalizedAllowed = allowedRole.replace(/[-_\s]/g, '').toLowerCase()
    return normalizedRole === normalizedAllowed || 
           normalizedRole.includes(normalizedAllowed) ||
           normalizedAllowed.includes(normalizedRole)
  })
  
  if (hasAccess) {
    next()
  } else {
    res.status(403).json({
      success: false,
      error: 'Access denied',
      message: 'You do not have permission to manage deductions. This page is restricted to Admin, ASM, HR, and Manager roles only.'
    })
  }
}

// Apply middleware to routes
router.post('/salary/deductions', authenticate, checkDeductionAccess, createDeduction)
router.put('/salary/deductions/:id', authenticate, checkDeductionAccess, updateDeduction)
router.delete('/salary/deductions/:id', authenticate, checkDeductionAccess, deleteDeduction)
```

---

## Database Schema

### Deductions Table

```sql
CREATE TABLE deductions (
  id VARCHAR(100) PRIMARY KEY,
  employee_code VARCHAR(50) NOT NULL,
  employee_id VARCHAR(100),
  employee_name VARCHAR(255),
  type VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  description TEXT,
  category VARCHAR(50) DEFAULT 'voluntary' CHECK (category IN ('statutory', 'voluntary', 'other')),
  effective_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  month INTEGER CHECK (month >= 1 AND month <= 12),
  year INTEGER CHECK (year >= 2000 AND year <= 2100),
  store VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP,
  created_by VARCHAR(100),
  updated_by VARCHAR(100),
  
  -- Indexes for performance
  INDEX idx_employee_code (employee_code),
  INDEX idx_month_year (month, year),
  INDEX idx_store (store),
  INDEX idx_effective_date (effective_date),
  INDEX idx_type (type),
  INDEX idx_category (category),
  INDEX idx_is_active (is_active),
  
  -- Foreign key constraints (if applicable)
  FOREIGN KEY (employee_code) REFERENCES employees(code) ON DELETE CASCADE,
  FOREIGN KEY (store) REFERENCES stores(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Deduction Types Enum (if using enum type)
CREATE TYPE deduction_type AS ENUM (
  'Fine',
  'EPF',
  'ESIC',
  'Professional Tax',
  'TDS',
  'Loan Deduction',
  'Advance Deduction',
  'Other'
);
```

### Stores Table

```sql
CREATE TABLE stores (
  id VARCHAR(100) PRIMARY KEY,
  store_id VARCHAR(100),
  name VARCHAR(255) NOT NULL,
  store_name VARCHAR(255),
  location VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP
);

CREATE INDEX idx_stores_active ON stores(is_active);
CREATE INDEX idx_stores_city ON stores(city);
```

### Employees Table (Reference)

```sql
-- Ensure employees table has these fields
ALTER TABLE employees ADD COLUMN IF NOT EXISTS code VARCHAR(50) UNIQUE;
ALTER TABLE employees ADD COLUMN IF NOT EXISTS employee_id VARCHAR(100);
ALTER TABLE employees ADD COLUMN IF NOT EXISTS work_location JSONB;
ALTER TABLE employees ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'active';

CREATE INDEX IF NOT EXISTS idx_employees_code ON employees(code);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);
```

---

## Implementation Guide

### Backend Setup (Node.js/Express Example)

#### 1. Install Dependencies

```bash
npm install express socket.io cors dotenv pg
npm install --save-dev @types/express @types/socket.io
```

#### 2. Server Setup with Socket.IO

```javascript
// server.js
const express = require('express')
const http = require('http')
const socketIo = require('socket.io')
const cors = require('cors')
require('dotenv').config()

const app = express()
const server = http.createServer(app)
const io = socketIo(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    methods: ['GET', 'POST']
  }
})

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/payroll', require('./routes/payroll'))
app.use('/api/stores', require('./routes/stores'))
app.use('/api/employees', require('./routes/employees'))

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)
  
  // Join employee room for deductions
  socket.on('join:employee:deductions', ({ employeeCode }) => {
    socket.join(`employee:${employeeCode}`)
    console.log(`Client joined employee room: ${employeeCode}`)
  })
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Make io available to routes
app.set('io', io)

const PORT = process.env.PORT || 8000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
```

#### 3. Deduction Routes

```javascript
// routes/payroll/deductions.js
const express = require('express')
const router = express.Router()
const { authenticate, checkDeductionAccess } = require('../middleware/auth')
const { createDeduction, getDeductions, updateDeduction, deleteDeduction } = require('../controllers/deductions')

// GET /api/payroll/salary/deductions
router.get('/salary/deductions', authenticate, async (req, res) => {
  try {
    const { employeeCode, month, year, store, type, category, isActive } = req.query
    
    const filters = {}
    if (employeeCode) filters.employeeCode = employeeCode
    if (month) filters.month = parseInt(month)
    if (year) filters.year = parseInt(year)
    if (store) filters.store = store
    if (type) filters.type = type
    if (category) filters.category = category
    if (isActive !== undefined) filters.isActive = isActive === 'true'
    
    const deductions = await getDeductions(filters)
    
    res.json({
      success: true,
      data: deductions,
      message: 'Deductions retrieved successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch deductions',
      message: error.message
    })
  }
})

// POST /api/payroll/salary/deductions
router.post('/salary/deductions', authenticate, checkDeductionAccess, async (req, res) => {
  try {
    const { employeeCode, type, amount, description, category, effectiveDate, month, year, store, employeeId } = req.body
    
    // Validate required fields
    if (!employeeCode || !type || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'employeeCode, type, and amount are required'
      })
    }
    
    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid amount',
        message: 'Amount must be greater than 0'
      })
    }
    
    // Create deduction
    const deduction = await createDeduction({
      employeeCode,
      employeeId,
      type,
      amount: parseFloat(amount),
      description: description || '',
      category: category || 'voluntary',
      effectiveDate: effectiveDate || new Date().toISOString().split('T')[0],
      month: month || new Date().getMonth() + 1,
      year: year || new Date().getFullYear(),
      store,
      createdBy: req.user.id
    })
    
    // Get Socket.IO instance
    const io = req.app.get('io')
    
    // Emit WebSocket events
    io.emit('deduction:created', deduction)
    io.to(`employee:${employeeCode}`).emit('deduction:created', deduction)
    
    // Emit notification
    io.to(`tenant:${req.user.tenantId}`).emit('tenant:notification', {
      type: 'info',
      category: 'payroll',
      title: 'New Deduction Added',
      message: `A new ${deduction.type} deduction of ₹${deduction.amount} has been added for ${deduction.employeeName || employeeCode}`,
      timestamp: new Date().toISOString()
    })
    
    res.json({
      success: true,
      data: deduction,
      message: 'Deduction added successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to add deduction',
      message: error.message
    })
  }
})

// PUT /api/payroll/salary/deductions/:id
router.put('/salary/deductions/:id', authenticate, checkDeductionAccess, async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body
    
    // Get deduction before update
    const oldDeduction = await getDeductionById(id)
    if (!oldDeduction) {
      return res.status(404).json({
        success: false,
        error: 'Deduction not found'
      })
    }
    
    // Update deduction
    const updatedDeduction = await updateDeduction(id, {
      ...updates,
      updatedBy: req.user.id
    })
    
    // Get Socket.IO instance
    const io = req.app.get('io')
    
    // Emit WebSocket events
    io.emit('deduction:updated', updatedDeduction)
    io.to(`employee:${updatedDeduction.employeeCode}`).emit('deduction:updated', updatedDeduction)
    
    res.json({
      success: true,
      data: updatedDeduction,
      message: 'Deduction updated successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update deduction',
      message: error.message
    })
  }
})

// DELETE /api/payroll/salary/deductions/:id
router.delete('/salary/deductions/:id', authenticate, checkDeductionAccess, async (req, res) => {
  try {
    const { id } = req.params
    
    // Get deduction before deleting
    const deduction = await getDeductionById(id)
    if (!deduction) {
      return res.status(404).json({
        success: false,
        error: 'Deduction not found'
      })
    }
    
    const employeeCode = deduction.employeeCode
    
    // Delete deduction
    await deleteDeduction(id)
    
    // Get Socket.IO instance
    const io = req.app.get('io')
    
    // Emit WebSocket events
    io.emit('deduction:deleted', { id, employeeCode })
    io.to(`employee:${employeeCode}`).emit('deduction:deleted', { id })
    
    res.json({
      success: true,
      message: 'Deduction deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete deduction',
      message: error.message
    })
  }
})

module.exports = router
```

#### 4. Deduction Controller

```javascript
// controllers/deductions.js
const db = require('../config/database')

const createDeduction = async (deductionData) => {
  const {
    employeeCode,
    employeeId,
    type,
    amount,
    description,
    category,
    effectiveDate,
    month,
    year,
    store,
    createdBy
  } = deductionData
  
  // Get employee name if not provided
  let employeeName = null
  if (employeeCode) {
    const employee = await db.query('SELECT name FROM employees WHERE code = $1', [employeeCode])
    if (employee.rows.length > 0) {
      employeeName = employee.rows[0].name
    }
  }
  
  const id = `ded_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  
  const result = await db.query(`
    INSERT INTO deductions 
    (id, employee_code, employee_id, employee_name, type, amount, description, category, 
     effective_date, month, year, store, created_at, created_by)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW(), $13)
    RETURNING *
  `, [
    id, employeeCode, employeeId, employeeName, type, amount, description, category,
    effectiveDate, month, year, store, createdBy
  ])
  
  return result.rows[0]
}

const getDeductions = async (filters = {}) => {
  let query = 'SELECT * FROM deductions WHERE 1=1'
  const params = []
  let paramIndex = 1
  
  if (filters.employeeCode) {
    query += ` AND employee_code = $${paramIndex++}`
    params.push(filters.employeeCode)
  }
  
  if (filters.month) {
    query += ` AND month = $${paramIndex++}`
    params.push(filters.month)
  }
  
  if (filters.year) {
    query += ` AND year = $${paramIndex++}`
    params.push(filters.year)
  }
  
  if (filters.store) {
    query += ` AND store = $${paramIndex++}`
    params.push(filters.store)
  }
  
  if (filters.type) {
    query += ` AND type = $${paramIndex++}`
    params.push(filters.type)
  }
  
  if (filters.category) {
    query += ` AND category = $${paramIndex++}`
    params.push(filters.category)
  }
  
  if (filters.isActive !== undefined) {
    query += ` AND is_active = $${paramIndex++}`
    params.push(filters.isActive)
  }
  
  query += ' ORDER BY created_at DESC'
  
  const result = await db.query(query, params)
  return result.rows
}

const getDeductionById = async (id) => {
  const result = await db.query('SELECT * FROM deductions WHERE id = $1', [id])
  return result.rows[0]
}

const updateDeduction = async (id, updateData) => {
  const fields = []
  const values = []
  let paramIndex = 1
  
  Object.keys(updateData).forEach(key => {
    if (key !== 'id' && updateData[key] !== undefined) {
      fields.push(`${key} = $${paramIndex++}`)
      values.push(updateData[key])
    }
  })
  
  if (fields.length === 0) {
    throw new Error('No fields to update')
  }
  
  fields.push(`updated_at = NOW()`)
  values.push(id)
  
  const query = `
    UPDATE deductions 
    SET ${fields.join(', ')}
    WHERE id = $${paramIndex}
    RETURNING *
  `
  
  const result = await db.query(query, values)
  return result.rows[0]
}

const deleteDeduction = async (id) => {
  await db.query('DELETE FROM deductions WHERE id = $1', [id])
}

module.exports = {
  createDeduction,
  getDeductions,
  getDeductionById,
  updateDeduction,
  deleteDeduction
}
```

---

## Testing

### Test API Endpoints

```bash
# Get deductions
curl http://localhost:8000/api/payroll/salary/deductions

# Get deductions for specific employee
curl http://localhost:8000/api/payroll/salary/deductions?employeeCode=EMP001&month=1&year=2024

# Add deduction
curl -X POST http://localhost:8000/api/payroll/salary/deductions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "employeeCode": "EMP001",
    "employeeId": "LENSTRACK-OPT-001",
    "type": "Fine",
    "amount": 500,
    "description": "Late coming - 3 times",
    "category": "other",
    "month": 1,
    "year": 2024,
    "store": "mumbai-central"
  }'

# Update deduction
curl -X PUT http://localhost:8000/api/payroll/salary/deductions/ded_123 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "amount": 750,
    "description": "Updated description"
  }'

# Delete deduction
curl -X DELETE http://localhost:8000/api/payroll/salary/deductions/ded_123 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get stores
curl http://localhost:8000/api/stores

# Get employees by store
curl http://localhost:8000/api/employees?store=mumbai-central
```

### Test WebSocket Events

```javascript
// Test WebSocket connection
const io = require('socket.io-client')
const socket = io('http://localhost:8000', {
  auth: { token: 'YOUR_TOKEN' }
})

socket.on('connect', () => {
  console.log('Connected to WebSocket server')
  
  // Join employee room
  socket.emit('join:employee:deductions', { employeeCode: 'EMP001' })
})

socket.on('deduction:created', (data) => {
  console.log('Deduction created:', data)
})

socket.on('deduction:updated', (data) => {
  console.log('Deduction updated:', data)
})

socket.on('deduction:deleted', (data) => {
  console.log('Deduction deleted:', data)
})
```

---

## Summary

### Required Backend Implementation:

1. **API Endpoints:**
   - ✅ `GET /api/payroll/salary/deductions` - Get deductions
   - ✅ `POST /api/payroll/salary/deductions` - Add deduction
   - ✅ `PUT /api/payroll/salary/deductions/:id` - Update deduction
   - ✅ `DELETE /api/payroll/salary/deductions/:id` - Delete deduction
   - ✅ `GET /api/stores` - Get stores
   - ✅ `GET /api/employees?store={id}` - Get employees by store

2. **WebSocket Events:**
   - ✅ `deduction:created` - When deduction is created
   - ✅ `deduction:updated` - When deduction is updated
   - ✅ `deduction:deleted` - When deduction is deleted
   - ✅ `join:employee:deductions` - Join employee room

3. **Database:**
   - ✅ `deductions` table with proper indexes
   - ✅ `stores` table
   - ✅ `employees` table with required fields

4. **Security:**
   - ✅ Role-based access control (Admin, HR, ASM, Manager)
   - ✅ JWT authentication
   - ✅ Input validation

5. **Features:**
   - ✅ Real-time updates via WebSocket
   - ✅ Store-based employee filtering
   - ✅ Multiple deduction types support
   - ✅ Month/Year filtering

Yeh setup complete hone ke baad deduction management module fully functional ho jayega!





