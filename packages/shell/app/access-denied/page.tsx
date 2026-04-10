'use client'

import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Shield, ArrowLeft, Home, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

function AccessDeniedContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  /** Set by middleware when redirecting (role-appropriate home; admins → /tenant-admin). */
  const dashboardPath = searchParams?.get('home')?.trim() || '/dashboard'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <Card className="max-w-md w-full shadow-xl border-2 border-red-200 dark:border-red-900/50">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="h-20 w-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
              <Shield className="h-10 w-10 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Access Denied
          </CardTitle>
          <CardDescription className="text-base text-gray-600 dark:text-gray-400">
            You do not have permission to access this resource.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              If you believe this is an error, please contact your administrator.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Button onClick={() => router.back()} variant="outline" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>

            <Button
              onClick={() => router.push(dashboardPath)}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Home className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>

            <Button onClick={() => router.push('/auth/login')} variant="ghost" className="w-full">
              <Lock className="h-4 w-4 mr-2" />
              Login with Different Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AccessDeniedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
          <Card className="max-w-md w-full shadow-xl border-2 border-red-200 dark:border-red-900/50">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl text-gray-900 dark:text-white">Loading…</CardTitle>
            </CardHeader>
          </Card>
        </div>
      }
    >
      <AccessDeniedContent />
    </Suspense>
  )
}
