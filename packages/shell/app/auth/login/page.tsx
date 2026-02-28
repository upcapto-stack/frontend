'use client'

import { Suspense } from 'react'
import { LoginForm } from './LoginForm'

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center">
          <div className="animate-pulse text-gray-500 dark:text-gray-400">Loading...</div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  )
}
