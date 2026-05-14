'use client'

import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { useHomePath } from '@/hooks/useHomePath'
import { ArrowLeft } from 'lucide-react'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
type ModuleType = 'hrms' | 'crm' | 'financial' | 'inventory' | 'sales' | 'admin' | 'shell'

const DEV_BASE_BY_MODULE: Record<ModuleType, string> = {
  inventory: 'http://localhost:5003',
  hrms: 'http://localhost:5002',
  financial: 'http://localhost:5004',
  crm: 'http://localhost:5001',
  sales: 'http://localhost:5005',
  admin: 'http://localhost:5006',
  shell: 'http://localhost:3000',
}

const ENV_BASE_BY_MODULE: Partial<Record<ModuleType, string | undefined>> = {
  inventory: process.env.NEXT_PUBLIC_INVENTORY_MFE_URL || process.env.NEXT_PUBLIC_INVENTORY_URL,
  hrms: process.env.NEXT_PUBLIC_HRMS_MFE_URL || process.env.NEXT_PUBLIC_HRMS_URL,
  financial: process.env.NEXT_PUBLIC_FINANCIAL_MFE_URL || process.env.NEXT_PUBLIC_FINANCIAL_URL,
  crm: process.env.NEXT_PUBLIC_CRM_MFE_URL || process.env.NEXT_PUBLIC_CRM_URL,
  sales: process.env.NEXT_PUBLIC_SALES_MFE_URL || process.env.NEXT_PUBLIC_SALES_URL,
  admin: process.env.NEXT_PUBLIC_ADMIN_MFE_URL || process.env.NEXT_PUBLIC_ADMIN_URL,
}

function normalizeBase(module: ModuleType): string {
  const candidate = (ENV_BASE_BY_MODULE[module] || '').trim()
  if (candidate) return candidate.replace(/\/+$/, '')
  return DEV_BASE_BY_MODULE[module].replace(/\/+$/, '')
}

/** If an env var accidentally points to shell origin in dev, force the module's port. */
function repairMisconfiguredReportsHubUrl(module: ModuleType, path: string, built: string): string {
  if (process.env.NODE_ENV !== 'development' || typeof window === 'undefined' || !path.startsWith('/reports')) {
    return built
  }
  try {
    const baseU = new URL(normalizeBase(module))
    const shellU = new URL(window.location.origin)
    if (baseU.origin !== shellU.origin) return built
    const hasPathPrefix = Boolean(baseU.pathname && baseU.pathname !== '/')
    if (hasPathPrefix) return built

    const fixBase = DEV_BASE_BY_MODULE[module]
    if (!fixBase) return built
    const fixOrigin = new URL(fixBase).origin
    if (fixOrigin === shellU.origin) return built
    const p = path.startsWith('/') ? path : `/${path}`
    return `${fixBase.replace(/\/+$/, '')}${p}`
  } catch {
    return built
  }
}

function buildModuleAbsoluteUrl(module: ModuleType, path: string): string {
  const base = normalizeBase(module)
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}

function openReportModule(module: ModuleType, path: string) {
  const built = repairMisconfiguredReportsHubUrl(module, path, buildModuleAbsoluteUrl(module, path))
  if (!built) return
  window.location.href = appendShellAuthToCrossOriginUrl(built, window.location.origin)
}

const REPORT_TABS: readonly {
  id: string
  label: string
  description: string
  module: ModuleType
  path: string
}[] = [
  {
    id: 'inventory',
    label: 'Inventory',
    description: 'Lens stock, CL stock, dead stock, audit mismatches, damage',
    module: 'inventory',
    path: '/reports/inventory',
  },
  {
    id: 'vendor',
    label: 'Vendor',
    description: 'Vendor scorecard, returns pending',
    module: 'inventory',
    path: '/reports/vendor',
  },
  {
    id: 'lab',
    label: 'Lab',
    description: 'Lab pending, SLA delays, QC rejections, breakage',
    module: 'inventory',
    path: '/reports/lab',
  },
  {
    id: 'finance',
    label: 'Finance',
    description: 'GST liability, P&L statement',
    module: 'financial',
    path: '/reports/finance',
  },
  {
    id: 'hr-jts',
    label: 'HR & JTS',
    description: 'Attendance vs payroll, JTS productivity, technician breakage',
    module: 'hrms',
    path: '/reports/hr-jts',
  },
]

export default function ReportsHubPage() {
  const router = useRouter()
  const homePath = useHomePath()

  const handleBack = () => {
    if (homePath.startsWith('http')) {
      window.location.href = homePath
    } else {
      router.push(homePath)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Reports Hub</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Select a report category. Each area opens in the micro-frontend that owns that data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REPORT_TABS.map((tab) => {
            const fallbackHref =
              repairMisconfiguredReportsHubUrl(tab.module, tab.path, buildModuleAbsoluteUrl(tab.module, tab.path)) ||
              '#'
            return (
              <a
                key={tab.id}
                href={fallbackHref}
                onClick={(e) => {
                  e.preventDefault()
                  openReportModule(tab.module, tab.path)
                }}
                className="group block cursor-pointer rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-400 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {tab.label} reports
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{tab.description}</p>
                <span className="mt-3 inline-block text-xs font-medium text-blue-600 dark:text-blue-400">Open →</span>
              </a>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}
