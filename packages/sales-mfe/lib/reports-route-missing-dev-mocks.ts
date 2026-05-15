import type { PLData } from '@/core/api/reportsTypes'

export function devRouteMissingMockEnabled(): boolean {
  return (
    process.env.NODE_ENV !== 'production' &&
    process.env.NEXT_PUBLIC_FINANCIAL_REPORTS_DEV_MOCK !== 'false'
  )
}

export function upstreamBodyLooksLikeRouteNotFound(raw: string): boolean {
  const s = raw.trim()
  if (!s) return false
  try {
    const j = JSON.parse(s) as { message?: string; code?: string }
    const m = `${j.message || ''} ${j.code || ''}`
    return /route not found|ROUTE_NOT_FOUND|endpoint does not exist/i.test(m)
  } catch {
    return /route not found|ROUTE_NOT_FOUND/i.test(s)
  }
}

export function mockPlData(month: string): PLData {
  const grossSales = 1_318_000
  const returns = 68_000
  const netSales = grossSales - returns
  const cog = 418_000
  const lab = 92_000
  const directTotal = cog + lab
  const grossProfit = netSales - directTotal
  const grossMarginPct = Math.round((grossProfit / netSales) * 1000) / 10
  const salaries = 312_000
  const rent = 118_000
  const utilities = 24_000
  const damages = 9_500
  const complaintExpenses = 6_200
  const other = 41_000
  const opExTotal = salaries + rent + utilities + damages + complaintExpenses + other
  const operatingProfit = grossProfit - opExTotal
  const operatingMarginPct = Math.round((operatingProfit / netSales) * 1000) / 10
  return {
    month,
    revenue: {
      grossSales,
      returns,
      netSales,
      byCategory: [
        { category: 'Frames', amount: 426_000 },
        { category: 'Lenses', amount: 592_000 },
        { category: 'Sunglasses', amount: 148_000 },
        { category: 'Contact lenses', amount: 104_000 },
      ],
    },
    directCosts: { costOfGoods: cog, labCharges: lab, total: directTotal },
    grossProfit,
    grossMarginPct,
    operatingExpenses: {
      salaries,
      rent,
      utilities,
      damages,
      complaintExpenses,
      other,
      total: opExTotal,
    },
    operatingProfit,
    operatingMarginPct,
    previousMonth: {
      netSales: Math.round(netSales * 0.94),
      operatingProfit: Math.round(operatingProfit * 0.88),
    },
  }
}
