/** Default for most shell `useQuery` reads (lists, profile, etc.). */
export const QUERY_STALE_TIME_MS = 60_000

/** Default garbage-collection window for cached queries. */
export const QUERY_GC_TIME_MS = 5 * 60_000

/**
 * Tenant-admin dashboard tiles run four parallel queries; a slightly longer stale window
 * avoids duplicate upstream hits when navigating back to `/tenant-admin` within a session.
 */
export const QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS = 90_000

/** Payroll deductions tile: short stale + polling keeps month view fresh without hammering HRMS. */
export const QUERY_STALE_TIME_PAYROLL_DEDUCTIONS_MS = 20_000

/** Polling interval when WebSocket is unavailable (matches prior `setInterval` cadence). */
export const QUERY_REFETCH_INTERVAL_PAYROLL_DEDUCTIONS_MS = 10_000
