'use client'

import { ReactNode } from 'react'
import AppLayout from '@/components/AppLayout'

interface LayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
}

export default function Layout({ children, title, subtitle }: LayoutProps) {
  return (
    <AppLayout>
      {title && (
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
          {subtitle && (
            <p className="text-gray-600 dark:text-gray-300 mt-2">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </AppLayout>
  )
}
