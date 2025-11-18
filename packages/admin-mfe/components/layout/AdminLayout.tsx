'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen">
      {/* No header - let the Super Admin Dashboard handle its own styling */}
      {children}
    </div>
  )
}