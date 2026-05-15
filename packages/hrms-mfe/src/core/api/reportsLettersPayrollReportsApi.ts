import { apiClient } from '@etelios/shared'

export async function fetchReportsList(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/reports', { params })
  return response.data
}

export async function fetchPayrollReports(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/payroll/reports', { params })
  return response.data
}

export async function fetchLettersList(): Promise<unknown> {
  const response = await apiClient.get('/api/letters')
  return response.data
}

export async function fetchLetterPreview(letterId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/letters/${letterId}/preview`)
  return response.data
}
