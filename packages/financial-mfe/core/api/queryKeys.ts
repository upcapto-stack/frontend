export const financialQueryKeys = {
  employeeExpenses: (employeeId: string) => ['financial', 'expenses', 'employee', employeeId] as const,
  revenueList: (filters: Record<string, string | number | undefined>) =>
    ['financial', 'revenue', 'list', filters] as const,
  revenueSummary: (filters: Record<string, string | number | undefined>) =>
    ['financial', 'revenue', 'summary', filters] as const,
}

export const reportsQueryKeys = {
  stores: (tenantId: string) => ['reports', 'stores', tenantId] as const,
  lensPowerStock: (p: Record<string, string>) => ['reports', 'inventory', 'lens-power', p] as const,
  clStock: (p: Record<string, string>) => ['reports', 'inventory', 'cl', p] as const,
  deadStock: (storeId: string) => ['reports', 'inventory', 'dead', storeId] as const,
  auditMismatches: (storeId: string, month: string) => ['reports', 'inventory', 'audit', storeId, month] as const,
  damage: (p: Record<string, string>) => ['reports', 'inventory', 'damage', p] as const,
  vendorScorecard: (p: Record<string, string>) => ['reports', 'vendor', 'scorecard', p] as const,
  vendorReturns: (minDays?: string) => ['reports', 'vendor', 'returns', minDays ?? ''] as const,
  labPending: (storeId: string) => ['reports', 'lab', 'pending', storeId] as const,
  labDelay: (p: Record<string, string>) => ['reports', 'lab', 'delay', p] as const,
  labQc: (p: Record<string, string>) => ['reports', 'lab', 'qc', p] as const,
  labBreakage: (p: Record<string, string>) => ['reports', 'lab', 'breakage', p] as const,
  gst: (month: string) => ['reports', 'finance', 'gst', month] as const,
  pl: (month: string) => ['reports', 'finance', 'pl', month] as const,
  attendancePayroll: (storeId: string, month: string) => ['reports', 'hr', 'attendance', storeId, month] as const,
  jtsProductivity: (storeId: string, month: string) => ['reports', 'jts', 'productivity', storeId, month] as const,
  techBreakage: (storeId: string, month: string) => ['reports', 'lab', 'tech-breakage', storeId, month] as const,
}
