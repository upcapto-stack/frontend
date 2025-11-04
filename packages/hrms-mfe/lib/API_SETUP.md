# Payroll API Integration - Complete Setup Guide

## ✅ Files Created

1. **`lib/api-config.ts`** - Updated with payroll service URLs from environment variables
2. **`lib/api-auth.ts`** - Authentication utilities for token management
3. **`lib/services/payroll-api.ts`** - Complete payroll API service with all endpoints
4. **`lib/PAYROLL_API_INTEGRATION.md`** - Detailed integration guide

## 🔧 Environment Variables

Add these to your `.env.local` file:

```bash
# Payroll Service API (Default: http://localhost:3004/api/payroll)
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:3004/api/payroll

# HR Service API (Default: http://localhost:3002/api/hr)
NEXT_PUBLIC_HR_SERVICE_URL=http://localhost:3002/api/hr

# Attendance Service API (Default: http://localhost:3003/api/attendance)
NEXT_PUBLIC_ATTENDANCE_SERVICE_URL=http://localhost:3003/api/attendance

# Financial Service API (Default: http://localhost:3009/api/financial)
NEXT_PUBLIC_FINANCIAL_SERVICE_URL=http://localhost:3009/api/financial

# API Timeout in milliseconds (Default: 30000)
NEXT_PUBLIC_API_TIMEOUT=30000
```

## 📚 Available API Functions

### Employee Salary Management
- `getEmployeeSalary(employeeId)` - Get employee salary
- `calculateSalary(request)` - Calculate salary components
- `updateEmployeeSalary(employeeId, request)` - Update salary
- `getSalaryHistory(employeeId, page, limit)` - Get salary history

### Employee Master
- `createEmployeeMaster(data)` - Create employee master
- `getEmployeeMaster(employeeCode)` - Get employee master

### Attendance
- `submitAttendanceRecord(record)` - Submit attendance
- `approveAttendance(attendanceId)` - Approve attendance
- `getAttendanceForMonth(month, year)` - Get monthly attendance

### Payroll Processing
- `processIndividualPayroll(request)` - Process single employee
- `processMonthlyPayroll(request)` - Process all employees
- `getEmployeePayroll(employeeCode, month, year)` - Get payroll record
- `getPayrollSummary(month, year)` - Get payroll summary
- `lockMonthlyPayroll(month, year)` - Lock payroll
- `submitPayrollForApproval(employeeCode, month, year)` - Submit for approval
- `approvePayroll(employeeCode, month, year)` - Approve payroll

### Payslips
- `generatePayslips(request)` - Generate payslips
- `getPayslip(payslipId)` - Get payslip
- `sendPayslip(payslipId, request)` - Send payslip via email
- `downloadPayslip(payslipId)` - Download payslip PDF

### Reports & Analytics
- `getPerformanceAnalytics(month, year)` - Get performance data
- `getSalaryRegisterReport(month, year, filters)` - Salary register
- `getDeductionsRegisterReport(month, year, filters)` - Deductions report
- `getComplianceReport(month, year)` - Compliance report

### Dashboard
- `getPayrollStats()` - Dashboard statistics
- `getRecentActivity()` - Recent activity feed
- `getPendingTasks()` - Pending tasks

### Financial Integration
- `createJournalEntry(payrollData)` - Create journal entry

## 🔐 Authentication

The API services automatically include JWT tokens from localStorage. Ensure your authentication system stores tokens:

```typescript
import { setAuthToken } from '@/lib/api-auth'

// After login
setAuthToken(jwtToken)
```

## 📝 Usage Example

```typescript
import { getPayrollStats, processMonthlyPayroll } from '@/lib/services/payroll-api'

// In your component
useEffect(() => {
  const fetchData = async () => {
    const result = await getPayrollStats()
    if (result.success) {
      setStats(result.data)
    } else {
      console.error(result.error, result.message)
    }
  }
  fetchData()
}, [])

// Process payroll
const handleProcess = async () => {
  const result = await processMonthlyPayroll({
    month: 1,
    year: 2024,
    include_inactive: false
  })
  
  if (result.success) {
    toast.success('Payroll processed successfully')
  }
}
```

## 🚀 Next Steps

1. Update `.env.local` with your API URLs
2. Ensure authentication tokens are stored after login
3. Import API functions in your components
4. Replace mock data with API calls
5. Handle errors appropriately

## 🔗 API Endpoints Used

All endpoints are automatically constructed from environment variables:

- `${NEXT_PUBLIC_PAYROLL_API_URL}/salary/employee/:id`
- `${NEXT_PUBLIC_PAYROLL_API_URL}/monthly`
- `${NEXT_PUBLIC_PAYROLL_API_URL}/analytics/:month/:year`
- And many more...

See `lib/services/payroll-api.ts` for complete list.






