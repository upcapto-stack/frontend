import { apiClient } from '@etelios/shared'

export type BenefitsListPageResult = {
  benefits: Record<string, unknown>[]
  pagination: {
    page: number
    limit: number
    totalRecords: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

/** GET `/api/benefits` — same as `app/benefits/list/page.tsx`. */
export async function fetchBenefitsListPage(params: Record<string, string>): Promise<BenefitsListPageResult> {
  const response = await apiClient.get('/api/benefits', { params })
  const result = response.data as
    | unknown[]
    | {
        data?: unknown[]
        pagination?: BenefitsListPageResult['pagination']
      }
    | null

  if (result == null) {
    return {
      benefits: [],
      pagination: {
        page: Number(params.page) || 1,
        limit: Number(params.limit) || 10,
        totalRecords: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    }
  }

  const benefits = Array.isArray(result)
    ? (result as Record<string, unknown>[])
    : Array.isArray(result.data)
      ? (result.data as Record<string, unknown>[])
      : []
  const p = Array.isArray(result) ? undefined : result.pagination

  return {
    benefits,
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
