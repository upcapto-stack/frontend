# Route Extraction & Testing Report

Generated: 2025-11-15T11:03:02.086Z

---

## SHELL Microservice

- **Port:** 3000
- **Base Path:** /
- **Total Routes:** 105
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (105)

| Route | Status |
|-------|--------|
| `/access-denied` | ✅ |
| `/admin` | ✅ |
| `/admin/companies` | ✅ |
| `/admin/permissions` | ✅ |
| `/admin/super-admin` | ✅ |
| `/analytics` | ✅ |
| `/api-health` | ✅ |
| `/auth/2fa` | ✅ |
| `/auth/activity` | ✅ |
| `/auth/analytics` | ✅ |
| `/auth/forgot-password` | ⏳ |
| `/auth/login` | ⏳ |
| `/auth/profile` | ⏳ |
| `/auth/register` | ⏳ |
| `/auth/roles` | ⏳ |
| `/auth/security` | ⏳ |
| `/auth/users` | ⏳ |
| `/catalog/products` | ⏳ |
| `/company-overview` | ⏳ |
| `/crm` | ⏳ |
| `/crm/appointments/calendar` | ⏳ |
| `/customer-dashboard` | ⏳ |
| `/customer/orders` | ⏳ |
| `/customer/wallet` | ⏳ |
| `/dashboard` | ⏳ |
| `/dashboard-overview` | ⏳ |
| `/dashboard/admin` | ⏳ |
| `/dashboard/employee` | ⏳ |
| `/dashboard/finance` | ⏳ |
| `/dashboard/finance-head` | ⏳ |
| `/dashboard/finance-manager` | ⏳ |
| `/dashboard/finance-staff` | ⏳ |
| `/dashboard/hr` | ⏳ |
| `/dashboard/hr-head` | ⏳ |
| `/dashboard/hr-manager` | ⏳ |
| `/dashboard/hr-staff` | ⏳ |
| `/dashboard/inventory-head` | ⏳ |
| `/dashboard/manager` | ⏳ |
| `/dashboard/sales-manager` | ⏳ |
| `/dashboard/sales-staff` | ⏳ |
| `/dashboard/store-manager` | ⏳ |
| `/dashboard/store-staff` | ⏳ |
| `/dashboard/superadmin` | ⏳ |
| `/documents` | ⏳ |
| `/employee-dashboard` | ⏳ |
| `/finance` | ⏳ |
| `/finance/invoices` | ⏳ |
| `/financial` | ⏳ |
| `/forgot-password` | ⏳ |
| `/grocery/batch-expiry` | ⏳ |
| `/grocery/weighted-items` | ⏳ |
| `/hr` | ⏳ |
| `/hr-test` | ⏳ |
| `/inventory` | ⏳ |
| `/login` | ⏳ |
| `/medical` | ⏳ |
| `/medical/doctors` | ⏳ |
| `/medical/patients` | ⏳ |
| `/modules` | ⏳ |
| `/monitoring` | ⏳ |
| `/monitoring/alerts` | ⏳ |
| `/monitoring/applications` | ⏳ |
| `/monitoring/dashboard` | ⏳ |
| `/monitoring/database` | ⏳ |
| `/monitoring/infrastructure` | ⏳ |
| `/monitoring/logs` | ⏳ |
| `/monitoring/metrics` | ⏳ |
| `/monitoring/performance` | ⏳ |
| `/monitoring/reports` | ⏳ |
| `/monitoring/settings` | ⏳ |
| `/notifications` | ⏳ |
| `/notifications/analytics` | ⏳ |
| `/notifications/history` | ⏳ |
| `/notifications/history/[id]` | ⏳ |
| `/notifications/integration` | ⏳ |
| `/notifications/reports` | ⏳ |
| `/notifications/scheduling` | ⏳ |
| `/notifications/send` | ⏳ |
| `/notifications/settings` | ⏳ |
| `/notifications/templates` | ⏳ |
| `/optical` | ⏳ |
| `/optical/lens-wizard` | ⏳ |
| `/optical/lims` | ⏳ |
| `/optical/rx-capture` | ⏳ |
| `/orders` | ⏳ |
| `/payroll` | ⏳ |
| `/prescriptions` | ⏳ |
| `/procurement/purchase-orders` | ⏳ |
| `/procurement/purchase-orders/create` | ⏳ |
| `/profile` | ⏳ |
| `/qsr/combos` | ⏳ |
| `/qsr/kitchen-display` | ⏳ |
| `/qsr/table-service` | ⏳ |
| `/register` | ⏳ |
| `/reset-password` | ⏳ |
| `/sales` | ⏳ |
| `/sales/prescriptions` | ⏳ |
| `/settings` | ⏳ |
| `/smart-analytics` | ⏳ |
| `/store-dashboard` | ⏳ |
| `/storefront` | ⏳ |
| `/storefront/cart` | ⏳ |
| `/storefront/products` | ⏳ |
| `/storefront/products/[id]` | ⏳ |
| `/tenant-admin` | ⏳ |

## CRM Microservice

- **Port:** 3001
- **Base Path:** /crm
- **Total Routes:** 63
- **Routes Tested:** 10
- **Accessible:** 9/10

### All Routes (63)

| Route | Status |
|-------|--------|
| `/activities` | ❌ |
| `/analytics` | ✅ |
| `/appointments` | ✅ |
| `/appointments/all` | ✅ |
| `/appointments/analytics` | ✅ |
| `/appointments/schedule` | ✅ |
| `/appointments/today` | ✅ |
| `/automation` | ✅ |
| `/calendar` | ✅ |
| `/campaigns` | ✅ |
| `/campaigns/all` | ⏳ |
| `/campaigns/analytics` | ⏳ |
| `/campaigns/email` | ⏳ |
| `/campaigns/sms` | ⏳ |
| `/campaigns/social` | ⏳ |
| `/communication` | ⏳ |
| `/communication/analytics` | ⏳ |
| `/communication/compose` | ⏳ |
| `/communications` | ⏳ |
| `/contacts` | ⏳ |
| `/conversion` | ⏳ |
| `/customers` | ⏳ |
| `/customers/[id]` | ⏳ |
| `/customers/active` | ⏳ |
| `/customers/add` | ⏳ |
| `/customers/all` | ⏳ |
| `/customers/analytics` | ⏳ |
| `/customers/new` | ⏳ |
| `/customers/segments` | ⏳ |
| `/customers/settings` | ⏳ |
| `/customers/vip` | ⏳ |
| `/dashboard` | ⏳ |
| `/engagement` | ⏳ |
| `/family` | ⏳ |
| `/feedback` | ⏳ |
| `/leads` | ⏳ |
| `/leads/hot` | ⏳ |
| `/loyalty` | ⏳ |
| `/loyalty/analytics` | ⏳ |
| `/loyalty/members` | ⏳ |
| `/loyalty/offers` | ⏳ |
| `/loyalty/program` | ⏳ |
| `/loyalty/referral` | ⏳ |
| `/loyalty/rewards` | ⏳ |
| `/loyalty/settings` | ⏳ |
| `/meetings` | ⏳ |
| `/meetings/rooms` | ⏳ |
| `/notes` | ⏳ |
| `/opportunities` | ⏳ |
| `/pipeline` | ⏳ |
| `/reports` | ⏳ |
| `/reports/analytics` | ⏳ |
| `/reports/custom` | ⏳ |
| `/reports/export` | ⏳ |
| `/reports/forecasting` | ⏳ |
| `/reports/performance` | ⏳ |
| `/reports/scheduling` | ⏳ |
| `/reports/settings` | ⏳ |
| `/scoring` | ⏳ |
| `/segments` | ⏳ |
| `/surveys` | ⏳ |
| `/tasks` | ⏳ |
| `/wallet` | ⏳ |

## HRMS Microservice

- **Port:** 3002
- **Base Path:** /hrms
- **Total Routes:** 178
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (178)

| Route | Status |
|-------|--------|
| `/attendance` | ✅ |
| `/attendance/[id]` | ✅ |
| `/attendance/[id]/edit` | ✅ |
| `/attendance/approvals` | ✅ |
| `/attendance/bulk` | ✅ |
| `/attendance/list` | ✅ |
| `/attendance/mark` | ✅ |
| `/attendance/reports` | ✅ |
| `/attendance/settings` | ✅ |
| `/audit` | ✅ |
| `/benefits` | ⏳ |
| `/benefits/add` | ⏳ |
| `/benefits/analytics` | ⏳ |
| `/benefits/edit/[id]` | ⏳ |
| `/benefits/enroll` | ⏳ |
| `/benefits/list` | ⏳ |
| `/benefits/self-service` | ⏳ |
| `/benefits/view/[id]` | ⏳ |
| `/compliance` | ⏳ |
| `/compliance/assign` | ⏳ |
| `/compliance/audit` | ⏳ |
| `/compliance/policies` | ⏳ |
| `/compliance/policies/create` | ⏳ |
| `/compliance/reports` | ⏳ |
| `/compliance/settings` | ⏳ |
| `/compliance/tracking` | ⏳ |
| `/employees` | ⏳ |
| `/employees/[id]` | ⏳ |
| `/employees/[id]/edit` | ⏳ |
| `/employees/add` | ⏳ |
| `/employees/new` | ⏳ |
| `/employees/onboarding` | ⏳ |
| `/employees/onboarding/bulk` | ⏳ |
| `/employees/onboarding/step1` | ⏳ |
| `/employees/onboarding/step2` | ⏳ |
| `/employees/onboarding/step3` | ⏳ |
| `/employees/onboarding/step4` | ⏳ |
| `/employees/onboarding/step5` | ⏳ |
| `/fnf` | ⏳ |
| `/fnf/[id]` | ⏳ |
| `/fnf/create` | ⏳ |
| `/hr/assets` | ⏳ |
| `/hr/attendance` | ⏳ |
| `/hr/attendance/check-in` | ⏳ |
| `/hr/benefits` | ⏳ |
| `/hr/compensation` | ⏳ |
| `/hr/compliance` | ⏳ |
| `/hr/departments` | ⏳ |
| `/hr/documents` | ⏳ |
| `/hr/employee-self-service` | ⏳ |
| `/hr/employees` | ⏳ |
| `/hr/leave/approve/[id]` | ⏳ |
| `/hr/leave/approved` | ⏳ |
| `/hr/leave/bulk-approve` | ⏳ |
| `/hr/leave/calendar` | ⏳ |
| `/hr/leave/dashboard` | ⏳ |
| `/hr/leave/expiring-balance` | ⏳ |
| `/hr/leave/holidays` | ⏳ |
| `/hr/leave/notifications` | ⏳ |
| `/hr/leave/on-leave` | ⏳ |
| `/hr/leave/pending` | ⏳ |
| `/hr/leave/policies` | ⏳ |
| `/hr/leave/policies/types/[id]/edit` | ⏳ |
| `/hr/leave/rejected` | ⏳ |
| `/hr/leave/reports` | ⏳ |
| `/hr/leave/workflow` | ⏳ |
| `/hr/manager-self-service` | ⏳ |
| `/hr/onboarding` | ⏳ |
| `/hr/org-chart` | ⏳ |
| `/hr/performance` | ⏳ |
| `/hr/recruitment` | ⏳ |
| `/hr/reports` | ⏳ |
| `/hr/stores` | ⏳ |
| `/hr/succession` | ⏳ |
| `/hr/time-tracking` | ⏳ |
| `/hr/training` | ⏳ |
| `/hr/transfers` | ⏳ |
| `/incentive` | ⏳ |
| `/incentive/[id]` | ⏳ |
| `/incentive/clawback` | ⏳ |
| `/incentive/create` | ⏳ |
| `/leaves` | ⏳ |
| `/leaves/[id]` | ⏳ |
| `/leaves/applications` | ⏳ |
| `/leaves/apply` | ⏳ |
| `/leaves/balance` | ⏳ |
| `/leaves/calendar` | ⏳ |
| `/leaves/dashboard` | ⏳ |
| `/letters` | ⏳ |
| `/payroll` | ⏳ |
| `/payroll/analytics` | ⏳ |
| `/payroll/analytics/compare` | ⏳ |
| `/payroll/approvals` | ⏳ |
| `/payroll/deductions/manage` | ⏳ |
| `/payroll/employees` | ⏳ |
| `/payroll/employees/[id]/salary` | ⏳ |
| `/payroll/locked` | ⏳ |
| `/payroll/payslips` | ⏳ |
| `/payroll/payslips/[id]/preview` | ⏳ |
| `/payroll/payslips/preview` | ⏳ |
| `/payroll/payslips/print/all` | ⏳ |
| `/payroll/payslips/send` | ⏳ |
| `/payroll/payslips/send/all` | ⏳ |
| `/payroll/performance/preview` | ⏳ |
| `/payroll/process` | ⏳ |
| `/payroll/process/[id]` | ⏳ |
| `/payroll/process/preview` | ⏳ |
| `/payroll/reports` | ⏳ |
| `/payroll/review` | ⏳ |
| `/payroll/salaries` | ⏳ |
| `/payroll/salaries/add` | ⏳ |
| `/payroll/salaries/preview/adjustments` | ⏳ |
| `/payroll/salaries/preview/deductions` | ⏳ |
| `/payroll/salaries/preview/deductions/add` | ⏳ |
| `/payroll/salaries/preview/edit` | ⏳ |
| `/payroll/self-service` | ⏳ |
| `/payroll/settings` | ⏳ |
| `/performance` | ⏳ |
| `/performance/admin` | ⏳ |
| `/performance/admin/employees/[id]` | ⏳ |
| `/performance/admin/incentive-structure` | ⏳ |
| `/performance/admin/notifications` | ⏳ |
| `/performance/admin/reporting` | ⏳ |
| `/performance/admin/review-cycles` | ⏳ |
| `/performance/admin/rules` | ⏳ |
| `/performance/admin/settings` | ⏳ |
| `/performance/admin/stores/[id]` | ⏳ |
| `/performance/analytics` | ⏳ |
| `/performance/calibration` | ⏳ |
| `/performance/coaching` | ⏳ |
| `/performance/dashboard` | ⏳ |
| `/performance/development` | ⏳ |
| `/performance/employee` | ⏳ |
| `/performance/feedback` | ⏳ |
| `/performance/goals` | ⏳ |
| `/performance/hr` | ⏳ |
| `/performance/improvement` | ⏳ |
| `/performance/incentives` | ⏳ |
| `/performance/kpis` | ⏳ |
| `/performance/mentoring` | ⏳ |
| `/performance/recognition` | ⏳ |
| `/performance/reports` | ⏳ |
| `/performance/reviews` | ⏳ |
| `/performance/role-selector` | ⏳ |
| `/performance/succession` | ⏳ |
| `/performance/trends` | ⏳ |
| `/recruitment` | ⏳ |
| `/recruitment/analytics` | ⏳ |
| `/recruitment/applications` | ⏳ |
| `/recruitment/applications/[id]` | ⏳ |
| `/recruitment/candidates/search` | ⏳ |
| `/recruitment/decisions` | ⏳ |
| `/recruitment/interviews` | ⏳ |
| `/recruitment/interviews/schedule` | ⏳ |
| `/recruitment/jobs` | ⏳ |
| `/recruitment/jobs/create` | ⏳ |
| `/recruitment/offers` | ⏳ |
| `/recruitment/settings` | ⏳ |
| `/reports` | ⏳ |
| `/roster` | ⏳ |
| `/settings` | ⏳ |
| `/statutory` | ⏳ |
| `/statutory/generate/[type]` | ⏳ |
| `/stores` | ⏳ |
| `/test-api` | ⏳ |
| `/test-css` | ⏳ |
| `/test-routes` | ⏳ |
| `/training` | ⏳ |
| `/training/assign` | ⏳ |
| `/training/certifications` | ⏳ |
| `/training/create` | ⏳ |
| `/training/learner` | ⏳ |
| `/training/programs` | ⏳ |
| `/training/progress` | ⏳ |
| `/training/reports` | ⏳ |
| `/training/settings` | ⏳ |
| `/training/track` | ⏳ |
| `/transfers` | ⏳ |

## INVENTORY Microservice

- **Port:** 3003
- **Base Path:** /inventory
- **Total Routes:** 124
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (124)

| Route | Status |
|-------|--------|
| `/add-item` | ✅ |
| `/analytics` | ✅ |
| `/asset-register` | ✅ |
| `/asset-register/acknowledge` | ✅ |
| `/asset-register/documents` | ✅ |
| `/asset-register/issue-asset` | ✅ |
| `/asset-register/recovery` | ✅ |
| `/asset-register/reports` | ✅ |
| `/asset-register/return-asset` | ✅ |
| `/assets` | ✅ |
| `/assets/[id]` | ⏳ |
| `/assets/assign` | ⏳ |
| `/assets/maintenance` | ⏳ |
| `/assets/mobile` | ⏳ |
| `/assets/reports` | ⏳ |
| `/assets/search` | ⏳ |
| `/categories` | ⏳ |
| `/dashboard` | ⏳ |
| `/erp` | ⏳ |
| `/erp/aging` | ⏳ |
| `/erp/analytics` | ⏳ |
| `/erp/brands` | ⏳ |
| `/erp/categories` | ⏳ |
| `/erp/config` | ⏳ |
| `/erp/dashboard` | ⏳ |
| `/erp/inventory/stock/[id]/edit` | ⏳ |
| `/erp/logs` | ⏳ |
| `/erp/mapping` | ⏳ |
| `/erp/mobile` | ⏳ |
| `/erp/products` | ⏳ |
| `/erp/reports` | ⏳ |
| `/erp/stock` | ⏳ |
| `/erp/stock-aging` | ⏳ |
| `/erp/sync` | ⏳ |
| `/erp/transfers` | ⏳ |
| `/erp/transfers/[id]` | ⏳ |
| `/erp/transfers/create` | ⏳ |
| `/erp/variants` | ⏳ |
| `/inventory` | ⏳ |
| `/inventory-management` | ⏳ |
| `/inventory-management/add-item` | ⏳ |
| `/inventory-management/analytics` | ⏳ |
| `/inventory-management/charts` | ⏳ |
| `/inventory-management/low-stock` | ⏳ |
| `/inventory-management/mobile` | ⏳ |
| `/inventory-management/product-master` | ⏳ |
| `/inventory-management/product-variants` | ⏳ |
| `/inventory-management/reports` | ⏳ |
| `/inventory-management/search-filter` | ⏳ |
| `/inventory/add` | ⏳ |
| `/inventory/adjustments` | ⏳ |
| `/inventory/analytics` | ⏳ |
| `/inventory/assembly` | ⏳ |
| `/inventory/barcode` | ⏳ |
| `/inventory/categories` | ⏳ |
| `/inventory/compliance` | ⏳ |
| `/inventory/cycle-count` | ⏳ |
| `/inventory/disassembly` | ⏳ |
| `/inventory/edit/[id]` | ⏳ |
| `/inventory/forecasting` | ⏳ |
| `/inventory/low-stock` | ⏳ |
| `/inventory/mobile` | ⏳ |
| `/inventory/product-master` | ⏳ |
| `/inventory/purchase-orders` | ⏳ |
| `/inventory/reports` | ⏳ |
| `/inventory/search` | ⏳ |
| `/inventory/serial-numbers` | ⏳ |
| `/inventory/stock-movement` | ⏳ |
| `/inventory/supplier-performance` | ⏳ |
| `/inventory/suppliers` | ⏳ |
| `/inventory/transfers` | ⏳ |
| `/inventory/valuation` | ⏳ |
| `/inventory/variants` | ⏳ |
| `/inventory/view/[id]` | ⏳ |
| `/inventory/warehouse` | ⏳ |
| `/inventory/warehouse/[id]` | ⏳ |
| `/inventory/warehouse/[id]/edit` | ⏳ |
| `/logistics/analytics` | ⏳ |
| `/logistics/compliance` | ⏳ |
| `/logistics/costs` | ⏳ |
| `/logistics/documents` | ⏳ |
| `/logistics/drivers` | ⏳ |
| `/logistics/fleet` | ⏳ |
| `/logistics/fuel` | ⏳ |
| `/logistics/insurance` | ⏳ |
| `/logistics/inventory` | ⏳ |
| `/logistics/maintenance` | ⏳ |
| `/logistics/routes` | ⏳ |
| `/logistics/service` | ⏳ |
| `/logistics/shipping` | ⏳ |
| `/logistics/tracking` | ⏳ |
| `/logistics/warehouse` | ⏳ |
| `/low-stock` | ⏳ |
| `/mobile` | ⏳ |
| `/prescriptions` | ⏳ |
| `/product-master` | ⏳ |
| `/products` | ⏳ |
| `/purchase/analytics` | ⏳ |
| `/purchase/approvals` | ⏳ |
| `/purchase/budget` | ⏳ |
| `/purchase/catalog` | ⏳ |
| `/purchase/compliance` | ⏳ |
| `/purchase/contracts` | ⏳ |
| `/purchase/dashboard` | ⏳ |
| `/purchase/forecasting` | ⏳ |
| `/purchase/grn/create` | ⏳ |
| `/purchase/invoices/create` | ⏳ |
| `/purchase/negotiations` | ⏳ |
| `/purchase/orders` | ⏳ |
| `/purchase/orders/[id]/edit` | ⏳ |
| `/purchase/orders/create` | ⏳ |
| `/purchase/payments/create` | ⏳ |
| `/purchase/performance` | ⏳ |
| `/purchase/receipts` | ⏳ |
| `/purchase/returns` | ⏳ |
| `/purchase/suppliers` | ⏳ |
| `/purchase/vendors` | ⏳ |
| `/purchase/vendors/create` | ⏳ |
| `/reports` | ⏳ |
| `/search-filter` | ⏳ |
| `/stock` | ⏳ |
| `/suppliers` | ⏳ |
| `/variants` | ⏳ |
| `/warehouse` | ⏳ |

## FINANCIAL Microservice

- **Port:** 3004
- **Base Path:** /financial
- **Total Routes:** 132
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (132)

| Route | Status |
|-------|--------|
| `/accounts` | ✅ |
| `/billing/invoices` | ✅ |
| `/billing/payments` | ✅ |
| `/billing/receipts` | ✅ |
| `/billing/reports` | ✅ |
| `/dashboard` | ✅ |
| `/expenses` | ✅ |
| `/expenses/analytics` | ✅ |
| `/expenses/approvals` | ✅ |
| `/expenses/payments` | ✅ |
| `/expenses/reports` | ⏳ |
| `/expenses/submit` | ⏳ |
| `/expenses/tax` | ⏳ |
| `/expenses/vendors` | ⏳ |
| `/finance` | ⏳ |
| `/finance/account-heads` | ⏳ |
| `/finance/customer-vendor` | ⏳ |
| `/finance/journal-entry` | ⏳ |
| `/finance/ledger` | ⏳ |
| `/finance/product-integration` | ⏳ |
| `/finance/reports` | ⏳ |
| `/finance/settings` | ⏳ |
| `/finance/tax-tracking` | ⏳ |
| `/finance/transaction-types` | ⏳ |
| `/financial` | ⏳ |
| `/financial/account-hierarchy` | ⏳ |
| `/financial/account-validation` | ⏳ |
| `/financial/accounts` | ⏳ |
| `/financial/accounts-payable` | ⏳ |
| `/financial/accounts-receivable` | ⏳ |
| `/financial/aged-payables` | ⏳ |
| `/financial/aged-receivables` | ⏳ |
| `/financial/asset-management` | ⏳ |
| `/financial/audit` | ⏳ |
| `/financial/balance-sheet` | ⏳ |
| `/financial/bank-reconciliation` | ⏳ |
| `/financial/banking` | ⏳ |
| `/financial/budget` | ⏳ |
| `/financial/budget-creation` | ⏳ |
| `/financial/budget-dashboard` | ⏳ |
| `/financial/budget-management` | ⏳ |
| `/financial/budget-settings` | ⏳ |
| `/financial/budget-vs-actual` | ⏳ |
| `/financial/budgeting` | ⏳ |
| `/financial/budgets` | ⏳ |
| `/financial/capital-budgeting` | ⏳ |
| `/financial/cash-flow` | ⏳ |
| `/financial/chart-of-accounts` | ⏳ |
| `/financial/compliance` | ⏳ |
| `/financial/consolidation` | ⏳ |
| `/financial/cost-center` | ⏳ |
| `/financial/dashboard` | ⏳ |
| `/financial/expenses` | ⏳ |
| `/financial/expenses/approvals` | ⏳ |
| `/financial/expenses/submit` | ⏳ |
| `/financial/expenses/vendors` | ⏳ |
| `/financial/forecasting` | ⏳ |
| `/financial/income` | ⏳ |
| `/financial/invoicing` | ⏳ |
| `/financial/journal` | ⏳ |
| `/financial/journal-entries` | ⏳ |
| `/financial/journal-entries/approvals` | ⏳ |
| `/financial/journal-entries/approved` | ⏳ |
| `/financial/journal-entries/audit-trail` | ⏳ |
| `/financial/journal-entries/auto` | ⏳ |
| `/financial/journal-entries/create` | ⏳ |
| `/financial/journal-entries/drafts` | ⏳ |
| `/financial/journal-entries/mobile` | ⏳ |
| `/financial/journal-entries/pending` | ⏳ |
| `/financial/journal-entries/recurring` | ⏳ |
| `/financial/journal-entries/rejected` | ⏳ |
| `/financial/journal-entries/reports` | ⏳ |
| `/financial/ledger` | ⏳ |
| `/financial/ledger/add-entry` | ⏳ |
| `/financial/payments` | ⏳ |
| `/financial/payroll` | ⏳ |
| `/financial/petty-cash` | ⏳ |
| `/financial/pl` | ⏳ |
| `/financial/pl-statements` | ⏳ |
| `/financial/profit-loss` | ⏳ |
| `/financial/reports` | ⏳ |
| `/financial/reports/balance-sheet` | ⏳ |
| `/financial/reports/cash-flow` | ⏳ |
| `/financial/reports/income-statement` | ⏳ |
| `/financial/reports/pl` | ⏳ |
| `/financial/reports/profit-loss` | ⏳ |
| `/financial/reports/trial-balance` | ⏳ |
| `/financial/risk` | ⏳ |
| `/financial/settings` | ⏳ |
| `/financial/settings/bulk-operations` | ⏳ |
| `/financial/settings/gst-configuration` | ⏳ |
| `/financial/tax-management` | ⏳ |
| `/financial/tax-management/gst` | ⏳ |
| `/financial/tax-management/income-tax` | ⏳ |
| `/financial/tax-management/tds` | ⏳ |
| `/financial/taxes` | ⏳ |
| `/financial/tds` | ⏳ |
| `/financial/tds/challans` | ⏳ |
| `/financial/tds/entry` | ⏳ |
| `/financial/tds/entry/194c` | ⏳ |
| `/financial/tds/mobile` | ⏳ |
| `/financial/tds/reports` | ⏳ |
| `/financial/tds/returns` | ⏳ |
| `/financial/tds/vendors` | ⏳ |
| `/financial/tds/vendors/verify` | ⏳ |
| `/financial/treasury` | ⏳ |
| `/financial/treasury/[id]` | ⏳ |
| `/financial/treasury/add` | ⏳ |
| `/financial/treasury/edit/[id]` | ⏳ |
| `/financial/trial-balance` | ⏳ |
| `/financial/variance-analysis` | ⏳ |
| `/invoices` | ⏳ |
| `/management-reports` | ⏳ |
| `/management-reports/builder` | ⏳ |
| `/profit-loss` | ⏳ |
| `/profit-loss/cogs-calculation` | ⏳ |
| `/profit-loss/margin-calculations` | ⏳ |
| `/profit-loss/operating-expenses` | ⏳ |
| `/profit-loss/period-reporting` | ⏳ |
| `/profit-loss/pl-analytics` | ⏳ |
| `/profit-loss/pl-statements` | ⏳ |
| `/profit-loss/revenue-tracking` | ⏳ |
| `/reports` | ⏳ |
| `/tax-management` | ⏳ |
| `/tax-management/gst-rates` | ⏳ |
| `/tax-management/gst-rates/create` | ⏳ |
| `/tax-management/hsn-codes` | ⏳ |
| `/tax-management/integration` | ⏳ |
| `/tax-management/mobile` | ⏳ |
| `/tax-management/reports` | ⏳ |
| `/tax-management/states` | ⏳ |
| `/transactions` | ⏳ |

## SALES Microservice

- **Port:** 3005
- **Base Path:** /sales
- **Total Routes:** 84
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (84)

| Route | Status |
|-------|--------|
| `/analytics` | ✅ |
| `/customers` | ✅ |
| `/incentive/dashboard` | ✅ |
| `/orders` | ✅ |
| `/orders/[id]` | ✅ |
| `/pos` | ✅ |
| `/pos/billing` | ✅ |
| `/pos/customers` | ✅ |
| `/pos/dashboard` | ✅ |
| `/pos/gst-invoices` | ✅ |
| `/pos/invoice/[id]` | ⏳ |
| `/pos/lab-jobs` | ⏳ |
| `/pos/lab-jobs/[id]` | ⏳ |
| `/pos/offline-queue` | ⏳ |
| `/pos/payment` | ⏳ |
| `/pos/print-templates` | ⏳ |
| `/pos/products` | ⏳ |
| `/pos/receipt` | ⏳ |
| `/pos/register` | ⏳ |
| `/pos/reports` | ⏳ |
| `/pos/reports/daily` | ⏳ |
| `/pos/returns` | ⏳ |
| `/products` | ⏳ |
| `/promotions` | ⏳ |
| `/reports` | ⏳ |
| `/retail/analytics` | ⏳ |
| `/retail/catalog` | ⏳ |
| `/retail/ecommerce` | ⏳ |
| `/retail/gift-cards` | ⏳ |
| `/retail/inventory` | ⏳ |
| `/retail/layout` | ⏳ |
| `/retail/loyalty` | ⏳ |
| `/retail/multi-channel` | ⏳ |
| `/retail/pos` | ⏳ |
| `/retail/promotions` | ⏳ |
| `/retail/returns` | ⏳ |
| `/retail/seasonal` | ⏳ |
| `/retail/service` | ⏳ |
| `/retail/stores` | ⏳ |
| `/retail/vendors` | ⏳ |
| `/returns` | ⏳ |
| `/sales` | ⏳ |
| `/sales/analytics` | ⏳ |
| `/sales/approvals` | ⏳ |
| `/sales/commissions` | ⏳ |
| `/sales/competitors` | ⏳ |
| `/sales/contracts` | ⏳ |
| `/sales/contracts/[id]` | ⏳ |
| `/sales/contracts/[id]/edit` | ⏳ |
| `/sales/contracts/create` | ⏳ |
| `/sales/customers` | ⏳ |
| `/sales/customers/[id]` | ⏳ |
| `/sales/customers/new` | ⏳ |
| `/sales/dashboard` | ⏳ |
| `/sales/discounts` | ⏳ |
| `/sales/forecasting` | ⏳ |
| `/sales/fulfillment` | ⏳ |
| `/sales/invoices` | ⏳ |
| `/sales/leads` | ⏳ |
| `/sales/leads/create` | ⏳ |
| `/sales/mobile` | ⏳ |
| `/sales/opportunities` | ⏳ |
| `/sales/orders` | ⏳ |
| `/sales/orders/[id]` | ⏳ |
| `/sales/orders/create` | ⏳ |
| `/sales/payments` | ⏳ |
| `/sales/products` | ⏳ |
| `/sales/promotions` | ⏳ |
| `/sales/purchase-orders` | ⏳ |
| `/sales/quotes` | ⏳ |
| `/sales/quotes/[id]` | ⏳ |
| `/sales/quotes/[id]/edit` | ⏳ |
| `/sales/quotes/create` | ⏳ |
| `/sales/reports` | ⏳ |
| `/sales/returns` | ⏳ |
| `/sales/team` | ⏳ |
| `/sales/team/[id]` | ⏳ |
| `/sales/team/[id]/edit` | ⏳ |
| `/sales/team/create` | ⏳ |
| `/sales/territories` | ⏳ |
| `/sales/territories/[id]` | ⏳ |
| `/sales/territories/[id]/edit` | ⏳ |
| `/sales/territories/create` | ⏳ |
| `/storefront` | ⏳ |

## ADMIN Microservice

- **Port:** 3006
- **Base Path:** /admin
- **Total Routes:** 84
- **Routes Tested:** 10
- **Accessible:** 10/10

### All Routes (84)

| Route | Status |
|-------|--------|
| `/activity-log` | ✅ |
| `/analytics` | ✅ |
| `/audit` | ✅ |
| `/domain-mapping` | ✅ |
| `/employees` | ✅ |
| `/employees/[id]` | ✅ |
| `/employees/[id]/edit` | ✅ |
| `/employees/new` | ✅ |
| `/integration/analytics` | ✅ |
| `/integration/apis` | ✅ |
| `/integration/custom` | ⏳ |
| `/integration/deployment` | ⏳ |
| `/integration/docs` | ⏳ |
| `/integration/errors` | ⏳ |
| `/integration/monitoring` | ⏳ |
| `/integration/performance` | ⏳ |
| `/integration/security` | ⏳ |
| `/integration/sync` | ⏳ |
| `/integration/testing` | ⏳ |
| `/integration/third-party` | ⏳ |
| `/integration/troubleshooting` | ⏳ |
| `/integration/versions` | ⏳ |
| `/integration/webhooks` | ⏳ |
| `/login-analytics` | ⏳ |
| `/organizations` | ⏳ |
| `/reports` | ⏳ |
| `/reports/[id]` | ⏳ |
| `/roles` | ⏳ |
| `/security` | ⏳ |
| `/security/access` | ⏳ |
| `/security/audit` | ⏳ |
| `/security/compliance` | ⏳ |
| `/security/dashboard` | ⏳ |
| `/security/data-protection` | ⏳ |
| `/security/encryption` | ⏳ |
| `/security/incidents` | ⏳ |
| `/security/monitoring` | ⏳ |
| `/security/penetration` | ⏳ |
| `/security/policies` | ⏳ |
| `/security/reporting` | ⏳ |
| `/security/risk` | ⏳ |
| `/security/threats` | ⏳ |
| `/security/training` | ⏳ |
| `/security/vulnerabilities` | ⏳ |
| `/settings` | ⏳ |
| `/super-admin` | ⏳ |
| `/system/audit` | ⏳ |
| `/system/backup` | ⏳ |
| `/system/backup-schedule` | ⏳ |
| `/system/configuration` | ⏳ |
| `/system/health-check` | ⏳ |
| `/system/integrations` | ⏳ |
| `/system/licensing` | ⏳ |
| `/system/logs` | ⏳ |
| `/system/maintenance` | ⏳ |
| `/system/monitoring` | ⏳ |
| `/system/patches` | ⏳ |
| `/system/performance` | ⏳ |
| `/system/restore-points` | ⏳ |
| `/system/security` | ⏳ |
| `/system/updates` | ⏳ |
| `/tenant-branding` | ⏳ |
| `/tenant/analytics` | ⏳ |
| `/tenant/backup` | ⏳ |
| `/tenant/billing` | ⏳ |
| `/tenant/branding` | ⏳ |
| `/tenant/compliance` | ⏳ |
| `/tenant/dashboard` | ⏳ |
| `/tenant/isolation` | ⏳ |
| `/tenant/limits` | ⏳ |
| `/tenant/migration` | ⏳ |
| `/tenant/onboarding` | ⏳ |
| `/tenant/restore` | ⏳ |
| `/tenant/scaling` | ⏳ |
| `/tenant/security` | ⏳ |
| `/tenant/settings` | ⏳ |
| `/tenant/usage` | ⏳ |
| `/tenants` | ⏳ |
| `/tenants/[id]` | ⏳ |
| `/tenants/[id]/branding` | ⏳ |
| `/tenants/new` | ⏳ |
| `/theme-customizer` | ⏳ |
| `/theme-manager` | ⏳ |
| `/users` | ⏳ |

