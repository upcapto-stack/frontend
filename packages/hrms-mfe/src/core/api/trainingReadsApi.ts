import { apiClient } from '@etelios/shared'

export async function fetchTrainingReports(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/training/reports', { params })
  return response.data
}

export async function fetchTrainingPrograms(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/training/programs', { params })
  return response.data
}
