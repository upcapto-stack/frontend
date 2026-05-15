/** Subset of financial reports types — P&amp;L sales KPI payload. */

export interface PLData {
  month: string
  revenue: {
    grossSales: number
    returns: number
    netSales: number
    byCategory: Array<{ category: string; amount: number }>
  }
  directCosts: { costOfGoods: number; labCharges: number; total: number }
  grossProfit: number
  grossMarginPct: number
  operatingExpenses: {
    salaries: number
    rent: number
    utilities: number
    damages: number
    complaintExpenses: number
    other: number
    total: number
  }
  operatingProfit: number
  operatingMarginPct: number
  previousMonth: { netSales: number; operatingProfit: number }
}
