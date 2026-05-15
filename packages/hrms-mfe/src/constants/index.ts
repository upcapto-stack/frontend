/**
 * Phase 1: app-wide constants (no env reads here — those live in `@/config`).
 */

/** Default TanStack Query `staleTime` for typical HRMS list/dashboard reads (ms). */
export const QUERY_STALE_TIME_MS = 60_000

/** Default `gcTime` alignment with `QueryProvider` (ms). */
export const QUERY_GC_TIME_MS = 5 * 60_000
