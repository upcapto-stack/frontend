export const QUERY_STALE_TIME_MS = 60_000
/** Day 5 doc: optical order list refetch cadence (~30s) */
export const QUERY_STALE_TIME_OPTICAL_ORDERS_MS = 30_000
/** Alias used by `useOpticalOrders` hooks */
export const OPTICAL_QUERY_STALE_TIME_MS = QUERY_STALE_TIME_OPTICAL_ORDERS_MS
export const QUERY_GC_TIME_MS = 5 * 60_000
