'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface AdminLayoutProps {
  children: React.ReactNode
  className?: string
}

export default function AdminLayout({ children, className }: AdminLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900", className)}>
      {children}
    </div>
  )
}
