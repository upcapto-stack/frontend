// Role-based route lists (navigation fallback when JWT has no `route:*` permission codes).
// When backend includes `route:/path` (or `*`), @etelios/shared gates routes via effective permissions first.

import { canAccessRouteWithUserPermissions } from '@etelios/shared'

const roleRoutes: Record<string, string[]> = {
  'super-admin': [
    '/admin/super-admin',
    '/admin',
    '/admin/companies',
    '/admin/permissions',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/finance',
    '/tenant-admin',
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'admin': [
    '/tenant-admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/finance',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'tenant-admin': [
    '/tenant-admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/finance',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    // HRMS Routes - All HR microservice routes
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/hr/dashboard',
    '/hr/org-chart',
    '/hr/time-tracking',
    '/hr/payroll',
    '/hr/recruitment',
    '/hr/training',
    '/hr/benefits',
    '/hr/onboarding',
    '/hr/attendance',
    '/hr/performance',
    '/hr/compliance',
    '/hr/reports',
    '/hr/stores',
    '/hr/transfers',
    '/hr/succession',
    '/hr/documents',
    '/hr/manager-self-service',
    '/hr/employee-self-service',
    '/employees',
    '/employees/onboarding',
    '/attendance',
    '/attendance/list',
    '/attendance/reports',
    '/attendance/settings',
    '/leaves',
    '/leaves/dashboard',
    '/leaves/calendar',
    '/leaves/applications',
    '/payroll',
    '/payroll/salaries',
    '/payroll/payslips',
    '/payroll/process',
    '/payroll/reports',
    '/payroll/employees',
    '/payroll/analytics',
    '/payroll/approvals',
    '/payroll/settings',
    '/performance',
    '/performance/admin',
    '/performance/hr',
    '/performance/reviews',
    '/performance/goals',
    '/recruitment',
    '/recruitment/jobs',
    '/recruitment/applications',
    '/recruitment/interviews',
    '/training',
    '/training/programs',
    '/training/progress',
    '/training/reports',
    '/benefits',
    '/benefits/list',
    '/compliance',
    '/compliance/policies',
    '/compliance/reports',
    '/stores',
    '/transfers',
    '/roster',
    '/fnf',
    '/incentive',
    '/statutory',
    '/letters',
    '/audit',
    '/reports',
    '/settings',
    // Financial Routes
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    // Inventory Routes
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    // Sales Routes
    '/sales',
    '/sales/dashboard',
    // CRM Routes
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    // Medical & Optical
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    // Other Modules
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/documents'
  ],
  'hr': [
    '/dashboard/hr',
    '/dashboard',
    '/hr',
    '/notifications',
    '/documents',
    '/profile'
  ],
  'manager': [
    '/dashboard/manager',
    '/dashboard',
    '/sales',
    '/inventory',
    '/notifications',
    '/profile',
    // Same as employee so sidebar shows full menu (Attendance, Leaves, JTS, Payroll, Training, Documents)
    '/employee',
    '/employee/dashboard',
    '/employee-dashboard',
    '/employee/attendance',
    '/employee/leave',
    '/employee/profile',
    '/attendance',
    '/leaves',
    '/training',
    '/performance',
    '/performance/me',
    '/performance/employee',
    '/payroll',
    '/expenses',
    '/documents',
    '/settings',
    '/tasks',
    '/tasks/board',
    '/tasks/reviews',
    '/tasks/analytics',
    '/sla',
    '/sla/alerts',
    '/sla/config'
  ],
  'employee': [
    '/employee',
    '/employee/dashboard',
    '/employee-dashboard',
    '/employee/attendance',
    '/employee/leave',
    '/employee/profile',
    '/dashboard',
    '/profile',
    '/notifications',
    '/attendance',
    '/leaves',
    '/training',
    '/performance',
    '/performance/me',
    '/performance/employee',
    '/payroll',
    '/expenses',
    '/documents',
    '/settings',
    // JTS - Jobs, Tasks & Status routes
    '/tasks',
    '/tasks/board',
    '/tasks/reviews',
    '/tasks/analytics',
    '/sla',
    '/sla/alerts',
    '/sla/config'
  ]
}

/**
 * Effective permissions + optional role fallback (see canAccessRouteWithUserPermissions).
 */
export function canAccessRouteForUser(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string
): boolean {
  return canAccessRouteWithUserPermissions(user, path, canAccessRoute)
}

/**
 * Role-only route check (legacy menu map).
 */
export function canAccessRoute(role: string | null | undefined, path: string): boolean {
  if (!role) return false
  
  // Normalize role name (handle variations)
  const normalizedRole = role.toLowerCase()
    .replace('_', '-')
    .replace('superadmin', 'super-admin')
    .replace('tenantadmin', 'tenant-admin')
  
  const allowedRoutes = roleRoutes[normalizedRole] || []
  
  if (allowedRoutes.length === 0) {
    return false
  }
  
  // Extract path from URL if it's a full URL
  let routePath = path
  if (path.startsWith('http://') || path.startsWith('https://')) {
    try {
      const url = new URL(path)
      routePath = url.pathname
    } catch {
      // If URL parsing fails, use original path
      routePath = path
    }
  }

  // Normalize query/hash and module base-path prefixes for ALB/custom-domain routes.
  // Example: /hrms/attendance -> /attendance (so role map stays environment-agnostic).
  try {
    routePath = routePath.split('?')[0].split('#')[0]
    const modulePrefixes = ['/hrms', '/crm', '/sales', '/inventory', '/financial']
    for (const prefix of modulePrefixes) {
      if (routePath === prefix) {
        routePath = '/'
        break
      }
      if (routePath.startsWith(prefix + '/')) {
        routePath = routePath.slice(prefix.length) || '/'
        break
      }
    }
  } catch {
    // keep original routePath on normalization failure
  }
  
  // Check if path matches any allowed route
  const hasAccess = allowedRoutes.some(route => {
    // Exact match
    if (routePath === route) return true
    // Path starts with route (for nested routes)
    if (routePath.startsWith(route + '/')) return true
    // Special case: /employee-dashboard should match
    if (route === '/employee-dashboard' && routePath === '/employee-dashboard') return true
    return false
  })
  
  return hasAccess
}

/**
 * Filter menu items using effective permissions (and role fallback for navigation).
 */
export function filterMenuItems<T extends { path?: string; items?: T[] }>(
  items: T[],
  user: { role?: string | null; permissions?: unknown } | null | undefined
): T[] {
  if (!user) return []

  return items.filter((item) => {
    if (item.items && item.items.length > 0) {
      const filteredSubItems = filterMenuItems(item.items, user)
      if (filteredSubItems.length > 0) {
        item.items = filteredSubItems
        return true
      }
      if (item.path) {
        return canAccessRouteForUser(user, item.path)
      }
      return false
    }

    if (item.path) {
      return canAccessRouteForUser(user, item.path)
    }

    return true
  })
}

