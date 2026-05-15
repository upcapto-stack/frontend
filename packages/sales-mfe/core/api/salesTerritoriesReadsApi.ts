import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

export type SalesTerritoriesListParams = {
  search: string
  status: string
  region: string
  page: number
  limit: number
}

export type SalesTerritoriesStats = {
  total: number
  active: number
  pending: number
  totalCustomers: number
  totalRevenue: number
  targetRevenue: number
}

export type SalesTerritoriesListResult = {
  territories: unknown[]
  stats: SalesTerritoriesStats
}

const emptyStats = (): SalesTerritoriesStats => ({
  total: 0,
  active: 0,
  pending: 0,
  totalCustomers: 0,
  totalRevenue: 0,
  targetRevenue: 0,
})

/** GET `/api/territories` — same contract as legacy `fetchTerritories` on territories page. */
export async function fetchSalesTerritoriesList(p: SalesTerritoriesListParams): Promise<SalesTerritoriesListResult> {
  const params = new URLSearchParams()
  if (p.search) params.append('search', p.search)
  if (p.status !== 'all') params.append('status', p.status)
  if (p.region !== 'all') params.append('region', p.region)
  params.append('page', String(p.page))
  params.append('limit', String(p.limit))

  try {
    const response = await fetchWithBrowserAuth(`/api/territories?${params.toString()}`)
    const result = await response.json()

    if (!result?.success) {
      return { territories: [], stats: emptyStats() }
    }

    type Row = {
      status: string
      totalCustomers: number
      totalRevenue: number
      targetRevenue: number
    }

    const allTerritories = (result.data?.territories || []) as Row[]
    const stats: SalesTerritoriesStats = {
      total: result.data?.pagination?.total ?? allTerritories.length,
      active: allTerritories.filter((t) => t.status === 'Active').length,
      pending: allTerritories.filter((t) => t.status === 'Pending').length,
      totalCustomers: allTerritories.reduce((sum, t) => sum + t.totalCustomers, 0),
      totalRevenue: allTerritories.reduce((sum, t) => sum + t.totalRevenue, 0),
      targetRevenue: allTerritories.reduce((sum, t) => sum + t.targetRevenue, 0),
    }

    return { territories: allTerritories as unknown[], stats }
  } catch (e) {
    console.error('Error fetching territories:', e)
    return { territories: [], stats: emptyStats() }
  }
}
