/** Types aligned with Reports Hub API guide (Sprint S5). */

export interface LensPowerStockItem {
  lensMasterId: string
  brand: string
  model: string
  index: string
  sph: number
  cyl: number
  physicalQty: number
  reservedQty: number
  availableQty: number
  reorderLevel: number
  belowReorder: boolean
}

export interface LensPowerStockData {
  storeId: string
  generatedAt: string
  filters?: { brand?: string; index?: string }
  powerGroups: Array<{
    sphRange: string
    cylRange: string
    items: LensPowerStockItem[]
  }>
  summary: {
    totalSKUs: number
    totalUnits: number
    belowReorderCount: number
    outOfStock: number
  }
}

export interface CLStockItem {
  clMasterId: string
  brand: string
  model: string
  modality: string
  baseCurve: number
  diameter: number
  power: number
  boxQty: number
  physicalBoxes: number
  availableBoxes: number
  reorderLevel: number
  belowReorder: boolean
}

export interface CLStockData {
  summary: { totalVariants: number; totalUnits: number; belowReorderCount: number }
  byModality: Record<string, CLStockItem[]>
}

export interface DeadStockItem {
  lensMasterId: string
  brand: string
  model: string
  index: string
  sph: number
  cyl: number
  physicalQty: number
  lastSoldDate: string
  daysSinceLastSold: number
  estimatedCostPerUnit: number
  totalEstimatedValue: number
  deadStockReason: string
  suggestedAction: string
}

export interface DeadStockData {
  generatedAt: string
  totalDeadStockValue: number
  currency: string
  items: DeadStockItem[]
  byBrand: Record<string, { units: number; value: number }>
}

export interface AuditMismatchEntry {
  lensMasterId: string
  brand: string
  model: string
  sph: number
  expectedQty: number
  scannedQty: number
  difference: number
  jtsTaskId?: string
  jtsStatus?: string
}

export interface AuditSession {
  sessionId: string
  conductedBy: string
  auditDate: string
  totalScanned: number
  mismatches: AuditMismatchEntry[]
  mismatchCount: number
  mismatchValueINR: number
}

export interface AuditMismatchesData {
  month: string
  storeId: string
  auditSessions: AuditSession[]
  summary: {
    totalSessions: number
    totalMismatches: number
    totalMismatchValue: number
    resolvedMismatches: number
    openMismatches: number
  }
}

export interface DamageEntry {
  damageId: string
  date: string
  type: string
  productType: string
  qty: number
  estimatedCostPerUnit: number
  totalCost: number
  fineDecision: string
  fineAmount?: number
  fineAppliedTo?: string
  financePosted: boolean
  financeExpenseId?: string
  reviewStatus: string
  /** When API links a damage review to HRMS JTS */
  jtsTaskId?: string | null
}

export interface DamageReportData {
  summary: {
    totalEntries: number
    totalCost: number
    byFineDecision: Record<string, { count: number; value: number }>
    byType: Record<string, number>
  }
  entries: DamageEntry[]
}

export interface VendorScore {
  vendorId: string
  vendorName: string
  totalOrders: number
  onTimeDelivery: number
  onTimeRate: number
  avgDeliveryDays: number
  qualityRejections: number
  returnCount: number
  totalOrderValue: number
  score: number
  grade: string
  trend: string
}

export interface VendorScorecardData {
  period: { from: string; to: string }
  vendors: VendorScore[]
}

export interface VendorReturnPending {
  returnId: string
  vendorId: string
  vendorName: string
  returnReason: string
  qty: number
  estimatedValue: number
  createdAt: string
  daysPending: number
  jtsTaskId?: string
  jtsStatus?: string
  urgency: string
}

export interface VendorReturnPendingData {
  totalPending: number
  totalValuePending: number
  returns: VendorReturnPending[]
}

export interface LabStageStats {
  count: number
  avgAgeHours: number
  slaBreached: number
}

export interface LabPendingData {
  storeId: string
  generatedAt: string
  byStage: Record<string, LabStageStats>
  totalPending: number
  totalSlaBreached: number
}

export interface LabDelayStageRow {
  stage: string
  totalOrders: number
  slaBreached: number
  slaBreachRate: number
  avgDelayHours: number
  maxDelayHours: number
}

export interface LabDelayData {
  period: { from: string; to: string }
  byStage: LabDelayStageRow[]
  summary: {
    totalSlaBreaches: number
    overallBreachRate: number
    worstStage: string
    avgResolutionHours: number
  }
}

export interface QCRejectionsData {
  totalRejections: number
  rejectionRate: number
  byReason: Array<{ reason: string; count: number; percent: number }>
  byVendorLab: Array<{ labName: string; rejections: number; rate: number }>
}

export interface LabBreakageValueData {
  totalBreakages: number
  totalValue: number
  byType: Array<{ type: string; count: number; value: number }>
  byStaff: Array<{ employeeId: string; name: string; breakages: number; value: number }>
}

export interface GstLiabilityData {
  month: string
  tenantId: string
  gstin: string
  liability: {
    totalTaxableValue: number
    cgst: Record<string, { taxableValue: number; tax: number }>
    sgst: Record<string, { taxableValue: number; tax: number }>
    igst: { total: number }
    totalTax: number
    inputTaxCredit: number
    netPayable: number
  }
  byCategory: Array<{
    hsnCode: string
    description: string
    taxableValue: number
    gstRate: number
    tax: number
  }>
}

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

export interface AttendancePayrollStaff {
  employeeId: string
  name: string
  role: string
  daysPresent: number
  daysAbsent: number
  attendancePct: number
  leavesUsed: number
  overtimeHours: number
  grossSalary: number
  deductions: number
  netPayroll: number
  costPerPresentDay: number
  /**
   * When provided by the API: one status per working day in order.
   * P = present, A = absent, L = leave, H = holiday (case-insensitive).
   */
  dailyStatus?: string[]
  /** Snake_case alias from some backends */
  daily_status?: string[]
}

export interface AttendancePayrollData {
  month: string
  storeId: string
  storeName: string
  workingDays: number
  staff: AttendancePayrollStaff[]
  summary: {
    totalStaff: number
    avgAttendancePct: number
    totalPayrollCost: number
    costPerPresentDayAvg: number
  }
}

export interface JTSProductivityData {
  month: string
  storeId: string
  summary: {
    totalTasksCreated: number
    totalTasksCompleted: number
    completionRate: number
    avgResolutionHours: number
    slaBreachRate: number
    overdueTasks: number
  }
  byType: Array<{
    taskType: string
    created: number
    completed: number
    avgResolutionHours: number
    slaHours: number
    slaBreachCount: number
  }>
  byAssignee: Array<{
    employeeId: string
    name: string
    assigned: number
    completed: number
    completionRate: number
    avgResolutionHours: number
    overdueCount: number
  }>
  weeklyTrend: Array<{ week: string; created: number; completed: number }>
}

export interface TechnicianBreakageData {
  month: string
  storeId: string
  summary: { totalBreakages: number; totalValue: number; avgBreakagePerTech: number }
  technicians: Array<{
    employeeId: string
    name: string
    jobTitle: string
    ordersHandled: number
    breakages: number
    breakageRate: number
    breakageValue: number
    breakageTypes: Record<string, number>
    trend: string
  }>
}
