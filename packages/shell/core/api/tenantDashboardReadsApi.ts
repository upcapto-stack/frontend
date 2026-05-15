import { apiUtils } from '@etelios/shared'
import type {
  CompanyStats,
  RecentActivity,
  TopPerformer,
  TopSale,
} from '@/core/api/tenantDashboardModel'

const TIMEOUT_MS = 10_000

export const EMPTY_COMPANY_STATS: CompanyStats = {
  totalEmployees: 0,
  activeEmployees: 0,
  departments: 0,
  locations: 0,
  monthlyRevenue: 0,
  monthlyExpenses: 0,
  profitMargin: 0,
  growthRate: 0,
  totalCustomers: 0,
  newCustomers: 0,
  totalStock: 0,
  deadStock: 0,
  lowStock: 0,
  totalSales: 0,
  topSalesAmount: 0,
}

export function isTenantDashboardRemoteEnabled(): boolean {
  const u = process.env.NEXT_PUBLIC_API_BASE_URL
  return typeof u === 'string' && u.trim() !== ''
}

async function fetchWithTimeout<T>(fn: () => Promise<T>): Promise<T | null> {
  const timeout = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Request timeout')), TIMEOUT_MS)
  })
  try {
    return await Promise.race([fn(), timeout])
  } catch {
    return null
  }
}

export async function fetchTenantDashboardStats(): Promise<CompanyStats | null> {
  return fetchWithTimeout(() => apiUtils.get<CompanyStats>('/api/dashboard/stats'))
}

/** Parse dashboard currency/count fields from API (numbers, numeric strings, optional `{ amount }`). */
function coerceDashboardAmount(val: unknown): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val
  if (typeof val === 'string') {
    const n = Number(val.replace(/,/g, '').trim())
    return Number.isFinite(n) ? n : 0
  }
  if (val != null && typeof val === 'object' && 'amount' in (val as Record<string, unknown>)) {
    return coerceDashboardAmount((val as Record<string, unknown>).amount)
  }
  return 0
}

function pickFirstAmount(row: Record<string, unknown>, keys: string[]): number {
  for (const k of keys) {
    const v = row[k]
    if (v === undefined || v === null) continue
    return coerceDashboardAmount(v)
  }
  return 0
}

/** First defined key wins; returns `null` if none present (so callers can fall back to derived values). */
function pickFirstPresentAmount(row: Record<string, unknown>, keys: string[]): number | null {
  for (const k of keys) {
    if (!(k in row)) continue
    const v = row[k]
    if (v === undefined || v === null) continue
    return coerceDashboardAmount(v)
  }
  return null
}

function normalizeTopPerformer(row: Partial<TopPerformer> & Record<string, unknown>): TopPerformer {
  const r = row as Record<string, unknown>
  const safeSales = pickFirstAmount(r, ['sales', 'revenue', 'total_sales', 'monthly_sales', 'totalSales'])
  const safeTargets = pickFirstAmount(r, [
    'targets',
    'target',
    'sales_target',
    'salesTarget',
    'target_amount',
    'targetAmount',
    'monthly_target',
    'monthlyTarget',
  ])
  const rawAchievementOpt = pickFirstPresentAmount(r, [
    'achievement',
    'achievement_percent',
    'achievementPercentage',
    'achievement_pct',
    'achievementPct',
    'target_achievement',
  ])
  const achievementRaw =
    rawAchievementOpt != null && Number.isFinite(rawAchievementOpt) && rawAchievementOpt >= 0
      ? rawAchievementOpt
      : safeTargets > 0
        ? (safeSales / safeTargets) * 100
        : safeSales > 0
          ? 100
          : 0
  const achievement = Number.isFinite(achievementRaw) ? achievementRaw : 0

  return {
    id: String(row.id ?? ''),
    name: String(row.name ?? ''),
    role: String(row.role ?? ''),
    department: String(row.department ?? ''),
    sales: Number.isFinite(safeSales) ? safeSales : 0,
    targets: Number.isFinite(safeTargets) ? safeTargets : 0,
    achievement,
    avatar: typeof row.avatar === 'string' ? row.avatar : undefined,
  }
}

/** Coerce backend / BFF payloads into `TopPerformer` with numeric fields and derived `achievement` when missing. */
export function normalizeTopPerformers(rows: unknown): TopPerformer[] {
  if (!Array.isArray(rows)) return []
  return rows.map((r) => normalizeTopPerformer((r ?? {}) as Partial<TopPerformer> & Record<string, unknown>))
}

export async function fetchTenantDashboardTopPerformers(): Promise<TopPerformer[] | null> {
  const rows = await fetchWithTimeout(() => apiUtils.get<unknown>('/api/dashboard/top-performers'))
  if (!rows) return null
  return normalizeTopPerformers(rows)
}

export async function fetchTenantDashboardTopSales(): Promise<TopSale[] | null> {
  const rows = await fetchWithTimeout(() => apiUtils.get<TopSale[]>('/api/dashboard/top-sales'))
  return rows && Array.isArray(rows) ? rows : null
}

export async function fetchTenantDashboardRecentActivities(): Promise<RecentActivity[] | null> {
  const rows = await fetchWithTimeout(() =>
    apiUtils.get<RecentActivity[]>('/api/dashboard/recent-activities')
  )
  return rows && Array.isArray(rows) ? rows : null
}

export function normalizeCompanyStats(api: CompanyStats | null | undefined): CompanyStats {
  if (!api) return { ...EMPTY_COMPANY_STATS }
  return {
    totalEmployees: api.totalEmployees ?? 0,
    activeEmployees: api.activeEmployees ?? 0,
    departments: api.departments ?? 0,
    locations: api.locations ?? 0,
    monthlyRevenue: api.monthlyRevenue ?? 0,
    monthlyExpenses: api.monthlyExpenses ?? 0,
    profitMargin: api.profitMargin ?? 0,
    growthRate: api.growthRate ?? 0,
    totalCustomers: api.totalCustomers ?? 0,
    newCustomers: api.newCustomers ?? 0,
    totalStock: api.totalStock ?? 0,
    deadStock: api.deadStock ?? 0,
    lowStock: api.lowStock ?? 0,
    totalSales: api.totalSales ?? 0,
    topSalesAmount: api.topSalesAmount ?? 0,
  }
}
