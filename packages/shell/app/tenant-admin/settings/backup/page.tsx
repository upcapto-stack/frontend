'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Database, Download, Upload, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface Backup {
  id: string
  name: string
  type: 'full' | 'incremental'
  status: 'completed' | 'in_progress' | 'failed'
  size: number
  createdAt: string
  expiresAt?: string
}

export default function TenantBackupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [backups, setBackups] = useState<Backup[]>([])

  useEffect(() => {
    fetchBackups()
  }, [])

  const fetchBackups = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: Backup[] }>('/api/tenant/backup')
      if (response.data) {
        setBackups(response.data)
      }
    } catch (error) {
      console.error('Error fetching backups:', error)
      setBackups([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreateBackup = async () => {
    try {
      await apiUtils.post('/api/tenant/backup', { type: 'full' })
      alert('Backup started successfully!')
      fetchBackups()
    } catch (error: any) {
      console.error('Error creating backup:', error)
      alert(error?.response?.data?.message || 'Failed to create backup. Please try again.')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
          <CheckCircle className="h-3 w-3 mr-1" />
          Completed
        </Badge>
      case 'in_progress':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
          <Clock className="h-3 w-3 mr-1" />
          In Progress
        </Badge>
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
          <AlertCircle className="h-3 w-3 mr-1" />
          Failed
        </Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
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
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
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
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Backup Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your data backups and restore points
              </p>
            </div>
          </div>
          <Button
            onClick={handleCreateBackup}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Database className="h-4 w-4 mr-2" />
            Create Backup
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {backups.map((backup) => (
            <Card key={backup.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                      <Database className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{backup.name}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{backup.type} backup</p>
                    </div>
                  </div>
                  {getStatusBadge(backup.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Size</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {(backup.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Created</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {new Date(backup.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {backup.expiresAt && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Expires</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {new Date(backup.expiresAt).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      // Download backup
                      window.open(`/api/tenant/backup/${backup.id}/download`, '_blank')
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  {backup.status === 'completed' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => router.push(`/tenant-admin/settings/restore?backupId=${backup.id}`)}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Restore
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {backups.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No backups found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Create your first backup to protect your data
              </p>
              <Button
                onClick={handleCreateBackup}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Database className="h-4 w-4 mr-2" />
                Create First Backup
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
