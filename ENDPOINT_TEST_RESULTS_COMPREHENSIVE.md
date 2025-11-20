==========================================
Comprehensive Endpoint Testing
Backend URL: https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
==========================================

=== AUTHENTICATION ENDPOINTS ===
POST /api/auth/login                                         # User login
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/auth/register                                      # Register new user
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/auth/refresh                                       # Refresh token
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/auth/health                                         # Auth service health
  ✅ Status: 200 OK
  Response: {\"status\":\"OK\",\"timestamp\":\"2025-11-20T09:04:55.125Z\",\"service\":\"Etelios Main Server\",\"version\":\"1.0.0\",\"environment\":\"development\"}...

GET /health                                                  # Main health check
  ✅ Status: 200 OK
  Response: {\"status\":\"OK\",\"timestamp\":\"2025-11-20T09:04:55.393Z\",\"service\":\"Etelios Main Server\",\"version\":\"1.0.0\"}...


=== HR EMPLOYEE ENDPOINTS ===
GET /api/hr/employees                                        # Get all employees
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/employees?page=1&limit=10                        # Get employees with pagination
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/employees/1                                      # Get employee by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/employees                                       # Create employee
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR STORES ENDPOINTS ===
GET /api/hr/stores                                           # Get all stores
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/stores/1                                         # Get store by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...


=== HR ONBOARDING ENDPOINTS ===
GET /api/hr/onboarding/draft/1                               # Get onboarding draft
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/onboarding/personal-details                     # Step 1: Personal details
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/work-details                         # Step 2: Work details
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/statutory-info                       # Step 3: Statutory info
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/documents                            # Step 4: Upload documents
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR LEAVE ENDPOINTS ===
GET /api/hr/leave/requests                                   # Get all leave requests
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/leave/requests                                  # Create leave request
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/leave/balance                                    # Get leave balance
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/leave/balance/1                                  # Get leave balance for employee
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/leave/policies                                   # Get leave policies
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/leave/requests/1/approve                        # Approve leave
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/leave/requests/1/reject                         # Reject leave
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR PAYROLL ENDPOINTS ===
GET /api/hr/payroll/runs                                     # Get all payroll runs
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/payroll/runs                                    # Create payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/payroll/runs/1                                   # Get payroll run by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/payroll/runs/1/process                          # Process payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/payroll/runs/1/lock                             # Lock payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/payroll/runs/1/post                             # Post payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/payroll/payslips                                 # Get payslips
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/payroll/payslips/1                               # Get payslip by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/payroll/override                                # Create payroll override
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== TRANSFERS ENDPOINTS ===
GET /api/transfers                                           # Get all transfers
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/transfers                                          # Create transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/transfers/1                                         # Get transfer by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/transfers/1/approve                                # Approve transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/transfers/1/reject                                 # Reject transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/transfers/1/cancel                                 # Cancel transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== ATTENDANCE ENDPOINTS (Attendance Service) ===
GET /api/attendance                                          # Get attendance records
  ⚠️  Status: 503 Service Unavailable

GET /api/attendance/stats                                    # Get attendance stats
  ⚠️  Status: 503 Service Unavailable

GET /api/attendance/reports                                  # Get attendance reports
  ⚠️  Status: 503 Service Unavailable


=== HR REPORTS ENDPOINTS ===
GET /api/hr/reports/employee                                 # Employee report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/attendance                               # Attendance report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/leave                                    # Leave report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/payroll                                  # Payroll report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/statutory                                # Statutory report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/transfer                                 # Transfer report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/incentive                                # Incentive report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

GET /api/hr/reports/fnf                                      # F&F report
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...


=== HR INCENTIVE ENDPOINTS ===
GET /api/hr/incentive/claims                                 # Get incentive claims
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/incentive/claims                                # Create incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/incentive/claims/1                               # Get incentive claim by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/incentive/claims/1/approve                      # Approve incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/incentive/claims/1/reject                       # Reject incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR F&F (Full & Final) ENDPOINTS ===
GET /api/hr/fnf/cases                                        # Get all F&F cases
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/fnf/cases                                       # Initiate F&F case
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/fnf/cases/1                                      # Get F&F case by ID
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"GET\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api\"...

POST /api/hr/fnf/cases/1/approve                             # Approve F&F case
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/fnf/cases/1/payout                              # Process F&F payout
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


=== HR STATUTORY ENDPOINTS ===
GET /api/hr/statutory/exports                                # Get all statutory exports
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/statutory/pf                                    # Export PF data
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/statutory/esi                                   # Export ESI data
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/statutory/tds                                   # Export TDS data
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/statutory/lwf                                   # Export LWF data
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

POST /api/hr/statutory/validate                              # Validate statutory data
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


=== HR AUDIT ENDPOINTS ===
GET /api/hr/audit/logs                                       # Get audit logs
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/hr/audit/verify                                     # Verify audit logs
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


=== HR HEALTH ENDPOINTS ===
GET /api/hr/health                                           # HR service health
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/hr/status                                           # HR service status
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/hr                                                  # HR service info
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


=== SHELL DASHBOARD ENDPOINTS ===
GET /api/dashboard/stats                                     # Shell dashboard stats
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/dashboard/recent-activities                         # Shell recent activities
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/dashboard/top-performers                            # Shell top performers
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/dashboard/top-sales                                 # Shell top sales
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


=== HRMS DASHBOARD ENDPOINTS ===
GET /api/hr/dashboard/stats                                  # HRMS dashboard stats
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/hr/dashboard/recent-activities                      # HRMS recent activities
  ⚠️  Status: 429
  Response: Too many requests, please try again later....

GET /api/hr/dashboard/departments                            # HRMS departments
  ⚠️  Status: 429
  Response: Too many requests, please try again later....


==========================================
TEST SUMMARY
==========================================
Total Endpoints Tested: 77
✅ Success (200/201): 3
❌ Not Found (404): 51
⚠️  Service Unavailable (503): 3
❌ Failed/Error: 20
==========================================
