# Payroll API Integration Guide

## Environment Variables Setup

Create a `.env.local` file in the `packages/hrms-mfe` directory with the following variables:

```bash
# Payroll Service API (Port 3004)
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:3004/api/payroll

# HR Service API (Port 3002)
NEXT_PUBLIC_HR_SERVICE_URL=http://localhost:3002/api/hr

# Attendance Service API (Port 3003)
NEXT_PUBLIC_ATTENDANCE_SERVICE_URL=http://localhost:3003/api/attendance

# Financial Service API (Port 3009)
NEXT_PUBLIC_FINANCIAL_SERVICE_URL=http://localhost:3009/api/financial

# API Timeout (milliseconds)
NEXT_PUBLIC_API_TIMEOUT=30000

# Use Mock API (fallback when backend is unavailable)
NEXT_PUBLIC_USE_MOCK_API=false
```

## Usage Examples

### 1. Get Employee Salary

```typescript
import { getEmployeeSalary } from '@/lib/services/payroll-api'

const fetchSalary = async (employeeId: string) => {
  const result = await getEmployeeSalary(employeeId)
  
  if (result.success) {
    console.log('Employee Salary:', result.data)
    // result.data contains EmployeeSalary object
  } else {
    console.error('Error:', result.error)
  }
}
```

### 2. Calculate Salary

```typescript
import { calculateSalary } from '@/lib/services/payroll-api'

const calculate = async () => {
  const result = await calculateSalary({
    employee_id: 'SALES-001',
    gross_monthly: 45000,
    variable_incentive: 5000,
    professional_tax: 200,
    tds: 0
  })
  
  if (result.success) {
    console.log('Calculated Salary:', result.data)
  }
}
```

### 3. Process Monthly Payroll

```typescript
import { processMonthlyPayroll } from '@/lib/services/payroll-api'

const processPayroll = async () => {
  const result = await processMonthlyPayroll({
    month: 1,
    year: 2024,
    include_inactive: false
  })
  
  if (result.success) {
    console.log('Payroll Processed:', result.data)
    // result.data contains MonthlyPayrollResponse
  }
}
```

### 4. Generate Payslips

```typescript
import { generatePayslips } from '@/lib/services/payroll-api'

const generate = async () => {
  const result = await generatePayslips({
    month: 1,
    year: 2024,
    format: 'PDF',
    options: {
      include_logo: true,
      include_signature: true,
      include_qr_code: true,
      include_performance_summary: true
    }
  })
  
  if (result.success) {
    console.log('Payslips Generated:', result.data)
  }
}
```

### 5. Get Payroll Dashboard Stats

```typescript
import { getPayrollStats } from '@/lib/services/payroll-api'

const fetchStats = async () => {
  const result = await getPayrollStats()
  
  if (result.success) {
    setPayrollStats(result.data)
  }
}
```

## Authentication

The API services automatically include authentication tokens from localStorage. Make sure you have a valid token stored:

```typescript
import { setAuthToken } from '@/lib/api-auth'

// After login
setAuthToken('your-jwt-token-here')
```

## Error Handling

All API functions return an `ApiResponse<T>` object with:

- `success: boolean` - Whether the request was successful
- `data?: T` - The response data (if successful)
- `error?: string` - Error type (if failed)
- `message?: string` - Error message (if failed)

Example error handling:

```typescript
const result = await getEmployeeSalary('SALES-001')

if (!result.success) {
  if (result.error === 'Unauthorized') {
    // Redirect to login
    router.push('/login')
  } else {
    // Show error message
    toast.error(result.message || 'Failed to fetch salary')
  }
} else {
  // Use result.data
  setEmployeeSalary(result.data)
}
```

## API Endpoints Mapping

All endpoints are configured via environment variables. The services automatically construct full URLs:

- Payroll Service: `${NEXT_PUBLIC_PAYROLL_API_URL}/...`
- HR Service: `${NEXT_PUBLIC_HR_SERVICE_URL}/...`
- Attendance Service: `${NEXT_PUBLIC_ATTENDANCE_SERVICE_URL}/...`
- Financial Service: `${NEXT_PUBLIC_FINANCIAL_SERVICE_URL}/...`

## Production Setup

For production, update the environment variables:

```bash
NEXT_PUBLIC_PAYROLL_API_URL=https://payroll-api.yourapp.com/api/payroll
NEXT_PUBLIC_HR_SERVICE_URL=https://hr-api.yourapp.com/api/hr
NEXT_PUBLIC_ATTENDANCE_SERVICE_URL=https://attendance-api.yourapp.com/api/attendance
NEXT_PUBLIC_FINANCIAL_SERVICE_URL=https://financial-api.yourapp.com/api/financial
```






