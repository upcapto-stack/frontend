import { apiClient } from '@etelios/shared'

export async function fetchHrFnfList(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/fnf')
  return response.data
}

export async function fetchHrFnfById(caseId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/fnf/${encodeURIComponent(caseId)}`)
  return response.data
}

export async function fetchHrIncentiveClaimsList(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/incentive/claims')
  return response.data
}

export async function fetchHrIncentiveClaimById(claimId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/incentive/claims/${encodeURIComponent(claimId)}`)
  return response.data
}
