import { apiClient } from '@etelios/shared'

export async function fetchHrDepartmentById(deptId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/departments/${deptId}`)
  return response.data
}

export async function fetchHrDepartmentsList(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/departments', { params })
  return response.data
}

export async function fetchHrDepartmentsRoot(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/departments')
  return response.data
}
