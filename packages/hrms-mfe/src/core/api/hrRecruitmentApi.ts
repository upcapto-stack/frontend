import { apiClient } from '@etelios/shared'

export type RecruitmentDashboardBundle = {
  jobs: unknown[]
  candidates: unknown[]
  interviews: unknown[]
}

function asArray(d: unknown): unknown[] {
  if (Array.isArray(d)) return d
  if (d && typeof d === 'object' && Array.isArray((d as { data?: unknown[] }).data)) {
    return (d as { data: unknown[] }).data
  }
  return []
}

/** Parallel GETs from `app/hr/recruitment/page.tsx` (soft-fail per request). */
export async function fetchRecruitmentDashboard(): Promise<RecruitmentDashboardBundle> {
  const [jobsResponse, candidatesResponse, interviewsResponse] = await Promise.all([
    apiClient.get('/api/hr/recruitment/jobs').catch(() => ({ data: null })),
    apiClient.get('/api/hr/recruitment/candidates').catch(() => ({ data: null })),
    apiClient.get('/api/hr/recruitment/interviews').catch(() => ({ data: null })),
  ])
  return {
    jobs: jobsResponse.data != null ? asArray(jobsResponse.data) : [],
    candidates: candidatesResponse.data != null ? asArray(candidatesResponse.data) : [],
    interviews: interviewsResponse.data != null ? asArray(interviewsResponse.data) : [],
  }
}
