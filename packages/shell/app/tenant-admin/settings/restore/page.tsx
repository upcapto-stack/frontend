'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Server, AlertTriangle } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

// Force dynamic rendering to prevent static generation issues
export const dynamic = 'force-dynamic'

interface Backup {
  id: string
  name: string
  type: 'full' | 'incremental'
  status: 'completed' | 'in_progress' | 'failed'
  size: number
  createdAt: string
}

function RestorePageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const backupId = searchParams?.get('backupId') ?? null
  const [loading, setLoading] = useState(true)
  const [backups, setBackups] = useState<Backup[]>([])
  const [selectedBackup, setSelectedBackup] = useState<string>('')
  const [restoring, setRestoring] = useState(false)

  useEffect(() => {
    if (backupId) {
      setSelectedBackup(backupId)
    }
    fetchBackups()
  }, [backupId])

  const fetchBackups = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: Backup[] }>('/api/tenant/backup')
      if (response.data) {
        setBackups(response.data.filter(b => b.status === 'completed'))
      }
    } catch (error) {
      console.error('Error fetching backups:', error)
      setBackups([])
    } finally {
      setLoading(false)
    }
  }

  const handleRestore = async () => {
    if (!selectedBackup) {
      alert('Please select a backup to restore')
      return
    }

    if (!confirm('⚠️ WARNING: Restoring from backup will overwrite all current data. This action cannot be undone. Are you sure you want to continue?')) {
      return
    }

    setRestoring(true)
    try {
      await apiUtils.post(`/api/tenant/restore`, { backupId: selectedBackup })
      alert('Restore process started successfully! You will be notified when it completes.')
      router.push('/tenant-admin/settings/backup')
    } catch (error: any) {
      console.error('Error restoring backup:', error)
      alert(error?.response?.data?.message || 'Failed to start restore. Please try again.')
    } finally {
      setRestoring(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading backups...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin/settings/backup')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Restore from Backup
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Restore your data from a previous backup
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
              Restoring from backup will overwrite all current data. This action cannot be undone.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Select Backup</CardTitle>
            <CardDescription>Choose a backup to restore from</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {backups.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                No completed backups available for restore
              </p>
            ) : (
              <div className="space-y-2">
                {backups.map((backup) => (
                  <div
                    key={backup.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedBackup === backup.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedBackup(backup.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{backup.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(backup.createdAt).toLocaleString()} • {(backup.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <input
                        type="radio"
                        checked={selectedBackup === backup.id}
                        onChange={() => setSelectedBackup(backup.id)}
                        className="h-4 w-4"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-end space-x-4 pt-4">
              <Button
                variant="outline"
                onClick={() => router.push('/tenant-admin/settings/backup')}
              >
                Cancel
              </Button>
              <Button
                onClick={handleRestore}
                disabled={!selectedBackup || restoring || backups.length === 0}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Server className="h-4 w-4 mr-2" />
                {restoring ? 'Restoring...' : 'Restore from Backup'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

export default function TenantRestorePage() {
  return (
    <Suspense fallback={
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      </AdminLayout>
    }>
      <RestorePageContent />
    </Suspense>
  )
}
