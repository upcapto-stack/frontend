import { apiClient } from '@etelios/shared'

export type TrainingProgressStats = Record<string, number>

export type TrainingProgressPageResult = {
  stats: TrainingProgressStats | null
  records: unknown[]
  pagination: {
    page: number
    limit: number
    totalRecords: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

/** Parallel GETs for `app/training/progress/page.tsx`. */
export async function fetchTrainingProgressPage(params: Record<string, string>): Promise<TrainingProgressPageResult> {
  const statsResponse = await apiClient.get('/api/training/progress/stats')
  const statsBody = statsResponse.data as TrainingProgressStats | null

  const recordsResponse = await apiClient.get('/api/training/progress', { params })
  const raw = recordsResponse.data as
    | unknown[]
    | {
        data?: unknown[]
        pagination?: TrainingProgressPageResult['pagination']
      }
    | null

  const records = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : []

  const p = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw.pagination : undefined

  return {
    stats: statsBody && typeof statsBody === 'object' ? statsBody : null,
    records,
    pagination: {
      page: p?.page ?? (Number(params.page) || 1),
      limit: p?.limit ?? (Number(params.limit) || 10),
      totalRecords: p?.totalRecords ?? 0,
      totalPages: p?.totalPages ?? 0,
      hasNext: p?.hasNext ?? false,
      hasPrev: p?.hasPrev ?? false,
    },
  }
}
