/**
 * CTC-to-Breakdown Calculator
 * Reverse calculates salary breakdown from Annual CTC (Cost to Company).
 * Logic aligned with payroll-service: basic 50% of gross, HRA 50% of basic,
 * EPF 12% cap ₹1,800, ESIC if gross ≤ ₹21,000, Gratuity 4.81% of basic.
 */

export interface CTCBreakdownMonthly {
  grossMonthly: number
  basic: number
  hra: number
  specialAllowance: number
  epfEmployee: number
  epfEmployer: number
  esicEmployee: number
  esicEmployer: number
  gratuity: number
  employerContributions: number
  monthlyCTC: number
  netTakeHome: number
}

export interface CTCBreakdownAnnual {
  annualCTC: number
  grossMonthly: number
  basic: number
  hra: number
  specialAllowance: number
  pfEmployer: number
  gratuity: number
  otherAllowances: number
  /** Annual values for form display */
  basicAnnual: number
  hraAnnual: number
  specialAllowanceAnnual: number
  pfEmployerAnnual: number
  gratuityAnnual: number
  otherAllowancesAnnual: number
}

const EPF_CAP = 1800
const ESIC_GROSS_THRESHOLD = 21000
const BASIC_RATIO = 0.5
const HRA_RATIO_OF_BASIC = 0.5
const EPF_RATE = 0.12
const ESIC_EMPLOYEE_RATE = 0.0075
const ESIC_EMPLOYER_RATE = 0.0325
const GRATUITY_RATE = 0.0481

/**
 * From gross monthly, compute all components (forward calculation).
 */
function componentsFromGross(grossMonthly: number): CTCBreakdownMonthly {
  const basic = grossMonthly * BASIC_RATIO
  const hra = basic * HRA_RATIO_OF_BASIC
  const specialAllowance = grossMonthly - basic - hra

  const epfEmployee = Math.min(basic * EPF_RATE, EPF_CAP)
  const epfEmployer = Math.min(basic * EPF_RATE, EPF_CAP)
  const esicEmployee = grossMonthly <= ESIC_GROSS_THRESHOLD ? grossMonthly * ESIC_EMPLOYEE_RATE : 0
  const esicEmployer = grossMonthly <= ESIC_GROSS_THRESHOLD ? grossMonthly * ESIC_EMPLOYER_RATE : 0
  const gratuity = basic * GRATUITY_RATE

  const employerContributions = epfEmployer + esicEmployer + gratuity
  const monthlyCTC = grossMonthly + employerContributions
  const totalDeductions = epfEmployee + esicEmployee
  const netTakeHome = grossMonthly - totalDeductions

  return {
    grossMonthly,
    basic,
    hra,
    specialAllowance,
    epfEmployee,
    epfEmployer,
    esicEmployee,
    esicEmployer,
    gratuity,
    employerContributions,
    monthlyCTC,
    netTakeHome
  }
}

/**
 * Reverse: given annual CTC, find gross monthly by iteration so that
 * monthlyCTC = grossMonthly + employerContributions matches target.
 */
function grossMonthlyFromAnnualCTC(annualCTC: number): number {
  const monthlyCTC = annualCTC / 12
  let grossMonthly = monthlyCTC / 1.15
  let iterations = 0
  const maxIterations = 15
  const tolerance = 1

  while (iterations < maxIterations) {
    const comp = componentsFromGross(grossMonthly)
    const diff = monthlyCTC - comp.monthlyCTC
    if (Math.abs(diff) <= tolerance) break
    grossMonthly += diff * 0.9
    iterations++
  }

  return Math.round(grossMonthly * 100) / 100
}

/**
 * Calculate full salary breakdown from Annual CTC.
 * Use this when user enters only CTC; form can show and optionally edit the breakdown.
 */
export function calculateBreakdownFromCTC(annualCTC: number): CTCBreakdownAnnual | null {
  if (!annualCTC || annualCTC <= 0 || !Number.isFinite(annualCTC)) return null

  const grossMonthly = grossMonthlyFromAnnualCTC(annualCTC)
  const monthly = componentsFromGross(grossMonthly)

  return {
    annualCTC,
    grossMonthly,
    basic: Math.round(monthly.basic * 100) / 100,
    hra: Math.round(monthly.hra * 100) / 100,
    specialAllowance: Math.round(monthly.specialAllowance * 100) / 100,
    pfEmployer: Math.round(monthly.epfEmployer * 100) / 100,
    gratuity: Math.round(monthly.gratuity * 100) / 100,
    otherAllowances: 0,
    basicAnnual: Math.round(monthly.basic * 12 * 100) / 100,
    hraAnnual: Math.round(monthly.hra * 12 * 100) / 100,
    specialAllowanceAnnual: Math.round(monthly.specialAllowance * 12 * 100) / 100,
    pfEmployerAnnual: Math.round(monthly.epfEmployer * 12 * 100) / 100,
    gratuityAnnual: Math.round(monthly.gratuity * 12 * 100) / 100,
    otherAllowancesAnnual: 0
  }
}

/**
 * Get full monthly breakdown from Annual CTC (all components for display).
 * Use when user enters only CTC and you need the complete formula breakdown.
 */
export function getMonthlyBreakdownFromCTC(annualCTC: number): CTCBreakdownMonthly | null {
  if (!annualCTC || annualCTC <= 0 || !Number.isFinite(annualCTC)) return null
  const grossMonthly = grossMonthlyFromAnnualCTC(annualCTC)
  const monthly = componentsFromGross(grossMonthly)
  return {
    ...monthly,
    grossMonthly: Math.round(monthly.grossMonthly * 100) / 100,
    basic: Math.round(monthly.basic * 100) / 100,
    hra: Math.round(monthly.hra * 100) / 100,
    specialAllowance: Math.round(monthly.specialAllowance * 100) / 100,
    epfEmployee: Math.round(monthly.epfEmployee * 100) / 100,
    epfEmployer: Math.round(monthly.epfEmployer * 100) / 100,
    esicEmployee: Math.round(monthly.esicEmployee * 100) / 100,
    esicEmployer: Math.round(monthly.esicEmployer * 100) / 100,
    gratuity: Math.round(monthly.gratuity * 100) / 100,
    employerContributions: Math.round(monthly.employerContributions * 100) / 100,
    monthlyCTC: Math.round(monthly.monthlyCTC * 100) / 100,
    netTakeHome: Math.round(monthly.netTakeHome * 100) / 100
  }
}

/**
 * Format a number for display in forms (no decimals for whole rupees, or 2 decimals).
 */
export function formatSalaryDisplay(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return ''
  return value % 1 === 0 ? String(Math.round(value)) : value.toFixed(decimals)
}
