'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const TABS = [{ href: '/reports/finance', label: 'Finance' }] as const

export function ReportsNavTabs() {
  const pathname = usePathname() || ''
  return (
    <nav className="mb-6 flex flex-wrap gap-2 border-b border-gray-200 pb-2 dark:border-gray-700" aria-label="Reports hub">
      {TABS.map((t) => {
        const active = pathname === t.href || pathname.startsWith(`${t.href}/`)
        return (
          <Link
            key={t.href}
            href={t.href}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            )}
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}
