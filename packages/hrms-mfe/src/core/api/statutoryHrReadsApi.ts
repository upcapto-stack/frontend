import { apiClient } from '@etelios/shared'

export async function fetchHrStatutoryMyDocuments(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/statutory/my-documents')
  return response.data
}

export async function fetchHrStatutoryDeductions(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/statutory/deductions', { params })
  return response.data
}

export async function fetchHrStatutoryExports(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/statutory/exports')
  return response.data
}

export async function fetchHrStatutoryForm16List(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/statutory/form-16')
  return response.data
}

export async function fetchHrStatutoryForm16ByYear(financialYear: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/statutory/form-16/${encodeURIComponent(financialYear)}`)
  return response.data
}
