# Deduction Management - Quick Setup Guide

## Frontend Environment Variables

`.env.local` file me yeh add karein:

```env
# Backend API URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:8000/api/payroll

# WebSocket URL
NEXT_PUBLIC_WS_URL=http://localhost:8000

# Mock API (development ke liye false rakhein)
NEXT_PUBLIC_USE_MOCK_API=false
```

## Backend Required Endpoints

### 1. Deductions API

```
GET    /api/payroll/salary/deductions
POST   /api/payroll/salary/deductions
PUT    /api/payroll/salary/deductions/:id
DELETE /api/payroll/salary/deductions/:id
```

### 2. Stores API

```
GET    /api/stores
```

### 3. Employees API

```
GET    /api/employees?store={storeId}
```

## WebSocket Events (Backend se emit karein)

```javascript
// Deduction create hone par
io.emit('deduction:created', deductionData)
io.to(`employee:${employeeCode}`).emit('deduction:created', deductionData)

// Deduction update hone par
io.emit('deduction:updated', updatedData)

// Deduction delete hone par
io.emit('deduction:deleted', { id, employeeCode })
```

## Database Tables

### Deductions Table

```sql
CREATE TABLE deductions (
  id SERIAL PRIMARY KEY,
  employee_code VARCHAR(50) NOT NULL,
  employee_id VARCHAR(100),
  type VARCHAR(50) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description TEXT,
  category VARCHAR(50) DEFAULT 'voluntary',
  effective_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  month INTEGER,
  year INTEGER,
  store VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Quick Test

1. **Start Backend Server** on port 8000
2. **Set Environment Variables** in frontend `.env.local`
3. **Test API:**
   ```bash
   curl http://localhost:8000/api/payroll/salary/deductions
   ```
4. **Open Frontend** - Deduction Management page should work

## Full Documentation

Complete documentation: `DEDUCTION_MANAGEMENT_BACKEND_API.md`





