/**
 * Loose types for payroll-workflow cycle payloads — backend is source of truth.
 * Prefer optional fields until OpenAPI is fixed.
 */
export type PayrollAllowedAction =
  | 'dry_run'
  | 'final_run'
  | 'hr_submit'
  | 'finance_review'
  | 'finance_approve'
  | 'finance_reject'
  | 'freeze'
  | 'post'
  | 'reconcile'
  | 'unlock'
  | string

export interface PayrollCycleSnapshot {
  cycleRef?: string
  status?: string
  version?: number | string
  allowedActions?: PayrollAllowedAction[]
  hrSubmittedBy?: string | null
  financeApprovedBy?: string | null
  employeeCount?: number
  errors?: string[]
  lastModifiedAt?: string
  [key: string]: unknown
}
