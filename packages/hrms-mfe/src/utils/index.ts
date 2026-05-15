/**
 * Phase 1: shared client utilities — thin re-exports from `lib/api-utils`.
 * Prefer `@/utils` for new code; legacy paths `@/lib/api-utils` remain valid.
 */
export type { ApiResponse } from '../lib/api-utils'
export {
  safeFetch,
  safeJsonParse,
  fetchHRMSApi,
  getErrorMessage,
  getBackendUrl,
  isJsonResponse,
  shouldUseMock,
} from '../lib/api-utils'
