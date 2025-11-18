# Deduction Management Backend API Documentation

## Overview

Yeh documentation Deduction Management feature ke liye required backend APIs aur configuration explain karti hai.

## Table of Contents

1. [Environment Variables](#environment-variables)
2. [API Endpoints](#api-endpoints)
3. [WebSocket Events](#websocket-events)
4. [Data Models](#data-models)
5. [Implementation Guide](#implementation-guide)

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

# Use Mock API (for development)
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

**Query Parameters:**
- `employeeCode` (optional) - Filter by employee code
- `month` (optional) - Filter by month (1-12)
- `year` (optional) - Filter by year
- `store` (optional) - Filter by store/location

**Request Example:**
```http
GET /api/payroll/salary/deductions?employeeCode=EMP001&month=1&year=2024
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
  ],
  "message": "Deductions retrieved successfully"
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

---

### 2. Add Deduction

**Endpoint:** `POST /api/payroll/salary/deductions`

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
- `type` (string) - Required
- `amount` (number) - Required

**Optional Fields:**
- `description` (string)
- `category` (string) - Default: "voluntary"
- `effectiveDate` (string) - ISO date format, Default: current date
- `month` (number) - Default: current month
- `year` (number) - Default: current year
- `store` (string)
- `employeeId` (string)

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "ded_123",
    "employeeCode": "EMP001",
    "employeeId": "LENSTRACK-OPT-001",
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
- `500` - Server Error

---

### 3. Update Deduction

**Endpoint:** `PUT /api/payroll/salary/deductions/:id`

**Request Body:**
```json
{
  "amount": 750,
  "description": "Updated description",
  "isActive": true
}
```

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "ded_123",
    "amount": 750,
    "description": "Updated description",
    "isActive": true,
    "updatedAt": "2024-01-16T10:30:00Z",
    "updatedBy": "admin_user_id"
  },
  "message": "Deduction updated successfully"
}
```

---

### 4. Delete Deduction

**Endpoint:** `DELETE /api/payroll/salary/deductions/:id`

**Query Parameters:**
- `id` (required) - Deduction ID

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

---

### 5. Get Stores/Locations

**Endpoint:** `GET /api/stores`

**Query Parameters:**
- `limit` (optional) - Number of records to return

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

**Query Parameters:**
- `store` (required) - Store ID or name
- `limit` (optional) - Number of records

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
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Backend Implementation:**
```javascript
// After creating deduction
socket.emit('deduction:created', deductionData)

// Emit to specific employee room
socket.to(`employee:${deductionData.employeeCode}`).emit('deduction:created', deductionData)

// Emit to tenant room
socket.to(`tenant:${tenantId}`).emit('deduction:created', deductionData)
```

---

#### 2. Deduction Updated

**Event:** `deduction:updated`

**Payload:**
```json
{
  "id": "ded_123",
  "amount": 750,
  "description": "Updated description",
  "updatedAt": "2024-01-16T10:30:00Z"
}
```

**Backend Implementation:**
```javascript
socket.emit('deduction:updated', updatedData)
socket.to(`employee:${employeeCode}`).emit('deduction:updated', updatedData)
```

---

#### 3. Deduction Deleted

**Event:** `deduction:deleted`

**Payload:**
```json
{
  "id": "ded_123",
  "employeeCode": "EMP001"
}
```

**Backend Implementation:**
```javascript
socket.emit('deduction:deleted', { id: deductionId, employeeCode })
socket.to(`employee:${employeeCode}`).emit('deduction:deleted', { id: deductionId })
```

---

#### 4. Employee Room Join

**Event:** `join:employee:deductions`

**Payload:**
```json
{
  "employeeCode": "EMP001"
}
```

**Backend Implementation:**
```javascript
socket.on('join:employee:deductions', ({ employeeCode }) => {
  socket.join(`employee:${employeeCode}`)
})
```

---

### Events to Listen (Frontend → Backend)

Frontend automatically listens for:
- `deduction:created`
- `deduction:updated`
- `deduction:deleted`

---

## Data Models

### Deduction Model

```typescript
interface Deduction {
  id: string                    // Unique deduction ID
  employeeCode: string          // Required - Employee code
  employeeId?: string           // Optional - Full employee ID
  employeeName?: string         // Optional - Employee name
  type: string                  // Required - 'Fine', 'EPF', 'ESIC', etc.
  amount: number                // Required - Deduction amount
  description?: string          // Optional - Description/reason
  category: string              // 'statutory' | 'voluntary' | 'other'
  effectiveDate: string         // ISO date format: 'YYYY-MM-DD'
  isActive: boolean            // Default: true
  month?: number               // Optional - Month (1-12)
  year?: number                // Optional - Year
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
  id: string                    // Store ID
  storeId?: string             // Alternative ID field
  name: string                  // Store name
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
  code: string                  // Employee code
  employeeCode?: string         // Alternative code field
  employeeId?: string           // Full employee ID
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

## Implementation Guide

### Backend Setup (Node.js/Express Example)

#### 1. Install Dependencies

```bash
npm install express socket.io cors dotenv
npm install --save-dev @types/express @types/socket.io
```

#### 2. Server Setup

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
  
  // Join employee room
  socket.on('join:employee:deductions', ({ employeeCode }) => {
    socket.join(`employee:${employeeCode}`)
    console.log(`Client joined employee room: ${employeeCode}`)
  })
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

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
const { io } = require('../server') // Socket.IO instance

// GET /api/payroll/salary/deductions
router.get('/salary/deductions', async (req, res) => {
  try {
    const { employeeCode, month, year, store } = req.query
    
    // Query database
    const deductions = await db.query(`
      SELECT * FROM deductions 
      WHERE 
        (${employeeCode ? 'employee_code = $1' : '1=1'})
        AND (${month ? 'month = $2' : '1=1'})
        AND (${year ? 'year = $3' : '1=1'})
        AND (${store ? 'store = $4' : '1=1'})
    `, [employeeCode, month, year, store].filter(Boolean))
    
    res.json({
      success: true,
      data: deductions.rows,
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
router.post('/salary/deductions', async (req, res) => {
  try {
    const { employeeCode, type, amount, description, category, effectiveDate, month, year, store } = req.body
    
    // Validate required fields
    if (!employeeCode || !type || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'employeeCode, type, and amount are required'
      })
    }
    
    // Insert into database
    const result = await db.query(`
      INSERT INTO deductions 
      (employee_code, type, amount, description, category, effective_date, month, year, store, created_at, created_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), $10)
      RETURNING *
    `, [employeeCode, type, amount, description || '', category || 'voluntary', 
        effectiveDate || new Date(), month, year, store, req.user.id])
    
    const deduction = result.rows[0]
    
    // Emit WebSocket event
    io.emit('deduction:created', deduction)
    io.to(`employee:${employeeCode}`).emit('deduction:created', deduction)
    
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
router.put('/salary/deductions/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body
    
    // Update database
    const result = await db.query(`
      UPDATE deductions 
      SET ${Object.keys(updates).map((key, i) => `${key} = $${i + 2}`).join(', ')}, 
          updated_at = NOW(), 
          updated_by = $1
      WHERE id = $${Object.keys(updates).length + 2}
      RETURNING *
    `, [req.user.id, ...Object.values(updates), id])
    
    const deduction = result.rows[0]
    
    // Emit WebSocket event
    io.emit('deduction:updated', deduction)
    io.to(`employee:${deduction.employee_code}`).emit('deduction:updated', deduction)
    
    res.json({
      success: true,
      data: deduction,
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
router.delete('/salary/deductions/:id', async (req, res) => {
  try {
    const { id } = req.params
    
    // Get deduction before deleting
    const deduction = await db.query('SELECT employee_code FROM deductions WHERE id = $1', [id])
    
    // Delete from database
    await db.query('DELETE FROM deductions WHERE id = $1', [id])
    
    // Emit WebSocket event
    io.emit('deduction:deleted', { id, employeeCode: deduction.rows[0]?.employee_code })
    io.to(`employee:${deduction.rows[0]?.employee_code}`).emit('deduction:deleted', { id })
    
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

#### 4. Database Schema

```sql
-- Deductions Table
CREATE TABLE deductions (
  id SERIAL PRIMARY KEY,
  employee_code VARCHAR(50) NOT NULL,
  employee_id VARCHAR(100),
  employee_name VARCHAR(255),
  type VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  category VARCHAR(50) DEFAULT 'voluntary',
  effective_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  month INTEGER,
  year INTEGER,
  store VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP,
  created_by VARCHAR(100),
  updated_by VARCHAR(100),
  
  INDEX idx_employee_code (employee_code),
  INDEX idx_month_year (month, year),
  INDEX idx_store (store),
  INDEX idx_effective_date (effective_date)
);

-- Stores Table
CREATE TABLE stores (
  id VARCHAR(100) PRIMARY KEY,
  store_id VARCHAR(100),
  name VARCHAR(255) NOT NULL,
  store_name VARCHAR(255),
  location VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Testing

### Test API Endpoints

```bash
# Get deductions
curl http://localhost:8000/api/payroll/salary/deductions

# Add deduction
curl -X POST http://localhost:8000/api/payroll/salary/deductions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "employeeCode": "EMP001",
    "type": "Fine",
    "amount": 500,
    "description": "Test fine",
    "category": "other"
  }'

# Get stores
curl http://localhost:8000/api/stores

# Get employees by store
curl http://localhost:8000/api/employees?store=mumbai-central
```

---

## Frontend Configuration

### Environment Variables (.env.local)

```env
# Backend API
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:8000/api/payroll

# WebSocket
NEXT_PUBLIC_WS_URL=http://localhost:8000
NEXT_PUBLIC_WS_SERVER_URL=ws://localhost:8000

# Mock Mode (set to false for production)
NEXT_PUBLIC_USE_MOCK_API=false
```

---

## Role-Based Access

Backend should check user roles before allowing deduction operations:

**Allowed Roles:**
- `admin`, `administrator`
- `super-admin`, `tenant-admin`
- `hr_manager`, `hr-head`, `hr-staff`
- `asm`, `ASM`
- `store-manager`, `manager`

**Middleware Example:**
```javascript
const checkDeductionAccess = (req, res, next) => {
  const userRole = req.user.role.toLowerCase()
  const allowedRoles = ['admin', 'hr_manager', 'asm', 'manager', 'store-manager']
  
  if (allowedRoles.some(role => userRole.includes(role))) {
    next()
  } else {
    res.status(403).json({
      success: false,
      error: 'Access denied',
      message: 'You do not have permission to manage deductions'
    })
  }
}

router.post('/salary/deductions', authenticate, checkDeductionAccess, createDeduction)
```

---

## Summary

1. **Environment Variables** - Set up `.env` files with API URLs
2. **API Endpoints** - Implement 6 endpoints (GET, POST, PUT, DELETE deductions, GET stores, GET employees)
3. **WebSocket Events** - Emit 3 events (created, updated, deleted)
4. **Database Schema** - Create deductions and stores tables
5. **Role-Based Access** - Implement access control middleware

Yeh setup complete hone ke baad deduction management feature properly work karega!





