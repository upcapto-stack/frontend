'use client'

import type { ReactNode } from 'react'

/**
 * Shared shell for inventory report pages: title, optional tab strip, filter row, content.
 * Pages wrap with `AdminLayout` outside this component.
 */
export function ReportLayout({
  title,
  description,
  tabBar,
  filters,
  children,
}: {
  title: string
  description?: string
  tabBar?: ReactNode
  filters?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="space-y-4 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{description}</p>
        ) : null}
      </div>

      {tabBar ? <div>{tabBar}</div> : null}

      {filters ? <div className="flex flex-wrap items-end gap-4">{filters}</div> : null}

      <div>{children}</div>
    </div>
  )
}
