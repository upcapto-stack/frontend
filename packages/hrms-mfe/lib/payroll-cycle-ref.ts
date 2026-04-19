/** Shared cycle id: PAYROLL-{year}-{MM} — must match gateway / payroll-workflow contract. */
export function buildPayrollCycleRef(month: number, year: number): string {
  return `PAYROLL-${year}-${String(month).padStart(2, '0')}`
}
