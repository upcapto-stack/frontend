import type { ModuleType } from '../types/module'

/**
 * How the Shell "Reports" area should open this entry.
 * - `shell-iframe`: stay on Shell under `/reports/*` and embed the Financial MFE (legacy consolidated UI).
 * - `native-module`: open the owning MFE route (same-origin relative or full URL via `buildModuleUrl`).
 */
export type ReportHubPresentation = 'shell-iframe' | 'native-module'

export type ReportHubCatalogEntry = {
  id: string
  title: string
  description: string
  /** Owning product surface (where new report UI should live long-term). */
  ownerModule: ModuleType
  presentation: ReportHubPresentation
  /**
   * Path segment(s) after Shell `/reports/` for iframe entries, e.g. `sales` → `/reports/sales`.
   * Unused when `presentation === 'native-module'`.
   */
  shellReportsPath?: string
  /**
   * Path on the owning MFE (leading slash), e.g. `/reports`, `/pos/reports`.
   * Used when `presentation === 'native-module'`, and as deep-link target from dashboards.
   */
  modulePath: string
}

/**
 * Single catalog for Shell hub + dashboard deep-links.
 * Financial iframe entries remain until each area is fully migrated to its owner MFE.
 */
export const REPORT_HUB_CATALOG: ReportHubCatalogEntry[] = [
  {
    id: 'sales-pos',
    title: 'Sales & POS',
    description: 'POS shifts, daily sales, and sales-module reports.',
    ownerModule: 'sales',
    presentation: 'native-module',
    modulePath: '/pos/reports',
  },
  {
    id: 'sales-kpis',
    title: 'Sales KPIs (P&amp;L)',
    description: 'Month KPIs, revenue by category, and CSV export (Financial API via Sales app).',
    ownerModule: 'sales',
    presentation: 'native-module',
    modulePath: '/reports/sales',
  },
  {
    id: 'inventory',
    title: 'Inventory',
    description: 'Stock, dead stock, lens power, and inventory health.',
    ownerModule: 'financial',
    presentation: 'shell-iframe',
    shellReportsPath: 'inventory',
    modulePath: '/reports/inventory',
  },
  {
    id: 'vendor',
    title: 'Vendor',
    description: 'Vendor performance and procurement-related views.',
    ownerModule: 'financial',
    presentation: 'shell-iframe',
    shellReportsPath: 'vendor',
    modulePath: '/reports/vendor',
  },
  {
    id: 'lab',
    title: 'Lab',
    description: 'Lab workflow, QC, and breakage-related reporting.',
    ownerModule: 'financial',
    presentation: 'shell-iframe',
    shellReportsPath: 'lab',
    modulePath: '/reports/lab',
  },
  {
    id: 'finance',
    title: 'Finance',
    description: 'P&amp;L, GST, and finance summaries.',
    ownerModule: 'financial',
    presentation: 'shell-iframe',
    shellReportsPath: 'finance',
    modulePath: '/reports/finance',
  },
  {
    id: 'hr-jts',
    title: 'HR & JTS',
    description: 'Store productivity, attendance context, and task-style operational views.',
    ownerModule: 'financial',
    presentation: 'shell-iframe',
    shellReportsPath: 'hr-jts',
    modulePath: '/reports/hr-jts',
  },
  {
    id: 'crm',
    title: 'CRM',
    description: 'Pipeline, forecasting, performance, and CRM analytics.',
    ownerModule: 'crm',
    presentation: 'native-module',
    modulePath: '/reports',
  },
  {
    id: 'hrms',
    title: 'HRMS',
    description: 'HR-wide reports hub (attendance, payroll, leave, etc.).',
    ownerModule: 'hrms',
    presentation: 'native-module',
    modulePath: '/reports',
  },
  {
    id: 'inventory-mfe',
    title: 'Inventory (module)',
    description: 'ERP and inventory-module report pages.',
    ownerModule: 'inventory',
    presentation: 'native-module',
    modulePath: '/reports',
  },
  {
    id: 'admin',
    title: 'Admin',
    description: 'Platform and tenant admin reporting.',
    ownerModule: 'admin',
    presentation: 'native-module',
    modulePath: '/reports',
  },
]

export function reportHubShellPath(entry: ReportHubCatalogEntry): string | null {
  if (entry.presentation !== 'shell-iframe' || !entry.shellReportsPath) return null
  return `/reports/${entry.shellReportsPath.replace(/^\//, '')}`
}
