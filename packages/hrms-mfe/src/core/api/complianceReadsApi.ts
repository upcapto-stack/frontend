import { apiClient } from '@etelios/shared'

export async function fetchComplianceStats(): Promise<unknown> {
  const response = await apiClient.get('/api/compliance/stats')
  return response.data
}

export async function fetchComplianceAssignments(params?: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/compliance/assignments', { params: params ?? {} })
  return response.data
}

export async function fetchCompliancePolicies(params?: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/compliance/policies', { params: params ?? {} })
  return response.data
}

export async function fetchCompliancePoliciesRoot(): Promise<unknown> {
  const response = await apiClient.get('/api/compliance/policies')
  return response.data
}

export async function fetchCompliancePolicyById(policyId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/compliance/policies/${policyId}`)
  return response.data
}

export async function fetchComplianceHomeBundle(params: Record<string, string>): Promise<{
  stats: unknown
  assignments: unknown
}> {
  const [statsResponse, assignmentsResponse] = await Promise.all([
    apiClient.get('/api/compliance/stats'),
    apiClient.get('/api/compliance/assignments', { params }),
  ])
  return { stats: statsResponse.data, assignments: assignmentsResponse.data }
}
