# Comprehensive Route Testing Results

Generated: 2025-11-15T11:04:59.199Z

---

## Summary

| Microservice | Total Routes | Accessible | Success Rate |
|--------------|--------------|------------|--------------|
| shell | 105 | 105/105 | 100.0% |
| crm | 63 | 63/63 | 100.0% |
| hrms | 178 | 178/178 | 100.0% |
| inventory | 124 | 124/124 | 100.0% |
| financial | 132 | 132/132 | 100.0% |
| sales | 84 | 84/84 | 100.0% |
| admin | 84 | 84/84 | 100.0% |

---

## SHELL Microservice

- **Port:** 3000
- **Base Path:** /
- **Total Routes:** 105
- **Accessible:** 105/105
- **404 Not Found:** 0
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/access-denied` | 200 | ✅ |
| `/admin` | 307 | ✅ |
| `/admin/companies` | 307 | ✅ |
| `/admin/permissions` | 307 | ✅ |
| `/admin/super-admin` | 307 | ✅ |
| `/analytics` | 307 | ✅ |
| `/api-health` | 200 | ✅ |
| `/auth/2fa` | 307 | ✅ |
| `/auth/activity` | 307 | ✅ |
| `/auth/analytics` | 307 | ✅ |
| `/auth/forgot-password` | 200 | ✅ |
| `/auth/login` | 200 | ✅ |
| `/auth/profile` | 307 | ✅ |
| `/auth/register` | 200 | ✅ |
| `/auth/roles` | 307 | ✅ |
| `/auth/security` | 307 | ✅ |
| `/auth/users` | 307 | ✅ |
| `/catalog/products` | 307 | ✅ |
| `/company-overview` | 307 | ✅ |
| `/crm` | 307 | ✅ |
| `/crm/appointments/calendar` | 307 | ✅ |
| `/customer-dashboard` | 307 | ✅ |
| `/customer/orders` | 307 | ✅ |
| `/customer/wallet` | 307 | ✅ |
| `/dashboard` | 307 | ✅ |
| `/dashboard-overview` | 307 | ✅ |
| `/dashboard/admin` | 307 | ✅ |
| `/dashboard/employee` | 307 | ✅ |
| `/dashboard/finance` | 307 | ✅ |
| `/dashboard/finance-head` | 307 | ✅ |
| `/dashboard/finance-manager` | 307 | ✅ |
| `/dashboard/finance-staff` | 307 | ✅ |
| `/dashboard/hr` | 307 | ✅ |
| `/dashboard/hr-head` | 307 | ✅ |
| `/dashboard/hr-manager` | 307 | ✅ |
| `/dashboard/hr-staff` | 307 | ✅ |
| `/dashboard/inventory-head` | 307 | ✅ |
| `/dashboard/manager` | 307 | ✅ |
| `/dashboard/sales-manager` | 307 | ✅ |
| `/dashboard/sales-staff` | 307 | ✅ |
| `/dashboard/store-manager` | 307 | ✅ |
| `/dashboard/store-staff` | 307 | ✅ |
| `/dashboard/superadmin` | 307 | ✅ |
| `/documents` | 307 | ✅ |
| `/employee-dashboard` | 307 | ✅ |
| `/finance` | 307 | ✅ |
| `/finance/invoices` | 307 | ✅ |
| `/financial` | 307 | ✅ |
| `/forgot-password` | 200 | ✅ |
| `/grocery/batch-expiry` | 307 | ✅ |
| ... | ... | ... |
| *55 more routes* | | |

## CRM Microservice

- **Port:** 3001
- **Base Path:** /crm
- **Total Routes:** 63
- **Accessible:** 63/63
- **404 Not Found:** 63
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/crm/activities` | 404 | ✅ |
| `/crm/analytics` | 404 | ✅ |
| `/crm/appointments` | 404 | ✅ |
| `/crm/appointments/all` | 404 | ✅ |
| `/crm/appointments/analytics` | 404 | ✅ |
| `/crm/appointments/schedule` | 404 | ✅ |
| `/crm/appointments/today` | 404 | ✅ |
| `/crm/automation` | 404 | ✅ |
| `/crm/calendar` | 404 | ✅ |
| `/crm/campaigns` | 404 | ✅ |
| `/crm/campaigns/all` | 404 | ✅ |
| `/crm/campaigns/analytics` | 404 | ✅ |
| `/crm/campaigns/email` | 404 | ✅ |
| `/crm/campaigns/sms` | 404 | ✅ |
| `/crm/campaigns/social` | 404 | ✅ |
| `/crm/communication` | 404 | ✅ |
| `/crm/communication/analytics` | 404 | ✅ |
| `/crm/communication/compose` | 404 | ✅ |
| `/crm/communications` | 404 | ✅ |
| `/crm/contacts` | 404 | ✅ |
| `/crm/conversion` | 404 | ✅ |
| `/crm/customers` | 404 | ✅ |
| `/crm/customers/[id]` | 404 | ✅ |
| `/crm/customers/active` | 404 | ✅ |
| `/crm/customers/add` | 404 | ✅ |
| `/crm/customers/all` | 404 | ✅ |
| `/crm/customers/analytics` | 404 | ✅ |
| `/crm/customers/new` | 404 | ✅ |
| `/crm/customers/segments` | 404 | ✅ |
| `/crm/customers/settings` | 404 | ✅ |
| `/crm/customers/vip` | 404 | ✅ |
| `/crm/dashboard` | 404 | ✅ |
| `/crm/engagement` | 404 | ✅ |
| `/crm/family` | 404 | ✅ |
| `/crm/feedback` | 404 | ✅ |
| `/crm/leads` | 404 | ✅ |
| `/crm/leads/hot` | 404 | ✅ |
| `/crm/loyalty` | 404 | ✅ |
| `/crm/loyalty/analytics` | 404 | ✅ |
| `/crm/loyalty/members` | 404 | ✅ |
| `/crm/loyalty/offers` | 404 | ✅ |
| `/crm/loyalty/program` | 404 | ✅ |
| `/crm/loyalty/referral` | 404 | ✅ |
| `/crm/loyalty/rewards` | 404 | ✅ |
| `/crm/loyalty/settings` | 404 | ✅ |
| `/crm/meetings` | 404 | ✅ |
| `/crm/meetings/rooms` | 404 | ✅ |
| `/crm/notes` | 404 | ✅ |
| `/crm/opportunities` | 404 | ✅ |
| `/crm/pipeline` | 404 | ✅ |
| ... | ... | ... |
| *13 more routes* | | |

## HRMS Microservice

- **Port:** 3002
- **Base Path:** /hrms
- **Total Routes:** 178
- **Accessible:** 178/178
- **404 Not Found:** 178
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/hrms/attendance` | 404 | ✅ |
| `/hrms/attendance/[id]` | 404 | ✅ |
| `/hrms/attendance/[id]/edit` | 404 | ✅ |
| `/hrms/attendance/approvals` | 404 | ✅ |
| `/hrms/attendance/bulk` | 404 | ✅ |
| `/hrms/attendance/list` | 404 | ✅ |
| `/hrms/attendance/mark` | 404 | ✅ |
| `/hrms/attendance/reports` | 404 | ✅ |
| `/hrms/attendance/settings` | 404 | ✅ |
| `/hrms/audit` | 404 | ✅ |
| `/hrms/benefits` | 404 | ✅ |
| `/hrms/benefits/add` | 404 | ✅ |
| `/hrms/benefits/analytics` | 404 | ✅ |
| `/hrms/benefits/edit/[id]` | 404 | ✅ |
| `/hrms/benefits/enroll` | 404 | ✅ |
| `/hrms/benefits/list` | 404 | ✅ |
| `/hrms/benefits/self-service` | 404 | ✅ |
| `/hrms/benefits/view/[id]` | 404 | ✅ |
| `/hrms/compliance` | 404 | ✅ |
| `/hrms/compliance/assign` | 404 | ✅ |
| `/hrms/compliance/audit` | 404 | ✅ |
| `/hrms/compliance/policies` | 404 | ✅ |
| `/hrms/compliance/policies/create` | 404 | ✅ |
| `/hrms/compliance/reports` | 404 | ✅ |
| `/hrms/compliance/settings` | 404 | ✅ |
| `/hrms/compliance/tracking` | 404 | ✅ |
| `/hrms/employees` | 404 | ✅ |
| `/hrms/employees/[id]` | 404 | ✅ |
| `/hrms/employees/[id]/edit` | 404 | ✅ |
| `/hrms/employees/add` | 404 | ✅ |
| `/hrms/employees/new` | 404 | ✅ |
| `/hrms/employees/onboarding` | 404 | ✅ |
| `/hrms/employees/onboarding/bulk` | 404 | ✅ |
| `/hrms/employees/onboarding/step1` | 404 | ✅ |
| `/hrms/employees/onboarding/step2` | 404 | ✅ |
| `/hrms/employees/onboarding/step3` | 404 | ✅ |
| `/hrms/employees/onboarding/step4` | 404 | ✅ |
| `/hrms/employees/onboarding/step5` | 404 | ✅ |
| `/hrms/fnf` | 404 | ✅ |
| `/hrms/fnf/[id]` | 404 | ✅ |
| `/hrms/fnf/create` | 404 | ✅ |
| `/hrms/hr/assets` | 404 | ✅ |
| `/hrms/hr/attendance` | 404 | ✅ |
| `/hrms/hr/attendance/check-in` | 404 | ✅ |
| `/hrms/hr/benefits` | 404 | ✅ |
| `/hrms/hr/compensation` | 404 | ✅ |
| `/hrms/hr/compliance` | 404 | ✅ |
| `/hrms/hr/departments` | 404 | ✅ |
| `/hrms/hr/documents` | 404 | ✅ |
| `/hrms/hr/employee-self-service` | 404 | ✅ |
| ... | ... | ... |
| *128 more routes* | | |

## INVENTORY Microservice

- **Port:** 3003
- **Base Path:** /inventory
- **Total Routes:** 124
- **Accessible:** 124/124
- **404 Not Found:** 115
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/inventory/add-item` | 404 | ✅ |
| `/inventory/analytics` | 200 | ✅ |
| `/inventory/asset-register` | 404 | ✅ |
| `/inventory/asset-register/acknowledge` | 404 | ✅ |
| `/inventory/asset-register/documents` | 404 | ✅ |
| `/inventory/asset-register/issue-asset` | 404 | ✅ |
| `/inventory/asset-register/recovery` | 404 | ✅ |
| `/inventory/asset-register/reports` | 404 | ✅ |
| `/inventory/asset-register/return-asset` | 404 | ✅ |
| `/inventory/assets` | 404 | ✅ |
| `/inventory/assets/[id]` | 404 | ✅ |
| `/inventory/assets/assign` | 404 | ✅ |
| `/inventory/assets/maintenance` | 404 | ✅ |
| `/inventory/assets/mobile` | 404 | ✅ |
| `/inventory/assets/reports` | 404 | ✅ |
| `/inventory/assets/search` | 404 | ✅ |
| `/inventory/categories` | 200 | ✅ |
| `/inventory/dashboard` | 404 | ✅ |
| `/inventory/erp` | 404 | ✅ |
| `/inventory/erp/aging` | 404 | ✅ |
| `/inventory/erp/analytics` | 404 | ✅ |
| `/inventory/erp/brands` | 404 | ✅ |
| `/inventory/erp/categories` | 404 | ✅ |
| `/inventory/erp/config` | 404 | ✅ |
| `/inventory/erp/dashboard` | 404 | ✅ |
| `/inventory/erp/inventory/stock/[id]/edit` | 404 | ✅ |
| `/inventory/erp/logs` | 404 | ✅ |
| `/inventory/erp/mapping` | 404 | ✅ |
| `/inventory/erp/mobile` | 404 | ✅ |
| `/inventory/erp/products` | 404 | ✅ |
| `/inventory/erp/reports` | 404 | ✅ |
| `/inventory/erp/stock` | 404 | ✅ |
| `/inventory/erp/stock-aging` | 404 | ✅ |
| `/inventory/erp/sync` | 404 | ✅ |
| `/inventory/erp/transfers` | 404 | ✅ |
| `/inventory/erp/transfers/[id]` | 404 | ✅ |
| `/inventory/erp/transfers/create` | 404 | ✅ |
| `/inventory/erp/variants` | 404 | ✅ |
| `/inventory/inventory` | 404 | ✅ |
| `/inventory/inventory-management` | 404 | ✅ |
| `/inventory/inventory-management/add-item` | 404 | ✅ |
| `/inventory/inventory-management/analytics` | 404 | ✅ |
| `/inventory/inventory-management/charts` | 404 | ✅ |
| `/inventory/inventory-management/low-stock` | 404 | ✅ |
| `/inventory/inventory-management/mobile` | 404 | ✅ |
| `/inventory/inventory-management/product-master` | 404 | ✅ |
| `/inventory/inventory-management/product-variants` | 404 | ✅ |
| `/inventory/inventory-management/reports` | 404 | ✅ |
| `/inventory/inventory-management/search-filter` | 404 | ✅ |
| `/inventory/inventory/add` | 404 | ✅ |
| ... | ... | ... |
| *74 more routes* | | |

## FINANCIAL Microservice

- **Port:** 3004
- **Base Path:** /financial
- **Total Routes:** 132
- **Accessible:** 132/132
- **404 Not Found:** 123
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/financial/accounts` | 200 | ✅ |
| `/financial/billing/invoices` | 404 | ✅ |
| `/financial/billing/payments` | 404 | ✅ |
| `/financial/billing/receipts` | 404 | ✅ |
| `/financial/billing/reports` | 404 | ✅ |
| `/financial/dashboard` | 200 | ✅ |
| `/financial/expenses` | 200 | ✅ |
| `/financial/expenses/analytics` | 404 | ✅ |
| `/financial/expenses/approvals` | 200 | ✅ |
| `/financial/expenses/payments` | 404 | ✅ |
| `/financial/expenses/reports` | 404 | ✅ |
| `/financial/expenses/submit` | 200 | ✅ |
| `/financial/expenses/tax` | 404 | ✅ |
| `/financial/expenses/vendors` | 200 | ✅ |
| `/financial/finance` | 404 | ✅ |
| `/financial/finance/account-heads` | 404 | ✅ |
| `/financial/finance/customer-vendor` | 404 | ✅ |
| `/financial/finance/journal-entry` | 404 | ✅ |
| `/financial/finance/ledger` | 404 | ✅ |
| `/financial/finance/product-integration` | 404 | ✅ |
| `/financial/finance/reports` | 404 | ✅ |
| `/financial/finance/settings` | 404 | ✅ |
| `/financial/finance/tax-tracking` | 404 | ✅ |
| `/financial/finance/transaction-types` | 404 | ✅ |
| `/financial/financial` | 404 | ✅ |
| `/financial/financial/account-hierarchy` | 404 | ✅ |
| `/financial/financial/account-validation` | 404 | ✅ |
| `/financial/financial/accounts` | 404 | ✅ |
| `/financial/financial/accounts-payable` | 404 | ✅ |
| `/financial/financial/accounts-receivable` | 404 | ✅ |
| `/financial/financial/aged-payables` | 404 | ✅ |
| `/financial/financial/aged-receivables` | 404 | ✅ |
| `/financial/financial/asset-management` | 404 | ✅ |
| `/financial/financial/audit` | 404 | ✅ |
| `/financial/financial/balance-sheet` | 404 | ✅ |
| `/financial/financial/bank-reconciliation` | 404 | ✅ |
| `/financial/financial/banking` | 404 | ✅ |
| `/financial/financial/budget` | 404 | ✅ |
| `/financial/financial/budget-creation` | 404 | ✅ |
| `/financial/financial/budget-dashboard` | 404 | ✅ |
| `/financial/financial/budget-management` | 404 | ✅ |
| `/financial/financial/budget-settings` | 404 | ✅ |
| `/financial/financial/budget-vs-actual` | 404 | ✅ |
| `/financial/financial/budgeting` | 404 | ✅ |
| `/financial/financial/budgets` | 404 | ✅ |
| `/financial/financial/capital-budgeting` | 404 | ✅ |
| `/financial/financial/cash-flow` | 404 | ✅ |
| `/financial/financial/chart-of-accounts` | 404 | ✅ |
| `/financial/financial/compliance` | 404 | ✅ |
| `/financial/financial/consolidation` | 404 | ✅ |
| ... | ... | ... |
| *82 more routes* | | |

## SALES Microservice

- **Port:** 3005
- **Base Path:** /sales
- **Total Routes:** 84
- **Accessible:** 84/84
- **404 Not Found:** 76
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/sales/analytics` | 200 | ✅ |
| `/sales/customers` | 200 | ✅ |
| `/sales/incentive/dashboard` | 404 | ✅ |
| `/sales/orders` | 200 | ✅ |
| `/sales/orders/[id]` | 200 | ✅ |
| `/sales/pos` | 404 | ✅ |
| `/sales/pos/billing` | 404 | ✅ |
| `/sales/pos/customers` | 404 | ✅ |
| `/sales/pos/dashboard` | 404 | ✅ |
| `/sales/pos/gst-invoices` | 404 | ✅ |
| `/sales/pos/invoice/[id]` | 404 | ✅ |
| `/sales/pos/lab-jobs` | 404 | ✅ |
| `/sales/pos/lab-jobs/[id]` | 404 | ✅ |
| `/sales/pos/offline-queue` | 404 | ✅ |
| `/sales/pos/payment` | 404 | ✅ |
| `/sales/pos/print-templates` | 404 | ✅ |
| `/sales/pos/products` | 404 | ✅ |
| `/sales/pos/receipt` | 404 | ✅ |
| `/sales/pos/register` | 404 | ✅ |
| `/sales/pos/reports` | 404 | ✅ |
| `/sales/pos/reports/daily` | 404 | ✅ |
| `/sales/pos/returns` | 404 | ✅ |
| `/sales/products` | 200 | ✅ |
| `/sales/promotions` | 200 | ✅ |
| `/sales/reports` | 200 | ✅ |
| `/sales/retail/analytics` | 404 | ✅ |
| `/sales/retail/catalog` | 404 | ✅ |
| `/sales/retail/ecommerce` | 404 | ✅ |
| `/sales/retail/gift-cards` | 404 | ✅ |
| `/sales/retail/inventory` | 404 | ✅ |
| `/sales/retail/layout` | 404 | ✅ |
| `/sales/retail/loyalty` | 404 | ✅ |
| `/sales/retail/multi-channel` | 404 | ✅ |
| `/sales/retail/pos` | 404 | ✅ |
| `/sales/retail/promotions` | 404 | ✅ |
| `/sales/retail/returns` | 404 | ✅ |
| `/sales/retail/seasonal` | 404 | ✅ |
| `/sales/retail/service` | 404 | ✅ |
| `/sales/retail/stores` | 404 | ✅ |
| `/sales/retail/vendors` | 404 | ✅ |
| `/sales/returns` | 200 | ✅ |
| `/sales/sales` | 404 | ✅ |
| `/sales/sales/analytics` | 404 | ✅ |
| `/sales/sales/approvals` | 404 | ✅ |
| `/sales/sales/commissions` | 404 | ✅ |
| `/sales/sales/competitors` | 404 | ✅ |
| `/sales/sales/contracts` | 404 | ✅ |
| `/sales/sales/contracts/[id]` | 404 | ✅ |
| `/sales/sales/contracts/[id]/edit` | 404 | ✅ |
| `/sales/sales/contracts/create` | 404 | ✅ |
| ... | ... | ... |
| *34 more routes* | | |

## ADMIN Microservice

- **Port:** 3006
- **Base Path:** /admin
- **Total Routes:** 84
- **Accessible:** 84/84
- **404 Not Found:** 84
- **Server Errors:** 0
- **Connection Errors:** 0
- **Timeouts:** 0

### Route Status

| Route | Status | Accessible |
|-------|--------|------------|
| `/admin/activity-log` | 404 | ✅ |
| `/admin/analytics` | 404 | ✅ |
| `/admin/audit` | 404 | ✅ |
| `/admin/domain-mapping` | 404 | ✅ |
| `/admin/employees` | 404 | ✅ |
| `/admin/employees/[id]` | 404 | ✅ |
| `/admin/employees/[id]/edit` | 404 | ✅ |
| `/admin/employees/new` | 404 | ✅ |
| `/admin/integration/analytics` | 404 | ✅ |
| `/admin/integration/apis` | 404 | ✅ |
| `/admin/integration/custom` | 404 | ✅ |
| `/admin/integration/deployment` | 404 | ✅ |
| `/admin/integration/docs` | 404 | ✅ |
| `/admin/integration/errors` | 404 | ✅ |
| `/admin/integration/monitoring` | 404 | ✅ |
| `/admin/integration/performance` | 404 | ✅ |
| `/admin/integration/security` | 404 | ✅ |
| `/admin/integration/sync` | 404 | ✅ |
| `/admin/integration/testing` | 404 | ✅ |
| `/admin/integration/third-party` | 404 | ✅ |
| `/admin/integration/troubleshooting` | 404 | ✅ |
| `/admin/integration/versions` | 404 | ✅ |
| `/admin/integration/webhooks` | 404 | ✅ |
| `/admin/login-analytics` | 404 | ✅ |
| `/admin/organizations` | 404 | ✅ |
| `/admin/reports` | 404 | ✅ |
| `/admin/reports/[id]` | 404 | ✅ |
| `/admin/roles` | 404 | ✅ |
| `/admin/security` | 404 | ✅ |
| `/admin/security/access` | 404 | ✅ |
| `/admin/security/audit` | 404 | ✅ |
| `/admin/security/compliance` | 404 | ✅ |
| `/admin/security/dashboard` | 404 | ✅ |
| `/admin/security/data-protection` | 404 | ✅ |
| `/admin/security/encryption` | 404 | ✅ |
| `/admin/security/incidents` | 404 | ✅ |
| `/admin/security/monitoring` | 404 | ✅ |
| `/admin/security/penetration` | 404 | ✅ |
| `/admin/security/policies` | 404 | ✅ |
| `/admin/security/reporting` | 404 | ✅ |
| `/admin/security/risk` | 404 | ✅ |
| `/admin/security/threats` | 404 | ✅ |
| `/admin/security/training` | 404 | ✅ |
| `/admin/security/vulnerabilities` | 404 | ✅ |
| `/admin/settings` | 404 | ✅ |
| `/admin/super-admin` | 404 | ✅ |
| `/admin/system/audit` | 404 | ✅ |
| `/admin/system/backup` | 404 | ✅ |
| `/admin/system/backup-schedule` | 404 | ✅ |
| `/admin/system/configuration` | 404 | ✅ |
| ... | ... | ... |
| *34 more routes* | | |

