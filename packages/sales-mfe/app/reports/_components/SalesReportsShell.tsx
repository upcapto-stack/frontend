'use client'

import { SalesReportsNavTabs } from './SalesReportsNavTabs'

export function SalesReportsShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1400px] space-y-2 p-4 md:p-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Sales reports</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          P&amp;L-backed sales KPIs live here; POS shifts under Registers. Other hubs stay in Finance until migrated.
        </p>
      </header>
      <SalesReportsNavTabs />
      {children}
    </div>
  )
}
