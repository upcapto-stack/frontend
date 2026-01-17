'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Activity, AlertTriangle } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

export default function TenantMigrationPage() {
  const router = useRouter()
  const [migrating, setMigrating] = useState(false)

  const handleMigration = async () => {
    if (!confirm('⚠️ WARNING: Migration will modify your data structure. This action cannot be undone. Are you sure you want to continue?')) {
      return
    }

    setMigrating(true)
    try {
      await apiUtils.post('/api/tenant/migration', {})
      alert('Migration started successfully! You will be notified when it completes.')
    } catch (error: any) {
      console.error('Error starting migration:', error)
      alert(error?.response?.data?.message || 'Failed to start migration. Please try again.')
    } finally {
      setMigrating(false)
    }
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin/settings')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Data Migration
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Migrate your data to a new structure or version
            </p>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
              Warning
            </CardTitle>
            <CardDescription>
              Migration will modify your data structure. This action cannot be undone.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Migration Tools</CardTitle>
            <CardDescription>Available migration options</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                Migration tools will be available here. Contact support for assistance with data migration.
              </p>
              <Button
                onClick={handleMigration}
                disabled={migrating}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Activity className="h-4 w-4 mr-2" />
                {migrating ? 'Migrating...' : 'Start Migration'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
