/**
 * When the gateway has not registered certain report paths yet, local dev
 * would show empty errors. In non-production builds we optionally return
 * shaped demo data for those 404s so the Reports UI can be exercised.
 *
 * Disable: NEXT_PUBLIC_FINANCIAL_REPORTS_DEV_MOCK=false
 */
import type { GstLiabilityData, PLData, TechnicianBreakageData } from '@/core/api/reportsTypes'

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

export function mockGstLiabilityData(month: string): GstLiabilityData {
  const totalTaxableValue = 980_000
  const cgst: GstLiabilityData['liability']['cgst'] = {
    '9%': { taxableValue: 320_000, tax: 28_800 },
    '14%': { taxableValue: 260_000, tax: 36_400 },
  }
  const sgst: GstLiabilityData['liability']['sgst'] = {
    '9%': { taxableValue: 320_000, tax: 28_800 },
    '14%': { taxableValue: 260_000, tax: 36_400 },
  }
  const totalTax = 155_000
  const inputTaxCredit = 48_000
  const netPayable = totalTax - inputTaxCredit
  return {
    month,
    tenantId: 'dev-tenant',
    gstin: '27AAAAA0000A1Z5',
    liability: {
      totalTaxableValue,
      cgst,
      sgst,
      igst: { total: 72_800 },
      totalTax,
      inputTaxCredit,
      netPayable,
    },
    byCategory: [
      { hsnCode: '9004', description: 'Spectacle lenses', taxableValue: 410_000, gstRate: 18, tax: 73_800 },
      { hsnCode: '9003', description: 'Frames', taxableValue: 285_000, gstRate: 18, tax: 51_300 },
      { hsnCode: '9001', description: 'Contact lenses', taxableValue: 165_000, gstRate: 18, tax: 29_700 },
    ],
  }
}

export function mockTechnicianBreakageData(month: string, storeId: string): TechnicianBreakageData {
  return {
    month,
    storeId,
    summary: { totalBreakages: 42, totalValue: 186_400, avgBreakagePerTech: 8.4 },
    technicians: [
      {
        employeeId: 'dev-1',
        name: 'A. Sharma',
        jobTitle: 'Senior technician',
        ordersHandled: 820,
        breakages: 14,
        breakageRate: 1.7,
        breakageValue: 62_000,
        breakageTypes: { coating: 6, edge: 5, power: 3 },
        trend: 'stable',
      },
      {
        employeeId: 'dev-2',
        name: 'R. Iyer',
        jobTitle: 'Technician',
        ordersHandled: 640,
        breakages: 18,
        breakageRate: 2.8,
        breakageValue: 71_200,
        breakageTypes: { coating: 10, edge: 4, mounting: 4 },
        trend: 'up',
      },
      {
        employeeId: 'dev-3',
        name: 'P. Khan',
        jobTitle: 'Technician',
        ordersHandled: 590,
        breakages: 10,
        breakageRate: 1.7,
        breakageValue: 53_200,
        breakageTypes: { power: 5, coating: 3, edge: 2 },
        trend: 'down',
      },
    ],
  }
}
