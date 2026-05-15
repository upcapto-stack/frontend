import { apiClient } from '@etelios/shared'

export async function fetchHrAuditLogs(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/audit-logs')
  return response.data
}

export async function fetchHrAuditVerifyConsistency(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/audit/verify-consistency')
  return response.data
}
