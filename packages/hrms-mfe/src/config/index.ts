/**
 * Phase 1: central config surface — re-exports existing env/service URL helpers from `lib/`
 * so imports can use `@/config` without duplicating logic.
 */
export {
  API_BASE_URL,
  API_TIMEOUT,
  API_TIMEOUT_GET,
  API_TIMEOUT_POST,
  API_TIMEOUT_HEALTH,
  ATTENDANCE_SERVICE_URL,
  FINANCIAL_SERVICE_URL,
  HRMS_API_URL,
  HRMS_ENDPOINTS,
  HR_SERVICE_URL,
  PAYROLL_API_URL,
  USE_MOCK_API,
  getApiUrl,
} from '../lib/api-config'
