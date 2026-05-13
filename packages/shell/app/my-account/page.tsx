'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Lock } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useHomePath } from '@/hooks/useHomePath'

export default function MyAccountPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const homePath = useHomePath()

  const handleBack = () => {
    if (homePath.startsWith('http')) {
      window.location.href = homePath
    } else {
      router.push(homePath)
    }
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">My account</h1>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Manage your account security.
              </p>
            </div>
          </div>
        </div>

        {!isAuthenticated ? (
          <p className="text-sm text-amber-600 dark:text-amber-400">You are not signed in.</p>
        ) : null}

        <div className="grid gap-4">
          <Card className="border-gray-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lock className="h-5 w-5" />
                Password & security
              </CardTitle>
              <CardDescription>Change your sign-in password (shell).</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push('/auth/change-password?returnUrl=' + encodeURIComponent('/my-account'))}>
                Change password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
