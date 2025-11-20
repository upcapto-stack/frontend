==========================================
Comprehensive Frontend Endpoints Test
Backend URL: https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
Shell URL: https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
==========================================

=== AUTHENTICATION ENDPOINTS ===
POST /api/auth/login                                                   # User login
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/auth/register                                                # Register new user
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/auth/refresh                                                 # Refresh token
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/auth/health                                                   # Auth service health
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-auth-service-h8btakd4byhnc...

GET /health                                                            # Main health check
  ✅ Status: 200 OK
  Response: {\"status\":\"OK\",\"timestamp\":\"2025-11-20T09:28:13.573Z\",\"service\":\"Etelios Main Server\",\"version\":\"1.0.0\"}...


=== HR EMPLOYEE ENDPOINTS ===
GET /api/hr/employees                                                  # Get all employees
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/employees?page=1&limit=10                                  # Get employees with pagination
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/employees/1                                                # Get employee by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/employees                                                 # Create employee
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/employees/1/assign-role                                   # Assign role to employee
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

PATCH /api/hr/employees/1/status                                       # Update employee status
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"PATCH\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /ap...


=== HR STORES ENDPOINTS ===
GET /api/hr/stores                                                     # Get all stores
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/stores/1                                                   # Get store by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/stores                                                    # Create store
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR ONBOARDING ENDPOINTS ===
GET /api/hr/onboarding/draft/1                                         # Get onboarding draft
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/onboarding/personal-details                               # Step 1: Personal details
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/work-details                                   # Step 2: Work details
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/statutory-info                                 # Step 3: Statutory info
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/documents                                      # Step 4: Upload documents
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/onboarding/complete/1                                     # Complete onboarding
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR LEAVE ENDPOINTS ===
GET /api/hr/leave/requests                                             # Get all leave requests
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/leave/requests                                            # Create leave request
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/leave/balance                                              # Get leave balance
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/leave/balance/1                                            # Get leave balance for employee
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/leave/policies                                             # Get leave policies
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/leave/requests/1/approve                                  # Approve leave
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/leave/requests/1/reject                                   # Reject leave
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR PAYROLL ENDPOINTS ===
GET /api/hr/payroll/runs                                               # Get all payroll runs
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/payroll/runs                                              # Create payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/payroll/runs/1                                             # Get payroll run by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/payroll/runs/1/process                                    # Process payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/payroll/runs/1/lock                                       # Lock payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/payroll/runs/1/post                                       # Post payroll run
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/payroll/payslips                                           # Get payslips
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/payroll/payslips/1                                         # Get payslip by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/payroll/override                                          # Create payroll override
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== TRANSFERS ENDPOINTS ===
GET /api/transfers                                                     # Get all transfers
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/transfers                                                    # Create transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/transfers/1                                                   # Get transfer by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/transfers/1/approve                                          # Approve transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/transfers/1/reject                                           # Reject transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/transfers/1/cancel                                           # Cancel transfer
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== ATTENDANCE ENDPOINTS ===
GET /api/attendance                                                    # Get attendance records
  ⚠️  Status: 503 Service Unavailable

GET /api/attendance/stats                                              # Get attendance stats
  ⚠️  Status: 503 Service Unavailable

GET /api/attendance/reports                                            # Get attendance reports
  ⚠️  Status: 503 Service Unavailable


=== HR REPORTS ENDPOINTS ===
GET /api/hr/reports/employee                                           # Employee report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/attendance                                         # Attendance report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/leave                                              # Leave report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/payroll                                            # Payroll report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/statutory                                          # Statutory report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/transfer                                           # Transfer report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/incentive                                          # Incentive report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/reports/fnf                                                # F&F report
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...


=== HR INCENTIVE ENDPOINTS ===
GET /api/hr/incentive/claims                                           # Get incentive claims
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/incentive/claims                                          # Create incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/incentive/claims/1                                         # Get incentive claim by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/incentive/claims/1/approve                                # Approve incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/incentive/claims/1/reject                                 # Reject incentive claim
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR F&F ENDPOINTS ===
GET /api/hr/fnf/cases                                                  # Get all F&F cases
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/fnf/cases                                                 # Initiate F&F case
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

GET /api/hr/fnf/cases/1                                                # Get F&F case by ID
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/fnf/cases/1/approve                                       # Approve F&F case
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/fnf/cases/1/payout                                        # Process F&F payout
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR STATUTORY ENDPOINTS ===
GET /api/hr/statutory/exports                                          # Get all statutory exports
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

POST /api/hr/statutory/pf                                              # Export PF data
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/statutory/esi                                             # Export ESI data
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/statutory/tds                                             # Export TDS data
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/statutory/lwf                                             # Export LWF data
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...

POST /api/hr/statutory/validate                                        # Validate statutory data
  ❌ Status: 404 Not Found
  Response: {\"error\":\"Not Found\",\"message\":\"The requested resource was not found\",\"path\":\"/\",\"method\":\"POST\",\"availableEndpoints\":[\"GET /\",\"GET /health\",\"GET /api...


=== HR AUDIT ENDPOINTS ===
GET /api/hr/audit/logs                                                 # Get audit logs
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/audit/verify                                               # Verify audit logs
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...


=== HR HEALTH ENDPOINTS ===
GET /api/hr/health                                                     # HR service health
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/status                                                     # HR service status
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr                                                            # HR service info
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...


=== SHELL DASHBOARD ENDPOINTS ===
GET /api/dashboard/stats                                               # Shell dashboard stats
  ⚠️  Status: 503 Service Unavailable

GET /api/dashboard/recent-activities                                   # Shell recent activities
  ⚠️  Status: 503 Service Unavailable

GET /api/dashboard/top-performers                                      # Shell top performers
  ⚠️  Status: 503 Service Unavailable

GET /api/dashboard/top-sales                                           # Shell top sales
  ⚠️  Status: 503 Service Unavailable


=== HRMS DASHBOARD ENDPOINTS ===
GET /api/hr/dashboard/stats                                            # HRMS dashboard stats
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/dashboard/recent-activities                                # HRMS recent activities
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...

GET /api/hr/dashboard/departments                                      # HRMS departments
  ✅ Status: 200 OK
  Response: {\"service\":\"Etelios API Gateway - All Microservices\",\"version\":\"1.0.0\",\"status\":\"operational\",\"message\":\"Welcome to Etelios HRMS & ERP API Gateway\",\"baseUrl\":\"http://etelios-hr-service-backend-a4ayeqe...


==========================================
TEST SUMMARY
==========================================
Total Endpoints Tested: 81
✅ Success (200/201): 39
🔒 Auth Required (401): 0
❌ Not Found (404): 35
⚠️  Service Unavailable (503): 7
⚠️  Rate Limited (429): 0
❌ Failed/Error: 0
==========================================

📊 Success Rate: 48%
📊 Backend Implementation Rate: 48%
==========================================
