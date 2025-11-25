'use client'

import { ReactNode } from 'react'

interface EmployeeLayoutProps {
  children: ReactNode
}

/**
 * Standalone layout for employee view pages
 * Does not include navbar or sidebar - just the content
 */
export default function EmployeeLayout({ children }: EmployeeLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full">
        {children}
      </div>
    </div>
  )
}

