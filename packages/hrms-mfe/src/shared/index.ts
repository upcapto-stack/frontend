/**
 * Phase 1: package-local “shared” barrel — HRMS domain helpers re-exported from `modules/hrms`.
 * Cross-package UI/types remain on `@etelios/shared`.
 */
export {
  isValidHrmsAccessToken,
  mapRawEmployeesToOptions,
  buildHrFilterOptionsFromSettled,
  type EmployeeOption,
  type HrFilterOptionsMapped,
} from '../modules/hrms'
