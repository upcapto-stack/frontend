# Backend Implementation Guide - Recent Changes
**Date:** January 19, 2026  
**Module:** Employee Management & Onboarding  
**Priority:** High

---

## Overview of Changes

This document outlines the recent changes to the Employee Management system that require backend implementation:

1. **Salary Structure Redesign** - Removed old monthly salary field, added annual CTC with breakdown
2. **Sales-Specific Conditional Fields** - Incentive slabs and related fields only for Sales department
3. **New Personal Fields** - Gender field added
4. **Avatar Enhancement** - Support for image URLs

---

## 1. Salary Structure Changes

### ❌ DEPRECATED FIELDS (Remove/Ignore)

| Old Field | Status | Action Required |
|-----------|--------|-----------------|
| `salary` | **DEPRECATED** | Do NOT return this field in API responses |
| `base_salary` | **DEPRECATED** | Do NOT accept this field in API requests |

**Important:** These fields should be marked as deprecated in the database schema but not deleted (for data migration purposes).

### ✅ NEW SALARY FIELDS (Required)

#### Annual CTC (Required for all employees)

```json
{
  "annual_ctc": "720000"  // String or Number, represents annual amount in INR
}
```

**Database Schema:**
```sql
ALTER TABLE employees 
ADD COLUMN annual_ctc DECIMAL(12,2) NOT NULL DEFAULT 0 
COMMENT 'Annual Cost to Company (CTC) in INR';
```

**Validation Rules:**
- Required field
- Must be > 0
- Maximum: 99,999,999.99 (10 crore)
- Store as decimal, not string

#### Salary Breakdown (Optional, recommended)

```json
{
  "salary_breakdown": {
    "basic": "360000",
    "hra": "144000",
    "special_allowance": "120000",
    "pf_employer": "43200",
    "gratuity": "28800",
    "other_allowances": "24000"
  }
}
```

**Database Schema Option 1: JSON Column**
```sql
ALTER TABLE employees 
ADD COLUMN salary_breakdown JSON 
COMMENT 'Breakdown of annual salary components';
```

**Database Schema Option 2: Separate Table (Recommended)**
```sql
CREATE TABLE employee_salary_breakdown (
  id VARCHAR(36) PRIMARY KEY,
  employee_id VARCHAR(36) NOT NULL,
  basic DECIMAL(12,2) DEFAULT 0,
  hra DECIMAL(12,2) DEFAULT 0,
  special_allowance DECIMAL(12,2) DEFAULT 0,
  pf_employer DECIMAL(12,2) DEFAULT 0,
  gratuity DECIMAL(12,2) DEFAULT 0,
  other_allowances DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  INDEX idx_employee_id (employee_id)
) COMMENT 'Annual salary breakdown for employees';
```

**Validation Rules:**
- All fields optional
- Each field must be >= 0
- Sum should not exceed annual_ctc (but allow for flexibility)
- All values in annual terms (not monthly)

---

## 2. Sales-Specific Conditional Fields

### Fields ONLY for Sales Department

These fields should **ONLY** be accepted/returned when `department = "Sales"`:

| Field | Type | Required | Condition |
|-------|------|----------|-----------|
| `target_sales` | Number | No | Sales only |
| `incentive_slabs` | Array | No | Sales only |
| `pan_number` | String(10) | No | Sales only |
| `tax_state` | String | No | Sales only |
| `leave_entitlements` | Object | No | Sales only |

### Backend Validation Logic

```javascript
// Pseudo-code for backend validation
function validateEmployeeData(data) {
  const isSales = data.department === 'Sales';
  
  if (!isSales) {
    // Remove sales-specific fields if not sales department
    delete data.target_sales;
    delete data.incentive_slabs;
    delete data.pan_number;
    delete data.tax_state;
    delete data.leave_entitlements;
    
    // Return error if frontend tries to send these
    if (hasAnySalesFields(data)) {
      return {
        success: false,
        error: 'Incentive slabs and sales fields are only applicable for Sales department employees'
      };
    }
  }
  
  // Continue with validation...
}
```

### Incentive Slabs Schema

**Database Schema:**
```sql
CREATE TABLE employee_incentive_slabs (
  id VARCHAR(36) PRIMARY KEY,
  employee_id VARCHAR(36) NOT NULL,
  name VARCHAR(100) NOT NULL COMMENT 'Slab name: Bronze, Silver, Gold, etc.',
  min_sales DECIMAL(12,2) NOT NULL COMMENT 'Minimum sales amount',
  max_sales DECIMAL(12,2) NOT NULL COMMENT 'Maximum sales amount',
  incentive_percentage DECIMAL(5,2) NOT NULL COMMENT 'Incentive % (e.g., 2.5)',
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  INDEX idx_employee_id (employee_id),
  CONSTRAINT chk_sales_range CHECK (max_sales >= min_sales),
  CONSTRAINT chk_incentive_valid CHECK (incentive_percentage >= 0 AND incentive_percentage <= 100)
) COMMENT 'Incentive slabs for sales employees';
```

**Validation Rules:**
- Only for Sales department
- `min_sales` < `max_sales`
- `incentive_percentage` between 0 and 100
- No overlapping slabs for same employee
- Array can be empty

**Sample Data:**
```json
{
  "incentive_slabs": [
    {
      "name": "Bronze",
      "min_sales": 0,
      "max_sales": 300000,
      "incentive_percentage": 1.5,
      "active": true
    },
    {
      "name": "Silver",
      "min_sales": 300001,
      "max_sales": 500000,
      "incentive_percentage": 2.5,
      "active": true
    },
    {
      "name": "Gold",
      "min_sales": 500001,
      "max_sales": 999999999,
      "incentive_percentage": 3.5,
      "active": true
    }
  ]
}
```

### Leave Entitlements Schema

**Database Schema (if not already exists):**
```sql
ALTER TABLE employees
ADD COLUMN leave_casual INT DEFAULT 12 COMMENT 'Annual casual leave',
ADD COLUMN leave_sick INT DEFAULT 12 COMMENT 'Annual sick leave',
ADD COLUMN leave_privilege INT DEFAULT 21 COMMENT 'Annual privilege leave';
```

**Or separate table:**
```sql
CREATE TABLE employee_leave_entitlements (
  id VARCHAR(36) PRIMARY KEY,
  employee_id VARCHAR(36) NOT NULL,
  casual_leave INT DEFAULT 12,
  sick_leave INT DEFAULT 12,
  privilege_leave INT DEFAULT 21,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  UNIQUE INDEX idx_employee_id (employee_id)
) COMMENT 'Leave entitlements for employees';
```

---

## 3. New Personal Fields

### Gender Field (Required)

```sql
ALTER TABLE employees
ADD COLUMN gender ENUM('Male', 'Female', 'Other') 
COMMENT 'Employee gender';
```

**Validation:**
- Required field in onboarding
- Must be one of: 'Male', 'Female', 'Other'
- Case-sensitive

**API Response:**
```json
{
  "gender": "Male"
}
```

---

## 4. Avatar Enhancement

### Avatar Field Update

**Current:** `avatar` field stores emoji or initials  
**New:** Support for image URLs

**Database Schema:**
```sql
ALTER TABLE employees
MODIFY COLUMN avatar VARCHAR(500) 
COMMENT 'Avatar URL or emoji/initials';
```

**Validation:**
- Optional field
- Can be:
  - Empty string
  - Emoji (1-2 characters)
  - URL starting with 'http://' or 'https://'
  - Relative path starting with '/'

**API Response Examples:**
```json
// Image URL
{ "avatar": "https://storage.example.com/avatars/emp_123.jpg" }

// Emoji
{ "avatar": "👤" }

// Empty (frontend will generate initials)
{ "avatar": "" }
```

---

## API Endpoint Changes

### 1. GET /api/hr/employees/{id}

**Response Changes:**

```json
{
  "success": true,
  "data": {
    "id": "emp_123",
    "employeeId": "EMP-2026-123456",
    // ... other fields
    
    // ❌ REMOVE: Do not return
    // "salary": "50000",
    
    // ✅ ADD: New salary fields
    "annual_ctc": "720000",
    "salary_breakdown": {
      "basic": "360000",
      "hra": "144000",
      "special_allowance": "120000",
      "pf_employer": "43200",
      "gratuity": "28800",
      "other_allowances": "24000"
    },
    
    // ✅ ADD: Gender field
    "gender": "Male",
    
    // ✅ UPDATE: Avatar can be URL
    "avatar": "https://storage.example.com/avatars/emp_123.jpg",
    
    // ✅ CONDITIONAL: Only for Sales department
    "target_sales": "500000",  // Only if department = "Sales"
    "incentive_slabs": [...],  // Only if department = "Sales"
    "pan_number": "ABCDE1234F",  // Only if department = "Sales"
    "tax_state": "Maharashtra",  // Only if department = "Sales"
    "leave_entitlements": {...}  // Only if department = "Sales"
  }
}
```

### 2. POST /api/hr/onboarding/draft (Step 2)

**Request Payload Changes:**

```json
{
  "step": 2,
  "data": {
    // ... other fields
    
    // ❌ REMOVE: Do not accept
    // "base_salary": "50000",
    
    // ✅ REQUIRED: New salary structure
    "annual_ctc": "720000",
    "salary_breakdown": {
      "basic": "360000",
      "hra": "144000",
      "special_allowance": "120000",
      "pf_employer": "43200",
      "gratuity": "28800",
      "other_allowances": "24000"
    },
    
    // ✅ CONDITIONAL: Only validate/accept if department = "Sales"
    "target_sales": "500000",
    "incentive_slabs": [
      {
        "name": "Bronze",
        "min_sales": 0,
        "max_sales": 300000,
        "incentive_percentage": 1.5,
        "active": true
      }
    ],
    "pan_number": "ABCDE1234F",
    "tax_state": "Maharashtra",
    "leave_entitlements": {
      "casual_leave": 12,
      "sick_leave": 12,
      "privilege_leave": 21
    }
  }
}
```

### 3. PUT /api/hr/employees/{id}

**Request Payload Changes:**

Same as above - do not accept old salary field, require new structure.

**Response:**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    // ... full employee object with updated fields
  }
}
```

---

## Validation Rules Summary

### Required Fields (All Employees)
- `annual_ctc`: Required, > 0, decimal

### Optional Fields (All Employees)
- `salary_breakdown`: Optional, all components >= 0
- `gender`: Required in onboarding, enum
- `avatar`: Optional, string (URL or emoji)

### Conditional Fields (Sales Department Only)
- `target_sales`: Optional, >= 0
- `incentive_slabs`: Optional, array with validation
- `pan_number`: Optional, 10 characters (ABCDE1234F format)
- `tax_state`: Optional, from Indian states list
- `leave_entitlements`: Optional, positive integers

### Validation Error Responses

```json
// Missing required field
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "annual_ctc": "Annual CTC is required"
  }
}

// Sales fields for non-sales employee
{
  "success": false,
  "error": "Validation failed",
  "message": "Incentive slabs are only applicable for Sales department employees"
}

// Invalid salary breakdown
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "salary_breakdown.basic": "Basic salary must be a positive number"
  }
}

// Invalid incentive slab
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "incentive_slabs[0]": "max_sales must be greater than min_sales"
  }
}
```

---

## Database Migration Script

### Migration Steps

```sql
-- Step 1: Add new columns
ALTER TABLE employees 
ADD COLUMN annual_ctc DECIMAL(12,2) DEFAULT 0 COMMENT 'Annual CTC in INR',
ADD COLUMN gender ENUM('Male', 'Female', 'Other') COMMENT 'Employee gender',
MODIFY COLUMN avatar VARCHAR(500) COMMENT 'Avatar URL or emoji';

-- Step 2: Create salary breakdown table
CREATE TABLE IF NOT EXISTS employee_salary_breakdown (
  id VARCHAR(36) PRIMARY KEY,
  employee_id VARCHAR(36) NOT NULL,
  basic DECIMAL(12,2) DEFAULT 0,
  hra DECIMAL(12,2) DEFAULT 0,
  special_allowance DECIMAL(12,2) DEFAULT 0,
  pf_employer DECIMAL(12,2) DEFAULT 0,
  gratuity DECIMAL(12,2) DEFAULT 0,
  other_allowances DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  UNIQUE INDEX idx_employee_id (employee_id)
);

-- Step 3: Create incentive slabs table
CREATE TABLE IF NOT EXISTS employee_incentive_slabs (
  id VARCHAR(36) PRIMARY KEY,
  employee_id VARCHAR(36) NOT NULL,
  name VARCHAR(100) NOT NULL,
  min_sales DECIMAL(12,2) NOT NULL,
  max_sales DECIMAL(12,2) NOT NULL,
  incentive_percentage DECIMAL(5,2) NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
  INDEX idx_employee_id (employee_id),
  CONSTRAINT chk_sales_range CHECK (max_sales >= min_sales),
  CONSTRAINT chk_incentive_valid CHECK (incentive_percentage >= 0 AND incentive_percentage <= 100)
);

-- Step 4: Migrate old salary data (if exists)
-- Convert monthly salary to annual CTC (multiply by 12)
UPDATE employees 
SET annual_ctc = CAST(salary AS DECIMAL(12,2)) * 12 
WHERE salary IS NOT NULL AND salary > 0 AND annual_ctc = 0;

-- Step 5: Mark old salary field as deprecated (keep for data history)
ALTER TABLE employees 
MODIFY COLUMN salary DECIMAL(10,2) DEFAULT NULL 
COMMENT 'DEPRECATED - Use annual_ctc instead';

-- Step 6: Add index for department (for sales filtering)
CREATE INDEX idx_department ON employees(department);
```

---

## Backend Code Examples

### 1. Validation Function (Node.js/TypeScript)

```typescript
interface SalaryBreakdown {
  basic: string;
  hra: string;
  special_allowance: string;
  pf_employer: string;
  gratuity: string;
  other_allowances: string;
}

interface IncentiveSlab {
  name: string;
  min_sales: number;
  max_sales: number;
  incentive_percentage: number;
  active: boolean;
}

function validateEmployeeData(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Validate annual_ctc (required)
  if (!data.annual_ctc) {
    errors.push('annual_ctc is required');
  } else if (parseFloat(data.annual_ctc) <= 0) {
    errors.push('annual_ctc must be greater than 0');
  }
  
  // Validate gender (required)
  if (!data.gender) {
    errors.push('gender is required');
  } else if (!['Male', 'Female', 'Other'].includes(data.gender)) {
    errors.push('gender must be Male, Female, or Other');
  }
  
  // Validate salary breakdown (optional)
  if (data.salary_breakdown) {
    const breakdown = data.salary_breakdown;
    const components = ['basic', 'hra', 'special_allowance', 'pf_employer', 'gratuity', 'other_allowances'];
    
    for (const component of components) {
      if (breakdown[component] && parseFloat(breakdown[component]) < 0) {
        errors.push(`salary_breakdown.${component} must be >= 0`);
      }
    }
  }
  
  // Validate sales-specific fields
  const isSales = data.department === 'Sales';
  
  if (!isSales) {
    // Remove sales fields if not sales department
    if (data.incentive_slabs || data.target_sales || data.pan_number || data.tax_state) {
      errors.push('Incentive slabs and sales-specific fields are only for Sales department');
    }
  } else {
    // Validate incentive slabs if present
    if (data.incentive_slabs && Array.isArray(data.incentive_slabs)) {
      data.incentive_slabs.forEach((slab: IncentiveSlab, index: number) => {
        if (!slab.name) {
          errors.push(`incentive_slabs[${index}].name is required`);
        }
        if (slab.min_sales < 0) {
          errors.push(`incentive_slabs[${index}].min_sales must be >= 0`);
        }
        if (slab.max_sales < slab.min_sales) {
          errors.push(`incentive_slabs[${index}].max_sales must be >= min_sales`);
        }
        if (slab.incentive_percentage < 0 || slab.incentive_percentage > 100) {
          errors.push(`incentive_slabs[${index}].incentive_percentage must be between 0 and 100`);
        }
      });
    }
  }
  
  // Reject old salary field
  if (data.salary || data.base_salary) {
    errors.push('salary/base_salary field is deprecated, use annual_ctc instead');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}
```

### 2. Response Formatter (Node.js/TypeScript)

```typescript
function formatEmployeeResponse(employee: any): any {
  const response = {
    id: employee.id,
    employeeId: employee.employeeId,
    // ... other fields
    
    // New salary structure
    annual_ctc: employee.annual_ctc,
    salary_breakdown: employee.salary_breakdown || {
      basic: '0',
      hra: '0',
      special_allowance: '0',
      pf_employer: '0',
      gratuity: '0',
      other_allowances: '0'
    },
    
    // Gender
    gender: employee.gender,
    
    // Avatar
    avatar: employee.avatar || '',
    
    // ... other fields
  };
  
  // Add sales-specific fields only for Sales department
  if (employee.department === 'Sales') {
    response.target_sales = employee.target_sales;
    response.incentive_slabs = employee.incentive_slabs || [];
    response.pan_number = employee.pan_number;
    response.tax_state = employee.tax_state;
    response.leave_entitlements = employee.leave_entitlements || {
      casual_leave: 12,
      sick_leave: 12,
      privilege_leave: 21
    };
  }
  
  // DO NOT include old salary field
  // delete response.salary;
  
  return response;
}
```

### 3. Database Query Example (SQL)

```sql
-- Get employee with salary breakdown
SELECT 
  e.*,
  esb.basic,
  esb.hra,
  esb.special_allowance,
  esb.pf_employer,
  esb.gratuity,
  esb.other_allowances
FROM employees e
LEFT JOIN employee_salary_breakdown esb ON e.id = esb.employee_id
WHERE e.id = ?;

-- Get employee with incentive slabs (only for sales)
SELECT 
  e.*,
  JSON_ARRAYAGG(
    JSON_OBJECT(
      'id', eis.id,
      'name', eis.name,
      'min_sales', eis.min_sales,
      'max_sales', eis.max_sales,
      'incentive_percentage', eis.incentive_percentage,
      'active', eis.active
    )
  ) as incentive_slabs
FROM employees e
LEFT JOIN employee_incentive_slabs eis ON e.id = eis.employee_id
WHERE e.id = ? AND e.department = 'Sales'
GROUP BY e.id;
```

---

## Testing Checklist

### Unit Tests Required

- [ ] Validate annual_ctc is required
- [ ] Validate annual_ctc is positive number
- [ ] Validate salary_breakdown components are non-negative
- [ ] Validate gender is required and valid enum
- [ ] Validate avatar accepts URL or emoji
- [ ] Validate old salary field is rejected
- [ ] Validate incentive slabs only for Sales department
- [ ] Validate min_sales < max_sales in slabs
- [ ] Validate incentive_percentage range (0-100)
- [ ] Validate non-sales employees cannot have sales fields

### Integration Tests Required

- [ ] POST /api/hr/onboarding/draft with new salary structure
- [ ] GET /api/hr/employees/{id} returns new salary fields
- [ ] GET /api/hr/employees/{id} does not return old salary field
- [ ] PUT /api/hr/employees/{id} accepts new salary structure
- [ ] PUT /api/hr/employees/{id} rejects old salary field
- [ ] Sales employee with incentive slabs saves correctly
- [ ] Non-sales employee rejects incentive slabs
- [ ] Gender field saves and retrieves correctly
- [ ] Avatar URL saves and retrieves correctly

### Manual Testing Scenarios

1. **Create new employee with annual CTC**
   - Verify annual_ctc saves correctly
   - Verify salary_breakdown saves correctly
   - Verify monthly gross calculated on frontend

2. **Create sales employee with incentive slabs**
   - Verify slabs save correctly
   - Verify validation works (min < max, percentage 0-100)
   - Verify slabs returned in GET response

3. **Try to add incentive slabs to non-sales employee**
   - Should return validation error
   - Should not save slabs

4. **Update existing employee**
   - Old salary field should be ignored
   - New annual_ctc should be required
   - Salary breakdown should update

5. **Upload avatar image**
   - Verify URL saves correctly
   - Verify image displays in frontend

---

## Rollback Plan

If issues arise, follow this rollback plan:

1. **Revert API changes** - Return old `salary` field temporarily
2. **Keep new fields** - Don't delete new columns (annual_ctc, gender)
3. **Update frontend** - Deploy frontend rollback that accepts old field
4. **Fix issues** - Address validation or data migration issues
5. **Re-deploy** - Deploy corrected backend changes

**Rollback SQL:**
```sql
-- Temporarily re-enable old salary field in API responses
-- (Code change only, no DB changes needed)

-- If need to revert migration
ALTER TABLE employees 
MODIFY COLUMN salary DECIMAL(10,2) DEFAULT 0 COMMENT 'Monthly salary';

DROP TABLE IF EXISTS employee_incentive_slabs;
DROP TABLE IF EXISTS employee_salary_breakdown;

ALTER TABLE employees 
DROP COLUMN annual_ctc,
DROP COLUMN gender;
```

---

## Timeline & Priorities

### Phase 1: Critical (Week 1)
- [ ] Add annual_ctc column
- [ ] Add gender column
- [ ] Update GET /api/hr/employees/{id} endpoint
- [ ] Update PUT /api/hr/employees/{id} endpoint
- [ ] Remove old salary field from responses

### Phase 2: Important (Week 2)
- [ ] Create salary_breakdown table
- [ ] Create incentive_slabs table
- [ ] Implement conditional sales fields logic
- [ ] Add validation rules
- [ ] Update POST /api/hr/onboarding/draft endpoint

### Phase 3: Enhancement (Week 3)
- [ ] Data migration script
- [ ] Comprehensive testing
- [ ] Performance optimization
- [ ] Documentation updates

---

## Support & Questions

**Technical Lead:** Backend Team  
**Frontend Reference:** `/packages/hrms-mfe/app/employees/`  
**Documentation:** `EMPLOYEE_ONBOARDING_DOCUMENTATION.md`

**Common Questions:**

**Q: Should we delete the old salary column?**  
A: No, mark it as deprecated but keep for data history.

**Q: What if salary_breakdown doesn't add up to annual_ctc?**  
A: Allow it - companies have different structures. Frontend calculates display values.

**Q: Can non-sales employees have target_sales?**  
A: No, strictly validate that sales fields are only for Sales department.

**Q: Should we validate PAN format?**  
A: Yes, format: ABCDE1234F (5 letters, 4 digits, 1 letter, case-insensitive).

---

**Document Version:** 1.0  
**Last Updated:** January 19, 2026  
**Review Status:** Pending Backend Team Review
