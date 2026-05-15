export const shellQueryKeys = {
  authMe: () => ['shell', 'auth', 'me'] as const,

  /** `userKey` should change when identity changes so mocks refetch with correct labels. */
  storeDashboard: (mode: 'manager' | 'staff', userKey: string) =>
    ['shell', 'store-dashboard', mode, userKey] as const,

  documentsList: () => ['shell', 'documents', 'list'] as const,

  adminCompaniesList: () => ['shell', 'admin', 'companies', 'list'] as const,

  permissionCatalog: () => ['shell', 'permission', 'catalog'] as const,
  permissionPickerUsers: (sessionKey: string) => ['shell', 'permission', 'picker-users', sessionKey] as const,
  permissionUserState: (userId: string) => ['shell', 'permission', 'user', userId, 'state'] as const,

  /** Prefix for invalidating every inbox query regardless of `maxNotifications`. */
  notificationInboxRoot: () => ['shell', 'notifications'] as const,

  /** `maxNotifications` affects merge cap — keep in key so cache matches UI budget. */
  notificationInbox: (maxNotifications: number) =>
    ['shell', 'notifications', 'inbox', maxNotifications] as const,

  workforceTasks: (employeeKey: string) => ['shell', 'workforce', 'tasks', employeeKey] as const,

  tenantWidgetConfig: (tenantId: string) => ['shell', 'tenant', 'widget-config', tenantId] as const,

  /** `tenantScope` should match signed-in tenant so cache does not bleed across tenants. */
  tenantDashboardStats: (tenantScope: string) =>
    ['shell', 'tenant-admin', 'dashboard', 'stats', tenantScope] as const,
  tenantDashboardTopPerformers: (tenantScope: string) =>
    ['shell', 'tenant-admin', 'dashboard', 'top-performers', tenantScope] as const,
  tenantDashboardTopSales: (tenantScope: string) =>
    ['shell', 'tenant-admin', 'dashboard', 'top-sales', tenantScope] as const,
  tenantDashboardRecentActivities: (tenantScope: string) =>
    ['shell', 'tenant-admin', 'dashboard', 'recent-activities', tenantScope] as const,

  /** Tenant-admin navbar universal search (debounced query string). */
  universalSearch: (query: string) => ['shell', 'universal-search', query] as const,

  /** Super-admin tenant list (`GET /api/admin/tenants`). */
  adminTenantsList: () => ['shell', 'admin', 'tenants', 'list'] as const,

  /** Payroll salary deductions list (month/year resolved in fetcher). */
  payrollSalaryDeductions: (employeeCodeKey: string) =>
    ['shell', 'payroll', 'salary', 'deductions', employeeCodeKey] as const,
}
