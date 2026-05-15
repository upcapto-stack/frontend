import { apiClient } from '@etelios/shared'

/** GET `/api/payroll/approvals` — same params as `app/payroll/approvals/page.tsx`. */
export async function fetchPayrollApprovalsList(params: Record<string, string>): Promise<unknown[]> {
  const response = await apiClient.get('/api/payroll/approvals', { params })
  const body = response.data as unknown[] | { data?: unknown[] } | null
  if (Array.isArray(body)) return body
  if (body && typeof body === 'object' && Array.isArray((body as { data?: unknown[] }).data)) {
    return (body as { data: unknown[] }).data
  }
  return []
}
