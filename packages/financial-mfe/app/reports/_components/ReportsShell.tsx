'use client'

import { ReportsNavTabs } from './ReportsNavTabs'

export function ReportsShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1400px] space-y-2 p-4 md:p-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Reports hub</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Analytics, inventory, lab, finance, and operations</p>
      </header>
      <ReportsNavTabs />
      {children}
    </div>
  )
}
