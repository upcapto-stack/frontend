'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { buildModuleUrl } from '@etelios/shared/lib/cross-module-navigation'
import { useEffect, useState } from 'react'

const INTERNAL_TABS = [
  { href: '/reports/sales', label: 'Sales KPIs (P&L)' },
  { href: '/pos/reports', label: 'POS registers' },
] as const

export function SalesReportsNavTabs() {
  const pathname = usePathname() || ''
  const [shellHub, setShellHub] = useState('')
  useEffect(() => {
    const env = process.env.NEXT_PUBLIC_SHELL_URL?.replace(/\/$/, '')
    if (env?.startsWith('http')) {
      setShellHub(`${env}/reports`)
      return
    }
    try {
      const u = new URL(window.location.href)
      if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') {
        u.port = '3000'
        u.pathname = '/reports'
        u.search = ''
        u.hash = ''
        setShellHub(u.toString())
      }
    } catch {
      setShellHub('http://localhost:3000/reports')
    }
  }, [])

  return (
    <nav className="mb-6 flex flex-wrap items-center gap-2 border-b border-gray-200 pb-2 dark:border-gray-700">
      {INTERNAL_TABS.map((t) => {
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
      {shellHub ? (
        <a
          href={shellHub}
          target="_blank"
          rel="noreferrer"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          All modules (Shell)
        </a>
      ) : null}
      <a
        href={buildModuleUrl('financial', '/reports/inventory')}
        target="_blank"
        rel="noreferrer"
        className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        Inventory reports (Finance app)
      </a>
      <a
        href={buildModuleUrl('financial', '/reports/finance')}
        target="_blank"
        rel="noreferrer"
        className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        Finance reports
      </a>
    </nav>
  )
}
